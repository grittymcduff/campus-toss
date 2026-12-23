// Use a renderer hint for startup settings and an Auto pixel budget. Hidden names,
// remote desktops and unrecognised hardware take the conservative path.
export function profileFor(name=''){
 if(/swiftshader|llvmpipe|software|basic render|warp rasterizer/i.test(name))return 'software'
 if(/GeForce\s+(?:RTX|GTX)\b|Radeon(?:\(TM\))?\s+RX\s+\d{3,4}\b|RTX A\d+/i.test(name))return 'discrete'
 return 'standard'
}
export const startPreset=profile=>profile==='discrete'?3:1
export function ratio(profile,w,h,dpr,native,scale){
 if(native)return Math.min(2,dpr)
 const pixels=profile==='discrete'?2400000:1280*720
 return scale*Math.min(1.5,dpr,Math.sqrt(pixels/Math.max(1,w*h)))
}

// Ignore a lone stutter. Treat recurring slow frames as a reason to back
// off even when a high average would otherwise mask them.
export class QualityControl {
 constructor(profile){this.profile=profile;this.reset()}
 reset(){this.fast=0;this.slow=0;this.stuck=0}
 update(mode,scale,fps,slowFraction){
  const software=this.profile==='software'
  const minimum=software ? .245 : mode>=2 ? .68 : .5
  // A browser locked to a stable 30 Hz should not drop resolution forever.
  const atCap=fps>=29.5&&fps<=30.5&&slowFraction<.03
  if(!atCap&&(fps<36||slowFraction>.10)){
   this.fast=0
   if(++this.slow>=2){
    this.slow=0
    if(scale>minimum){
     this.stuck=0
     scale=Math.max(minimum,scale*(fps<25?.74:.87))
    }else if(mode>=2&&++this.stuck>=2){
     // Balanced uses cheaper shading and trees than Classic. It is
     // deliberately the last automatic step for either high preset.
     mode--;this.reset()
    }
   }
  }else{
   this.stuck=this.slow=0
   if(fps>=53&&slowFraction<.025){
    if(++this.fast>=5){scale=Math.min(1,scale+.06);this.fast=0}
   }else this.fast=0
  }
  return {mode,scale}
 }
}
