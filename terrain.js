// Shared geometry for parking, movement, throwable impacts and sight lines.
export const cars=[[-13.5,0x16a4a4],[-10.5,0xf6ede1],[-1.5,0xe25947],[4.5,0x2266aa],[10.5,0xfab339],[13.5,0xeff3f5]].map(([z,color])=>({x:25.3,z,color}))
export const hood=.99,cabin=1.54
export function carBounds({x,z}){
 return [[x,z,4.12,1.94,hood,0,'car'],[x+.14,z,2.6,1.72,1.23,hood,'car'],[x+.19,z,2.16,1.58,cabin,1.23,'car']]
}
export function carFloor(x,z){
 if(Math.abs(x-25.3)>2.22)return 0
 for(const c of cars){
  if(Math.abs(z-c.z)>1.12)continue
  return Math.abs(x-c.x-.2)<=1.34&&Math.abs(z-c.z)<=1.03?cabin:hood
 }
 return 0
}
export function mantleTarget(p,yaw){
 let choice=null,best=-1
 for(const c of cars){
  const dx=c.x+.2-p.x,dz=c.z-p.z
  if(Math.abs(dx)>3.56||Math.abs(dz)>2.28)continue
  const distance=Math.hypot(dx,dz)
  const score=(-Math.sin(yaw)*dx-Math.cos(yaw)*dz)/distance
  if(score<.46||score<=best)continue
  best=score
  choice={car:true,x:c.x+.2-Math.max(-.82,Math.min(.82,dx)),z:c.z-Math.max(-.48,Math.min(.48,dz))}
 }
 return choice
}
const smooth=t=>t*t*(3-2*t)
export function vault(p,ride,dt){
 ride.elapsed+=dt
 const t=Math.min(1,ride.elapsed/.62)
 const across=smooth(Math.max(0,(t-.36)/.64))
 p.x=ride.startX+(ride.x-ride.startX)*across
 p.z=ride.startZ+(ride.z-ride.startZ)*across
 p.y=ride.startY+(cabin-ride.startY)*smooth(Math.min(1,t/.62))+.12*Math.sin(Math.PI*t)
 if(t===1)p.y=cabin
 return t===1
}

// Bucket the static shapes once. The padding covers the largest actor radius,
// so a point query only needs its own bucket, even at a partition boundary.
const key=(i,j)=>i*64+j
const empty=[]
export function colliderIndex(blocks){
 const cells=new Map()
 for(const block of blocks){
  const [x,z,w,d]=block
  for(let i=Math.floor((x-w/2-.6)/6);i<=Math.floor((x+w/2+.6)/6);i++){
   for(let j=Math.floor((z-d/2-.6)/6);j<=Math.floor((z+d/2+.6)/6);j++){
    const k=key(i,j)
    if(!cells.has(k))cells.set(k,[])
    cells.get(k).push(block)
   }
  }
 }
 return (x,z)=>cells.get(key(Math.floor(x/6),Math.floor(z/6)))||empty
}
export function intersects(list,x,z,r,low,high){
 for(const b of list){
  if(Math.abs(x-b[0])>=b[2]/2+r||Math.abs(z-b[1])>=b[3]/2+r)continue
  const base=b[5]||0
  if(high<base||low>=b[4])continue
  return true
 }
 return false
}
