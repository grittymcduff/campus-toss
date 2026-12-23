import * as T from 'three'

// The windows share a single bounded reflection pass. Pick a front-facing
// plane in the camera frustum, and use the static probe everywhere else.
export function facadeMirror(renderer,scene,camera,windows,buildings){
 const faces=[]
 function face(x,y,z,w,h,nx,nz){
  const normal=new T.Vector3(nx,0,nz),point=new T.Vector3(x,y,z)
  const size=new T.Vector3(nx?.04:w,h,nz?.04:w)
  faces.push({normal,point,bounds:new T.Box3().setFromCenterAndSize(point,size),
   plane:new T.Plane().setFromNormalAndCoplanarPoint(normal,point)})
 }
 for(const [x,z,w,d,h] of buildings)for(const j of [-1,1]){
  face(x+j*(w/2+.085),h/2,z,d,h,j,0)
  face(x,h/2,z+j*(d/2+.085),w,h,0,j)
 }
 for(const i of [-1,1])for(const j of [-1,1])for(const k of [-1,1]){
  face(34*i+5.29*j,2.34,5.4*k,6.77,2.03,j,0)
 }
 const target=new T.WebGLRenderTarget(1,1)
 const mirror=new T.PerspectiveCamera(),frustum=new T.Frustum(),size=new T.Vector2()
 const dir=new T.Vector3(),look=new T.Vector3(),plane=new T.Plane()
 const project=new T.Matrix4(),clip=new T.Vector4(),corner=new T.Vector4()
 const uniforms={
  reflectedView:{value:target.texture},intoMirror:{value:project},
  activePlane:{value:new T.Vector4(0,0,0,1000)},liveAmount:{value:0}
 }
 function draw(enabled){
  uniforms.liveAmount.value=0
  if(!enabled)return
  camera.updateMatrixWorld()
  camera.getWorldDirection(dir)
  frustum.setFromProjectionMatrix(project.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  let best=null,weight=0
  for(const item of faces){
   const front=-item.normal.dot(dir)
   if(front<.19||item.plane.distanceToPoint(camera.position)<.08||!frustum.intersectsBox(item.bounds))continue
   const d=item.bounds.distanceToPoint(camera.position)
   if(d>=14)continue
   const score=(.35+front)/(1+d)
   if(score>weight){weight=score;best=item}
  }
  if(!best)return
  const {normal,plane:wall}=best
  const distance=wall.distanceToPoint(camera.position)
  mirror.position.copy(camera.position).addScaledVector(normal,-2*distance)
  mirror.up.set(0,1,0).applyQuaternion(camera.quaternion).reflect(normal)
  mirror.lookAt(look.copy(dir).reflect(normal).add(mirror.position))
  mirror.updateMatrixWorld()
  // Move the near clipping plane to the pane so the building behind it
  // cannot obscure the scene in front of it.
  plane.copy(wall).applyMatrix4(mirror.matrixWorldInverse)
  clip.set(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant-.025)
  corner.set(Math.sign(clip.x),Math.sign(clip.y),1,1).applyMatrix4(camera.projectionMatrixInverse)
  const denom=clip.dot(corner)
  if(denom<.0001)return
  clip.multiplyScalar(2/denom)
  mirror.projectionMatrix.copy(camera.projectionMatrix)
  const e=mirror.projectionMatrix.elements
  e[2]=clip.x;e[6]=clip.y;e[10]=clip.z+1;e[14]=clip.w
  mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert()
  project.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
  renderer.getDrawingBufferSize(size)
  const scale=Math.min(.52,896/size.x,560/size.y)
  target.setSize(Math.max(1,Math.round(size.x*scale)),Math.max(1,Math.round(size.y*scale)))
  const old=renderer.getRenderTarget()
  windows.visible=false
  camera.visible=false
  try{
   renderer.setRenderTarget(target)
   renderer.render(scene,mirror)
  }finally{
   renderer.setRenderTarget(old)
   windows.visible=true;camera.visible=true
  }
  uniforms.activePlane.value.set(normal.x,normal.y,normal.z,wall.constant)
  uniforms.liveAmount.value=(1-T.MathUtils.smoothstep(best.bounds.distanceToPoint(camera.position),10,14))*
   T.MathUtils.smoothstep(-normal.dot(dir),.19,.45)
 }
 return {draw,uniforms,release:()=>target.dispose()}
}
