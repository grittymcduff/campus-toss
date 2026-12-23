import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {cars} from './terrain.js'

// Exterior detailing sits within the existing cover and car footprints.
export function trim(root,buildings){
 const parts=[]
 function add(geo,color,x,y,z){
  const rgb=new Float32Array(geo.attributes.position.count*3),c=new T.Color(color)
  for(let i=0;i<rgb.length;i+=3)c.toArray(rgb,i)
  geo.setAttribute('color',new T.BufferAttribute(rgb,3))
  parts.push(geo.translate(x,y,z))
 }
 const box=(c,x,y,z,w,h,d)=>add(new T.BoxGeometry(w,h,d),c,x,y,z)
 const alloy=0xc9d1d5,metal=0x334956,black=0x15212b
 for(const {x,z} of cars){
  for(const side of [-1,1]){
   // Headlamp surrounds, grille slats, rocker panels and machined wheels.
   box(metal,x-2.001,.806,z+side*.69,.092,.235,.407)
   box(0xffae21,x-2.038,.804,z+side*.843,.032,.172,.055)
   box(alloy,x-.01,.432,z+side*.928,1.85,.04,.036)
   for(const end of [-1,1]){
    const u=x+1.29*end,v=z+1.02*side
    add(new T.CylinderGeometry(.195,.195,.024,24).rotateX(Math.PI/2),black,u,.4,v)
    for(let j=0;j<7;j++){
     const a=j*2*Math.PI/7
     add(new T.BoxGeometry(.155,.035,.022).rotateZ(a),alloy,u+.126*Math.cos(a),.4+.126*Math.sin(a),v+.019*side)
    }
    add(new T.CylinderGeometry(.064,.064,.022,12).rotateX(Math.PI/2),alloy,u,.4,v+.027*side)
    add(new T.TorusGeometry(.202,.012,4,26),alloy,u,.4,v+.022*side)
   }
  }
  for(let i=-4;i<=4;i++)box(black,x-2.046,.757,z+i*.106,.017,.205,.018)
  for(let i=0;i<3;i++)box(black,x-2.054,.67+i*.071,z,.017,.042,1.02)
 }
 for(const [x,z,w,d,h] of buildings){
  const width=w*.5,length=d*.58
  for(let i of [-1,1]){
   // Louvered cooling plant and a zinc roof flashing.
   box(metal,x,h+.86,z+i*(length/2+.014),width*.92,.75,.032)
   box(metal,x+i*(width/2+.014),h+.86,z,.032,.75,length*.92)
   for(let j=0;j<6;j++){
    const y=h+.54+j*.13
    box(alloy,x,y,z+i*(length/2+.051),width*.92,.035,.06)
    box(alloy,x+i*(width/2+.051),y,z,.06,.035,length*.92)
   }
   for(let k of [-1,1]){
    const run=k<0?w:d
    const count=Math.ceil(run/1.75)
    for(let j=1;j<count;j++){
     const offset=j*1.75-run/2
     if(Math.abs(offset)>run/2-.56)continue
     const u=k<0?x+offset:x+i*(w/2+.103),v=k<0?z+i*(d/2+.103):z+offset*i
     box(0x445967,u,h/2-.04,v,.075,h-.98,.075)
    }
   }
  }
  box(0x89959d,x,h+1.39,z,width+.13,.093,length+.13)
 }
 for(let j of [-1,1])for(let i of [-1,1]){
  // Plinths and a dark metal cap above the lit diffuser.
  for(const q of [3,9,15]){
   box(black,i*1.79,.925,j*q,.191,.07,.191)
   box(metal,i*1.79,.682,j*q,.177,.06,.177)
   box(metal,i*1.79,.051,j*q,.237,.09,.237)
  }
 }
 const layer=new T.Mesh(mergeGeometries(parts),new T.MeshPhongMaterial({vertexColors:true,specular:0x575d66,shininess:68}))
 layer.castShadow=layer.receiveShadow=true
 root.add(layer)
}
