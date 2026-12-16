const spots=[[-26,0],[-24,10],[26,-6],[26,8],[5,24],[-4,-24],[-13,6],[13,-6],[13,6],[-13,-6],[0,15],[0,-15],[6,10],[-6,-10],[6,-10],[-6,10],[19,0],[-19,0],[4,3],[-4,-3],[-16,18],[16,-18],[16,18],[-16,-18]]
export function newHeart(hearts,ready=0){
 const choices=spots.filter(([x,z])=>hearts.every(h=>Math.hypot(x-h.x,z-h.z)>6))
 const [x,z]=choices[Math.floor(Math.random()*choices.length)]
 return {x,z,ready}
}
export function fillHearts(){
 const hearts=[]
 while(hearts.length<5)hearts.push(newHeart(hearts))
 return hearts
}
export function damage(a,now){
 if(a.out>now)return false
 a.hp=(a.hp||3)-1
 if(!a.hp)a.out=now+3000
 return true
}
export function heal(a,hearts,x,z,now){
 if(a.out>now)return
 if(!a.hp)a.hp=3
 if(a.hp===3)return
 let i=hearts.findIndex(h=>h.ready<=now&&Math.hypot(x-h.x,z-h.z)<1.45)
 if(i>=0){a.hp++;hearts[i]=newHeart(hearts,now+8500);return true}
}
