import worker from './dist/server/index.js'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('drizzle/0000_rooms.sql','utf8'))
let queries=0;const DB={prepare:q=>({bind:(...args)=>({first:()=>{queries++;return db.prepare(q).get(...args)},run:()=>({meta:db.prepare(q).run(...args)})})})}
let ids=Array.from({length:9},()=>crypto.randomUUID())
async function call(i,action,fields={},status=200){
let req=new Request('https://test/sync',{method:'POST',body:JSON.stringify({id:ids[i],code:'ABCDE',action,name:'Test'+i,shots:[],hits:[],...fields})})
let r=await worker.fetch(req,{DB});assert.equal(r.status,status);return r.json()
}
for(let path of ['/','/game.js','/campus.webp','/title.woff2','/ui.woff2']){let r=await worker.fetch(new Request('https://test'+path),{DB});assert.equal(r.status,200);console.log(path,(await r.arrayBuffer()).byteLength)}
await call(0,'create')
await call(1,'join')
assert.equal((await call(1,'start')).end,0)
let g=await call(0,'start');assert(g.end>Date.now())
let now=Date.now();Date.now=()=>now+5000
let packet={pos:[0,1,1,0],shots:[[1,0,0,0,0,0,0,1]],hits:[[1,ids[1]]]}
await call(0,'poll',packet);await call(0,'poll',packet)
assert.equal((await call(1,'poll')).players[ids[0]].score,1)
let after=await call(1,'poll')
assert.equal(after.players[ids[1]].hp,2)
let h=after.hearts[0]
let healed=await call(1,'poll',{pos:[h.x,1.65,h.z,0]})
assert.equal(healed.players[ids[1]].hp,3)
assert.deepEqual((await call(0,'poll')).hearts,healed.hearts)
assert(healed.hearts[0].ready>Date.now())
for(let j=2;j<=4;j++)await call(0,'poll',{...packet,shots:[[j,0,0,0,0,0,0,1]],hits:[[j,ids[1]]]})
let down=await call(1,'poll')
assert.equal(down.players[ids[1]].hp,0)
now+=3100
assert.equal((await call(1,'poll',{pos:[0,1,0,0]})).players[ids[1]].hp,3)
for(let i=2;i<8;i++)await call(i,'join')
await call(8,'join',{},409)
await Promise.all(ids.slice(0,8).map((_,i)=>call(i,'poll',{pos:[i,1,2,3]})))
queries=0
for(let frame=1;frame<=100;frame++){
 now+=60
 let games=await Promise.all(ids.slice(0,8).map((_,i)=>call(i,'poll',{pos:[i,1,frame,3,i%2],pickup:false})))
 for(let i=0;i<8;i++)assert.deepEqual(games[7].players[ids[i]].pos,[i,1,frame,3,i%2])
}
assert.equal(queries,800)
console.log('800 moves in',queries,'SQL queries')
let mix=await Promise.all([call(0,'poll',{...packet,shots:[[5,3,1,2,3,0,0,1]],hits:[[5,ids[1]]]}),call(1,'poll',{pos:[1,.81,-2,0,1],pickup:false})])
assert.deepEqual(mix[0].players[ids[1]].pos,[1,.81,-2,0,1])
assert.equal(mix[0].players[ids[1]].hp,2)
assert.equal((await call(0,'leave')).host,ids[1]);console.log('passed')
