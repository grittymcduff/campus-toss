import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

const V=T.Vector3,pi=Math.PI
function seeded(){
 let seed=27
 return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
}

// Each transparent cutout carries a cluster of small serrated leaves.
// Draw the veins, tips and self-shading once in a shared texture.
function spray(){
 const c=document.createElement('canvas');c.width=c.height=512
 const p=c.getContext('2d'),rng=seeded()
 p.translate(256,256)
 for(let i=0;i<365;i++){
  const t=6.283*rng(),r=Math.sqrt(rng())*(185+33*Math.sin(t*5)+13*Math.sin(t*9))
  const x=r*Math.cos(t),y=r*Math.sin(t)
  const j=(.46+.54*rng())*(1-y*.00074)*(.62+.38*i/365)
  p.save();p.translate(x,y);p.rotate(t+pi/2+2.8*(rng()-.5))
  const size=.38+rng()*.67
  p.scale(size,size)
  p.beginPath();p.moveTo(0,17)
  for(const [u,v] of [[-6,10],[-15,9],[-11,4],[-22,-9],[-12,-8],[-13,-16],[-6,-10],[0,-29],[6,-11],[14,-16],[12,-6],[22,-10],[12,4],[16,9],[6,11]])p.lineTo(u,v)
  p.closePath()
  p.fillStyle='rgb('+[242*j,248*j,256*j].join(',')+')';p.fill()
  p.beginPath();p.moveTo(0,18);p.lineTo(0,-23)
  p.strokeStyle='#ffffed44';p.lineWidth=1.4;p.stroke()
  p.restore()
 }
 const tex=new T.CanvasTexture(c)
 tex.colorSpace=T.SRGBColorSpace
 return tex
}

export function plant(root,trees,beds,flowers,tex,software){
 const rand=seeded(),leafTex=spray(),wood=[],up=new V(0,1,0)
 const trunkMap=tex.bark.clone();trunkMap.repeat.set(1.4,2.3);trunkMap.needsUpdate=true
 const bark=new T.MeshLambertMaterial({color:0x927665,map:trunkMap})
 function limb(a,b,r,s){
  const d=new V().subVectors(b,a)
  const g=new T.CylinderGeometry(s,r,d.length(),r>.12?10:5,1,true)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,d.normalize()))
  const center=a.clone().lerp(b,.5)
  g.translate(center.x,center.y,center.z)
  wood.push(g)
 }
 const leaves=new T.MeshLambertMaterial({map:leafTex,vertexColors:true,alphaTest:.38,side:T.DoubleSide})
 // Smooth the lighting across clusters instead of lighting each flat card.
 leaves.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <alphatest_fragment>',`
  // Fade grazing cards before their edges turn into spikes.
  vec3 plane=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
  float facing=abs(dot(plane,normalize(vViewPosition)));
  diffuseColor.a*=smoothstep(.085,.37,facing);
  #include <alphatest_fragment>
  `).replace('#include <normal_fragment_begin>',`
  #include <normal_fragment_begin>
  normal*=gl_FrontFacing?1.0:-1.0;
  `)
 }
 let position=[],normal=[],uv=[],color=[],index=[]
 function card(p,w,h,t,tilt,n,c){
  const right=new V(Math.cos(t),.24*(rand()-.5),Math.sin(t)).multiplyScalar(w/2)
  const top=new V(-Math.sin(t)*Math.sin(tilt),Math.cos(tilt),Math.cos(t)*Math.sin(tilt)).multiplyScalar(h/2)
  const start=position.length/3
  for(let j of [-1,1])for(let i of [-1,1]){
   const pt=p.clone().addScaledVector(right,i).addScaledVector(top,j)
   position.push(pt.x,pt.y,pt.z)
   normal.push(n.x,n.y+.18*j,n.z)
   uv.push(.5+i*.5,.5+j*.5)
   const light=1+.26*j
   color.push(light*c.r,light*c.g,light*c.b)
  }
  index.push(start,start+1,start+2,start+1,start+3,start+2)
 }
 function batch(shadow=true){
  if(!index.length)return
  const geo=new T.BufferGeometry()
  for(const [key,data] of Object.entries({position,normal,uv,color}))geo.setAttribute(key,new T.Float32BufferAttribute(data,key==='uv'?2:3))
  geo.setIndex(index)
  const tree=new T.Mesh(geo,leaves)
  tree.renderOrder=4;tree.receiveShadow=tree.castShadow=shadow
  root.add(tree)
  position=[];normal=[];uv=[];color=[];index=[]
 }
 const palettes=[[0xbf4713,0xff9416,0xffbd25,0xf0660d],[0x486416,0x97ac25,0x668b17,0x9ea635],[0x9b2615,0xf3490b,0xdb3011,0xfb690e]]
 for(const [x,z,palette] of trees){
  const height=.92+rand()*.22
  const base=new V(x,0,z),fork=new V(x+.07,2.12,z-.06)
  limb(base,fork,.30,.17)
  limb(fork,new V(x-.12,5.86*height,z),.18,.05)
  for(let k=0;k<19;k++){
   const t=k*2.4+x,level=k/19,distance=(1.16+rand()*1.33)*Math.sqrt(1-level)
   const axis=new V(Math.cos(t),0,Math.sin(t))
   const start=fork.clone().lerp(new V(x,4.88*height,z),level)
   const tip=new V(x,(3.49+level*2.94+.45*rand())*height,z).addScaledVector(axis,distance)
   const mid=start.clone().lerp(tip,.52);mid.y-=.29
   limb(start,mid,.096-level*.047,.05);limb(mid,tip,.054,.012)
   if(!software)limb(mid,tip.clone().add(new V(rand()-.5,.34,rand()-.5)),.035,.012)
   const count=software?8:15
   for(let j=0;j<count;j++){
    const a=6.28*rand(),b=2*rand()-1,l=Math.sqrt(1-b*b)
    const offset=new V(Math.sin(a)*l,b,Math.cos(a)*l)
    const p=tip.clone().addScaledVector(offset,.98*rand())
    const n=axis.clone().multiplyScalar(.6).addScaledVector(offset,.65).addScaledVector(up,.28+level*.74).normalize()
    const c=new T.Color(palettes[palette][Math.floor(rand()*4)]).multiplyScalar(.92+level*.67+rand()*.6)
    const w=(software?1.79:1.47)+.61*rand()
    card(p,w,w,rand()*pi,rand()*2.7-1.35,n,c)
   }
  }
  batch()
 }
 const trunks=new T.Mesh(mergeGeometries(wood),bark)
 trunks.castShadow=trunks.receiveShadow=true;root.add(trunks)
 // Shrubs at eye height and a layered autumn tree line beyond the track.
 for(const [x,y,z,w,h,d] of beds){
  for(let i=0;i<(software?5:8);i++){
   const a=i*2.4,r=rand()*.91
   const n=new V(Math.cos(a),1,Math.sin(a)).normalize()
   const c=new T.Color(i%2?0x739628:0x49822b).multiplyScalar(1.32)
   card(new V(x+r*w*n.x,y+h*.29,z+r*d*n.z),2.57*w,2.55*h,a,(rand()-.5)*2,n,c)
  }
 }
 batch()
 // Small flowers in three staggered heads per clump.
 const petals=[],basePetal=new T.IcosahedronGeometry(1,0)
 function bud(c,x,y,z,w,h,d){
  const g=basePetal.clone().scale(w,h,d).translate(x,y,z)
  const size=g.attributes.position.count
  const color=new T.Color(c),rgb=new Float32Array(size*3)
  for(let i=0;i<size;i++)color.toArray(rgb,i*3)
  g.setAttribute('color',new T.BufferAttribute(rgb,3))
  petals.push(g)
 }
 for(const [x,y,z,c] of flowers){
  for(let k=0;k<3;k++){
   const ox=x+Math.cos(k*2.1)*.105,oz=z+Math.sin(k*2.1)*.105,oy=y+rand()*.08
   bud(0x416723,ox,oy-.12,oz,.018,.16,.018)
   for(let j=0;j<6;j++){
    const t=j*pi/3
    bud(c,ox+Math.cos(t)*.047,oy+.014*Math.cos(t),oz+Math.sin(t)*.047,.052,.032,.052)
   }
   bud(0xffac0c,ox,oy+.026,oz,.041,.026,.041)
  }
 }
 const flowersMesh=new T.Mesh(mergeGeometries(petals),new T.MeshLambertMaterial({vertexColors:true}))
 flowersMesh.receiveShadow=true;root.add(flowersMesh)
 for(let j=0;j<8;j++){
  for(let i=0;i<46;i++){
   const a=(j+i/46)*pi/4,r=56+rand()*11
   const n=new V(Math.sin(a),.67,Math.cos(a)).normalize()
   const c=new T.Color([0xdb711b,0x796f22,0xa24518,0x55702a,0x47622c][i%5]).multiplyScalar(.46+rand()*.88)
   card(new V(Math.sin(a)*r,2+rand()*4,Math.cos(a)*r),9+rand()*10,9+rand()*10,-a,0,n,c)
  }
  batch(false)
 }
}

// Crossed, pre-lit profiles preserve the full trees' silhouettes at lower cost.
export function plantLite(group,trees,crowns){
 const rng=seeded()
 const sets=[[],[],[]]
 function canopy(x,y,z,angle,w,h,i){
  const g=new T.PlaneGeometry(w,h)
  g.rotateY(angle);g.translate(x,y,z);sets[i].push(g)
 }
 for(const [x,z,palette] of trees){
  for(let a=0;a<3;a++)canopy(x,4.5,z,x+a*pi/3,8.7,9,palette)
 }
 for(let j=0;j<76;j++){
  const t=2*pi*j/76
  canopy(58*Math.sin(t),1,58*Math.cos(t),t,18,14+rng()*9,j%3)
 }
 sets.forEach((planes,i)=>{
  const mesh=new T.Mesh(mergeGeometries(planes),new T.MeshBasicMaterial({map:crowns[i],side:T.DoubleSide,alphaTest:.39,toneMapped:false}))
  mesh.renderOrder=3;group.add(mesh)
 })
}
