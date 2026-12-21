// Both levels use the same world coordinates. Feet are at 0 or deck height.
export const deck=5.075
// Allow a quarter metre of foot support over the trim.
export const onDeck=(x,z)=>Math.abs(Math.abs(x)-34)<=5.7&&Math.abs(z)<=9.7
export const ladders=[-1,1].flatMap(i=>[-1,1].map(end=>({x:i*30.1,end})))
export function nearby(p,upstairs){
 return ladders.find(l=>Math.abs(p.x-l.x)<1.22&&Math.abs(p.z-l.end*(upstairs?8.52:10.15))<1.18&&
  (upstairs||p.z*l.end>9.46))
}
export const climbTime=1.95
const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
// Approach, travel vertically outside the overhang, then step over the lip.
// Reverse this path for descents so the camera never passes through the roof.
export function traverse(p,ride,dt){
 const {x,end,down,startX,startZ}=ride
 ride.elapsed=Math.min(climbTime,ride.elapsed+dt)
 const t=ride.elapsed/climbTime,u=down?1-t:t
 const approach=ease(t/.16),over=ease((u-.78)/.22)
 const height=deck*Math.max(0,Math.min(1,(u-.17)/.6))
 p.x=startX+(x-startX)*approach
 p.z=startZ+(end*(10.15-1.9*over)-startZ)*approach
 p.y=height
 return ride.elapsed>=climbTime
}

export function rooftop(B,blocks,x,accent){
 const i=Math.sign(x),dark=0x19364e,rail=0xffbe14
 function cover(cx,z,w,d,h,color){
  blocks.push([cx,z,w,d,deck+h,deck])
  B(color,cx,deck+(h-.22)/2,z,w,h-.22,d)
  B(accent,cx,deck+h-.15,z,w+.02,.14,d+.02)
  B(0xe8eff1,cx,deck+h-.04,z,w+.04,.08,d+.04)
 }
 // Equipment cabinet with louvered faces.
 cover(x,0,2.8,3.5,2.43,0x546e84)
 for(const s of [-1,1]){
  const X=i*30.1
  // Paint a striped threshold at the ladder, with lanes around the main cabinet.
  B(0x566e81,x+s*2.46,deck+.012,0,.065,.02,17.85)
  B(0x566e81,x,deck+.012,s*7.58,10.35,.02,.055)
  for(let k=-3;k<=3;k++)B(rail,X+k*.21,deck+.029,8.03*s,.092,.03,.37).rotation.y=.5
  B(0xc5d4dc,x+4.28*s,deck+.022,0,.07,.02,17.85)
  for(const side of [-1,1]){
   B(rail,X+side*.56,3.14,s*9.64,.112,6.28,.125)
   B(dark,X+side*.56,6.28,s*9.64,.13,.09,.145)
   for(const y of [.55,2.7,4.76])B(dark,X+side*.56,y,s*9.44,.11,.14,.43)
   B(rail,X+side*.56,deck+.02,s*8.82,.08,.035,1.2)
  }
  for(let n=0;n<13;n++)B(n%3?0xffda55:rail,X,.27+.39*n,s*9.64,1.12,.086,.11)
  B(dark,X,.019,s*10.22,1.56,.035,1.12)
  for(const k of [-1,1])B(rail,X+k*.23,.045,s*10.22,.62,.024,.115).rotation.y=-k*s*.59
  B(0x93a7b4,x+1.42*s,deck+1.08,0,.07,1.62,2.8)
  for(let n=0;n<7;n++)B(dark,x+1.47*s,deck+.43+n*.21,0,.06,.112,2.57)
  // Gaps leave clear lanes to both ladders and open drop points.
  cover(x-4.94*i,4.25*s,.46,3.55,1.26,dark)
  cover(x+4.9*i,3.4*s,.53,3.85,1.25,dark)
  cover(x+.94*i,s*8.96,4.9,.48,1.24,dark)
  cover(x+1.64*i,s*5.38,2.5,1.12,1.42,0x607a8e)
  B(0x334e61,x+1.64*i,deck+.7,s*5.38,2.52,.58,1.14)
  for(let n=-2;n<=2;n++)B(0x8ca7b8,x+i*1.64+n*.4,deck+.7,s*5.38,.096,.61,1.17)
 }
}
