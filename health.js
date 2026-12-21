export const maxHP=100, recovery=35
export const power=[35,52,18,80]
// Swing messages 4–6 identify the corresponding held throwable.
export const strength=type=>Number.isInteger(type)&&type>=0&&type<=6?power[type%4]:0
const spots=[[44,2],[-44,-2],[42,-26],[-42,26],[8,39],[-8,-39],[-38,-39],[38,39],[34,0],[-34,0],[34,13],[-34,13],[34,-13],[-34,-13],[20,32],[-20,32],[20,-32],[-20,-32],[0,33],[0,-33],[36,29],[-36,-29],[-26,0],[-24,10],[26,-6],[26,8],[5,24],[-4,-24],[-13,6],[13,-6],[13,6],[-13,-6],[0,15],[0,-15],[6,10],[-6,-10],[6,-10],[-6,10],[19,0],[-19,0],[4,3],[-4,-3],[-16,18],[16,-18],[16,18],[-16,-18]]
export function newHeart(hearts,ready=0){
 const choices=spots.filter(([x,z])=>hearts.every(h=>Math.hypot(x-h.x,z-h.z)>6))
 const [x,z]=choices[Math.floor(Math.random()*choices.length)]
 return {x,z,ready}
}
export function fillHearts(){
 const hearts=[]
 while(hearts.length<8)hearts.push(newHeart(hearts))
 return hearts
}
// Distances are in metres. Apply a continuous, linear roll-off to throws,
// then round once so every displayed HP value agrees with the room state.
export function hitPower(type,metres=0){
 const base=strength(type)
 if(type>=3)return base
 const loss=Math.min(.20,.02*Math.max(0,metres)/4.572)
 return Math.round(base*(1-loss))
}
export function damage(a,now,type,metres=0){
 if(a.out>now||!strength(type))return false
 const before=a.hp||maxHP
 a.hp=Math.max(0,before-hitPower(type,metres))
 if(!a.hp)a.out=now+3000
 return before-a.hp
}
export function heal(a,hearts,x,z,now){
 if(a.out>now)return
 if(!a.hp)a.hp=maxHP
 if(a.hp>=maxHP)return
 let i=hearts.findIndex(h=>h.ready<=now&&Math.hypot(x-h.x,z-h.z)<1.45)
 if(i>=0){a.hp=Math.min(maxHP,a.hp+recovery);hearts[i]=newHeart(hearts,now+8500);return true}
}
