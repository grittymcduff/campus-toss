import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import * as T from 'three'
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {profiles, makeCrew, pose} from '../crew.js'

globalThis.FileReader ??= class {
 async readAsArrayBuffer(blob){
  this.result=await blob.arrayBuffer()
  this.onloadend?.()
 }
}

// Bake the same joint motion used by the game. Keep jumps in place for
// applications that control character height independently.
function bake(name,duration,pace=0){
 const rig=makeCrew(profiles[0][2])
 const frames=Math.ceil(duration*30), times=[], positions=[]
 const tracks=rig.mesh.skeleton.bones.map(bone=>({bone,values:[]}))
 for(let i=0;i<=frames;i++){
  const u=i/frames,t=u*duration
  times.push(t)
  rig.phase=u*Math.PI*2
  rig.pace=pace
  rig.flight=name==='Jump'?Math.sin(u*Math.PI):0
  rig.bend=name==='Crouch'?Math.min(1,Math.sin(u*Math.PI)*2):0
  rig.throwing=name==='Throw'?(1-u)*duration:0
  rig.swing=name==='Swing'?(1-u)*duration:0
  pose(rig,0,name==='Idle'?t:0)
  if(name==='Idle')rig.head.rotation.z=.02*Math.sin(rig.phase)
  positions.push(...rig.root.position.toArray())
  for(const {bone,values} of tracks)values.push(...bone.quaternion.toArray())
 }
 return new T.AnimationClip(name,duration,[
  new T.VectorKeyframeTrack('Pelvis.position',times,positions),
  ...tracks.map(({bone,values})=>new T.QuaternionKeyframeTrack(bone.name+'.quaternion',times,values))
 ]).optimize()
}
const animations=[bake('Idle',2*Math.PI/2.3),bake('Walk',2*Math.PI/9,.5),
 bake('Run',2*Math.PI/13,1),bake('Crouch',1.2),bake('Jump',.72),bake('Throw',.55),bake('Swing',.36)]
for(const [name,role,look] of profiles){
 const {mesh}=makeCrew(look,true)
 const scene=new T.Scene()
 mesh.userData.role=role
 mesh.material=new T.MeshStandardMaterial({vertexColors:true,roughness:.86})
 const normals=mesh.geometry.attributes.normal
 for(let i=0;i<normals.count;i++){
  if(!normals.getX(i)&&!normals.getY(i)&&!normals.getZ(i))normals.setXYZ(i,0,1,0)
 }
 scene.add(mesh)
 const data=await new GLTFExporter().parseAsync(scene,{binary:true,animations})
 const result=await new GLTFLoader().parseAsync(data,'')
 const avatar=result.scene.getObjectByName(name)
 assert.equal(avatar.skeleton.bones.length,15)
 assert.deepEqual(result.animations.map(a=>a.name),animations.map(a=>a.name))
 const mixer=new T.AnimationMixer(result.scene)
 for(const clip of result.animations){
  assert(clip.validate())
  mixer.clipAction(clip).play()
  mixer.update(clip.duration*.4)
  result.scene.updateMatrixWorld(true)
  avatar.computeBoundingBox()
  assert(Number.isFinite(avatar.boundingBox.max.y)&&avatar.boundingBox.max.y>1)
  mixer.stopAllAction()
 }
 await writeFile('models/'+name+'.glb',new Uint8Array(data))
 console.log(name,data.byteLength)
}
