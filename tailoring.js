import * as T from 'three'

// The skinned mesh stays a single draw. Weave coordinates come from the
// unposed vertices, so the fabric moves with the joints during a throw.
export function tailored(){
 const m=new T.MeshPhongMaterial({vertexColors:true,shininess:24,specular:0x2a2931})
 const blink={value:0}
 m.userData.blink=blink
 m.onBeforeCompile=s=>{
  s.uniforms.eyeClosure=blink
  const data='varying vec3 rest; varying float finishID;\n'
  s.vertexShader=data+'attribute float finishIDIn;uniform float eyeClosure;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   rest=position;
   finishID=finishIDIn;
   if(abs(finishIDIn-4.)<.1){
    transformed.y=mix(transformed.y,1.925,eyeClosure);
    transformed.z-=.04*eyeClosure;
   }
  `)
  s.fragmentShader=data+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float cloth=1.-step(.4,abs(finishID-1.));
   float skin=1.-step(.4,abs(finishID-2.));
   float hair=1.-step(.4,abs(finishID-3.));
   float enamel=step(3.5,finishID);
   float proximity=1.-smoothstep(1.7,6.,length(vViewPosition));
   // Fade under the pixel footprint instead of aliasing at distance.
   vec2 weave=vec2((rest.x+rest.z*.69)*135.,rest.y*168.);
   vec2 frequency=fwidth(weave);
   vec2 stitch=sin(weave*6.283185)*(1.-smoothstep(vec2(.18),vec2(.52),frequency));
   vec2 strand=vec2(rest.x+rest.y*.44,rest.z+rest.y*.21)*185.;
   vec2 sheen=cos(strand*6.283185)*(1.-smoothstep(vec2(.14),vec2(.5),fwidth(strand)));
   diffuseColor.rgb*=1.+cloth*(.054*stitch.x+.065*stitch.y+.063*stitch.x*stitch.y)+hair*dot(sheen,vec2(.094));
   float fold=sin(rest.y*118.+rest.x*21.+rest.z*12.)+.43*cos(rest.y*204.+rest.z*35.);
   float elbow=1.-smoothstep(.025,.15,abs(rest.y-1.26));
   float knee=1.-smoothstep(.02,.11,abs(rest.y-.54));
   float waist=1.-smoothstep(.035,.138,abs(rest.y-1.10));
   float crease=cloth*proximity*(knee+waist+elbow*smoothstep(.19,.32,abs(rest.x)));
   diffuseColor.rgb*=1.+.095*fold*crease;
   // Occlusion under hair, the collar and the jaw.
   float brow=smoothstep(1.97,2.066,rest.y);
   float chin=1.-smoothstep(.036,.14,abs(rest.y-1.732));
   diffuseColor.rgb*=1.-skin*(.23*brow+.24*chin);
   // Short, evenly spaced topstitches around the breast pocket.
   float sideSeam=abs(abs(rest.x)-.139);
   float thread=min(abs(sideSeam-.046)+max(0.,abs(rest.y-1.43)-.052),
                    abs(rest.y-1.388)+max(0.,sideSeam-.046));
   float threadPattern=step(.38,fract((rest.x+rest.y)*125.));
   float seam=(1.-smoothstep(.0008,.0022,thread))*threadPattern;
   diffuseColor.rgb*=1.+cloth*step(.14,rest.z)*proximity*.39*seam;
   float armpit=(1.-smoothstep(.04,.17,abs(rest.y-1.46)))*smoothstep(.15,.244,abs(rest.x));
   diffuseColor.rgb*=1.-cloth*armpit*.15;
  `).replace('#include <lights_phong_fragment>',`
   #include <lights_phong_fragment>
   material.specularColor=mix(vec3(.025),vec3(.048,.039,.032),skin);
   material.specularColor=mix(material.specularColor,vec3(.062,.054,.049),hair);
   material.specularColor=mix(material.specularColor,vec3(.42,.44,.48),enamel);
   material.specularShininess=12.+skin*16.+hair*25.+enamel*80.;
  `).replace('#include <opaque_fragment>',`
   vec3 eyeDirection=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
   float edge=pow(1.-clamp(dot(normal,eyeDirection),0.,1.),3.);
   vec3 unitN=inverseTransformDirection(normal,viewMatrix);
   float skyRim=smoothstep(-.33,.76,unitN.y-.33*unitN.z);
   // Warm scattering near silhouettes, softer fibers and sky on glossy hair.
   outgoingLight+=skin*diffuseColor.rgb*vec3(.24,.103,.072)*(.38+edge);
   outgoingLight+=edge*skyRim*(vec3(.088,.122,.159)*(cloth+.85*hair)+vec3(.23,.142,.083)*skin);
   outgoingLight+=cloth*sqrt(diffuseColor.rgb)*.076*(.3+.7*edge);
   outgoingLight+=hair*vec3(.029,.023,.022)*pow(max(0.,1.-abs(unitN.y-.32)),6.);
   outgoingLight+=enamel*vec3(.19,.22,.26)*smoothstep(.45,.92,unitN.y);
   #include <opaque_fragment>
  `)
 }
 return m
}

// The standard material is kept for inexpensive presets and distant crew.
export function dress(mesh,enabled){
 if(enabled){
  if(!mesh.tailoredMaterial){
   mesh.standardMaterial=mesh.material
   mesh.tailoredMaterial=tailored()
   mesh.addEventListener('removed',()=>mesh.standardMaterial.dispose())
  }
  mesh.material=mesh.tailoredMaterial
 }else if(mesh.tailoredMaterial)mesh.material=mesh.standardMaterial
 mesh.receiveShadow=enabled
}
