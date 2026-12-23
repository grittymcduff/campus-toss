import worker from './dist/server/index.js'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {dress} from './tailoring.js'
import {gpuTimer} from './timing.js'

// GPU counters may be unavailable or invalidated by a clock change.
assert.equal(gpuTimer({getExtension:()=>null}),null)
{
 let count=0,deleted=0,live=false,invalid=false,delayed=false
 const ext={TIME_ELAPSED_EXT:0,QUERY_COUNTER_BITS_EXT:1,GPU_DISJOINT_EXT:2}
 const testGL={
  getExtension:()=>ext,getParameter:()=>invalid,CURRENT_QUERY:3,
  QUERY_RESULT_AVAILABLE:4,QUERY_RESULT:5,
  getQuery:(t,k)=>k===1?64:null,isContextLost:()=>false,
  createQuery:()=>({ns:++count*1e6}),
  getQueryParameter:(q,k)=>k===4?!delayed:q.ns,
  beginQuery(){assert(!live);live=true},endQuery(){assert(live);live=false},
  deleteQuery(){deleted++}
 }
 const sample=gpuTimer(testGL)
 function frames(n){for(let i=0;i<n;i++){sample.begin();sample.end()}}
 frames(48)
 assert.equal(sample.result(),4.5)
 invalid=true;assert.equal(sample.result(),null)
 invalid=false;delayed=true;frames(72)
 assert(count-deleted<=6)
 sample.discard()
 assert.equal(count,deleted)
 console.log('Asynchronous GPU timing, invalidation and cancellation passed')
}
import {tourStats} from './tour.js'
import {profileFor,startPreset,ratio,QualityControl} from './quality.js'
for(const renderer of ['', 'ANGLE (Intel, Intel(R) Iris(R) Xe Graphics, D3D11)', 'Intel UHD 620','AMD Radeon(TM) Graphics','Microsoft Basic Render Driver','SwiftShader']){
 assert.equal(startPreset(profileFor(renderer)),1)
}
assert.equal(startPreset(profileFor('ANGLE (NVIDIA, NVIDIA GeForce RTX 4070, D3D11)')),3)
assert.equal(startPreset(profileFor('AMD Radeon RX 7800 XT')),3)
assert.equal(profileFor('Google SwiftShader'),'software')
assert.equal(ratio('standard',1920,1080,1.5,false,1),2/3)
assert.equal(ratio('standard',1920,1080,1.5,true,.5),1.5)
assert.equal(ratio('discrete',1920,1080,1,false,1),1)
{
 const control=new QualityControl('standard')
 let settings={mode:3,scale:1}
 function feed(n,fps,fraction){
  for(let i=0;i<n;i++)settings=control.update(settings.mode,settings.scale,fps,fraction)
 }
 feed(1,20,1)
 feed(20,60,0)
 feed(12,30,0)
 assert.deepEqual(settings,{mode:3,scale:1})
 feed(2,55,.15)
 assert(settings.scale<1)
 feed(28,22,.94)
 assert.deepEqual(settings,{mode:1,scale:.5})
 feed(4,60,0)
 assert.equal(settings.scale,.5)
 feed(50,60,0)
 assert.deepEqual(settings,{mode:1,scale:1})
 console.log('GPU defaults, pixel budgets, stutter response, fallback and recovery passed')
}
const intervals=[...Array(95).fill(10),...Array(5).fill(50)]
assert.deepEqual(tourStats(intervals),{fps:83,p95:10,slow:5})
assert.deepEqual(tourStats([1000/30,50,10,10]),{fps:39,p95:50,slow:25})
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('drizzle/0000_rooms.sql','utf8'))
let queries=0;const DB={prepare:q=>({bind:(...args)=>({first:()=>{queries++;return db.prepare(q).get(...args)},run:()=>({meta:db.prepare(q).run(...args)})})})}
let ids=Array.from({length:9},()=>crypto.randomUUID())
async function call(i,action,fields={},status=200){
let req=new Request('https://test/sync',{method:'POST',body:JSON.stringify({modern:true,id:ids[i],code:'ABCDE',action,name:'Test'+i,shots:[],hits:[],...fields})})
let r=await worker.fetch(req,{DB});assert.equal(r.status,status);return r.json()
}
for(let path of ['/','/game.js','/campus.webp','/title.woff2','/ui.woff2','/sky-lite.webp','/lightmap.webp']){let r=await worker.fetch(new Request('https://test'+path),{DB});assert.equal(r.status,200);console.log(path,(await r.arrayBuffer()).byteLength)}
await call(0,'create')
await call(1,'join')
assert.equal((await call(1,'start')).end,0)
let g=await call(0,'start');assert(g.end>Date.now())
let now=Date.now();Date.now=()=>now+5000
let packet={pos:[0,1,1,0],shots:[[1,0,0,0,0,0,0,1]],hits:[[1,ids[1]]]}
await call(0,'poll',packet);await call(0,'poll',packet)
assert.equal((await call(1,'poll')).players[ids[0]].score,1)
let after=await call(1,'poll')
assert.equal(after.players[ids[1]].hp,65)
assert.equal(after.hearts.length,8)
assert.equal((await call(1,'poll',{modern:false})).players[ids[1]].hp,2)
let h=after.hearts[0]
const above=await call(1,'poll',{pos:[h.x,6.725,h.z,0]})
assert.equal(above.players[ids[1]].hp,65)
assert.deepEqual(above.hearts,after.hearts)
let healed=await call(1,'poll',{pos:[h.x,1.65,h.z,0]})
assert.equal(healed.players[ids[1]].hp,100)
assert.deepEqual((await call(0,'poll')).hearts,healed.hearts)
assert(healed.hearts[0].ready>Date.now())
await call(1,'poll',{pos:[0,1,0,0],pickup:false})
for(let j=2;j<=4;j++)await call(0,'poll',{...packet,shots:[[j,0,0,0,0,0,0,1]],hits:[[j,ids[1]]]})
let down=await call(1,'poll')
assert.equal(down.players[ids[1]].hp,0)
now+=3100
assert.equal((await call(1,'poll',{pos:[0,1,0,0]})).players[ids[1]].hp,100)
for(let i=2;i<8;i++)await call(i,'join')
await call(8,'join',{},409)
await Promise.all(ids.slice(0,8).map((_,i)=>call(i,'poll',{pos:[i,1,2,3]})))
queries=0
for(let frame=1;frame<=100;frame++){
 now+=60
 let games=await Promise.all(ids.slice(0,8).map((_,i)=>call(i,'poll',{pos:[i,1,frame,3,i%2],tick:frame*60+i,pickup:false})))
 for(let i=0;i<8;i++)assert.deepEqual(games[7].players[ids[i]].pos,[i,1,frame,3,i%2])
 for(let i=0;i<8;i++)assert.equal(games[7].players[ids[i]].tick,frame*60+i)
}
assert.equal(queries,800)
console.log('800 moves in',queries,'SQL queries')
let mix=await Promise.all([call(0,'poll',{...packet,shots:[[5,3,1,2,3,0,0,1]],hits:[[5,ids[1]]]}),call(1,'poll',{pos:[1,.81,-2,0,1],pickup:false})])
assert.deepEqual(mix[0].players[ids[1]].pos,[1,.81,-2,0,1])
assert.equal(mix[0].players[ids[1]].hp,20)
for(let i=2;i<8;i++)await call(i,'poll',{pos:[0,1,0,0],pickup:false})
for(const [type,amount] of [35,52,18,80,35,52,18].entries()){
 const n=6+type,target=ids[2+type%6]
 const state=await call(0,'poll',{...packet,shots:[[n,type,0,0,0,0,0,1]],hits:[[n,target]]})
 assert.equal(state.players[target].hp,100-amount-(type===6?35:0))
}
// A delayed hit uses the thrown item's ID even after the next item is used.
await call(0,'poll',{pos:packet.pos,shots:[[13,2,0,0,0,0,0,1],[14,1,0,0,0,0,0,1]]})
const delayed=await call(0,'poll',{pos:packet.pos,hits:[[13,ids[3]]]})
assert.equal(delayed.players[ids[3]].hp,30)
// Release at zero, move up next to the target before confirming the tag.
await call(0,'poll',{pos:[0,1,0,0],shots:[[15,0,0,1,0,0,0,28]]})
await call(4,'poll',{pos:[0,1,22.86,0],pickup:false})
const farHit={pos:[0,1,22,0],hits:[[15,ids[4]]],pickup:false}
for(let retry=0;retry<2;retry++){
 const state=await call(0,'poll',farHit)
 assert.equal(state.players[ids[4]].hp,50)
 assert.equal(state.players[ids[0]].shots.at(-1)[10],32)
}
assert.equal((await call(0,'leave')).host,ids[1]);console.log('passed')
let saved=crypto.randomUUID(),other=crypto.randomUUID()
async function join(i,action,fields={},status=200){
 return call(i,action,{code:'SHIFT',secret:i===0?saved:other,look:[12,3,1,0,4],...fields},status)
}
let first=await join(0,'create')
assert.equal(first.players[ids[0]].secret,undefined)
await join(1,'join')
let started=await join(0,'start')
assert.equal(started.end-started.now,303000)
now+=5000
await join(0,'poll',{...packet,pos:[4,1.65,2,0,0]})
now+=25000
let afterDrop=await join(1,'poll',{pos:[1,1.65,0,0,0],pickup:false})
assert(!afterDrop.players[ids[0]])
await join(0,'join',{secret:other},403)
await join(0,'poll',{secret:other,pos:[1,1,1,0,0],pickup:false},403)
let returned=await join(0,'join')
let p=returned.players[ids[0]]
assert.equal(p.score,1);assert.deepEqual(p.pos,[4,1.65,2,0,0]);assert.equal(p.last,1)
assert.deepEqual(p.look,[12,3,1,0,4]);assert.equal(returned.end,started.end)
assert.equal(returned.players[ids[1]].hp,65)
now+=301000
let next=await join(0,'start',{minutes:10})
assert.equal(next.end-next.now,603000)
assert.equal(next.players[ids[0]].score,0)
now+=604000
let short=await join(0,'start',{minutes:2})
assert.equal(short.end-short.now,123000)
now+=86401000
await join(0,'join',{},404)
console.log('rejoin, protected identity, state restoration, round settings and expiry passed')


// All ladder endpoints must support a reversible trip without clipping the eaves.
import {ladders,deck,onDeck,nearby,traverse} from './roofs.js'
assert.equal(ladders.length,4)
for(const l of ladders){
 const p={x:l.x,y:0,z:l.end*10.5}
 for(const down of [false,true]){
  assert.equal(nearby(p,down),l)
  const ride={...l,down,elapsed:0,startX:p.x,startZ:p.z}
  for(let tick=0;tick<200;tick++){
   const finished=traverse(p,ride,1/60)
   if(p.y>0&&p.y<deck)assert(!onDeck(p.x,p.z))
   if(finished)break
  }
  assert.equal(p.y,down?0:deck)
  assert.equal(onDeck(p.x,p.z),!down)
 }
}
console.log('Reversible ladder paths and deck clearance passed')

import {cars,carBounds,carFloor,hood,cabin,mantleTarget,vault,colliderIndex,intersects} from './terrain.js'
import {halfWidth,halfDepth,perimeter} from './campus.js'
assert.equal(halfWidth*halfDepth*4,84*76*1.25)
const shapes=cars.flatMap(carBounds)
const noop=()=>({rotation:{}})
perimeter(noop,shapes,noop,noop,noop)
const local=colliderIndex(shapes)
for(const {x,z} of cars){
 assert.equal(carFloor(x-1.76,z),hood)
 assert.equal(carFloor(x,z),cabin)
 assert(intersects(local(x,z),x,z,.09,1.17,1.35))
 assert(!intersects(local(x,z),x,z,.09,1.60,1.78))
 for(const [dx,dz] of [[2.61,0],[-2.61,0],[0,1.5],[0,-1.5]]){
  const p={x:x+dx,y:0,z:z+dz}
  const goal=mantleTarget(p,Math.atan2(dx,dz))
  assert(goal?.car)
  const climb={...goal,elapsed:0,startX:p.x,startZ:p.z,startY:0}
  for(let f=0;f<45;f++)if(vault(p,climb,1/60))break
  assert.equal(p.y,cabin)
  assert.equal(carFloor(p.x,p.z),cabin)
  assert(Math.abs(p.z-z)<.85)
 }
}
for(const [x,z,h] of [[42.8,7,1],[-44.6,-13,1.7],[38.8,8.91,2],[27,34.4,2.6],[32,38.4,1],[37,3.6,1.2]]){
 assert(intersects(local(x,z),x,z,.09,h-.09,h+.09))
}
console.log('Map area, six cars, mantle routes and solid cover passed')

// Changing detail levels must not shift an animated joint or its attachment.
import {Color} from 'three'
import {makeCrew,profiles,pose,skinColors} from './crew.js'
function checkFaceAndCollar(geometry,tone){
 const {position:p,color,finishIDIn:kind,skinIndex,skinWeight}=geometry.attributes
 const skin=new Color(skinColors[tone])
 // Skin at the nose may be shaded, but cannot pick up a different pigment.
 let nose=0,seam=0
 const cloth=new Set()
 function vertexKey(i){
  return [p.getX(i),p.getY(i),p.getZ(i),skinIndex.getX(i),skinWeight.getX(i)].join(',')
 }
 for(let i=0;i<p.count;i++){
  const x=Math.abs(p.getX(i)),y=p.getY(i),z=p.getZ(i)
  if(kind.getX(i)===1 && y>1.59 && y<1.71)cloth.add(vertexKey(i))
  if(kind.getX(i)!==2)continue
  if(x<.026&&y>1.873&&y<1.902&&z>.15){
   nose++
   assert(Math.abs(color.getY(i)*skin.r/(color.getX(i)*skin.g)-1)<.03)
   assert(Math.abs(color.getZ(i)*skin.r/(color.getX(i)*skin.b)-1)<.03)
  }
  // Same position and bone weights keep both sides joined in motion.
  if(x<.095 && y>1.59 && y<1.71){
   seam++
   assert(cloth.has(vertexKey(i)))
  }
 }
 assert(nose>0 && seam>=6)
}
for(const [name,,look] of profiles){
 const [game,studio]=[false,true].map(level=>makeCrew(look,level))
 const far=makeCrew(look,false,true)
 assert(far.mesh.geometry.userData.distantCount<game.mesh.geometry.userData.distantCount)
 for(const a of Object.values(far.mesh.geometry.attributes))assert(a.array.every(Number.isFinite))
 const detailed=studio.mesh.geometry
 assert(detailed.index.count/3>24000)
 for(const a of Object.values(detailed.attributes))assert(a.array.every(Number.isFinite))
 assert.equal(game.mesh.skeleton.bones.length,15)
 for(const rig of [game,studio,far]){
  const mesh=rig.mesh,original=mesh.material
  checkFaceAndCollar(mesh.geometry,look[1])
  const codes=mesh.geometry.getAttribute('finishIDIn')
  assert.equal(codes.count,mesh.geometry.getAttribute('position').count)
  assert(codes.array.includes(1)&&codes.array.includes(2)&&codes.array.includes(3)&&codes.array.includes(4))
  dress(mesh,true)
  assert(mesh.receiveShadow&&mesh.material!==original)
  pose(rig,.02,1.4)
  assert(mesh.material.userData.blink.value>=0&&mesh.material.userData.blink.value<=1)
  dress(mesh,false);assert.equal(mesh.material,original)
  rig.throwing=.55
  pose(rig,.04,1.5,5,1,0,.25,.75)
  rig.mesh.updateMatrixWorld(true)
 }
 for(const [i,joint] of game.mesh.skeleton.bones.entries()){
  for(const model of [studio,far]){
  const other=model.mesh.skeleton.bones[i]
  assert.equal(joint.name,other.name)
  assert(joint.matrixWorld.equals(other.matrixWorld))
  assert(game.mesh.skeleton.boneInverses[i].equals(model.mesh.skeleton.boneInverses[i]))
  }
 }
 console.log(name,detailed.index.count/3,'triangles, matching skeletons')
}

import {hitPower} from './health.js'
assert.deepEqual([0,1,2,3].map(t=>hitPower(t,0)),[35,52,18,80])
assert.deepEqual([0,1,2].map(t=>hitPower(t,4.572)),[34,51,18])
assert.deepEqual([0,1,2].map(t=>hitPower(t,22.86)),[32,47,16])
for(const d of [45.72,100,120])assert.deepEqual([0,1,2,3,4,5,6].map(t=>hitPower(t,d)),[28,42,14,80,35,52,18])
console.log('Range falloff, cap, full melee damage and duplicate hits passed')

import {Motion} from './motion.js'
{
 const m=new Motion()
 const sample=(tick,x,yaw=0,duck=0)=>({tick,time:tick+800,pos:[x,1.65-.84*duck,0,yaw,duck]})
 assert(m.push(sample(100,0,3.1),0))
 m.push(sample(180,.4,-3.1,1),80)
 const mid=m.read(105)
 assert(Math.abs(mid.yaw-Math.PI)<.02&&mid.duck>.4&&mid.duck<.6&&Math.abs(mid.y)<1e-5)
 m.push(sample(180,.4),110);m.push(sample(120,3),120)
 assert.equal(m.frames.length,2)
 const idle=m.read(600)
 assert(idle.dx>0&&idle.dx<.53&&idle.x===.4)
 assert(m.push(sample(240,28),605))
 assert.equal(m.read(605).x,28)
 assert(m.push(sample(300,28.2),610,true))
 assert(m.push({time:1150,pos:[1,1.65,2,0]},620))
}
// Compare frame-to-frame speed error at 60 Hz on the same synthetic run.
// Send every 60 ms, vary both network legs and skip every 13th sample.
{
 const m=new Motion(),dt=1000/60
 let old=0,current=0,last,velocity=0,before=0,after=0
 for(let frame=0,n=0;frame<600;frame++){
  const now=frame*dt
  while(true){
   const tick=n*60,time=tick+[12,33,14,29,18][n%5],arrival=time+[18,31,16,27][n%4]
   if(arrival>now)break
   if(++n%13===0)continue
   const x=tick*.005
   m.push({tick,time,pos:[x,1.65,0,0]},arrival)
   velocity=last?(x-last.x)/(time-last.time):0
   if(velocity>.009)velocity=0
   last={x,time,arrival}
  }
  if(!last)continue
  const target=last.x+velocity*Math.min(140,now-last.arrival+25)
  const s=m.read(now)
  const a=(target-old)*(1-Math.exp(-23*dt/1000))
  const b=(s.x+s.dx-current)*(1-Math.exp(-36*dt/1000))
  old+=a;current+=b
  if(frame>=60){
   before+=(a*60-5)**2;after+=(b*60-5)**2
   assert(Math.abs(current-now*.005)<1)
  }
 }
 console.log('Speed RMS error (m/s)',Math.sqrt(before/540),Math.sqrt(after/540))
 assert(after<before*.25)
}

// Differently colored top faces should not compete for the same depth.
// Ignore the hidden wall joints sealed inside the hall roof slab.
{
 const tops=[]
 perimeter((color,x,y,z,w,h,d)=>{
  const top=y+h/2
  if(Math.abs(top-4.55)>.001)tops.push({color,x,z,w,d,top})
  return noop()
 },[],noop,noop,noop)
 for(const [i,a] of tops.entries())for(const b of tops.slice(0,i)){
  if(a.color===b.color||Math.abs(a.top-b.top)>.0011)continue
  assert(Math.abs(a.x-b.x)>=(a.w+b.w)/2-.0001||Math.abs(a.z-b.z)>=(a.d+b.d)/2-.0001,
    'Overlapping top at '+[a.x,a.top,a.z])
 }
 assert.equal(tops.filter(a=>a.color===0xffedd2&&a.top===1.3).length,8)
 console.log('Cover and rooftop surface separation passed')
}
