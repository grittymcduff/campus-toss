import {maxHP,strength,damage,heal,fillHearts} from './health.js'
const send=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}})
function migrateHealth(game){
 if(game.maxHP===maxHP)return
 for(const a of Object.values(game.players))a.hp=Math.round(a.hp*maxHP/3)
 game.maxHP=maxHP
}
function snapshot(game,id,now,modern){
 migrateHealth(game)
 for(const [key,a] of Object.entries(game.players)){
  delete a.secret
  if(!modern)a.hp=Math.ceil(a.hp*3/maxHP)
  const move=game.motion?.[key]
  if(move){a.time=move.t;a.pos=move.p;a.tick=move.tick}
  if(a.time<now-15000)delete game.players[key]
  else if(key!==id)a.shots=a.shots.filter(s=>s[9]==null||s[9]>now-3000)
 }
 delete game.motion
 return send({...game,now,me:id})
}
export async function sync(req,db){
 const {id,code,action,name,pos,tick,shots=[],hits=[],pickup=true,modern=false,secret="",look,minutes}=await req.json(),now=Date.now()
 if(typeof secret!=='string'||secret.length>64)return send('Invalid session',400)
 if(!/^[A-Z0-9]{5}$/.test(code)||!/^[-a-f0-9]{36}$/.test(id))return send('Invalid room or player',400)
 const run=(query,...values)=>db.prepare(query).bind(...values)
 if(action==='create'){
 await run('DELETE FROM rooms WHERE updated<?',now-86400000).run()
 const r=await run('INSERT OR IGNORE INTO rooms VALUES(?,?,?)',code,now,JSON.stringify({players:{},host:id,end:0})).run()
 if(!r.meta.changes)return send('Room code taken. Try again.',409)
 }
 const moving=Array.isArray(pos)&&pos.every(Number.isFinite)&&[4,5].includes(pos.length)
 // Frame timestamps are for remote animation only. Server time controls gameplay.
 const sample={t:now,p:pos,tick:Number.isSafeInteger(tick)&&tick>0?tick:undefined}
 const path='$.motion."'+id+'"',member='$.players."'+id+'"'
 // Keep frequent movement writes independent of room membership and scoring.
 if(moving&&action==='poll'&&!shots.length&&!hits.length&&!pickup){
 const row=await run(`UPDATE rooms SET updated=?,state=json_set(state,?,json(?))
 WHERE code=? AND updated>=? AND json_extract(state,'$.end')>?
 AND json_extract(state,?)>0 AND coalesce(json_extract(state,?),'')=? RETURNING state`,now,path,JSON.stringify(sample),code,now-86400000,now,member+'.hp',member+'.secret',secret).first()
 if(row)return snapshot(JSON.parse(row.state),id,now,modern)
 }
 for(let attempt=0;attempt<8;attempt++){
 const row=await run("SELECT state,json_remove(state,'$.motion') AS base FROM rooms WHERE code=? AND updated>=?",code,now-86400000).first()
 if(!row)return send('Room not found. Check the code.',404)
 const game=JSON.parse(row.base),p=game.players,motion=JSON.parse(row.state).motion||{}
 migrateHealth(game)
 let reset=false
 const active=key=>key===id||now-(motion[key]?.t??p[key].time)<=15000
 if(p[id]?.secret&&p[id].secret!==secret)return send('Session expired. Join again.',403)
 if(!p[id]&&action!=='leave'&&Object.keys(p).length>=8&&now>=game.end){
 const stale=Object.keys(p).find(k=>!active(k))
 if(stale)delete p[stale]
 }
 const style=Array.isArray(look)&&[4,5].includes(look.length)&&look.every((v,i)=>Number.isInteger(v)&&v>=0&&v<[13,5,4,2,5][i])?look:null
 if(!p[id]&&action!=='leave'){
 if(Object.keys(p).length>=8)return send('Room full',409)
 p[id]={secret,look:style,name:String(name).slice(0,16),hp:maxHP,out:0,score:0,time:now,shots:[]}
 }
 if(action==='leave')delete p[id]
 if(action==='join'&&p[id]){
 if(style)p[id].look=style
 p[id].name=String(name||p[id].name).slice(0,16)
 }
 if(!p[game.host]||!active(game.host))game.host=Object.keys(p).find(active)||null
 if(action==='start'&&id===game.host&&now>=game.end){
 for(let key in p)if(!active(key))delete p[key]
 reset=true;game.duration=([2,5,10].includes(minutes)?minutes:5)*60000;game.end=now+game.duration+3000;game.hearts=fillHearts()
 for(let a of Object.values(p))Object.assign(a,{hp:maxHP,out:0,score:0,shots:[],last:0,pos:null,time:now})
 }
 if(p[id]){
 p[id].time=now
 if(now<game.end&&moving){
 const a=p[id]
 if(now>=game.end-(game.duration||120000)&&!(a.out>now)){
 if(pos[1]<3.2)heal(a,game.hearts??=fillHearts(),pos[0],pos[2],now)
 for(let s of shots.slice(0,4))if(Array.isArray(s)&&s.length===8&&s.every(Number.isFinite)&&strength(s[1])&&s[0]>(a.last||0)){a.shots.push([...s,null,now]);a.last=s[0]}
 a.shots=a.shots.slice(-10)
 for(let [n,target] of hits.slice(0,5)){
 let s=a.shots.find(v=>v[0]===n)
 if(s&&!s[8]&&target!==id&&Object.hasOwn(p,target)&&active(target)){
 // Use the recorded release point, even if the thrower has moved since then.
 const at=motion[target]?.p||p[target].pos
 const range=at?Math.hypot(at[0]-s[2],at[1]-s[3],at[2]-s[4]):0
 s[8]=target;s[9]=now;s[10]=damage(p[target],now,s[1],range)||0
 if(s[10])a.score++
 }
 }
 }
 }
 }
 // Preserve movement received during this transaction, even on a scoring tick.
 let next=JSON.stringify(game)
 let result=await run(`UPDATE rooms SET updated=?,state=json_patch(
 json_set(?,'$.motion',CASE WHEN ? THEN json('{}') ELSE json(COALESCE(json_extract(state,'$.motion'),'{}')) END),
 json_object('motion',json_object(?,json(?))))
 WHERE code=? AND json_remove(state,'$.motion')=? RETURNING state`,now,next,+reset,id,JSON.stringify(game.end>now&&!reset&&p[id]&&(moving||motion[id])?(moving?sample:{...motion[id],t:now}):null),code,row.base).first()
 if(result)return snapshot(JSON.parse(result.state),id,now,modern)
 }
 return send('Busy',503)
}
