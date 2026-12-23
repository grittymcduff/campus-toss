import * as T from 'three'
import {rounded} from './landscape.js'

// First-person detail only. Bake small repeated features into one texture per
// surface, and reuse each model until the end of the round.
const pi=Math.PI
function part(parent,geo,color,x=0,y=0,z=0,props={}){
 const m=new T.Mesh(geo,new T.MeshPhongMaterial({color,specular:0x464244,shininess:32,...props}))
 m.position.set(x,y,z);parent.add(m);return m
}
function shell(p,c,x,y,z,w,h,d,r,props){
 return part(p,rounded(w,h,d,r,5),c,x,y,z,props)
}
function decal(parent,map,x,y,z,w,h,lit=false){
 const mat=lit?new T.MeshBasicMaterial({map}):new T.MeshPhongMaterial({map,shininess:23,specular:0x282733})
 const m=new T.Mesh(new T.PlaneGeometry(w,h),mat)
 m.position.set(x,y,z);parent.add(m);return m
}

function notebook(g,painted){
 const metal={specular:0xafbfc5,shininess:66}
 shell(g,0xb6c8d7,0,0,0,.55,.022,.36,.011,metal)
 shell(g,0x344257,0,-.007,0,.548,.005,.358,.002)
 shell(g,0x8693a4,0,.011,.105,.155,.002,.092,.001)
 shell(g,0xb2c0ce,0,.012,.105,.151,.002,.088,.001,metal)
 const lid=new T.Group()
 lid.position.set(0,.012,-.17);lid.rotation.x=-.22;g.add(lid)
 shell(lid,0xaabbc8,0,.17,0,.55,.34,.019,.009,metal)
 shell(lid,0x12192a,0,.17,.006,.546,.336,.012,.006)
 part(lid,new T.SphereGeometry(.003,10,6),0x254561,0,.329,.012)
 part(lid,new T.CylinderGeometry(.014,.014,.46,18),0x2e3842).rotation.z=pi/2
 // A simple test card doubles as the campus broadcast station's wallpaper.
 const card=painted(896,512,c=>{
  const gradient=c.createLinearGradient(24,474,860,62)
  gradient.addColorStop(0,'#092043');gradient.addColorStop(.66,'#156183');gradient.addColorStop(1,'#269eab')
  c.fillStyle=gradient;c.fillRect(0,0,896,512)
  for(let k=0;k<17;k++){
   c.strokeStyle='#78e5ff42';c.lineWidth=2;c.beginPath()
   c.arc(853,428,90+k*30,0,pi*2);c.stroke()
  }
  c.fillStyle='#ffcc45';c.fillRect(58,186,9,136)
  c.fillStyle='#fff';c.font='900 italic 92px sans-serif'
  c.fillText('BRISTOL',97,261)
  c.font='bold 30px sans-serif';c.fillText('CAMPUS   /   STUDIO  01',101,311)
  const bars=['#e9f0ee','#ffd757','#31efef','#4bd368','#f066ba','#ed3e53','#3964df']
  for(let i=0;i<bars.length;i++){c.fillStyle=bars[i];c.fillRect(60+i*40,433,40,14)}
  c.font='bold 22px monospace';c.fillStyle='white';c.fillText('HD  1080p',704,448)
  c.fillStyle='#ffffff12';c.beginPath();c.moveTo(0,0);c.lineTo(600,0);c.lineTo(0,420);c.fill()
 })
 decal(lid,card,0,.17,.0125,.516,.295,true)
 const keys=painted(1024,384,c=>{
  c.fillStyle='#36404c';c.fillRect(0,0,1024,384)
  c.textAlign='center';c.font='bold 21px monospace'
  const rows=['1234567890-=','QWERTYUIOP[]','ASDFGHJKL;\'','ZXCVBNM,./','']
  for(let r=0;r<5;r++){
   const row=rows[r]
   let x=5
   const key=(width,text)=>{
    c.fillStyle='#0f1822';c.beginPath();c.roundRect(x,7+r*75,width-6,69,8);c.fill()
    c.fillStyle='#243042';c.beginPath();c.roundRect(x+2,9+r*75,width-10,62,6);c.fill()
    c.fillStyle='#d8e5f1';c.fillText(text,x+width/2-4,46+r*75)
    x+=width
   }
   if(r===4){
    for(const k of ['fn','ctrl','alt'])key(83,k)
    key(430,'');for(const k of ['alt','◀','▲','▶'])key(84,k)
   }else{
    key(63+14*r,['~','tab','caps','shift'][r])
    for(const k of row)key(70,k)
    key(1019-x,['del','\\','enter','shift'][r])
   }
  }
 })
 decal(g,keys,0,.0116,-.054,.484,.184).rotation.x=-pi/2
 for(const x of [-1,1])shell(g,0x223040,x*.274,-.001,-.11,.004,.007,.041,.002)
}

function mouse(g){
 // Raise the hump under the palm and narrow the shell at the thumb.
 const skin=new T.SphereGeometry(1,64,36)
 const p=skin.attributes.position
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  p.setXYZ(i,.109*x*(.96+.084*z-.065*Math.cos(z*5.)),.006+.086*Math.max(-.35,y)*(1.+z*.32),z*.17)
 }
 skin.computeVertexNormals()
 const top=part(g,skin,0xe6e9e9,0,0,0,{shininess:52})
 top.material.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 shellPt;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nshellPt=position;')
  s.fragmentShader='varying vec3 shellPt;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float split=min(abs(shellPt.x)+max(0.,shellPt.z-.006),abs(shellPt.z-.006));
   vec3 seam=vec3(.033,.046,.058);
   diffuseColor.rgb=mix(seam,diffuseColor.rgb,smoothstep(.0008,.0022,split));
   if(shellPt.y<.002)diffuseColor.rgb=seam;
   if(abs(shellPt.y-.001)<.002)diffuseColor.rgb=vec3(.0,.62,.63);
  `)
 }
 const axle=part(g,new T.CylinderGeometry(.027,.027,.024,36),0x293445,0,.068,-.056)
 axle.rotation.z=pi/2
 part(g,new T.CylinderGeometry(.0276,.0276,.005,36),0x17b3c0,0,.068,-.056).rotation.z=pi/2
 for(const i of [-1,1])shell(g,0x304155,-.099,.01,i*.025,.009,.014,.043,.004)
}

function bat(g,painted){
 const grip=painted(128,512,c=>{
  c.fillStyle='#122b43';c.fillRect(0,0,128,512)
  for(let y=-80;y<540;y+=44){
   c.save();c.translate(0,y);c.transform(1,.34,0,1,0,0)
   for(const [offset,col] of [[0,'#041329'],[4,'#347085'],[9,'#128b92']]){
    c.fillStyle=col;c.fillRect(0,offset,128,offset===9?21:4)
   }
   c.restore()
  }
 })
 part(g,new T.CylinderGeometry(.038,.035,.425,32),0xffffff,0,-.04,0,{map:grip})
 part(g,new T.CylinderGeometry(.042,.04,.024,32),0x17283b,0,-.25,0)
 const wood=painted(512,1024,(c,rand)=>{
  c.fillStyle='#edc38b';c.fillRect(0,0,512,1024)
  for(let i=0;i<840;i++){
   const x=rand()*512
   c.strokeStyle=i%2?'#7a371322':'#ffeedb57';c.lineWidth=.25+rand()*2.8
   c.beginPath();c.moveTo(x,-12);c.bezierCurveTo(x+7,421,x-16,577,x+rand()*10,1030);c.stroke()
  }
 })
 part(g,rounded(.18,.544,.079,.017,7),0xffffff,0,.371,0,{map:wood,shininess:16})
 const badge=painted(320,512,c=>{
  c.fillStyle='#082439';c.fillRect(0,0,320,512)
  for(const [i,color] of ['#ff8241','#f7cb55','#eef4ea','#14acac','#0c7783'].entries()){
   c.fillStyle=color;c.beginPath();c.moveTo(0,36*i);c.lineTo(160,50+36*i);c.lineTo(320,36*i)
   c.lineTo(320,38+36*i);c.lineTo(160,88+36*i);c.lineTo(0,38+36*i);c.fill()
  }
  c.fillStyle='#fafff6';c.textAlign='center';c.font='900 italic 123px sans-serif';c.fillText('CT',157,356)
  c.fillStyle='#ffcc45';c.font='bold 34px sans-serif';c.fillText('VARSITY',160,419)
  c.fillStyle='#13aaa6';c.fillRect(0,482,320,30)
 })
 decal(g,badge,0,.486,.0401,.141,.239)
 for(const [i,color] of [0xf77944,0x17324a,0x139c9c].entries())shell(g,color,0,.318-i*.015,0,.182,.014,.082,.006)
}

export function closeProp(k,painted){
 const g=new T.Group()
 if(k===1)notebook(g,painted)
 if(k===2)mouse(g)
 if(k===3)bat(g,painted)
 return g
}
