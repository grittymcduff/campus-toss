// Query the GPU asynchronously. Browser frame intervals can be capped by
// vsync, so report the sampled GPU time separately and never infer FPS.
export function gpuTimer(gl){
 const ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
 if(!ext||!gl.getQuery(ext.TIME_ELAPSED_EXT,ext.QUERY_COUNTER_BITS_EXT))return null
 const pending=[],times=[]
 let frame=0,active=false
 function discard(){
  while(pending.length)gl.deleteQuery(pending.shift())
 }
 function poll(){
  if(gl.getParameter(ext.GPU_DISJOINT_EXT)){
   discard();times.length=0;return
  }
  while(pending.length&&gl.getQueryParameter(pending[0],gl.QUERY_RESULT_AVAILABLE)){
   const q=pending.shift()
   const ms=gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6
   if(Number.isFinite(ms)&&ms>0)times.push(ms)
   gl.deleteQuery(q)
  }
 }
 return {
  begin(){
   if(frame++%6!==0||gl.isContextLost())return
   poll()
   if(pending.length>=6||gl.getQuery(ext.TIME_ELAPSED_EXT,gl.CURRENT_QUERY))return
   const q=gl.createQuery()
   if(!q)return
   gl.beginQuery(ext.TIME_ELAPSED_EXT,q)
   pending.push(q);active=true
  },
  end(){
   if(!active)return
   gl.endQuery(ext.TIME_ELAPSED_EXT);active=false
  },
  result(){
   if(gl.isContextLost())return null
   poll()
   if(times.length<8)return null
   times.sort((a,b)=>a-b)
   const mid=Math.floor(times.length/2)
   return times.length%2?times[mid]:(times[mid-1]+times[mid])*.5
  },
  discard
 }
}
