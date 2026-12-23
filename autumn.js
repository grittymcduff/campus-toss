import * as T from 'three'

const tau=Math.PI*2
// Replace the low resolution map decal with a separate brass and blue
// stone inlay. Its scale and orientation match the painted compass.
function compass(tex){
 const c=document.createElement('canvas');c.width=c.height=1024
 const p=c.getContext('2d')
 p.translate(512,512)
 const disk=(r,col)=>{
  p.fillStyle=col;p.beginPath();p.arc(0,0,r,0,tau);p.fill()
 }
 const brass=p.createLinearGradient(-410,-300,410,300)
 for(const [t,k] of [[0,'#af7234'],[.25,'#fff1ad'],[.38,'#efc16c'],[.6,'#a76b32'],[.83,'#ffe6a2'],[1,'#935521']])brass.addColorStop(t,k)
 for(const [r,k] of [[512,'#674125'],[505,brass],[491,'#172c37'],[483,'#d2bc99'],[458,'#744831'],[452,brass],[447,'#153240'],[381,brass],[375,'#193e4e'],[358,'#d6b274'],[355,'#245767']])disk(r,k)
 for(let i=0;i<144;i++){
  p.rotate(tau/144)
  p.fillStyle=brass
  if(i%36>2&&i%36<34)p.fillRect(-1.6,386,3.2,i%3?18:34)
  if(i%6===0){p.fillStyle='#85633e';p.fillRect(-1,458,2,25)}
 }
 p.textAlign='center';p.textBaseline='middle';p.font='bold 54px Georgia,serif'
 for(const key of 'NESW'){
  p.fillStyle='#ffe3a7';p.fillText(key,0,-411);p.rotate(tau/4)
 }
 for(let i=0;i<16;i++){
  p.rotate(tau/16)
  const r=i%2?195:i%4?279:350,w=i%2?39:66
  for(const side of [-1,1]){
   p.fillStyle=side>0?'#ffe9ae':brass
   p.strokeStyle='#594431';p.lineWidth=2.2
   p.beginPath();p.moveTo(0,0);p.lineTo(w*side,-84);p.lineTo(0,-r);p.closePath();p.fill();p.stroke()
  }
 }
 disk(67,'#132734');disk(57,brass);disk(40,'#205266');disk(22,brass)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 const m=new T.MeshPhongMaterial({map,shininess:33,specular:0xa49579,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
 m.onBeforeCompile=s=>{
  s.uniforms.patina={value:tex.stone}
  s.fragmentShader='uniform sampler2D patina;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   diffuseColor.rgb*=.71+texture2D(patina, vMapUv*3.).g*1.59;
  `)
 }
 const o=new T.Mesh(new T.CircleGeometry(2.36,128),m)
 o.rotation.x=-Math.PI*.5;o.position.y=.007;o.receiveShadow=true
 return o
}

function triangles(parent,material){
 const xyz=[],rgb=[],weight=[]
 function vertex(x,y,z,c,v,bend){
  xyz.push(x,y,z);rgb.push(c.r*v,c.g*v,c.b*v);weight.push(bend)
 }
 function finish(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  g.setAttribute('bend',new T.Float32BufferAttribute(weight,1))
  const normal=new Float32Array(xyz.length)
  for(let i=1;i<normal.length;i+=3)normal[i]=1
  g.setAttribute('normal',new T.BufferAttribute(normal,3))
  const mesh=new T.Mesh(g,material);mesh.receiveShadow=true
  mesh.frustumCulled=false
  parent.add(mesh)
 }
 return {vertex,finish}
}

export function autumn(tex,lawn,trees,software,breeze){
 const g=new T.Group()
 g.add(compass(tex))
 let seed=186
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const lawnPixels=lawn.image.getContext('2d').getImageData(0,0,2048,2048).data
 const turf=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 turf.onBeforeCompile=s=>{
  s.uniforms.breeze=breeze
  s.vertexShader='uniform float breeze;attribute float bend;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float gust=sin(position.x*2.7+position.z*1.6+breeze*2.3);
   transformed.x+=bend*(.012+.025*gust);
  `)
  s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   normal*=gl_FrontFacing?1.0:-1.0;
  `)
 }
 const blades=triangles(g,turf)
 const greens=[0x709025,0x779937,0x59792e,0x99a733,0x425b1a].map(c=>new T.Color(c))
 // Use the game's grass mask to keep turf out of paths, paving and roads.
 for(let j=0;j<(software?16000:92000);j++){
  const x=rand()*56-28,z=rand()*54-27
  const k=(Math.floor((x+48)*2048/96)+2048*Math.floor((z+48)*2048/96))*4
  if(lawnPixels[k+1]-Math.max(lawnPixels[k],lawnPixels[k+2])<28)continue
  const h=.035+rand()*.077
  for(let u=0;u<3;u++){
   const a=rand()*tau,w=.007+rand()*.009,dx=w*Math.cos(a),dz=w*Math.sin(a)
   const c=greens[Math.floor(rand()*greens.length)]
   blades.vertex(x-dx,.003,z-dz,c,.4,0)
   blades.vertex(x+dx,.003,z+dz,c,.55,0)
   blades.vertex(x+dz*2,h*(1-.13*u),z-dx*3,c,1.48,1)
  }
 }
 blades.finish()
 const fallen=triangles(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 const colors=[0xc16d16,0xeaa427,0x98441c,0xefa434,0x8c3c16].map(c=>new T.Color(c))
 const leaf=(batch,x,y,z,r,a,c,bend)=>{
  const corners=[[-.18,-.45],[-.78,-.37],[-.55,-.1],[-1,.45],[-.37,.31],[0,1.25],[.35,.31],[1,.45],[.55,-.1],[.78,-.37],[.19,-.45],[0,-.91]]
  const edge=i=>{
   const [u,v]=corners[i%corners.length]
   batch.vertex(x+r*(Math.cos(a)*u+Math.sin(a)*v),y+.011*Math.abs(u),z+r*(Math.cos(a)*v-Math.sin(a)*u),c,.94,bend)
  }
  for(let i=0;i<corners.length;i++){
   batch.vertex(x,y+.006,z,c,i<5?1.45:.73,bend);edge(i);edge(i+1)
  }
 }
 const flutter=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 flutter.onBeforeCompile=s=>{
  s.uniforms.breeze=breeze
  s.vertexShader='uniform float breeze;attribute float bend;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float phase=breeze*.72+bend;
   float drop=mod(breeze*.46+bend,4.6);
   transformed.x+=sin(phase*1.48)*.65+drop*.51;
   transformed.z+=cos(phase)*.78;
   transformed.y+=4.6-drop+.08*sin(phase*4.)+.48*(sin(phase*5.+position.x*1.8)-sin(phase*5.+position.x*1.75))*.2;
  `)
 }
 const airborne=triangles(g,flutter)
 for(const [x,z] of trees){
  for(let j=0;j<98;j++){
   const a=rand()*tau,dist=1.57+rand()**1.5*4.4
   const u=x+dist*Math.cos(a),v=z+dist*Math.sin(a)
   if(u*u+v*v<5.65)continue
   const size=.029+rand()*.052,c=colors[Math.floor(rand()*colors.length)]
   leaf(fallen,u,.012,v,size,a,c,0)
   if(j<3)leaf(airborne,u,.06,v,size,a,c,rand()*46)
  }
 }
 fallen.finish();airborne.finish()
 return g
}
