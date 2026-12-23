import {cars} from './terrain.js'
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

const tau=Math.PI*2
// Dress existing cover without moving any of the lanes or changing sight lines.
export function campusDetails(buildings,trees,breeze){
 const root=new T.Group(),trim=[],flags=[]
 let seed=275
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const box=(color,x,y,z,w,h,d)=>{
  const g=new T.BoxGeometry(w,h,d).translate(x,y,z)
  const c=new T.Color(color),rgb=[]
  for(let i=0;i<24;i++)rgb.push(c.r,c.g,c.b)
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  trim.push(g)
 }
 // Bronze reveals, wood slats and drainage gaps along the raised beds.
 for(const a of [-1,1])for(const b of [-1,1]){
  for(const [x,z] of [[a*6,b*6],[a*10,b*8]]){
   for(const side of [-1,1]){
    for(let n=0;n<14;n++){
     const c=[0x9a5336,0xaa6042,0xbe7852,0x82452d][Math.floor(rand()*4)]
     const u=(n-6.5)*.18
     box(c,x+side*1.278,.474,z+u,.035,.535,.165)
     box(c,x+u,.474,z+side*1.278,.165,.535,.035)
    }
    for(const y of [.196,.752]){
     box(0x624334,x+side*1.273,y,z,.036,.042,2.565)
     box(0x624334,x,y,z+side*1.273,2.565,.042,.036)
    }
   }
  }
  for(const i of [-1,1]){
   const x=a*3.6+i*1.94
   box(0xb17845,x,.72,8*b,.062,1.05,.634)
   box(0x34424d,x,1.222,8*b,.106,.09,.656)
  }
 }
 // Recessed slatted soffits, window sills and hanging campus pennants.
 for(const [x,z,w,d,h] of buildings){
  const front=Math.abs(x)<Math.abs(z),side=front?-Math.sign(z):-Math.sign(x)
  const wide=w>10||d>10
  const at=(color,u,y,v,dx,dy,dz)=>{
   if(front)box(color,x+u,y,z+side*(d/2+v),dx,dy,dz)
   else box(color,x+side*(w/2+v),y,z+u,dz,dy,dx)
  }
  const run=wide?11:4.8
  for(let j=0;j<8;j++)at(0x996040,0,2.857,.38+.19*j,run-.12,.035,.17)
  for(let j of [-1,1]){
   at(0x68818c,j*run*.434,2.974,.86,.095,.206,1.56)
   for(let y=1.6;y<h;y+=3){
    if(j>0&&y>2)at(0xc7bcaa,0,y-.943,.153,(front?w:d)-.9,.065,.16)
   }
   if(wide){
    at(0x273947,j*7,h-.94,.622,1.23,.073,.33)
    const g=new T.PlaneGeometry(1.12,h*.45,8,24)
    g.rotateY(front?(side>0?0:Math.PI):side*Math.PI/2)
    g.translate(x+(front?j*7:side*(w/2+.617)),h*.775-1,z+(front?side*(d/2+.617):j*7))
    flags.push(g)
   }
  }
 }
 const mesh=new T.Mesh(mergeGeometries(trim),new T.MeshPhongMaterial({vertexColors:true,shininess:29,specular:0x393431}))
 mesh.receiveShadow=mesh.castShadow=true;root.add(mesh)
 for(const g of trim)g.dispose()
 const c=document.createElement('canvas');c.width=384;c.height=1536
 const ctx=c.getContext('2d')
 ctx.fillStyle='#06334d';ctx.fillRect(0,0,384,1536)
 for(const [x,w,col] of [[0,16,'#ffbd47'],[368,16,'#ffbd47'],[25,5,'#2da4ac'],[354,5,'#2da4ac']]){
  ctx.fillStyle=col;ctx.fillRect(x,0,w,1536)
 }
 ctx.save();ctx.translate(192,237)
 for(let j=0;j<8;j++){
  ctx.rotate(tau/8)
  ctx.fillStyle=j%2?'#d58a37':'#ffe2a1'
  ctx.beginPath();ctx.moveTo(-29,-13);ctx.lineTo(0,j%2?-82:-130);ctx.lineTo(29,-13);ctx.lineTo(0,3);ctx.fill()
 }
 ctx.restore();ctx.fillStyle='#fcead0';ctx.textAlign='center';ctx.font='900 150px sans-serif'
 for(let i=0;i<7;i++)ctx.fillText('BRISTOL'[i],192,520+149*i)
 const fabric=new T.CanvasTexture(c);fabric.colorSpace=T.SRGBColorSpace;fabric.anisotropy=4
 const m=new T.MeshLambertMaterial({map:fabric,side:T.DoubleSide})
 m.onBeforeCompile=s=>{
  s.uniforms.breeze=breeze
  s.vertexShader='uniform float breeze;varying float ripple;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   ripple=sin(uv.x*15.+uv.y*3.+breeze*1.2);
   float wave=sin(uv.y*7.+uv.x*2.+breeze*2.7);
   transformed+=normal*(1.-uv.y)*(.069+.035*ripple+.034*wave);
   transformed.y+=.018*wave*(1.-uv.y);
  `)
  s.fragmentShader='varying float ripple;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   diffuseColor.rgb*=1.+ripple*.12;
  `)
 }
 const banners=new T.Mesh(mergeGeometries(flags),m);banners.receiveShadow=true;root.add(banners)
 for(const g of flags)g.dispose()
 root.add(borders(rand,breeze),motorPool(cars))
 return root
}

// Tapered leaves and blue-violet flower spikes in a single batch. Bend the
// tips more than the stem, keeping every plant rooted in the flower bed.
function borders(rand,breeze){
 const positions=[],colors=[],weights=[]
 function vertex(x,y,z,c,shade,tip){
  positions.push(x,y,z);colors.push(c.r*shade,c.g*shade,c.b*shade);weights.push(tip)
 }
 const green=[0x445e18,0x7f922b,0x8eac2b,0x4f8235,0xa5af4c].map(c=>new T.Color(c))
 const petals=[0x7955ab,0xa689f4,0xeadbd9,0x9a71cf].map(c=>new T.Color(c))
 for(const a of [-1,1])for(const b of [-1,1]){
  for(const [cx,cz] of [[6*a,6*b],[10*a,8*b]]){
   for(let j=0;j<90;j++){
    const side=j%4,dx=side<2?1:-1,dz=side%2?1:-1,r=rand()
    const x=cx+dx*(side%3===0?1.06:r),z=cz+dz*(side%3===0?r:1.06)
    for(let k=0;k<6;k++){
     const angle=rand()*tau,h=.1+rand()*.268
     const c=green[Math.floor(rand()*green.length)],w=.017+.015*rand()
     const ux=Math.sin(angle),uz=Math.cos(angle),u=ux*.12,v=uz*.12
     const l=[x-uz*w+u*.45,1.24+h*.68,z+ux*w+v*.45]
     const p=[x+uz*w+u*.45,1.24+h*.68,z-ux*w+v*.45]
     vertex(x,1.23,z,c,.39,0);vertex(...l,c,.83,.5);vertex(...p,c,.71,.5)
     vertex(...l,c,.83,.5);vertex(x+u,1.24+h,z+v,c,1.26,1);vertex(...p,c,.71,.5)
    }
    if(j%5!==2)continue
    const top=1.53+rand()*.234,curve=.048*(rand()-.5)
    const c=petals[Math.floor(rand()*4)]
    vertex(x-.012,1.22,z,green[0],.54,0);vertex(x+curve,top,z,green[1],1,1);vertex(x+.012,1.22,z+.01,green[0],.59,0)
    for(let n=0;n<11;n++){
     const angle=n*2.4,w=.037-.0018*n,y=top-.16+n*.016
     const u=Math.sin(angle)*w,v=Math.cos(angle)*w
     vertex(x+curve,y-.014,z,c,.72,.82);vertex(x+curve+u-v*.51,y+.014,z+v+u*.51,c,1.36,.92);vertex(x+curve+u+v*.51,y+.024,z+v-u*.51,c,1.68,1)
    }
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setAttribute('tip',new T.Float32BufferAttribute(weights,1))
 const normals=new Float32Array(positions.length)
 for(let i=1;i<normals.length;i+=3)normals[i]=1
 g.setAttribute('normal',new T.BufferAttribute(normals,3))
 const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=s=>{
  s.uniforms.breeze=breeze
  s.vertexShader='uniform float breeze;attribute float tip;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   transformed.x+=tip*.027*sin(position.z*1.5+position.x*2.1+breeze*2.76);
  `)
  s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal*=gl_FrontFacing?1.:-1.;')
 }
 const o=new T.Mesh(g,m);o.receiveShadow=true
 return o
}

// Printed fleet plates and polished headlamp clusters share a single atlas.
function motorPool(cars){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=1024
 const p=canvas.getContext('2d'),patches=[]
 function panel(x,y,z,side,w,h,top,size){
  const g=new T.PlaneGeometry(w,h)
  g.rotateY(side*Math.PI/2);g.translate(x,y,z)
  const uv=g.getAttribute('uv')
  for(let j=0;j<uv.count;j++){
   uv.setY(j,1-(top+2+(size-4)*(1-uv.getY(j)))/1024)
  }
  patches.push(g)
 }
 const sky=p.createLinearGradient(0,0,0,190)
 sky.addColorStop(0,'#070e1b');sky.addColorStop(.47,'#48688b');sky.addColorStop(.7,'#162332');sky.addColorStop(1,'#8097af')
 p.fillStyle=sky;p.fillRect(0,0,512,190)
 p.fillStyle='#daf6ff';p.fillRect(12,9,488,15)
 for(let i=0;i<3;i++){
  const x=88+i*168
  const lens=p.createRadialGradient(x,106,8,x,106,73)
  for(const [s,col] of [[0,'#ffffff'],[.43,'#b9ebff'],[.58,'#203955'],[.8,'#051324'],[.9,'#acc2cf'],[1,'#18293a']])lens.addColorStop(s,col)
  p.fillStyle=lens;p.beginPath();p.arc(x,105,73,0,tau);p.fill()
 }
 p.textAlign='center'
 cars.forEach(({x,z},i)=>{
  const y=208+134*i
  p.fillStyle='#192838';p.fillRect(0,y,512,134)
  p.fillStyle='#e8e9dc';p.fillRect(10,y+10,492,114)
  p.fillStyle='#187479';p.fillRect(10,y+10,492,25)
  p.fillStyle='#182a41';p.font='900 88px monospace'
  p.fillText('CT • 10'+i,256,y+111)
  p.fillStyle='#fff';p.font='900 21px sans-serif'
  p.fillText('B R I S T O L',256,y+30)
  for(const j of [-1,1]){
   panel(x-2.049,.81,z+j*.654,-1,.298,.169,0,190)
   panel(x+(j<0?-2.068:2.038),j<0?.649:.749,z,j,.477,.146,y,134)
  }
 })
 const texture=new T.CanvasTexture(canvas)
 texture.anisotropy=4;texture.colorSpace=T.SRGBColorSpace
 const m=new T.MeshPhongMaterial({map:texture,specular:0x536370,shininess:69,emissiveMap:texture,emissive:0x98958e})
 const mesh=new T.Mesh(mergeGeometries(patches),m)
 for(const g of patches)g.dispose()
 return mesh
}
