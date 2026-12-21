import {rooftop,deck} from "./roofs.js"
// One shared ground atlas. Coordinates use the same metres and axes as player movement.
export function quad(c,random){
 c.scale(2048/96,2048/96);c.translate(48,48)
 const rect=(color,x,z,w,d)=>{c.fillStyle=color;c.fillRect(x-w/2,z-d/2,w,d)}
 function circle(color,x,z,r){
  c.fillStyle=color;c.beginPath();c.arc(x,z,r,0,Math.PI*2);c.fill()
 }
 const both=[-1,1],stone='#e5d7c3',road='#526078'
 for(let x=-48;x<48;x+=2)rect(x%4?'#88bf42':'#95c94c',x+1,0,2,96)
 for(let i=0;i<80000;i++)rect(i%2?'#ffec8070':'#34592442',95*random()-47.5,84*random()-42,.035,.04+.13*random())
 // Twin looping running lanes link the broadcast halls and outer gardens.
 for(const [radius,color] of [[6,'#fff3db'],[5.85,'#bd624d'],[4.65,'#f6ddbe'],[4.57,'#c16a51'],[3.38,'#fff2cd'],[3.22,'#87ba42']]){
  c.fillStyle=color;c.beginPath();c.roundRect(-30-radius,-28-radius,60+radius*2,56+radius*2,radius+3);c.fill()
 }
 for(const s of both){
  rect(stone,0,s*34,3.12,16)
  rect(stone,s*34,0,3.12,60)
  rect(stone,s*43,0,10,3.12)
 }
 // A continuous tiled walk and two marked loading bays.
 for(const s of both){
  for(const [w,color] of [[4.9,'#aab0a9'],[4.52,'#ddd5c7']]){
   rect(color,0,s*38.4,91,w);rect(color,s*43.3,0,w,77)
  }
  for(let k=-42;k<=42;k+=2)rect('#beb8b2',k,s*38.4,.05,4.52)
  rect('#465b73',s*43.4,0,6.4,32)
  for(const j of both){
   c.save();c.translate(s*43.4,j*2.6);if(j>0)c.rotate(Math.PI)
   c.fillStyle='#f9e8b1';c.font='900 .86px sans-serif';c.textAlign='center';c.fillText(s>0?'BAY 01':'BAY 02',0,0);c.restore()
   rect('#ffd160',s*43.4,j*10,5.6,.12)
   rect('#ffd160',s*43.4,j*4,5.6,.12)
   for(let m=0;m<10;m++){
    c.save();c.translate(s*43.4-2.36+m*.51,j*15.16);c.rotate(.44)
    rect('#ffc13d',0,0,.24,1.12);c.restore()
   }
  }
 }
 // Slab seams and a band of warm brick against the grass.
 for(const k of [0,-12,12]){
  for(const [w,color] of [[3.42,'#527040'],[3.36,'#bc7654'],[3.05,'#fff2da'],[2.94,stone]]){
   rect(color,k,0,w,84);rect(color,0,k,95,w)
  }
  for(let i=-28;i<=28;i+=2){
   rect('#ac9e91',k,i,2.94,.035);rect('#ac9e91',i,k,.035,2.94)
   rect('#fff4db',k,i+.041,2.94,.04);rect('#fff4db',i+.041,k,.04,2.94)
  }
 }
 for(let s of both){
  for(let j of both){
   let x=12*s,z=12*j
   rect('#cc8660',x,z,3.35,3.35);rect('#fff2db',x,z,3.08,3.08);rect(stone,x,z,2.96,2.96)
  }
  rect('#f0dbb3',0,s*19,95,6.4);rect(road,0,s*19,95,6)
  for(let j of both){
   rect('#fac565',0,s*19+.1*j,95,.09)
   rect('#f2eddb',0,s*19+2.65*j,95,.07)
   rect(road,j*12,s*19,3.6,6)
   for(let i=-2;i<=2;i++)rect('#fff4df',j*12,s*19+i*1.01,2.9,.5)
  }
 }
 rect(road,26.2,0,6.8,32)
 for(let i=-5;i<=5;i++)rect('#fff1c4',25.5,3*i,5.3,.1)
 for(let [r,col] of [[6.75,stone],[6.58,road],[4.38,'#ffd672'],[4.28,road],[4.15,stone],[3.76,'#639c3a']])circle(col,0,20,r)
 // Rotated central plaza with compass inlay.
 c.save();c.rotate(Math.PI/4)
 for(const [s,col] of [[5.3,'#b87250'],[5,'#ffebc8'],[4.85,'#d9b496']])rect(col,0,0,s,s)
 for(let [r,col] of [[2.34,'#fff0d0'],[2.18,'#265068'],[1.81,'#f6db9e'],[1.73,'#287b88']])circle(col,0,0,r)
 for(let i=0;i<8;i++){
  c.rotate(Math.PI/4)
  for(let s of both){
   c.fillStyle=s>0?'#fffadd':'#e9ac40';c.beginPath();c.moveTo(0,0);c.lineTo(.27*s,.36);c.lineTo(0,i%2?1.12:1.68);c.fill()
  }
 }
 circle('#153450',0,0,.34);circle('#ffe5a6',0,0,.21)
 c.restore()
 for(let i=0;i<80000;i++)rect(i%2?'#fff4d124':'#40262119',95*random()-47.5,84*random()-42,.035+.056*random(),.041)
 for(let i=0;i<900;i++){
  const x=(i%2?1:-1)*(2+random()*9),z=(i%3?1:-1)*(1+random()*10)
  if(Math.abs(x-6)+Math.abs(z-6)<5||Math.abs(x+6)+Math.abs(z+6)<5){
   c.save();c.translate(x,z);c.rotate(random()*6)
   rect(i%2?'#eb9729':'#ffc64d',0,0,.14,.063);c.restore()
  }
 }
}
export function paintShadows(c,blocks,soft){
 c.save();c.scale(2048/96,2048/96);c.translate(48,48)
 for(const [x,z,w,d,h,base] of blocks){
  if(base)continue
  if(h>=3.3&&w<.6&&w>.3){
   const shade=c.createRadialGradient(x,z,0,x,z,2.9)
   shade.addColorStop(0,'#1a294885');shade.addColorStop(1,'#21405200')
   c.fillStyle=shade;c.fillRect(x-3,z-3,6,6)
  }
  c.shadowBlur=soft?12:7;c.shadowColor='#142745a0'
  c.fillStyle='#182e4880';c.fillRect(x-w/2,z-d/2,w,d)
  c.shadowBlur=0
  if(!soft)continue
  c.shadowBlur=0
  const u=h*.49,v=h*.37
  c.fillStyle='#1b2a515e';c.beginPath()
  for(const [a,b] of [[-u,-v],[w-u,-v],[w,0],[w,d],[0,d],[-u,d-v]])c.lineTo(x-w/2+a,z-d/2+b)
  c.fill()
  if(h>=3.3&&w<.6&&w>.3){
   c.beginPath()
   for(let n=0;n<10;n++){
    let t=n*Math.PI/5,X=x-2.15+1.64*Math.cos(t),Z=z-1.62+1.45*Math.sin(t)
    c.moveTo(X+1.28,Z);c.arc(X,Z,1.28,0,Math.PI*2)
   }
   c.fill()
  }
 }
 c.restore()
}
// Equirectangular sky with feathered, sunlit cumulus clouds.
export function atmosphere(c,random){
 const sky=c.createLinearGradient(0,0,0,530)
 for(const [s,color] of [[0,'#1554c7'],[.65,'#3696fa'],[.89,'#79caff'],[1,'#fff3d6']])sky.addColorStop(s,color)
 c.fillStyle=sky;c.fillRect(0,0,2048,1024)
 for(let i=0;i<23;i++){
  let x=85+random()*1850,y=295+random()*190,size=12+random()*28
  for(let j=0;j<35;j++){
   let dx=random()*2-1,r=size*(.21+random()*.45),X=x+dx*size*1.35,Y=y-random()*size*.72*(1-dx*dx)
   const g=c.createRadialGradient(X,Y,0,X,Y,r)
   g.addColorStop(0,'#fffefda0');g.addColorStop(.7,'#ffffff53');g.addColorStop(1,'#ffffff00')
   c.fillStyle=g;c.fillRect(X-r,Y-r,r*2,r*2)
  }
 }
}
export const wings=['BRISTOL CAMPUS','BROADCAST CENTER','CREATIVE LAB','SPORTS STUDIO','STUDIO A','STUDIO B','STUDIO C','STUDIO D','EAST HALL','WEST HALL']
export const accents=['#09b8b3','#ed7041','#8672d8','#258bd5','#009c97','#df6041','#7061c9','#1576b8','#00b7bc','#f67734']
export function directory(c){
 c.textAlign='center';c.textBaseline='middle'
 wings.forEach((name,i)=>{
  const y=i*128
  c.fillStyle='#122e4c';c.fillRect(0,y,1024,128)
  c.fillStyle=accents[i];c.fillRect(0,y,120,128);c.fillRect(0,y+118,1024,10)
  c.fillStyle='#ffffff'
  c.font='900 italic 74px sans-serif';c.fillText(i<4?'0'+(i+1):i>7?name[0]:name.slice(-1),60,y+62,102)
  c.font='900 italic 88px sans-serif';c.fillText(name,570,y+63,848)
 })
}

// Walk-through broadcast halls, with one wide entrance on each elevation.
// The sixth collider value is a lower bound for overhead structures.
export const halfWidth=47.5,halfDepth=42
export function perimeter(B,blocks,label,tree,O,R=B){
 // A cap replaces the upper part of the base. Keep one collision volume
 // and exactly one visible surface at the finished height.
 function solid(color,x,z,w,d,h,base=0,cap=0,finish,lip=0){
  blocks.push([x,z,w,d,h,base])
  R(color,x,(base+h-cap)/2,z,w,h-base-cap,d)
  if(cap)B(finish,x,h-cap/2,z,w+lip,cap,d+lip)
 }
 for(const i of [-1,1]){
  const x=i*34,accent=i>0?0x00bec1:0xff7d38,navy=0x173451
  const name=i>0?8:9
  // Colored guide lines meet in the center of each hall.
  B(0x70849b,x,.012,0,10,.024,18)
  B(0x304865,x,.03,0,3.42,.012,18)
  B(0x304865,x,.04,0,10,.012,3.42)
  solid(0x263951,x,0,10.9,18.9,deck,4.55,.208,0xfff2dc,.02)
  rooftop(B,blocks,x,accent)
  for(const j of [-1,1]){
   B(accent,x+j*1.63,.06,0,.09,.015,18)
   B(accent,x,.06,j*1.63,10,.015,.09)
   for(const k of [-1,1]){
    // Short and long wall segments leave a 3.6 m opening.
    const X=x+j*5,Z=k*5.4
    solid(0xd7dfde,X,Z,.48,7.2,4.55)
    solid(0xe4e9e6,x+j*3.4,k*9,3.2,.48,4.55)
    B(0x24607b,X+j*.25,2.34,Z,.06,2.04,6.8)
    B(0x173852,X+j*.27,2.94,Z,.06,.085,6.8)
    for(let n=-1;n<=1;n++)B(navy,X+j*.28,2.32,Z+n*1.7,.06,2.06,.085)
    B(0x34546b,X-j*.25,1,Z,.045,2,7.19)
    B(accent,X-j*.28,2,Z,.05,.15,7.19)
    B(accent,X,1.65,k*1.88,.64,3.3,.16)
    B(accent,x+j*1.88,1.65,k*9,.16,3.3,.64)
    solid(navy,x+j*4.8,k*8.91,.92,.92,4.54)
    B(0xfff7c1,x+j*2.6,4.49,k*4,.32,.11,5.8)
   }
   solid(navy,x+j*5,0,.5,3.6,4.55,3.3)
   solid(navy,x,j*9,3.6,.5,4.55,3.3)
   solid(navy,x+j*5.28,0,.12,6.7,4.55,3.33)
   solid(navy,x,j*9.28,6.7,.12,4.55,3.33)
   label(name,x+j*5.36,3.94,0,6.54,1.07,j*Math.PI/2)
   label(name,x,3.94,j*9.36,6.54,1.07,j<0?Math.PI:0)
   B(accent,x+j*5.38,3.32,0,.46,.12,6.85)
   B(accent,x,3.32,j*9.38,6.85,.12,.46)
   // Two edit desks and staggered full-height equipment racks flank the lanes.
   solid(navy,x+j*2.92,j*3.6,2.74,1.23,1.37,0,.12,0xf3d6a6,.025)
   B(accent,x+j*2.92,.94,j*3.6,2.76,.12,1.25)
   solid(0x1b2c41,x-j*3,j*5.7,1.67,1.47,2.78)
   for(let q=0;q<5;q++){
    B(0x405974,x-j*3,.4+q*.48,j*5.7,1.69,.32,1.45)
    B(accent,x-j*2.52,.4+q*.48,j*5.7,.43,.08,1.49)
   }
   // Outer lanes have alternating tall and crouch-height islands.
   const z=j*30
   for(const [u,v,w,d,h] of [[8,31,5,1.1,1.3],[23,28,1.25,5,2.55],[32,33,5,1.2,1.3],[38,23,1.3,4,1.31],[32,15,3.6,1.1,1.35]]){
    solid(h>2?navy:0xac6145,i*u,j*v,w,d,h,0,.16,h>2?accent:0xffedd2,.09)
   }
   tree(i*16,z,1+(i===j?1:0));blocks.push([i*16,z,.55,.55,3.45])
   tree(i*28,j*25,i===j?0:1);blocks.push([i*28,j*25,.55,.55,3.45])
   // Covered team benches at the ends of the track.
   solid(navy,i*27,j*35,4.8,.42,2.55)
   solid(accent,i*27,j*34.4,5,1.82,2.65,2.47)
   B(0xf7c580,i*27,.52,j*34.6,4.75,.17,.64)
   blocks.push([i*27,j*34.6,4.75,.64,.6])
  }
 }
 // Outer walk and service bays. Recessed handles and metal edges distinguish
 // equipment cases from the old brick walls in the central lanes.
 function flightCase(x,z,w,d,h,c){
  solid(0x193245,x,z,w,d,h)
  B(c,x,.53*h,z,w+.02,.71*h,d+.02)
  for(const t of [-1,1]){
   B(0xc3d3da,x,h*.5+t*h*.39,z,w+.045,.068,d+.045)
   B(0x122739,x,.59*h,z+t*(d*.5+.021),.52,.23,.045)
   B(0xdfe7dc,x,.61*h,z+t*(d*.5+.055),.37,.056,.04)
   for(const k of [-1,1])B(0x9aafbe,x+t*(w/2-.04),(h-.03)/2,z+k*(d/2-.04),.103,h-.03,.103)
  }
 }
 for(const i of [-1,1]){
  const color=i>0?0x058c93:0xba5930
  for(const j of [-1,1]){
   flightCase(i*42.8,j*7,1.86,2.2,1.27,color)
   flightCase(i*44.6,j*13,1.38,2.22,2.15,0x355870)
   flightCase(i*32,j*38.4,2.75,1.24,1.29,color)
   // Stepped, planted boundary at the two entrance forecourts.
   const x=i*16,z=j*38.7
   solid(0xad573a,x,z,5,1.54,1.04,0,.16,0xffe4bf,.12)
   B(0x3c883a,x,1.13,z,4.78,.35,1.31)
   blocks.push([x,z,4.78,1.31,1.31,1.04])
   for(let q=-3;q<=3;q++){
    O(q%2?0x6da933:0x519d3b,x+q*.65,1.2,z,.53,.36,.67,0)
    O(q%2?0xffda3d:0xff5261,x+q*.65,1.43,z-.38*j,.22,.16,.24,0)
   }
   B(0x774232,x,.16,z,5.03,.19,1.57)
   for(let y of [.37,.61,.85])B(0xde986e,x,y,z,5.02,.023,1.56)
   tree(i*40,j*34,1+(i===j?1:0))
   blocks.push([i*40,j*34,.57,.57,3.45])
   // Accent panels, inset cladding and waist-high stone skirting.
   for(const n of [-1,1]){
    const X=i*34+n*3.35,Z=j*9.27
    B(0x405775,X,.44,Z,2.98,.88,.085)
    for(let y of [1.12,2.92])B(0xb8c1bf,X,y,Z,2.88,.05,.065)
    if(n===-i)continue
    B(color,X,2.02,Z,1.65,1.39,.092)
    B(0xe6f9ed,X,2.03,Z+j*.055,1.01,.14,.025)
    for(const d of [-1,1])B(0xe6f9ed,X-n*.39,2.03+d*.15,Z+j*.056,.135,.53,.026).rotation.z=-n*d*.78
   }
  }
 }
}
