import * as T from 'three'

// Render a small, separate depth map of the moving crew. The expensive
// directional shadow of the static world can stay cached across frames.
const vertexShader=`
 varying vec2 coords;
 void main(){
  coords=uv;
  gl_Position=vec4(position.xy,0.,1.);
 }
`
const fragmentShader=`
 varying vec2 coords;
 uniform sampler2D colorBuffer,depthBuffer,actors;
 uniform mat4 inverseProjection,intoLight;
 uniform vec2 texel;
 uniform bool hasActors,portrait;
 uniform vec3 lightDir;
 uniform vec3 source;
 vec3 reconstruct(vec2 p){
  float z=texture2D(depthBuffer,p).r;
  vec4 q=inverseProjection*vec4(vec3(p,z)*2.-1.,1.);
  return q.xyz/q.w;
 }
 // Integrate a small hemisphere around the receiver. Limit the world
 // radius to avoid contact shadows bleeding off silhouettes into the sky.
 float contact(vec3 pos,vec3 n){
  float r=clamp(-pos.z*.053,.042,.57);
  vec2 extent=vec2(.5*r/-pos.z)/vec2(inverseProjection[0][0],inverseProjection[1][1]);
  vec2 d=vec2(.87,.493);
  float sum=0.;
  for(int i=0;i<12;i++){
   d=mat2(-.737,.676,-.676,-.737)*d;
   vec3 diff=reconstruct(coords+extent*d*((float(i)+1.)/12.))-pos;
   float len=length(diff);
   sum+=max(0.,dot(n,diff)/max(len,.0001)-.12)*(1.-smoothstep(.1*r,r,len));
  }
  return 1.-min(.5,sum*.175);
 }
 float actorShadow(vec3 pos,vec3 n){
  vec3 st=(intoLight*vec4(pos+n*.028,1.)).xyz*.5+.5;
  if(max(abs(st.x-.5),abs(st.y-.5))>.494)return 1.;
  float hits=0.;
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
   float z=texture2D(actors,st.xy+vec2(float(x),float(y))/1024.).r;
   hits+=step(z+.0006,st.z);
  }
  return 1.-hits*.055*smoothstep(.0,.36,dot(n,lightDir));
 }
 vec3 glow(float lod,vec2 offset){
  vec3 c=textureLod(colorBuffer,coords+texel*offset,lod).rgb;
  return clamp(c-vec3(.87),0.,2.1);
 }
 void main(){
  vec3 pos=reconstruct(coords);
  vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
  vec3 col=texture2D(colorBuffer,coords).rgb;
  // Keep depth of field confined to the crew viewer. Never blur a match.
  if(portrait&&-pos.z>1.94){
   float strength=smoothstep(1.94,5.2,-pos.z);
   vec2 d=vec2(.91,.41);
   vec3 total=vec3(0.);
   float weight=0.;
   for(int i=0;i<12;i++){
    d=mat2(-.737,.676,-.676,-.737)*d;
    vec2 off=d*texel*min(11.,.013/texel.y)*sqrt((float(i)+.5)/12.);
    float tap=step(1.94,-reconstruct(coords+off).z);
    total+=textureLod(colorBuffer,coords+off,1.8).rgb*tap;
    weight+=tap;
   }
   if(weight>0.)col=mix(col,total/weight,strength);
  }
  if(-pos.z<54.&&(!portrait||-pos.z<1.94)){
   float ao=mix(contact(pos,n),1.,smoothstep(26.,54.,-pos.z));
   col*=mix(vec3(.06,.09,.14),vec3(1.),ao);
   if(hasActors&&!portrait&&-pos.z>1.)col*=actorShadow(pos,n);
  }
  vec3 haze=glow(3.,vec2(0.))*.056+glow(5.,vec2(0.))*.048;
  // Warm highlight roll-off and a cooler shadow tint.
  col=col*vec3(1.025,1.,.98)+haze;
  // Sample sky visibility toward the light, so trees and buildings break
  // up the shafts. Fade smoothly as the sun leaves the screen.
  if(source.z>.0){
   vec2 dir=source.xy-coords;
   float energy=0.;
   for(int i=0;i<14;i++){
    float u=(float(i)+.5)/14.;
    vec2 tap=coords+dir*u;
    float depth=texture2D(depthBuffer,tap).r;
    energy+=step(.99992,depth)*(.36+.64*u);
   }
   col+=source.z*energy*vec3(.032,.022,.010)*exp(-3.45*length(dir));
  }
  vec2 edge=coords-.5;
  col*=1.-.43*dot(edge,edge);
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
`

export function cinema(renderer,scene,cam,sun,software){
 const gl=renderer.getContext(),hdr=renderer.extensions.has('EXT_color_buffer_float')
 const supported=gl.getInternalformatParameter(gl.RENDERBUFFER,hdr?gl.RGBA16F:gl.RGBA8,gl.SAMPLES)
 const samples=software?0:Math.min(4,supported[0]||0)
 const target=new T.WebGLRenderTarget(1,1,{
  type:hdr?T.HalfFloatType:T.UnsignedByteType,depthTexture:new T.DepthTexture(1,1),
  minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true,samples
 })
 const depth=new T.WebGLRenderTarget(1024,1024,{depthTexture:new T.DepthTexture(1024,1024)})
 const shadowCam=new T.OrthographicCamera(-26,26,26,-26,1,90)
 shadowCam.layers.set(3)
 const caster=new T.MeshDepthMaterial({side:T.DoubleSide,colorWrite:false})
 const size=new T.Vector2(),sunDir=new T.Vector3(),center=new T.Vector3()
 const uniforms={
  colorBuffer:{value:target.texture},depthBuffer:{value:target.depthTexture},actors:{value:depth.depthTexture},
  intoLight:{value:new T.Matrix4()},inverseProjection:{value:cam.projectionMatrixInverse},
  source:{value:new T.Vector3()},lightDir:{value:new T.Vector3()},texel:{value:new T.Vector2()},hasActors:{value:false},portrait:{value:false}
 }
 const finalScene=new T.Scene(),quad=new T.Mesh(new T.PlaneGeometry(2,2),
  new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,depthTest:false,depthWrite:false}))
 quad.frustumCulled=false;finalScene.add(quad)
 const flat=new T.OrthographicCamera(-1,1,1,-1,0,1)
 function draw(hasActors,portrait){
  uniforms.portrait.value=portrait
  hasActors=hasActors&&!portrait
  renderer.getDrawingBufferSize(size)
  // At very high native resolutions, avoid another four full-size HDR
  // samples and their depth buffers. Keep the requested pixel resolution.
  target.setSize(size.x,size.y)
  target.samples=size.x*size.y>4000000?0:samples
  uniforms.texel.value.set(1/size.x,1/size.y)
  uniforms.hasActors.value=hasActors
  renderer.setRenderTarget(target)
  renderer.render(scene,cam)
  sunDir.copy(sun.position).normalize()
  const source=uniforms.source.value.copy(sunDir).transformDirection(cam.matrixWorldInverse)
  const visibility=T.MathUtils.smoothstep(-source.z,.49,.8)
  if(visibility>0){
   source.applyMatrix4(cam.projectionMatrix).multiplyScalar(.5).addScalar(.5)
   source.z=visibility*(1-T.MathUtils.smoothstep(Math.max(Math.abs(source.x-.5),Math.abs(source.y-.5)),.40,.55))
  }else source.z=0
  if(hasActors){
   cam.getWorldDirection(center).multiplyScalar(11).add(cam.position)
   center.y=2
   shadowCam.position.copy(center).addScaledVector(sunDir,44)
   shadowCam.lookAt(center)
   renderer.setRenderTarget(depth)
   scene.overrideMaterial=caster
   try{renderer.render(scene,shadowCam)}finally{scene.overrideMaterial=null}
   uniforms.intoLight.value.multiplyMatrices(shadowCam.projectionMatrix,shadowCam.matrixWorldInverse).multiply(cam.matrixWorld)
   uniforms.lightDir.value.copy(sunDir).transformDirection(cam.matrixWorldInverse)
  }
  renderer.setRenderTarget(null)
  renderer.render(finalScene,flat)
 }
 draw.release=()=>{target.dispose();depth.dispose()}
 return draw
}
