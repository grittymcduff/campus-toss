// One shared ground atlas. Coordinates use the same metres and axes as player movement.
export function quad(c,random){
 c.scale(32,32);c.translate(32,32)
 const rect=(color,x,z,w,d)=>{c.fillStyle=color;c.fillRect(x-w/2,z-d/2,w,d)}
 function circle(color,x,z,r){
  c.fillStyle=color;c.beginPath();c.arc(x,z,r,0,Math.PI*2);c.fill()
 }
 const both=[-1,1],stone='#e5d7c3',road='#526078'
 for(let x=-32;x<32;x+=2)rect(x%4?'#88bf42':'#95c94c',x+1,0,2,64)
 for(let i=0;i<54000;i++)rect(i%2?'#ffec8070':'#34592442',60*random()-30,56*random()-28,.035,.04+.13*random())
 // Slab seams and a band of warm brick against the grass.
 for(const k of [0,-12,12]){
  for(const [w,color] of [[3.42,'#527040'],[3.36,'#bc7654'],[3.05,'#fff2da'],[2.94,stone]]){
   rect(color,k,0,w,56);rect(color,0,k,60,w)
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
  rect('#f0dbb3',0,s*19,60,6.4);rect(road,0,s*19,60,6)
  for(let j of both){
   rect('#fac565',0,s*19+.1*j,60,.09)
   rect('#f2eddb',0,s*19+2.65*j,60,.07)
   rect(road,j*12,s*19,3.6,6)
   for(let i=-2;i<=2;i++)rect('#fff4df',j*12,s*19+i*1.01,2.9,.5)
  }
 }
 rect(road,26.2,0,6.8,32)
 for(let i=-5;i<=5;i++)rect('#fff1c4',26,3*i,5.3,.1)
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
 for(let i=0;i<54000;i++)rect(i%2?'#fff4d124':'#40262119',60*random()-30,56*random()-28,.035+.056*random(),.041)
 for(let i=0;i<900;i++){
  const x=(i%2?1:-1)*(2+random()*9),z=(i%3?1:-1)*(1+random()*10)
  if(Math.abs(x-6)+Math.abs(z-6)<5||Math.abs(x+6)+Math.abs(z+6)<5){
   c.save();c.translate(x,z);c.rotate(random()*6)
   rect(i%2?'#eb9729':'#ffc64d',0,0,.14,.063);c.restore()
  }
 }
}
export function paintShadows(c,blocks,soft){
 c.save();c.scale(32,32);c.translate(32,32)
 for(const [x,z,w,d,h] of blocks){
  c.shadowBlur=soft?12:7;c.shadowColor='#142745a0'
  c.fillStyle='#182e4880';c.fillRect(x-w/2,z-d/2,w,d)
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
export const wings=['BRISTOL CAMPUS','BROADCAST CENTER','CREATIVE LAB','SPORTS STUDIO','STUDIO A','STUDIO B','STUDIO C','STUDIO D']
export const accents=['#09b8b3','#ed7041','#8672d8','#258bd5','#009c97','#df6041','#7061c9','#1576b8']
export function directory(c){
 c.textAlign='center';c.textBaseline='middle'
 wings.forEach((name,i)=>{
  const y=i*128
  c.fillStyle='#122e4c';c.fillRect(0,y,1024,128)
  c.fillStyle=accents[i];c.fillRect(0,y,120,128);c.fillRect(0,y+118,1024,10)
  c.fillStyle='#ffffff'
  c.font='900 italic 74px sans-serif';c.fillText(i<4?'0'+(i+1):name.slice(-1),60,y+62,102)
  c.font='900 italic 88px sans-serif';c.fillText(name,570,y+63,848)
 })
}
