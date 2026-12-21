import * as T from 'three'

// Map each edge strip onto a quarter cylinder. Adjacent faces share
// the same analytic normal and the original bounding box stays intact.
export function rounded(w,h,d,r=.09,segments=3){
 const g=new T.BoxGeometry(2,2,2,segments,segments,segments)
 const {position:p,normal:n}=g.attributes
 r=Math.min(w*.49,h*.49,d*.49,r)
 const v=new T.Vector3()
 const edge=a=>Math.sign(a)*Math.max(0,Math.abs(a)*segments-1.00001)
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  v.set(edge(x),edge(y),edge(z)).normalize()
  p.setXYZ(i,Math.sign(x)*(w*.5-r)+v.x*r,Math.sign(y)*(h*.5-r)+v.y*r,Math.sign(z)*(d*.5-r)+v.z*r)
  n.setXYZ(i,v.x,v.y,v.z)
 }
 return g
}

export function windshield(low){
 const g=rounded(2.65,.48,1.73,.092,low?3:5)
 const {position:p,normal:n}=g.attributes
 const v=new T.Vector3(),tone=[]
 for(let i=0;i<p.count;i++){
  const y=p.getY(i),t=(y+.24)/.48,x=p.getX(i),z=p.getZ(i)
  const sx=1-.31*t,sz=1-.13*t
  p.setXYZ(i,x*sx+.052*t,y,z*sz)
  v.fromBufferAttribute(n,i)
  v.x/=sx;v.z/=sz
  v.y-=(v.x*(.052-.31*x)-v.z*.13*z)/.48
  v.normalize()
  n.setXYZ(i,v.x,v.y,v.z)
  tone.push(.42+1.4*t)
 }
 g.setAttribute('tone',new T.Float32BufferAttribute(tone,1))
 return g
}

// Sample in sphere space so the ripples meet across the longitude seam.
export function foliage(seed,low,far=false){
 const g=new T.SphereGeometry(1,far?5:low?7:15,far?3:low?4:10)
 const {position:p,normal:n}=g.attributes,tone=[]
 const v=new T.Vector3()
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  const a=6*x+3*z+seed,b=7*y+5*z-seed
  const f=1+.12*Math.sin(a)*Math.cos(b)+.042*Math.sin(11*z-7*x)
  p.setXYZ(i,x*f,y*f,z*f)
  const u=.23*Math.cos(a)*Math.cos(b),s=-.23*Math.sin(a)*Math.sin(b)
  v.set(x-u,y-s,z-u*.5-s*.7).normalize()
  n.setXYZ(i,v.x,v.y,v.z)
  tone.push(.79+.34*y+.9*(f-1))
 }
 g.setAttribute('tone',new T.Float32BufferAttribute(tone,1))
 return g
}

export function curtainWall(ctx,rand){
 const sky=ctx.createLinearGradient(0,0,0,256)
 for(const [t,color] of [[0,'#2875a1'],[.43,'#70c1e3'],[.65,'#bce4ea'],[1,'#16536a']])sky.addColorStop(t,color)
 ctx.fillStyle=sky;ctx.fillRect(0,0,1024,256)
 // Reflected skyline and two rows of trees below the horizon.
 for(let i=0;i<22;i++){
  const x=rand()*1024,y=120+rand()*60
  ctx.fillStyle='#437c9577';ctx.fillRect(x,y,40+rand()*120,145)
  ctx.fillStyle='#e9f8ff88';ctx.fillRect(x,y,67,3)
 }
 for(let row=0;row<2;row++)for(let i=0;i<120;i++){
  const x=rand()*1024,y=170+row*53+rand()*44+23*Math.cos(x*.024)
  ctx.fillStyle=row?'#143e50a0':'#28646985'
  ctx.beginPath();ctx.arc(x,y,14+rand()*32,0,2*Math.PI);ctx.fill()
 }
 for(let x of [96,680]){
  for(let w of [100,16]){
   ctx.fillStyle='#d7ffff30';ctx.beginPath()
   ctx.moveTo(x,256);ctx.lineTo(x+176,0);ctx.lineTo(x+176+w,0);ctx.lineTo(x+w,256);ctx.fill()
   x+=w+16
  }
 }
 for(let i=0;i<8;i++){
  const x=i*128
  ctx.fillStyle=i%3?'#0b3b5440':'#eaffff1c';ctx.fillRect(x,0,128,256)
  if(i===2||i===6){
   for(let j=85;j<150;j+=9){
    ctx.fillStyle='#eefbff48';ctx.fillRect(x,j,128,4)
   }
  }
  ctx.fillStyle='#183848';ctx.fillRect(x,0,6,256)
  ctx.fillStyle='#bee9f1';ctx.fillRect(x+6,0,2,256)
  ctx.fillStyle='#fffbd6ba';ctx.fillRect(x+28,48,73,5)
 }
 ctx.fillStyle='#234d59';ctx.fillRect(0,73,1024,5);ctx.fillRect(0,0,1024,11)
 ctx.fillStyle='#ffffed55';ctx.fillRect(0,81,1024,4)
 const shade=ctx.createLinearGradient(0,0,0,56)
 shade.addColorStop(0,'#092b49ad');shade.addColorStop(1,'#092b4900')
 ctx.fillStyle=shade;ctx.fillRect(0,0,1024,56)
}
