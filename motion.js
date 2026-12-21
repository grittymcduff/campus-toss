// Play remote frames on the sender's timeline. Only differences between
// clocks matter, so neither client needs an accurate wall clock.
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n))
export class Motion {
 frames=[]
 pose={}
 push(a,arrival,reset=false){
  const [x,eye,z,yaw,duck=0]=a.pos,t=a.tick??a.time
  const frame={x,y:eye-1.65+.84*duck,z,yaw,duck,t,arrival,stamp:a.time,timed:a.tick!=null}
  const q=this.frames,last=q.at(-1)
  if(last&&!reset&&a.time<last.stamp)return false
  const gap=last?t-last.t:0
  if(last&&!reset&&last.timed===frame.timed&&gap===0)return false
  // Reset immediately on respawn, reconnect, or a change of time source.
  if(!last||reset||frame.timed!==last.timed||gap<=0||gap>600||
     Math.hypot(x-last.x,frame.y-last.y,z-last.z)>2+gap*.012){
   q.length=0
   this.interval=65
   this.offset=arrival-t+65
   this.previous=arrival
   this.clock=t-65
   q.push(frame)
   return true
  }
  q.push(frame)
  if(q.length>16)q.shift()
  this.interval+=.15*(Math.min(160,gap)-this.interval)
  return false
 }
 read(now){
  const q=this.frames,b=q.at(-1),out=this.pose
  // The shortest transit time filters out queueing. Slew by at most
  // 8% of frame time so a late packet cannot rewind the animation.
  let floor=Infinity
  for(const s of q)floor=Math.min(floor,s.arrival-s.t)
  const step=.08*clamp(now-this.previous,0,80)
  this.previous=now
  this.offset+=clamp(floor+clamp(this.interval,52,115)-this.offset,-step,step)
  const t=this.clock=Math.max(this.clock,now-this.offset)
  let i=q.length-1
  while(i>0&&q[i-1].t>t)i--
  const right=q[i],left=q[Math.max(0,i-1)]
  const f=left===right?1:clamp((t-left.t)/(right.t-left.t),0,1)
  for(const key of ['x','y','z','duck'])out[key]=left[key]+f*(right[key]-left[key])
  const turn=right.yaw-left.yaw
  out.yaw=left.yaw+f*Math.atan2(Math.sin(turn),Math.cos(turn))
  out.dx=out.dz=0
  // Bridge short gaps horizontally only. Ease to a stop if packets dry up.
  if(t>b.t&&q.length>1){
   const a=q.at(-2),dt=b.t-a.t
   const dx=b.x-a.x,dz=b.z-a.z
   if(dt<=250&&Math.hypot(dx,dz)<=.009*dt){
    const extra=t-b.t
    const ratio=(extra<=60?extra:60+45*(1-Math.exp((60-extra)/45)))/dt
    out.dx=dx*ratio;out.dz=dz*ratio
   }
  }
  return out
 }
}
