var nd=0,Vh=1,id=2;var Gh=1,Cl=2,bi=3,Bi=0,Kt=1,Ht=2,Vi=0,Bs=1,Hh=2,Wh=3,Xh=4,sd=5,ds=100,rd=101,od=102,ad=103,ld=104,cd=200,hd=201,ud=202,fd=203,il=204,sl=205,dd=206,pd=207,md=208,gd=209,xd=210,_d=211,yd=212,vd=213,Md=214,Rl=0,Il=1,Pl=2,Os=3,Ll=4,Dl=5,Ul=6,Nl=7,oa=0,bd=1,Sd=2,ui=0,Td=1,wd=2,Ed=3,Ad=4,Cd=5,Rd=6,Fl=7,Ch="attached",Id="detached",qh=300,Zs=301,Js=302,Bl=303,Ol=304,aa=306,ps=1e3,_i=1001,rl=1002,Ln=1003,Pd=1004;var la=1005;var fn=1006,zl=1007;var fi=1008,Yh=1008,Wn=1009,Zh=1010,Jh=1011,Wr=1012,kl=1013,bs=1014,An=1015,Xn=1016,Vl=1017,Gl=1018,Xr=1020,$h=35902,Kh=35899,jh=1021,Qh=1022,qn=1023,Rr=1026,qr=1027,eu=1028,Hl=1029,tu=1030,Wl=1031;var Xl=1033,ca=33776,ha=33777,ua=33778,fa=33779,ql=35840,Yl=35841,Zl=35842,Jl=35843,$l=36196,Kl=37492,jl=37496,Ql=37808,ec=37809,tc=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,lc=37817,cc=37818,hc=37819,uc=37820,fc=37821,dc=36492,pc=36494,mc=36495,gc=36283,xc=36284,_c=36285,yc=36286;var Lo=2300,ol=2301,nl=2302,Rh=2400,Ih=2401,Ph=2402;var Ld=3200,Dd=3201;var vc=0,Ud=1,Gi="",Lt="srgb",Oi="srgb-linear",Do="linear",_t="srgb";var Ns=7680;var Lh=519,Nd=512,Fd=513,Bd=514,nu=515,Od=516,zd=517,kd=518,Vd=519,Dh=35044;var iu="300 es",li=2e3,Uo=2001;var zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ef=1234567,Co=Math.PI/180,Ir=180/Math.PI;function Ss(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function su(n,e){return(n%e+e)%e}function Vm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Gm(n,e,t){return n!==e?(t-n)/(e-n):0}function Ro(n,e,t){return(1-t)*n+t*e}function Hm(n,e,t,i){return Ro(n,e,1-Math.exp(-t*i))}function Wm(n,e=1){return e-Math.abs(su(n,e*2)-e)}function Xm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function qm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ym(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Zm(n,e){return n+Math.random()*(e-n)}function Jm(n){return n*(.5-Math.random())}function $m(n){n!==void 0&&(Ef=n);let e=Ef+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Km(n){return n*Co}function jm(n){return n*Ir}function Qm(n){return(n&n-1)===0&&n!==0}function e0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function t0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function n0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Er(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var mn={DEG2RAD:Co,RAD2DEG:Ir,generateUUID:Ss,clamp:ot,euclideanModulo:su,mapLinear:Vm,inverseLerp:Gm,lerp:Ro,damp:Hm,pingpong:Wm,smoothstep:Xm,smootherstep:qm,randInt:Ym,randFloat:Zm,randFloatSpread:Jm,seededRandom:$m,degToRad:Km,radToDeg:jm,isPowerOfTwo:Qm,ceilPowerOfTwo:e0,floorPowerOfTwo:t0,setQuaternionFromProperEuler:n0,normalize:wn,denormalize:Er},xe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ci=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let A=Math.sqrt(y),w=Math.atan2(A,p*S);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}let _=a*S;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Af.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Af.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return th.copy(this).projectOnVector(e),this.sub(th)}reflect(e){return this.sub(th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new z,Af=new ci,rt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],S=s[1],y=s[4],_=s[7],A=s[2],w=s[5],I=s[8];return r[0]=o*x+a*S+l*A,r[3]=o*m+a*y+l*w,r[6]=o*p+a*_+l*I,r[1]=c*x+h*S+u*A,r[4]=c*m+h*y+u*w,r[7]=c*p+h*_+u*I,r[2]=d*x+f*S+g*A,r[5]=d*m+f*y+g*w,r[8]=d*p+f*_+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nh.makeScale(e,t)),this}rotate(e){return this.premultiply(nh.makeRotation(-e)),this}translate(e,t){return this.premultiply(nh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nh=new rt;function ru(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Pr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gd(){let n=Pr("canvas");return n.style.display="block",n}var Cf={};function Lr(n){n in Cf||(Cf[n]=!0,console.warn(n))}function Hd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Rf=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),If=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i0(){let n={enabled:!0,workingColorSpace:Oi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?Do:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Oi]:{primaries:e,whitePoint:i,transfer:Do,toXYZ:Rf,fromXYZ:If,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Rf,fromXYZ:If,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),n}var dt=i0();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var dr,al=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{dr===void 0&&(dr=Pr("canvas")),dr.width=e.width,dr.height=e.height;let s=dr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=dr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},s0=0,Dr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ih(s[o].image)):r.push(ih(s[o]))}else r=ih(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ih(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?al.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var r0=0,sh=new z,yn=class n extends zi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_i,s=_i,r=fn,o=fi,a=qn,l=Wn,c=n.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Ss(),this.name="",this.source=new Dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ps:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ps:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=qh;yn.DEFAULT_ANISOTROPY=1;var xt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(f+1)/2,A=(p+1)/2,w=(h+d)/4,I=(u+x)/4,C=(g+m)/4;return y>_&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=I/i):_>A?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=C/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=I/r,s=C/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ll=class extends zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new yn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Dr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends ll{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},No=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hi=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ua.copy(i.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),Na.subVectors(this.max,So),pr.subVectors(e.a,So),mr.subVectors(e.b,So),gr.subVectors(e.c,So),os.subVectors(mr,pr),as.subVectors(gr,mr),Ps.subVectors(pr,gr);let t=[0,-os.z,os.y,0,-as.z,as.y,0,-Ps.z,Ps.y,os.z,0,-os.x,as.z,0,-as.x,Ps.z,0,-Ps.x,-os.y,os.x,0,-as.y,as.x,0,-Ps.y,Ps.x,0];return!rh(t,pr,mr,gr,Na)||(t=[1,0,0,0,1,0,0,0,1],!rh(t,pr,mr,gr,Na))?!1:(Fa.crossVectors(os,as),t=[Fa.x,Fa.y,Fa.z],rh(t,pr,mr,gr,Na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new z,new z,new z,new z,new z,new z,new z,new z],ri=new z,Ua=new hi,pr=new z,mr=new z,gr=new z,os=new z,as=new z,Ps=new z,So=new z,Na=new z,Fa=new z,Ls=new z;function rh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ls.fromArray(n,r);let a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),h=i.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var o0=new hi,To=new z,oh=new z,yi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):o0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(To,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(oh)),this.expandByPoint(To.copy(e.center).sub(oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ii=new z,ah=new z,Ba=new z,ls=new z,lh=new z,Oa=new z,ch=new z,Fo=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ah.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(ah);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ba),a=ls.dot(this.direction),l=-ls.dot(Ba),c=ls.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ah).addScaledVector(Ba,d),f}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);let i=Ii.dot(this.direction),s=Ii.dot(Ii)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,i,s,r){lh.subVectors(t,e),Oa.subVectors(i,e),ch.crossVectors(lh,Oa);let o=this.direction.dot(ch),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ls.subVectors(this.origin,e);let l=a*this.direction.dot(Oa.crossVectors(ls,Oa));if(l<0)return null;let c=a*this.direction.dot(lh.cross(ls));if(c<0||l+c>o)return null;let h=-a*ls.dot(ch);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(a0,e,l0)}lookAt(e,t,i){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),cs.crossVectors(i,On),cs.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),cs.crossVectors(i,On)),cs.normalize(),za.crossVectors(On,cs),s[0]=cs.x,s[4]=za.x,s[8]=On.x,s[1]=cs.y,s[5]=za.y,s[9]=On.y,s[2]=cs.z,s[6]=za.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],S=i[3],y=i[7],_=i[11],A=i[15],w=s[0],I=s[4],C=s[8],M=s[12],b=s[1],v=s[5],E=s[9],P=s[13],L=s[2],N=s[6],F=s[10],k=s[14],B=s[3],$=s[7],J=s[11],ue=s[15];return r[0]=o*w+a*b+l*L+c*B,r[4]=o*I+a*v+l*N+c*$,r[8]=o*C+a*E+l*F+c*J,r[12]=o*M+a*P+l*k+c*ue,r[1]=h*w+u*b+d*L+f*B,r[5]=h*I+u*v+d*N+f*$,r[9]=h*C+u*E+d*F+f*J,r[13]=h*M+u*P+d*k+f*ue,r[2]=g*w+x*b+m*L+p*B,r[6]=g*I+x*v+m*N+p*$,r[10]=g*C+x*E+m*F+p*J,r[14]=g*M+x*P+m*k+p*ue,r[3]=S*w+y*b+_*L+A*B,r[7]=S*I+y*v+_*N+A*$,r[11]=S*C+y*E+_*F+A*J,r[15]=S*M+y*P+_*k+A*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+x*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],S=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,y=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,_=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,A=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,w=t*S+i*y+s*_+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/w;return e[0]=S*I,e[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*I,e[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*I,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*I,e[4]=y*I,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*I,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*I,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*I,e[8]=_*I,e[9]=(g*u*r-h*x*r-g*i*f+t*x*f+h*i*p-t*u*p)*I,e[10]=(o*x*r-g*a*r+g*i*c-t*x*c-o*i*p+t*a*p)*I,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*f-t*a*f)*I,e[12]=A*I,e[13]=(h*x*s-g*u*s+g*i*d-t*x*d-h*i*m+t*u*m)*I,e[14]=(g*a*s-o*x*s-g*i*l+t*x*l+o*i*m-t*a*m)*I,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*I,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,S=l*c,y=l*h,_=l*u,A=i.x,w=i.y,I=i.z;return s[0]=(1-(x+p))*A,s[1]=(f+_)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(d+p))*w,s[6]=(m+S)*w,s[7]=0,s[8]=(g+y)*I,s[9]=(m-S)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),a=xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],oi.copy(this);let c=1/r,h=1/o,u=1/a;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,t.setFromRotationMatrix(oi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=li,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===li)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Uo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=li,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===li)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Uo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},xr=new z,oi=new ct,a0=new z(0,0,0),l0=new z(1,1,1),cs=new z,za=new z,On=new z,Pf=new ct,Lf=new ci,Kn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lf.setFromEuler(this),this.setFromQuaternion(Lf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},c0=0,Df=new z,_r=new ci,Pi=new ct,ka=new z,wo=new z,h0=new z,u0=new ci,Uf=new z(1,0,0),Nf=new z(0,1,0),Ff=new z(0,0,1),Bf={type:"added"},f0={type:"removed"},yr={type:"childadded",child:null},hh={type:"childremoved",child:null},dn=class n extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Kn,i=new ci,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new rt}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(Uf,e)}rotateY(e){return this.rotateOnAxis(Nf,e)}rotateZ(e){return this.rotateOnAxis(Ff,e)}translateOnAxis(e,t){return Df.copy(e).applyQuaternion(this.quaternion),this.position.add(Df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uf,e)}translateY(e){return this.translateOnAxis(Nf,e)}translateZ(e){return this.translateOnAxis(Ff,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ka.copy(e):ka.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(wo,ka,this.up):Pi.lookAt(ka,wo,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Pi),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bf),yr.child=e,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(f0),hh.child=e,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bf),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,h0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,u0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};dn.DEFAULT_UP=new z(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new z,Li=new z,uh=new z,Di=new z,vr=new z,Mr=new z,Of=new z,fh=new z,dh=new z,ph=new z,mh=new xt,gh=new xt,xh=new xt,fs=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ai.subVectors(s,t),Li.subVectors(i,t),uh.subVectors(e,t);let o=ai.dot(ai),a=ai.dot(Li),l=ai.dot(uh),c=Li.dot(Li),h=Li.dot(uh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return mh.setScalar(0),gh.setScalar(0),xh.setScalar(0),mh.fromBufferAttribute(e,t),gh.fromBufferAttribute(e,i),xh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(mh,r.x),o.addScaledVector(gh,r.y),o.addScaledVector(xh,r.z),o}static isFrontFacing(e,t,i,s){return ai.subVectors(i,t),Li.subVectors(e,t),ai.cross(Li).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ai.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;vr.subVectors(s,i),Mr.subVectors(r,i),fh.subVectors(e,i);let l=vr.dot(fh),c=Mr.dot(fh);if(l<=0&&c<=0)return t.copy(i);dh.subVectors(e,s);let h=vr.dot(dh),u=Mr.dot(dh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(vr,o);ph.subVectors(e,r);let f=vr.dot(ph),g=Mr.dot(ph);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Mr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Of.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Of,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(i).addScaledVector(vr,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},Va={h:0,s:0,l:0};function _h(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Le=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=su(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=_h(o,r,e+1/3),this.g=_h(o,r,e),this.b=_h(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let i=Wd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return dt.workingToColorSpace(_n.copy(this),e),Math.round(ot(_n.r*255,0,255))*65536+Math.round(ot(_n.g*255,0,255))*256+Math.round(ot(_n.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(_n.copy(this),t);let i=_n.r,s=_n.g,r=_n.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Lt){dt.workingToColorSpace(_n.copy(this),e);let t=_n.r,i=_n.g,s=_n.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+t,hs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hs),e.getHSL(Va);let i=Ro(hs.h,Va.h,t),s=Ro(hs.s,Va.s,t),r=Ro(hs.l,Va.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Le;Le.NAMES=Wd;var d0=0,ki=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=Bs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=sl,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(i.blending=this.blending),this.side!==Bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==il&&(i.blendSrc=this.blendSrc),this.blendDst!==sl&&(i.blendDst=this.blendDst),this.blendEquation!==ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wt=class extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ni=p0();function p0(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function m0(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=ot(n,-65504,65504),Ni.floatView[0]=n;let e=Ni.uint32View[0],t=e>>23&511;return Ni.baseTable[t]+((e&8388607)>>Ni.shiftTable[t])}function g0(n){let e=n>>10;return Ni.uint32View[0]=Ni.mantissaTable[Ni.offsetTable[e]+(n&1023)]+Ni.exponentTable[e],Ni.floatView[0]}var ms=class{static toHalfFloat(e){return m0(e)}static fromHalfFloat(e){return g0(e)}},$t=new z,Ga=new xe,x0=0,wt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Dh,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Er(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Er(t,this.array)),t}setX(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Er(t,this.array)),t}setY(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Er(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Er(t,this.array)),t}setW(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array),s=wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array),s=wn(s,this.array),r=wn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dh&&(e.usage=this.usage),e}};var Oo=class extends wt{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var zs=class extends wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var zo=class extends wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var je=class extends wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},_0=0,$n=new ct,yh=new dn,br=new z,zn=new hi,Eo=new hi,on=new z,At=class n extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ru(e)?zo:zs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,i){return $n.makeTranslation(e,t,i),this.applyMatrix4($n),this}scale(e,t,i){return $n.makeScale(e,t,i),this.applyMatrix4($n),this}lookAt(e){return yh.lookAt(e),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(zn.min,Eo.min),zn.expandByPoint(on),on.addVectors(zn.max,Eo.max),zn.expandByPoint(on)):(zn.expandByPoint(Eo.min),zn.expandByPoint(Eo.max))}zn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)on.fromBufferAttribute(a,c),l&&(br.fromBufferAttribute(e,c),on.add(br)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new z,l[C]=new z;let c=new z,h=new z,u=new z,d=new xe,f=new xe,g=new xe,x=new z,m=new z;function p(C,M,b){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let v=1/(f.x*g.y-g.x*f.y);isFinite(v)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(v),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(v),a[C].add(x),a[M].add(x),a[b].add(x),l[C].add(m),l[M].add(m),l[b].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,M=S.length;C<M;++C){let b=S[C],v=b.start,E=b.count;for(let P=v,L=v+E;P<L;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new z,_=new z,A=new z,w=new z;function I(C){A.fromBufferAttribute(s,C),w.copy(A);let M=a[C];y.copy(M),y.sub(A.multiplyScalar(A.dot(M))).normalize(),_.crossVectors(w,M);let v=_.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,v)}for(let C=0,M=S.length;C<M;++C){let b=S[C],v=b.start,E=b.count;for(let P=v,L=v+E;P<L;P+=3)I(e.getX(P+0)),I(e.getX(P+1)),I(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new wt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zf=new ct,Ds=new Fo,Ha=new yi,kf=new z,Wa=new z,Xa=new z,qa=new z,vh=new z,Ya=new z,Vf=new z,Za=new z,st=class extends dn{constructor(e=new At,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(vh.fromBufferAttribute(u,e),o?Ya.addScaledVector(vh,h):Ya.addScaledVector(vh.sub(t),h))}t.add(Ya)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ha.copy(i.boundingSphere),Ha.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(Ha.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Ha,kf)===null||Ds.origin.distanceToSquared(kf)>(e.far-e.near)**2))&&(zf.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(zf),!(i.boundingBox!==null&&Ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,A=y;_<A;_+=3){let w=a.getX(_),I=a.getX(_+1),C=a.getX(_+2);s=Ja(this,p,e,i,c,h,u,w,I,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=Ja(this,o,e,i,c,h,u,S,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,A=y;_<A;_+=3){let w=_,I=_+1,C=_+2;s=Ja(this,p,e,i,c,h,u,w,I,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=m,y=m+1,_=m+2;s=Ja(this,o,e,i,c,h,u,S,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function y0(n,e,t,i,s,r,o,a){let l;if(e.side===Kt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Bi,a),l===null)return null;Za.copy(a),Za.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Za);return c<t.near||c>t.far?null:{distance:c,point:Za.clone(),object:n}}function Ja(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Wa),n.getVertexPosition(l,Xa),n.getVertexPosition(c,qa);let h=y0(n,e,t,i,Wa,Xa,qa,Vf);if(h){let u=new z;fs.getBarycoord(Vf,Wa,Xa,qa,u),s&&(h.uv=fs.getInterpolatedAttribute(s,a,l,c,u,new xe)),r&&(h.uv1=fs.getInterpolatedAttribute(r,a,l,c,u,new xe)),o&&(h.normal=fs.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};fs.getNormal(Wa,Xa,qa,d.normal),h.face=d,h.barycoord=u}return h}var en=class n extends At{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function g(x,m,p,S,y,_,A,w,I,C,M){let b=_/I,v=A/C,E=_/2,P=A/2,L=w/2,N=I+1,F=C+1,k=0,B=0,$=new z;for(let J=0;J<F;J++){let ue=J*v-P;for(let pe=0;pe<N;pe++){let Se=pe*b-E;$[x]=Se*S,$[m]=ue*y,$[p]=L,c.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[p]=w>0?1:-1,h.push($.x,$.y,$.z),u.push(pe/I),u.push(1-J/C),k+=1}}for(let J=0;J<C;J++)for(let ue=0;ue<I;ue++){let pe=d+ue+N*J,Se=d+ue+N*(J+1),Oe=d+(ue+1)+N*(J+1),we=d+(ue+1)+N*J;l.push(pe,Se,we),l.push(Se,Oe,we),B+=6}a.addGroup(f,B,M),f+=B,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $s(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function vn(n){let e={};for(let t=0;t<n.length;t++){let i=$s(n[t]);for(let s in i)e[s]=i[s]}return e}function v0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ou(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Xd={clone:$s,merge:vn},M0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M0,this.fragmentShader=b0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=v0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ko=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},us=new z,Gf=new xe,Hf=new xe,an=class extends ko{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,Gf,Hf),t.subVectors(Hf,Gf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Co*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sr=-90,Tr=1,Ur=class extends dn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Sr,Tr,e,t);s.layers=this.layers,this.add(s);let r=new an(Sr,Tr,e,t);r.layers=this.layers,this.add(r);let o=new an(Sr,Tr,e,t);o.layers=this.layers,this.add(o);let a=new an(Sr,Tr,e,t);a.layers=this.layers,this.add(a);let l=new an(Sr,Tr,e,t);l.layers=this.layers,this.add(l);let c=new an(Sr,Tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Vo=class extends yn{constructor(e=[],t=Zs,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nr=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Vo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new en(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:Vi});r.uniforms.tEquirect.value=t;let o=new st(s,r),a=t.minFilter;return t.minFilter===fi&&(t.minFilter=fn),new Ur(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},ln=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},S0={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(S0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ln;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},gs=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var xs=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Wf=new z,Xf=new xt,qf=new xt,T0=new z,Yf=new ct,$a=new z,Mh=new yi,Zf=new ct,bh=new Fo,Go=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ch,this.bindMatrix=new ct,this.bindMatrixInverse=new ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,$a),this.boundingBox.expandByPoint($a)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,$a),this.boundingSphere.expandByPoint($a)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mh.copy(this.boundingSphere),Mh.applyMatrix4(s),e.ray.intersectsSphere(Mh)!==!1&&(Zf.copy(s).invert(),bh.copy(e.ray).applyMatrix4(Zf),!(this.boundingBox!==null&&bh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ch?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Id?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Xf.fromBufferAttribute(s.attributes.skinIndex,e),qf.fromBufferAttribute(s.attributes.skinWeight,e),Wf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=qf.getComponent(r);if(o!==0){let a=Xf.getComponent(r);Yf.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(T0.copy(Wf).applyMatrix4(Yf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Br=class extends dn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ho=class extends yn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Ln,h=Ln,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jf=new ct,w0=new ct,Wo=class n{constructor(e=[],t=[]){this.uuid=Ss(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ct)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ct;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:w0;Jf.multiplyMatrices(a,t[r]),Jf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ho(t,e,e,qn,An);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Br),this.bones.push(o),this.boneInverses.push(new ct().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}};var Sh=new z,E0=new z,A0=new rt,kn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Sh.subVectors(i,t).cross(E0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Sh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||A0.getNormalMatrix(e),s=this.coplanarPoint(Sh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Us=new yi,C0=new xe(.5,.5),Ka=new z,vi=class{constructor(e=new kn,t=new kn,i=new kn,s=new kn,r=new kn,o=new kn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],S=r[12],y=r[13],_=r[14],A=r[15];if(s[0].setComponents(c-o,f-h,p-g,A-S).normalize(),s[1].setComponents(c+o,f+h,p+g,A+S).normalize(),s[2].setComponents(c+a,f+u,p+x,A+y).normalize(),s[3].setComponents(c-a,f-u,p-x,A-y).normalize(),i)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,f-d,p-m,A-_).normalize();else if(s[4].setComponents(c-l,f-d,p-m,A-_).normalize(),t===li)s[5].setComponents(c+l,f+d,p+m,A+_).normalize();else if(t===Uo)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=C0.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ka.x=s.normal.x>0?e.max.x:e.min.x,Ka.y=s.normal.y>0?e.max.y:e.min.y,Ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jn=class extends yn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_s=class extends yn{constructor(e,t,i=bs,s,r,o,a=Ln,l=Ln,c,h=Rr,u=1){if(h!==Rr&&h!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xo=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ks=class n extends At{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new z,h=new xe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Dt=class n extends At{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;S(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function S(){let _=new z,A=new z,w=0,I=(t-e)/i;for(let C=0;C<=r;C++){let M=[],b=C/r,v=b*(t-e)+e;for(let E=0;E<=s;E++){let P=E/s,L=P*l+a,N=Math.sin(L),F=Math.cos(L);A.x=v*N,A.y=-b*i+m,A.z=v*F,u.push(A.x,A.y,A.z),_.set(N,I,F).normalize(),d.push(_.x,_.y,_.z),f.push(P,1-b),M.push(g++)}x.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){let b=x[M][C],v=x[M+1][C],E=x[M+1][C+1],P=x[M][C+1];(e>0||M!==0)&&(h.push(b,v,P),w+=3),(t>0||M!==r-1)&&(h.push(v,E,P),w+=3)}c.addGroup(p,w,0),p+=w}function y(_){let A=g,w=new xe,I=new z,C=0,M=_===!0?e:t,b=_===!0?1:-1;for(let E=1;E<=s;E++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let v=g;for(let E=0;E<=s;E++){let L=E/s*l+a,N=Math.cos(L),F=Math.sin(L);I.x=M*F,I.y=m*b,I.z=M*N,u.push(I.x,I.y,I.z),d.push(0,b,0),w.x=N*.5+.5,w.y=F*.5*b+.5,f.push(w.x,w.y),g++}for(let E=0;E<s;E++){let P=A+E,L=v+E;_===!0?h.push(L,L+1,P):h.push(L+1,L,P),C+=3}c.addGroup(p,C,_===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hl=class n extends At{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let y=new z,_=new z,A=new z;for(let w=0;w<t.length;w+=3)f(t[w+0],y),f(t[w+1],_),f(t[w+2],A),l(y,_,A,S)}function l(S,y,_,A){let w=A+1,I=[];for(let C=0;C<=w;C++){I[C]=[];let M=S.clone().lerp(_,C/w),b=y.clone().lerp(_,C/w),v=w-C;for(let E=0;E<=v;E++)E===0&&C===w?I[C][E]=M:I[C][E]=M.clone().lerp(b,E/v)}for(let C=0;C<w;C++)for(let M=0;M<2*(w-C)-1;M++){let b=Math.floor(M/2);M%2===0?(d(I[C][b+1]),d(I[C+1][b]),d(I[C][b])):(d(I[C][b+1]),d(I[C+1][b+1]),d(I[C+1][b]))}}function c(S){let y=new z;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(S),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let S=new z;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];let _=m(S)/2/Math.PI+.5,A=p(S)/Math.PI+.5;o.push(_,1-A)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let y=o[S+0],_=o[S+2],A=o[S+4],w=Math.max(y,_,A),I=Math.min(y,_,A);w>.9&&I<.1&&(y<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),A<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,y){let _=S*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){let S=new z,y=new z,_=new z,A=new z,w=new xe,I=new xe,C=new xe;for(let M=0,b=0;M<r.length;M+=9,b+=6){S.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),w.set(o[b+0],o[b+1]),I.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),A.copy(S).add(y).add(_).divideScalar(3);let v=m(A);x(w,b+0,S,v),x(I,b+2,y,v),x(C,b+4,_,v)}}function x(S,y,_,A){A<0&&S.x===1&&(o[y]=S.x-1),_.x===0&&_.z===0&&(o[y]=A/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new xe:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,s=[],r=[],o=[],a=new z,l=new ct;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ot(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ot(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Or=class extends Gn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new xe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ul=class extends Or{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function au(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var ja=new z,Th=new au,wh=new au,Eh=new au,Vs=class extends Gn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ja.subVectors(s[0],s[1]).add(s[0]),c=ja);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ja.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ja),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Th.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),wh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Eh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),wh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Eh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Th.calc(l),wh.calc(l),Eh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $f(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function R0(n,e){let t=1-n;return t*t*e}function I0(n,e){return 2*(1-n)*n*e}function P0(n,e){return n*n*e}function Io(n,e,t,i){return R0(n,e)+I0(n,t)+P0(n,i)}function L0(n,e){let t=1-n;return t*t*t*e}function D0(n,e){let t=1-n;return 3*t*t*n*e}function U0(n,e){return 3*(1-n)*n*n*e}function N0(n,e){return n*n*n*e}function Po(n,e,t,i,s){return L0(n,e)+D0(n,t)+U0(n,i)+N0(n,s)}var qo=class extends Gn{constructor(e=new xe,t=new xe,i=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Po(e,s.x,r.x,o.x,a.x),Po(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends Gn{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Po(e,s.x,r.x,o.x,a.x),Po(e,s.y,r.y,o.y,a.y),Po(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yo=class extends Gn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends Gn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends Gn{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Io(e,s.x,r.x,o.x),Io(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Gn{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Io(e,s.x,r.x,o.x),Io(e,s.y,r.y,o.y),Io(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set($f(a,l.x,c.x,h.x,u.x),$f(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},pl=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:Vs,CubicBezierCurve:qo,CubicBezierCurve3:fl,EllipseCurve:Or,LineCurve:Yo,LineCurve3:dl,QuadraticBezierCurve:Zo,QuadraticBezierCurve3:Jo,SplineCurve:$o}),ml=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new pl[s.type]().fromJSON(s))}return this}},Ko=class extends ml{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Yo(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Zo(this.currentPoint.clone(),new xe(e,t),new xe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new qo(this.currentPoint.clone(),new xe(e,t),new xe(i,s),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new $o(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Or(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gs=class extends Ko{constructor(e){super(e),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ko().fromJSON(s))}return this}};function F0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=qd(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=V0(n,e,r,t)),n.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=n[d],g=n[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return jo(r,o,t,a,l,c,0),o}function qd(n,e,t,i,s){let r;if(s===j0(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Kf(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Kf(o/i|0,n[o],n[o+1],r);return r&&zr(r,r.next)&&(ea(r),r=r.next),r}function Hs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(zr(t,t.next)||Bt(t.prev,t,t.next)===0)){if(ea(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function jo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&q0(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?O0(n,i,s,r):B0(n)){e.push(l.i,n.i,c.i),ea(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=z0(Hs(n),e),jo(n,e,t,i,s,r,2)):o===2&&k0(n,e,t,i,s,r):jo(Hs(n),e,t,i,s,r,1);break}}}function B0(n){let e=n.prev,t=n,i=n.next;if(Bt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ao(s,a,r,l,o,c,g.x,g.y)&&Bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function O0(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Bt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),p=Uh(f,g,e,t,i),S=Uh(x,m,e,t,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=p&&_&&_.z<=S;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ao(a,h,l,u,c,d,y.x,y.y)&&Bt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ao(a,h,l,u,c,d,_.x,_.y)&&Bt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ao(a,h,l,u,c,d,y.x,y.y)&&Bt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=S;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ao(a,h,l,u,c,d,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function z0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!zr(i,s)&&Zd(i,t,t.next,s)&&Qo(i,s)&&Qo(s,i)&&(e.push(i.i,t.i,s.i),ea(t),ea(t.next),t=n=s),t=t.next}while(t!==n);return Hs(t)}function k0(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&J0(o,a)){let l=Jd(o,a);o=Hs(o,o.next),l=Hs(l,l.next),jo(o,e,t,i,s,r,0),jo(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function V0(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=qd(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Z0(c))}s.sort(G0);for(let r=0;r<s.length;r++)t=H0(s[r],t);return t}function G0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function H0(n,e){let t=W0(n,e);if(!t)return e;let i=Jd(t,n);return Hs(i,i.next),Hs(t,t.next)}function W0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(zr(n,t))return t;do{if(zr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Yd(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Qo(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&X0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function X0(n,e){return Bt(n.prev,n,e.prev)<0&&Bt(e.next,n,n.next)<0}function q0(n,e,t,i){let s=n;do s.z===0&&(s.z=Uh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Y0(s)}function Y0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Uh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Z0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Yd(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Ao(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Yd(n,e,t,i,s,r,o,a)}function J0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!$0(n,e)&&(Qo(n,e)&&Qo(e,n)&&K0(n,e)&&(Bt(n.prev,n,e.prev)||Bt(n,e.prev,e))||zr(n,e)&&Bt(n.prev,n,n.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function zr(n,e){return n.x===e.x&&n.y===e.y}function Zd(n,e,t,i){let s=el(Bt(n,e,t)),r=el(Bt(n,e,i)),o=el(Bt(t,i,n)),a=el(Bt(t,i,e));return!!(s!==r&&o!==a||s===0&&Qa(n,t,e)||r===0&&Qa(n,i,e)||o===0&&Qa(t,n,i)||a===0&&Qa(t,e,i))}function Qa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function el(n){return n>0?1:n<0?-1:0}function $0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Zd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Qo(n,e){return Bt(n.prev,n,n.next)<0?Bt(n,e,n.next)>=0&&Bt(n,n.prev,e)>=0:Bt(n,e,n.prev)<0||Bt(n,n.next,e)<0}function K0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Jd(n,e){let t=Nh(n.i,n.x,n.y),i=Nh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Kf(n,e,t,i){let s=Nh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ea(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Nh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function j0(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Fh=class{static triangulate(e,t,i=2){return F0(e,t,i)}},Fs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];jf(e),Qf(i,e);let o=e.length;t.forEach(jf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Qf(i,t[l]);let a=Fh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function jf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Qf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var kr=class n extends At{constructor(e=new Gs([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Q0,y,_=!1,A,w,I,C;p&&(y=p.getSpacedPoints(h),_=!0,d=!1,A=p.computeFrenetFrames(h,!1),w=new z,I=new z,C=new z),d||(m=0,f=0,g=0,x=0);let M=a.extractPoints(c),b=M.shape,v=M.holes;if(!Fs.isClockWise(b)){b=b.reverse();for(let re=0,ae=v.length;re<ae;re++){let se=v[re];Fs.isClockWise(se)&&(v[re]=se.reverse())}}function P(re){let se=10000000000000001e-36,ie=re[0];for(let ye=1;ye<=re.length;ye++){let he=ye%re.length,ve=re[he],$e=ve.x-ie.x,Ke=ve.y-ie.y,U=$e*$e+Ke*Ke,T=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(ie.x),Math.abs(ie.y)),G=se*T*T;if(U<=G){re.splice(he,1),ye--;continue}ie=ve}}P(b),v.forEach(P);let L=v.length,N=b;for(let re=0;re<L;re++){let ae=v[re];b=b.concat(ae)}function F(re,ae,se){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ae,se)}let k=b.length;function B(re,ae,se){let ie,ye,he,ve=re.x-ae.x,$e=re.y-ae.y,Ke=se.x-re.x,U=se.y-re.y,T=ve*ve+$e*$e,G=ve*U-$e*Ke;if(Math.abs(G)>Number.EPSILON){let Y=Math.sqrt(T),Q=Math.sqrt(Ke*Ke+U*U),Z=ae.x-$e/Y,De=ae.y+ve/Y,Me=se.x-U/Q,Fe=se.y+Ke/Q,ze=((Me-Z)*U-(Fe-De)*Ke)/(ve*U-$e*Ke);ie=Z+ve*ze-re.x,ye=De+$e*ze-re.y;let me=ie*ie+ye*ye;if(me<=2)return new xe(ie,ye);he=Math.sqrt(me/2)}else{let Y=!1;ve>Number.EPSILON?Ke>Number.EPSILON&&(Y=!0):ve<-Number.EPSILON?Ke<-Number.EPSILON&&(Y=!0):Math.sign($e)===Math.sign(U)&&(Y=!0),Y?(ie=-$e,ye=ve,he=Math.sqrt(T)):(ie=ve,ye=$e,he=Math.sqrt(T/2))}return new xe(ie/he,ye/he)}let $=[];for(let re=0,ae=N.length,se=ae-1,ie=re+1;re<ae;re++,se++,ie++)se===ae&&(se=0),ie===ae&&(ie=0),$[re]=B(N[re],N[se],N[ie]);let J=[],ue,pe=$.concat();for(let re=0,ae=L;re<ae;re++){let se=v[re];ue=[];for(let ie=0,ye=se.length,he=ye-1,ve=ie+1;ie<ye;ie++,he++,ve++)he===ye&&(he=0),ve===ye&&(ve=0),ue[ie]=B(se[ie],se[he],se[ve]);J.push(ue),pe=pe.concat(ue)}let Se;if(m===0)Se=Fs.triangulateShape(N,v);else{let re=[],ae=[];for(let se=0;se<m;se++){let ie=se/m,ye=f*Math.cos(ie*Math.PI/2),he=g*Math.sin(ie*Math.PI/2)+x;for(let ve=0,$e=N.length;ve<$e;ve++){let Ke=F(N[ve],$[ve],he);Ae(Ke.x,Ke.y,-ye),ie===0&&re.push(Ke)}for(let ve=0,$e=L;ve<$e;ve++){let Ke=v[ve];ue=J[ve];let U=[];for(let T=0,G=Ke.length;T<G;T++){let Y=F(Ke[T],ue[T],he);Ae(Y.x,Y.y,-ye),ie===0&&U.push(Y)}ie===0&&ae.push(U)}}Se=Fs.triangulateShape(re,ae)}let Oe=Se.length,we=g+x;for(let re=0;re<k;re++){let ae=d?F(b[re],pe[re],we):b[re];_?(I.copy(A.normals[0]).multiplyScalar(ae.x),w.copy(A.binormals[0]).multiplyScalar(ae.y),C.copy(y[0]).add(I).add(w),Ae(C.x,C.y,C.z)):Ae(ae.x,ae.y,0)}for(let re=1;re<=h;re++)for(let ae=0;ae<k;ae++){let se=d?F(b[ae],pe[ae],we):b[ae];_?(I.copy(A.normals[re]).multiplyScalar(se.x),w.copy(A.binormals[re]).multiplyScalar(se.y),C.copy(y[re]).add(I).add(w),Ae(C.x,C.y,C.z)):Ae(se.x,se.y,u/h*re)}for(let re=m-1;re>=0;re--){let ae=re/m,se=f*Math.cos(ae*Math.PI/2),ie=g*Math.sin(ae*Math.PI/2)+x;for(let ye=0,he=N.length;ye<he;ye++){let ve=F(N[ye],$[ye],ie);Ae(ve.x,ve.y,u+se)}for(let ye=0,he=v.length;ye<he;ye++){let ve=v[ye];ue=J[ye];for(let $e=0,Ke=ve.length;$e<Ke;$e++){let U=F(ve[$e],ue[$e],ie);_?Ae(U.x,U.y+y[h-1].y,y[h-1].x+se):Ae(U.x,U.y,u+se)}}}q(),ee();function q(){let re=s.length/3;if(d){let ae=0,se=k*ae;for(let ie=0;ie<Oe;ie++){let ye=Se[ie];Ee(ye[2]+se,ye[1]+se,ye[0]+se)}ae=h+m*2,se=k*ae;for(let ie=0;ie<Oe;ie++){let ye=Se[ie];Ee(ye[0]+se,ye[1]+se,ye[2]+se)}}else{for(let ae=0;ae<Oe;ae++){let se=Se[ae];Ee(se[2],se[1],se[0])}for(let ae=0;ae<Oe;ae++){let se=Se[ae];Ee(se[0]+k*h,se[1]+k*h,se[2]+k*h)}}i.addGroup(re,s.length/3-re,0)}function ee(){let re=s.length/3,ae=0;Te(N,ae),ae+=N.length;for(let se=0,ie=v.length;se<ie;se++){let ye=v[se];Te(ye,ae),ae+=ye.length}i.addGroup(re,s.length/3-re,1)}function Te(re,ae){let se=re.length;for(;--se>=0;){let ie=se,ye=se-1;ye<0&&(ye=re.length-1);for(let he=0,ve=h+m*2;he<ve;he++){let $e=k*he,Ke=k*(he+1),U=ae+ie+$e,T=ae+ye+$e,G=ae+ye+Ke,Y=ae+ie+Ke;et(U,T,G,Y)}}}function Ae(re,ae,se){l.push(re),l.push(ae),l.push(se)}function Ee(re,ae,se){lt(re),lt(ae),lt(se);let ie=s.length/3,ye=S.generateTopUV(i,s,ie-3,ie-2,ie-1);O(ye[0]),O(ye[1]),O(ye[2])}function et(re,ae,se,ie){lt(re),lt(ae),lt(ie),lt(ae),lt(se),lt(ie);let ye=s.length/3,he=S.generateSideWallUV(i,s,ye-6,ye-3,ye-2,ye-1);O(he[0]),O(he[1]),O(he[3]),O(he[1]),O(he[2]),O(he[3])}function lt(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function O(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return eg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new pl[s.type]().fromJSON(s)),new n(i,e.options)}},Q0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new xe(r,o),new xe(a,l),new xe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new xe(o,1-l),new xe(c,1-u),new xe(d,1-g),new xe(x,1-p)]:[new xe(a,1-l),new xe(h,1-u),new xe(f,1-g),new xe(m,1-p)]}};function eg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ws=class n extends hl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ta=class n extends At{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new z,d=new xe,f=new z,g=new z,x=new z,m=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let S=0;S<=t;S++){let y=i+S*h*s,_=Math.sin(y),A=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*_,u.y=e[w].y,u.z=e[w].x*A,o.push(u.x,u.y,u.z),d.x=S/t,d.y=w/(e.length-1),a.push(d.x,d.y);let I=l[3*w+0]*_,C=l[3*w+1],M=l[3*w+0]*A;c.push(I,C,M)}}for(let S=0;S<t;S++)for(let y=0;y<e.length-1;y++){let _=y+S*e.length,A=_,w=_+e.length,I=_+e.length+1,C=_+1;r.push(A,w,C),r.push(I,C,w)}this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("uv",new je(a,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var tn=class n extends At{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let S=p*d-o;for(let y=0;y<c;y++){let _=y*u-r;g.push(_,-S,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let y=S+c*p,_=S+c*(p+1),A=S+1+c*(p+1),w=S+1+c*p;f.push(y,_,w),f.push(_,A,w)}this.setIndex(f),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var pn=class n extends At{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,d=new z,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let S=[],y=p/i,_=0;p===0&&o===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(w+_,1-y),S.push(c++)}h.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){let y=h[p][S+1],_=h[p][S],A=h[p+1][S],w=h[p+1][S+1];(p!==0||o>0)&&f.push(y,_,w),(p!==i-1||l<Math.PI)&&f.push(_,A,w)}this.setIndex(f),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xs=class n extends At{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new z,u=new z,d=new z;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;o.push(x,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vr=class n extends At{constructor(e=new Jo(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new xe,h=new z,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),S(),p()}function m(y){h=e.getPointAt(y/t,h);let _=o.normals[y],A=o.binormals[y];for(let w=0;w<=s;w++){let I=w/s*Math.PI*2,C=Math.sin(I),M=-Math.cos(I);l.x=M*_.x+C*A.x,l.y=M*_.y+C*A.y,l.z=M*_.z+C*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let A=(s+1)*(y-1)+(_-1),w=(s+1)*y+(_-1),I=(s+1)*y+_,C=(s+1)*(y-1)+_;g.push(A,w,C),g.push(w,I,C)}}function S(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)c.x=y/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new pl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ot=class extends ki{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Le(16777215),this.specular=new Le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vc,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var zt=class extends ki{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vc,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gr=class extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gl=class extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function tg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var qs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xl=class extends qs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ih:r=e,a=2*t-i;break;case Ph:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:o=e,l=2*i-t;break;case Ph:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+S*o[c+A]+y*o[l+A]+_*o[u+A];return r}},_l=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},yl=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tl(t,this.TimeBufferType),this.values=tl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:tl(e.times,Array),values:tl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Lo:t=this.InterpolantFactoryMethodDiscrete;break;case ol:t=this.InterpolantFactoryMethodLinear;break;case nl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return nl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&tg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===nl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=ol;var ys=class extends Hn{constructor(e,t,i){super(e,t,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Lo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};vl.prototype.ValueTypeName="color";var Ml=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};Ml.prototype.ValueTypeName="number";var bl=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ci.slerpFlat(r,0,o,c-a,o,c,l);return r}},na=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Hn{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Lo;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};Sl.prototype.ValueTypeName="vector";var Cr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Tl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},$d=new Tl,Ms=class{constructor(e){this.manager=e!==void 0?e:$d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ms.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui={},Bh=class extends Error{constructor(e,t){super(e),this.response=t}},wl=class extends Ms{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Cr.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:i,onError:s});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ui[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){S();function S(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let w=0,I=h.length;w<I;w++){let C=h[w];C.onProgress&&C.onProgress(A)}p.enqueue(_),S()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Bh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Cr.add(`file:${e}`,c);let h=Ui[e];delete Ui[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ui[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ui[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var wr=new WeakMap,El=class extends Ms{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Cr.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=wr.get(o);u===void 0&&(u=[],wr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Pr("img");function l(){h(),t&&t(this);let u=wr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}wr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Cr.remove(`image:${e}`);let d=wr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}wr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Cr.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ia=class extends Ms{constructor(e){super(e)}load(e,t,i,s){let r=this,o=new Ho,a=new wl(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:_i,o.wrapT=c.wrapT!==void 0?c.wrapT:_i,o.magFilter=c.magFilter!==void 0?c.magFilter:fn,o.minFilter=c.minFilter!==void 0?c.minFilter:fn,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=fi),c.mipmapCount===1&&(o.minFilter=fn),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},i,s),o}},sa=class extends Ms{constructor(e){super(e)}load(e,t,i,s){let r=new yn,o=new El(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ra=class extends dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Hr=class extends ra{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ah=new ct,ed=new z,td=new z,Oh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vi,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(ed),td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(td),t.updateMatrixWorld(),Ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Mi=class extends ko{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zh=class extends Oh{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends ra{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new zh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Al=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var lu="\\[\\]\\.:\\/",ng=new RegExp("["+lu+"]","g"),cu="[^"+lu+"]",ig="[^"+lu.replace("\\.","")+"]",sg=/((?:WC+[\/:])*)/.source.replace("WC",cu),rg=/(WCOD+)?/.source.replace("WCOD",ig),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),lg=new RegExp("^"+sg+rg+og+ag+"$"),cg=["material","materials","bones","map"],kh=class{constructor(e,t,i){let s=i||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},It=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ng,"")}static parseTrackName(e){let t=lg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=kh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pv=new Float32Array(1);function hu(n,e,t,i){let s=hg(i);switch(t){case jh:return n*e;case eu:return n*e/s.components*s.byteLength;case Hl:return n*e/s.components*s.byteLength;case tu:return n*e*2/s.components*s.byteLength;case Wl:return n*e*2/s.components*s.byteLength;case Qh:return n*e*3/s.components*s.byteLength;case qn:return n*e*4/s.components*s.byteLength;case Xl:return n*e*4/s.components*s.byteLength;case ca:case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ua:case fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yl:case Jl:return Math.max(n,16)*Math.max(e,8)/4;case ql:case Zl:return Math.max(n,8)*Math.max(e,8)/2;case $l:case Kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case dc:case pc:case mc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gc:case xc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _c:case yc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hg(n){switch(n){case Wn:case Zh:return{byteLength:1,components:1};case Wr:case Jh:case Xn:return{byteLength:2,components:1};case Vl:case Gl:return{byteLength:2,components:4};case bs:case kl:case An:return{byteLength:4,components:1};case $h:case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function vp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function _g(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ag=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Lg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Dg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Gg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Hg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Wg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",$g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ix=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ox=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ux=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,px=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,xx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_x=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Cx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Px=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ux=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,n1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,i1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,s1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,o1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,l1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,f1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,d1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,x1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,w1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,E1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,A1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,P1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,L1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,D1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,N1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,B1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,z1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,k1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,V1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,H1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Y1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Z1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,K1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:yg,alphahash_pars_fragment:vg,alphamap_fragment:Mg,alphamap_pars_fragment:bg,alphatest_fragment:Sg,alphatest_pars_fragment:Tg,aomap_fragment:wg,aomap_pars_fragment:Eg,batching_pars_vertex:Ag,batching_vertex:Cg,begin_vertex:Rg,beginnormal_vertex:Ig,bsdfs:Pg,iridescence_fragment:Lg,bumpmap_pars_fragment:Dg,clipping_planes_fragment:Ug,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:Fg,clipping_planes_vertex:Bg,color_fragment:Og,color_pars_fragment:zg,color_pars_vertex:kg,color_vertex:Vg,common:Gg,cube_uv_reflection_fragment:Hg,defaultnormal_vertex:Wg,displacementmap_pars_vertex:Xg,displacementmap_vertex:qg,emissivemap_fragment:Yg,emissivemap_pars_fragment:Zg,colorspace_fragment:Jg,colorspace_pars_fragment:$g,envmap_fragment:Kg,envmap_common_pars_fragment:jg,envmap_pars_fragment:Qg,envmap_pars_vertex:ex,envmap_physical_pars_fragment:ux,envmap_vertex:tx,fog_vertex:nx,fog_pars_vertex:ix,fog_fragment:sx,fog_pars_fragment:rx,gradientmap_pars_fragment:ox,lightmap_pars_fragment:ax,lights_lambert_fragment:lx,lights_lambert_pars_fragment:cx,lights_pars_begin:hx,lights_toon_fragment:fx,lights_toon_pars_fragment:dx,lights_phong_fragment:px,lights_phong_pars_fragment:mx,lights_physical_fragment:gx,lights_physical_pars_fragment:xx,lights_fragment_begin:_x,lights_fragment_maps:yx,lights_fragment_end:vx,logdepthbuf_fragment:Mx,logdepthbuf_pars_fragment:bx,logdepthbuf_pars_vertex:Sx,logdepthbuf_vertex:Tx,map_fragment:wx,map_pars_fragment:Ex,map_particle_fragment:Ax,map_particle_pars_fragment:Cx,metalnessmap_fragment:Rx,metalnessmap_pars_fragment:Ix,morphinstance_vertex:Px,morphcolor_vertex:Lx,morphnormal_vertex:Dx,morphtarget_pars_vertex:Ux,morphtarget_vertex:Nx,normal_fragment_begin:Fx,normal_fragment_maps:Bx,normal_pars_fragment:Ox,normal_pars_vertex:zx,normal_vertex:kx,normalmap_pars_fragment:Vx,clearcoat_normal_fragment_begin:Gx,clearcoat_normal_fragment_maps:Hx,clearcoat_pars_fragment:Wx,iridescence_pars_fragment:Xx,opaque_fragment:qx,packing:Yx,premultiplied_alpha_fragment:Zx,project_vertex:Jx,dithering_fragment:$x,dithering_pars_fragment:Kx,roughnessmap_fragment:jx,roughnessmap_pars_fragment:Qx,shadowmap_pars_fragment:e1,shadowmap_pars_vertex:t1,shadowmap_vertex:n1,shadowmask_pars_fragment:i1,skinbase_vertex:s1,skinning_pars_vertex:r1,skinning_vertex:o1,skinnormal_vertex:a1,specularmap_fragment:l1,specularmap_pars_fragment:c1,tonemapping_fragment:h1,tonemapping_pars_fragment:u1,transmission_fragment:f1,transmission_pars_fragment:d1,uv_pars_fragment:p1,uv_pars_vertex:m1,uv_vertex:g1,worldpos_vertex:x1,background_vert:_1,background_frag:y1,backgroundCube_vert:v1,backgroundCube_frag:M1,cube_vert:b1,cube_frag:S1,depth_vert:T1,depth_frag:w1,distanceRGBA_vert:E1,distanceRGBA_frag:A1,equirect_vert:C1,equirect_frag:R1,linedashed_vert:I1,linedashed_frag:P1,meshbasic_vert:L1,meshbasic_frag:D1,meshlambert_vert:U1,meshlambert_frag:N1,meshmatcap_vert:F1,meshmatcap_frag:B1,meshnormal_vert:O1,meshnormal_frag:z1,meshphong_vert:k1,meshphong_frag:V1,meshphysical_vert:G1,meshphysical_frag:H1,meshtoon_vert:W1,meshtoon_frag:X1,points_vert:q1,points_frag:Y1,shadow_vert:Z1,shadow_frag:J1,sprite_vert:$1,sprite_frag:K1},Re={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Si={basic:{uniforms:vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Le(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:vn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:vn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Le(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:vn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:vn([Re.points,Re.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:vn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:vn([Re.common,Re.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:vn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:vn([Re.sprite,Re.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:vn([Re.common,Re.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:vn([Re.lights,Re.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Si.physical={uniforms:vn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Mc={r:0,b:0,g:0},Ks=new Kn,j1=new ct;function Q1(n,e,t,i,s,r,o){let a=new Le(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,A=g(y);A===null?p(a,l):A&&A.isColor&&(p(A,1),_=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===aa)?(h===void 0&&(h=new st(new en(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:$s(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ks.copy(_.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(j1.makeRotationFromEuler(Ks)),h.material.toneMapped=dt.getTransfer(A.colorSpace)!==_t,(u!==A||d!==A.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new st(new tn(2,2),new Vn({name:"BackgroundMaterial",uniforms:$s(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=dt.getTransfer(A.colorSpace)!==_t,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Mc,ou(n)),i.buffers.color.setClear(Mc.r,Mc.g,Mc.b,_,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:S}}function e_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(b,v,E,P,L){let N=!1,F=u(P,E,v);r!==F&&(r=F,c(r.object)),N=f(b,P,E,L),N&&g(b,P,E,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(b,v,E,P),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,v,E){let P=E.wireframe===!0,L=i[b.id];L===void 0&&(L={},i[b.id]=L);let N=L[v.id];N===void 0&&(N={},L[v.id]=N);let F=N[P];return F===void 0&&(F=d(l()),N[P]=F),F}function d(b){let v=[],E=[],P=[];for(let L=0;L<t;L++)v[L]=0,E[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:E,attributeDivisors:P,object:b,attributes:{},index:null}}function f(b,v,E,P){let L=r.attributes,N=v.attributes,F=0,k=E.getAttributes();for(let B in k)if(k[B].location>=0){let J=L[B],ue=N[B];if(ue===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor)),J===void 0||J.attribute!==ue||ue&&J.data!==ue.data)return!0;F++}return r.attributesNum!==F||r.index!==P}function g(b,v,E,P){let L={},N=v.attributes,F=0,k=E.getAttributes();for(let B in k)if(k[B].location>=0){let J=N[B];J===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));let ue={};ue.attribute=J,J&&J.data&&(ue.data=J.data),L[B]=ue,F++}r.attributes=L,r.attributesNum=F,r.index=P}function x(){let b=r.newAttributes;for(let v=0,E=b.length;v<E;v++)b[v]=0}function m(b){p(b,0)}function p(b,v){let E=r.newAttributes,P=r.enabledAttributes,L=r.attributeDivisors;E[b]=1,P[b]===0&&(n.enableVertexAttribArray(b),P[b]=1),L[b]!==v&&(n.vertexAttribDivisor(b,v),L[b]=v)}function S(){let b=r.newAttributes,v=r.enabledAttributes;for(let E=0,P=v.length;E<P;E++)v[E]!==b[E]&&(n.disableVertexAttribArray(E),v[E]=0)}function y(b,v,E,P,L,N,F){F===!0?n.vertexAttribIPointer(b,v,E,L,N):n.vertexAttribPointer(b,v,E,P,L,N)}function _(b,v,E,P){x();let L=P.attributes,N=E.getAttributes(),F=v.defaultAttributeValues;for(let k in N){let B=N[k];if(B.location>=0){let $=L[k];if($===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&($=b.instanceColor)),$!==void 0){let J=$.normalized,ue=$.itemSize,pe=e.get($);if(pe===void 0)continue;let Se=pe.buffer,Oe=pe.type,we=pe.bytesPerElement,q=Oe===n.INT||Oe===n.UNSIGNED_INT||$.gpuType===kl;if($.isInterleavedBufferAttribute){let ee=$.data,Te=ee.stride,Ae=$.offset;if(ee.isInstancedInterleavedBuffer){for(let Ee=0;Ee<B.locationSize;Ee++)p(B.location+Ee,ee.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ee=0;Ee<B.locationSize;Ee++)m(B.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,Se);for(let Ee=0;Ee<B.locationSize;Ee++)y(B.location+Ee,ue/B.locationSize,Oe,J,Te*we,(Ae+ue/B.locationSize*Ee)*we,q)}else{if($.isInstancedBufferAttribute){for(let ee=0;ee<B.locationSize;ee++)p(B.location+ee,$.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ee=0;ee<B.locationSize;ee++)m(B.location+ee);n.bindBuffer(n.ARRAY_BUFFER,Se);for(let ee=0;ee<B.locationSize;ee++)y(B.location+ee,ue/B.locationSize,Oe,J,ue*we,ue/B.locationSize*ee*we,q)}}else if(F!==void 0){let J=F[k];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(B.location,J);break;case 3:n.vertexAttrib3fv(B.location,J);break;case 4:n.vertexAttrib4fv(B.location,J);break;default:n.vertexAttrib1fv(B.location,J)}}}}S()}function A(){C();for(let b in i){let v=i[b];for(let E in v){let P=v[E];for(let L in P)h(P[L].object),delete P[L];delete v[E]}delete i[b]}}function w(b){if(i[b.id]===void 0)return;let v=i[b.id];for(let E in v){let P=v[E];for(let L in P)h(P[L].object),delete P[L];delete v[E]}delete i[b.id]}function I(b){for(let v in i){let E=i[v];if(E[b.id]===void 0)continue;let P=E[b.id];for(let L in P)h(P[L].object),delete P[L];delete E[b.id]}}function C(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function t_(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function n_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==qn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let C=I===Xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Wn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==An&&!C)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:A,maxSamples:w}}function i_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new kn,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:i,y=S*4,_=p.clippingState||null;l.value=_,_=h(g,d,y,f);for(let A=0;A!==y;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function s_(n){let e=new WeakMap;function t(o,a){return a===Bl?o.mapping=Zs:a===Ol&&(o.mapping=Js),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Bl||a===Ol)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Nr(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Zr=4,Kd=[.125,.215,.35,.446,.526,.582],er=20,uu=new Mi,jd=new Le,fu=null,du=0,pu=0,mu=!1,Qs=(1+Math.sqrt(5))/2,Yr=1/Qs,Qd=[new z(-Qs,Yr,0),new z(Qs,Yr,0),new z(-Yr,0,Qs),new z(Yr,0,Qs),new z(0,Qs,-Yr),new z(0,Qs,Yr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],r_=new z,Tc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=r_}=r;fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fu,du,pu),this._renderer.xr.enabled=mu,e.scissorTest=!1,bc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zs||e.mapping===Js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Xn,format:qn,colorSpace:Oi,depthBuffer:!1},s=ep(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ep(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=o_(r)),this._blurMaterial=a_(r,e,t)}return s}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,uu)}_sceneToCubeUV(e,t,i,s,r){let l=new an(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(jd),u.toneMapping=ui,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Wt({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),m=new st(new en,x),p=!1,S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,p=!0):(x.color.copy(jd),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let A=this._cubeSize;bc(s,_*A,y>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=S}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Zs||e.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;bc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,uu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qd[(s-r-1)%Qd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new st(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*er-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):er;m>er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${er}`);let p=[],S=0;for(let I=0;I<er;++I){let C=I/x,M=Math.exp(-C*C/2);p.push(M),I===0?S+=M:I<m&&(S+=2*M)}for(let I=0;I<p.length;I++)p[I]=p[I]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let _=this._sizeLods[s],A=3*_*(s>y-Zr?s-y+Zr:0),w=4*(this._cubeSize-_);bc(t,A,w,3*_,2*_),l.setRenderTarget(t),l.render(u,uu)}};function o_(n){let e=[],t=[],i=[],s=n,r=n-Zr+1+Kd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Zr?l=Kd[o-n+Zr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*f),y=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let w=0;w<f;w++){let I=w%3*2/3-1,C=w>2?0:-1,M=[I,C,0,I+2/3,C,0,I+2/3,C+1,0,I,C,0,I+2/3,C+1,0,I,C+1,0];S.set(M,x*g*w),y.set(d,m*g*w);let b=[w,w,w,w,w,w];_.set(b,p*g*w)}let A=new At;A.setAttribute("position",new wt(S,x)),A.setAttribute("uv",new wt(y,m)),A.setAttribute("faceIndex",new wt(_,p)),e.push(A),s>Zr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ep(n,e,t){let i=new En(n,e,t);return i.texture.mapping=aa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function a_(n,e,t){let i=new Float32Array(er),s=new z(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function tp(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function np(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function wu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function l_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Bl||l===Ol,h=l===Zs||l===Js;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Tc(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Tc(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function c_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Lr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function h_(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let S=f.array;x=f.version;for(let y=0,_=S.length;y<_;y+=3){let A=S[y+0],w=S[y+1],I=S[y+2];d.push(A,w,w,I,I,A)}}else if(g!==void 0){let S=g.array;x=g.version;for(let y=0,_=S.length/3-1;y<_;y+=3){let A=y+0,w=y+1,I=y+2;d.push(A,w,w,I,I,A)}}else return;let m=new(ru(d)?zo:zs)(d,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function u_(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*x[S];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function f_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function d_(n,e,t){let i=new WeakMap,s=new xt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let M=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*A*4*u),I=new No(w,_,A,u);I.type=An,I.needsUpdate=!0;let C=y*4;for(let b=0;b<u;b++){let v=m[b],E=p[b],P=S[b],L=_*A*4*b;for(let N=0;N<v.count;N++){let F=N*C;f===!0&&(s.fromBufferAttribute(v,N),w[L+F+0]=s.x,w[L+F+1]=s.y,w[L+F+2]=s.z,w[L+F+3]=0),g===!0&&(s.fromBufferAttribute(E,N),w[L+F+4]=s.x,w[L+F+5]=s.y,w[L+F+6]=s.z,w[L+F+7]=0),x===!0&&(s.fromBufferAttribute(P,N),w[L+F+8]=s.x,w[L+F+9]=s.y,w[L+F+10]=s.z,w[L+F+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new xe(_,A)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function p_(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Mp=new yn,ip=new _s(1,1),bp=new No,Sp=new cl,Tp=new Vo,sp=[],rp=[],op=new Float32Array(16),ap=new Float32Array(9),lp=new Float32Array(4);function $r(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=sp[s];if(r===void 0&&(r=new Float32Array(s),sp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wc(n,e){let t=rp[e];t===void 0&&(t=new Int32Array(e),rp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function m_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function __(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function y_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;lp.set(i),n.uniformMatrix2fv(this.addr,!1,lp),sn(t,i)}}function v_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;ap.set(i),n.uniformMatrix3fv(this.addr,!1,ap),sn(t,i)}}function M_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;op.set(i),n.uniformMatrix4fv(this.addr,!1,op),sn(t,i)}}function b_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function S_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function E_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function I_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ip.compareFunction=nu,r=ip):r=Mp,t.setTexture2D(e||r,s)}function P_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Sp,s)}function L_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Tp,s)}function D_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||bp,s)}function U_(n){switch(n){case 5126:return m_;case 35664:return g_;case 35665:return x_;case 35666:return __;case 35674:return y_;case 35675:return v_;case 35676:return M_;case 5124:case 35670:return b_;case 35667:case 35671:return S_;case 35668:case 35672:return T_;case 35669:case 35673:return w_;case 5125:return E_;case 36294:return A_;case 36295:return C_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}function N_(n,e){n.uniform1fv(this.addr,e)}function F_(n,e){let t=$r(e,this.size,2);n.uniform2fv(this.addr,t)}function B_(n,e){let t=$r(e,this.size,3);n.uniform3fv(this.addr,t)}function O_(n,e){let t=$r(e,this.size,4);n.uniform4fv(this.addr,t)}function z_(n,e){let t=$r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function k_(n,e){let t=$r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function V_(n,e){let t=$r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function G_(n,e){n.uniform1iv(this.addr,e)}function H_(n,e){n.uniform2iv(this.addr,e)}function W_(n,e){n.uniform3iv(this.addr,e)}function X_(n,e){n.uniform4iv(this.addr,e)}function q_(n,e){n.uniform1uiv(this.addr,e)}function Y_(n,e){n.uniform2uiv(this.addr,e)}function Z_(n,e){n.uniform3uiv(this.addr,e)}function J_(n,e){n.uniform4uiv(this.addr,e)}function $_(n,e,t){let i=this.cache,s=e.length,r=wc(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Mp,r[o])}function K_(n,e,t){let i=this.cache,s=e.length,r=wc(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Sp,r[o])}function j_(n,e,t){let i=this.cache,s=e.length,r=wc(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Tp,r[o])}function Q_(n,e,t){let i=this.cache,s=e.length,r=wc(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bp,r[o])}function ey(n){switch(n){case 5126:return N_;case 35664:return F_;case 35665:return B_;case 35666:return O_;case 35674:return z_;case 35675:return k_;case 35676:return V_;case 5124:case 35670:return G_;case 35667:case 35671:return H_;case 35668:case 35672:return W_;case 35669:case 35673:return X_;case 5125:return q_;case 36294:return Y_;case 36295:return Z_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return Q_}}var xu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=U_(t.type)}},_u=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ey(t.type)}},yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},gu=/(\w+)(\])?(\[|\.)?/g;function cp(n,e){n.seq.push(e),n.map[e.id]=e}function ty(n,e,t){let i=n.name,s=i.length;for(gu.lastIndex=0;;){let r=gu.exec(i),o=gu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cp(t,c===void 0?new xu(a,n,e):new _u(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new yu(a),cp(t,u)),t=u}}}var Jr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);ty(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function hp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ny=37297,iy=0;function sy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var up=new rt;function ry(n){dt._getMatrix(up,dt.workingColorSpace,n);let e=`mat3( ${up.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Do:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+sy(n.getShaderSource(e),a)}else return r}function oy(n,e){let t=ry(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ay(n,e){let t;switch(e){case Td:t="Linear";break;case wd:t="Reinhard";break;case Ed:t="Cineon";break;case Ad:t="ACESFilmic";break;case Rd:t="AgX";break;case Fl:t="Neutral";break;case Cd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sc=new z;function ly(){dt.getLuminanceCoefficients(Sc);let n=Sc.x.toFixed(4),e=Sc.y.toFixed(4),t=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function hy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function uy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function da(n){return n!==""}function dp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(n){return n.replace(fy,py)}var dy=new Map;function py(n,e){let t=at[e];if(t===void 0){let i=dy.get(e);if(i!==void 0)t=at[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vu(t)}var my=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(n){return n.replace(my,gy)}function gy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function xy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function _y(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Zs:case Js:e="ENVMAP_TYPE_CUBE";break;case aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Js&&(e="ENVMAP_MODE_REFRACTION"),e}function vy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case oa:e="ENVMAP_BLENDING_MULTIPLY";break;case bd:e="ENVMAP_BLENDING_MIX";break;case Sd:e="ENVMAP_BLENDING_ADD";break}return e}function My(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function by(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=xy(t),c=_y(t),h=yy(t),u=vy(t),d=My(t),f=cy(t),g=hy(r),x=s.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(da).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(da).join(`
`),p.length>0&&(p+=`
`)):(m=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),p=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?at.tonemapping_pars_fragment:"",t.toneMapping!==ui?ay("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,oy("linearToOutputTexel",t.outputColorSpace),ly(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),o=vu(o),o=dp(o,t),o=pp(o,t),a=vu(a),a=dp(a,t),a=pp(a,t),o=mp(o),a=mp(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=S+m+o,_=S+p+a,A=hp(s,s.VERTEX_SHADER,y),w=hp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,A),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(v){if(n.debug.checkShaderErrors){let E=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(A)||"",L=s.getShaderInfoLog(w)||"",N=E.trim(),F=P.trim(),k=L.trim(),B=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,w);else{let J=fp(s,A,"vertex"),ue=fp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+N+`
`+J+`
`+ue)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||k==="")&&($=!1);$&&(v.diagnostics={runnable:B,programLog:N,vertexShader:{log:F,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(A),s.deleteShader(w),C=new Jr(s,x),M=uy(s,x)}let C;this.getUniforms=function(){return C===void 0&&I(this),C};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,ny)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}var Sy=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bu(e),t.set(e,i)),i}},bu=class{constructor(e){this.id=Sy++,this.code=e,this.usedTimes=0}};function Ty(n,e,t,i,s,r,o){let a=new Bo,l=new Mu,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,v,E,P){let L=E.fog,N=P.geometry,F=M.isMeshStandardMaterial?E.environment:null,k=(M.isMeshStandardMaterial?t:e).get(M.envMap||F),B=k&&k.mapping===aa?k.image.height:null,$=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ue=J!==void 0?J.length:0,pe=0;N.morphAttributes.position!==void 0&&(pe=1),N.morphAttributes.normal!==void 0&&(pe=2),N.morphAttributes.color!==void 0&&(pe=3);let Se,Oe,we,q;if($){let le=Si[$];Se=le.vertexShader,Oe=le.fragmentShader}else Se=M.vertexShader,Oe=M.fragmentShader,l.update(M),we=l.getVertexShaderID(M),q=l.getFragmentShaderID(M);let ee=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),Ae=P.isInstancedMesh===!0,Ee=P.isBatchedMesh===!0,et=!!M.map,lt=!!M.matcap,O=!!k,re=!!M.aoMap,ae=!!M.lightMap,se=!!M.bumpMap,ie=!!M.normalMap,ye=!!M.displacementMap,he=!!M.emissiveMap,ve=!!M.metalnessMap,$e=!!M.roughnessMap,Ke=M.anisotropy>0,U=M.clearcoat>0,T=M.dispersion>0,G=M.iridescence>0,Y=M.sheen>0,Q=M.transmission>0,Z=Ke&&!!M.anisotropyMap,De=U&&!!M.clearcoatMap,Me=U&&!!M.clearcoatNormalMap,Fe=U&&!!M.clearcoatRoughnessMap,ze=G&&!!M.iridescenceMap,me=G&&!!M.iridescenceThicknessMap,Ie=Y&&!!M.sheenColorMap,Ye=Y&&!!M.sheenRoughnessMap,Ve=!!M.specularMap,Ce=!!M.specularColorMap,qe=!!M.specularIntensityMap,V=Q&&!!M.transmissionMap,ge=Q&&!!M.thicknessMap,_e=!!M.gradientMap,Ne=!!M.alphaMap,fe=M.alphaTest>0,oe=!!M.alphaHash,D=!!M.extensions,H=ui;M.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(H=n.toneMapping);let te={shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:Se,fragmentShader:Oe,defines:M.defines,customVertexShaderID:we,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ee,batchingColor:Ee&&P._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&P.instanceColor!==null,instancingMorph:Ae&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Oi,alphaToCoverage:!!M.alphaToCoverage,map:et,matcap:lt,envMap:O,envMapMode:O&&k.mapping,envMapCubeUVHeight:B,aoMap:re,lightMap:ae,bumpMap:se,normalMap:ie,displacementMap:d&&ye,emissiveMap:he,normalMapObjectSpace:ie&&M.normalMapType===Ud,normalMapTangentSpace:ie&&M.normalMapType===vc,metalnessMap:ve,roughnessMap:$e,anisotropy:Ke,anisotropyMap:Z,clearcoat:U,clearcoatMap:De,clearcoatNormalMap:Me,clearcoatRoughnessMap:Fe,dispersion:T,iridescence:G,iridescenceMap:ze,iridescenceThicknessMap:me,sheen:Y,sheenColorMap:Ie,sheenRoughnessMap:Ye,specularMap:Ve,specularColorMap:Ce,specularIntensityMap:qe,transmission:Q,transmissionMap:V,thicknessMap:ge,gradientMap:_e,opaque:M.transparent===!1&&M.blending===Bs&&M.alphaToCoverage===!1,alphaMap:Ne,alphaTest:fe,alphaHash:oe,combine:M.combine,mapUv:et&&x(M.map.channel),aoMapUv:re&&x(M.aoMap.channel),lightMapUv:ae&&x(M.lightMap.channel),bumpMapUv:se&&x(M.bumpMap.channel),normalMapUv:ie&&x(M.normalMap.channel),displacementMapUv:ye&&x(M.displacementMap.channel),emissiveMapUv:he&&x(M.emissiveMap.channel),metalnessMapUv:ve&&x(M.metalnessMap.channel),roughnessMapUv:$e&&x(M.roughnessMap.channel),anisotropyMapUv:Z&&x(M.anisotropyMap.channel),clearcoatMapUv:De&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Me&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&x(M.sheenRoughnessMap.channel),specularMapUv:Ve&&x(M.specularMap.channel),specularColorMapUv:Ce&&x(M.specularColorMap.channel),specularIntensityMapUv:qe&&x(M.specularIntensityMap.channel),transmissionMapUv:V&&x(M.transmissionMap.channel),thicknessMapUv:ge&&x(M.thicknessMap.channel),alphaMapUv:Ne&&x(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ie||Ke),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(et||Ne),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:P.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:pe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&v.length>0,shadowMapType:n.shadowMap.type,toneMapping:H,decodeVideoTexture:et&&M.map.isVideoTexture===!0&&dt.getTransfer(M.map.colorSpace)===_t,decodeVideoTextureEmissive:he&&M.emissiveMap.isVideoTexture===!0&&dt.getTransfer(M.emissiveMap.colorSpace)===_t,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ht,flipSided:M.side===Kt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:D&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(D&&M.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let v in M.defines)b.push(v),b.push(M.defines[v]);return M.isRawShaderMaterial===!1&&(S(b,M),y(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function S(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=g[M.type],v;if(b){let E=Si[b];v=Xd.clone(E.uniforms)}else v=M.uniforms;return v}function A(M,b){let v;for(let E=0,P=h.length;E<P;E++){let L=h[E];if(L.cacheKey===b){v=L,++v.usedTimes;break}}return v===void 0&&(v=new by(n,b,M,r),h.push(v)),v}function w(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function I(M){l.remove(M)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:w,releaseShaderCache:I,programs:h,dispose:C}}function wy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ey(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function xp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function _p(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,g,x,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Ey),i.length>1&&i.sort(d||xp),s.length>1&&s.sort(d||xp)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ay(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new _p,n.set(i,[o])):s>=r.length?(o=new _p,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Cy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Le};break;case"SpotLight":t={position:new z,direction:new z,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function Ry(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Iy=0;function Py(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ly(n){let e=new Cy,t=Ry(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new ct,o=new ct;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,S=0,y=0,_=0,A=0,w=0,I=0;c.sort(Py);for(let M=0,b=c.length;M<b;M++){let v=c[M],E=v.color,P=v.intensity,L=v.distance,N=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)h+=E.r*P,u+=E.g*P,d+=E.b*P;else if(v.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(v.sh.coefficients[F],P);I++}else if(v.isDirectionalLight){let F=e.get(v);if(F.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let k=v.shadow,B=t.get(v);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=N,i.directionalShadowMatrix[f]=v.shadow.matrix,S++}i.directional[f]=F,f++}else if(v.isSpotLight){let F=e.get(v);F.position.setFromMatrixPosition(v.matrixWorld),F.color.copy(E).multiplyScalar(P),F.distance=L,F.coneCos=Math.cos(v.angle),F.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),F.decay=v.decay,i.spot[x]=F;let k=v.shadow;if(v.map&&(i.spotLightMap[A]=v.map,A++,k.updateMatrices(v),v.castShadow&&w++),i.spotLightMatrix[x]=k.matrix,v.castShadow){let B=t.get(v);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=N,_++}x++}else if(v.isRectAreaLight){let F=e.get(v);F.color.copy(E).multiplyScalar(P),F.halfWidth.set(v.width*.5,0,0),F.halfHeight.set(0,v.height*.5,0),i.rectArea[m]=F,m++}else if(v.isPointLight){let F=e.get(v);if(F.color.copy(v.color).multiplyScalar(v.intensity),F.distance=v.distance,F.decay=v.decay,v.castShadow){let k=v.shadow,B=t.get(v);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=v.shadow.matrix,y++}i.point[g]=F,g++}else if(v.isHemisphereLight){let F=e.get(v);F.skyColor.copy(v.color).multiplyScalar(P),F.groundColor.copy(v.groundColor).multiplyScalar(P),i.hemi[p]=F,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==S||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==A||C.numLightProbes!==I)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=I,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=S,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=A,C.numLightProbes=I,i.version=Iy++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let y=c[p];if(y.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function yp(n){let e=new Ly(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Dy(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new yp(n),e.set(s,[a])):r>=o.length?(a=new yp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ny=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Fy(n,e,t){let i=new vi,s=new xe,r=new xe,o=new xt,a=new Gr({depthPacking:Dd}),l=new gl,c={},h=t.maxTextureSize,u={[Bi]:Kt,[Kt]:Bi,[Ht]:Ht},d=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Uy,fragmentShader:Ny}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new At;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new st(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let p=this.type;this.render=function(w,I,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),v=n.getActiveMipmapLevel(),E=n.state;E.setBlending(Vi),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let P=p!==bi&&this.type===bi,L=p===bi&&this.type!==bi;for(let N=0,F=w.length;N<F;N++){let k=w[N],B=k.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let $=B.getFrameExtents();if(s.multiply($),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,B.mapSize.y=r.y)),B.map===null||P===!0||L===!0){let ue=this.type!==bi?{minFilter:Ln,magFilter:Ln}:{};B.map!==null&&B.map.dispose(),B.map=new En(s.x,s.y,ue),B.map.texture.name=k.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let J=B.getViewportCount();for(let ue=0;ue<J;ue++){let pe=B.getViewport(ue);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),E.viewport(o),B.updateMatrices(k,ue),i=B.getFrustum(),_(I,C,B.camera,k,this.type)}B.isPointLightShadow!==!0&&this.type===bi&&S(B,C),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,b,v)};function S(w,I){let C=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new En(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(I,null,C,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(I,null,C,f,x,null)}function y(w,I,C,M){let b=null,v=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(v!==void 0)b=v;else if(b=C.isPointLight===!0?l:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let E=b.uuid,P=I.uuid,L=c[E];L===void 0&&(L={},c[E]=L);let N=L[P];N===void 0&&(N=b.clone(),L[P]=N,I.addEventListener("dispose",A)),b=N}if(b.visible=I.visible,b.wireframe=I.wireframe,M===bi?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:u[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let E=n.properties.get(b);E.light=C}return b}function _(w,I,C,M,b){if(w.visible===!1)return;if(w.layers.test(I.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===bi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let P=e.update(w),L=w.material;if(Array.isArray(L)){let N=P.groups;for(let F=0,k=N.length;F<k;F++){let B=N[F],$=L[B.materialIndex];if($&&$.visible){let J=y(w,$,M,b);w.onBeforeShadow(n,w,I,C,P,J,B),n.renderBufferDirect(C,null,P,J,w,B),w.onAfterShadow(n,w,I,C,P,J,B)}}}else if(L.visible){let N=y(w,L,M,b);w.onBeforeShadow(n,w,I,C,P,N,null),n.renderBufferDirect(C,null,P,N,w,null),w.onAfterShadow(n,w,I,C,P,N,null)}}let E=w.children;for(let P=0,L=E.length;P<L;P++)_(E[P],I,C,M,b)}function A(w){w.target.removeEventListener("dispose",A);for(let C in c){let M=c[C],b=w.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var By={[Rl]:Il,[Pl]:Ul,[Ll]:Nl,[Os]:Dl,[Il]:Rl,[Ul]:Pl,[Nl]:Ll,[Dl]:Os};function Oy(n,e){function t(){let V=!1,ge=new xt,_e=null,Ne=new xt(0,0,0,0);return{setMask:function(fe){_e!==fe&&!V&&(n.colorMask(fe,fe,fe,fe),_e=fe)},setLocked:function(fe){V=fe},setClear:function(fe,oe,D,H,te){te===!0&&(fe*=H,oe*=H,D*=H),ge.set(fe,oe,D,H),Ne.equals(ge)===!1&&(n.clearColor(fe,oe,D,H),Ne.copy(ge))},reset:function(){V=!1,_e=null,Ne.set(-1,0,0,0)}}}function i(){let V=!1,ge=!1,_e=null,Ne=null,fe=null;return{setReversed:function(oe){if(ge!==oe){let D=e.get("EXT_clip_control");oe?D.clipControlEXT(D.LOWER_LEFT_EXT,D.ZERO_TO_ONE_EXT):D.clipControlEXT(D.LOWER_LEFT_EXT,D.NEGATIVE_ONE_TO_ONE_EXT),ge=oe;let H=fe;fe=null,this.setClear(H)}},getReversed:function(){return ge},setTest:function(oe){oe?ee(n.DEPTH_TEST):Te(n.DEPTH_TEST)},setMask:function(oe){_e!==oe&&!V&&(n.depthMask(oe),_e=oe)},setFunc:function(oe){if(ge&&(oe=By[oe]),Ne!==oe){switch(oe){case Rl:n.depthFunc(n.NEVER);break;case Il:n.depthFunc(n.ALWAYS);break;case Pl:n.depthFunc(n.LESS);break;case Os:n.depthFunc(n.LEQUAL);break;case Ll:n.depthFunc(n.EQUAL);break;case Dl:n.depthFunc(n.GEQUAL);break;case Ul:n.depthFunc(n.GREATER);break;case Nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=oe}},setLocked:function(oe){V=oe},setClear:function(oe){fe!==oe&&(ge&&(oe=1-oe),n.clearDepth(oe),fe=oe)},reset:function(){V=!1,_e=null,Ne=null,fe=null,ge=!1}}}function s(){let V=!1,ge=null,_e=null,Ne=null,fe=null,oe=null,D=null,H=null,te=null;return{setTest:function(le){V||(le?ee(n.STENCIL_TEST):Te(n.STENCIL_TEST))},setMask:function(le){ge!==le&&!V&&(n.stencilMask(le),ge=le)},setFunc:function(le,ce,de){(_e!==le||Ne!==ce||fe!==de)&&(n.stencilFunc(le,ce,de),_e=le,Ne=ce,fe=de)},setOp:function(le,ce,de){(oe!==le||D!==ce||H!==de)&&(n.stencilOp(le,ce,de),oe=le,D=ce,H=de)},setLocked:function(le){V=le},setClear:function(le){te!==le&&(n.clearStencil(le),te=le)},reset:function(){V=!1,ge=null,_e=null,Ne=null,fe=null,oe=null,D=null,H=null,te=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,y=null,_=null,A=null,w=null,I=new Le(0,0,0),C=0,M=!1,b=null,v=null,E=null,P=null,L=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,k=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=k>=1):B.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=k>=2);let $=null,J={},ue=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),Se=new xt().fromArray(ue),Oe=new xt().fromArray(pe);function we(V,ge,_e,Ne){let fe=new Uint8Array(4),oe=n.createTexture();n.bindTexture(V,oe),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let D=0;D<_e;D++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(ge+D,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return oe}let q={};q[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),o.setFunc(Os),se(!1),ie(Vh),ee(n.CULL_FACE),re(Vi);function ee(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function Te(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function Ae(V,ge){return u[V]!==ge?(n.bindFramebuffer(V,ge),u[V]=ge,V===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ge),V===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function Ee(V,ge){let _e=f,Ne=!1;if(V){_e=d.get(ge),_e===void 0&&(_e=[],d.set(ge,_e));let fe=V.textures;if(_e.length!==fe.length||_e[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,D=fe.length;oe<D;oe++)_e[oe]=n.COLOR_ATTACHMENT0+oe;_e.length=fe.length,Ne=!0}}else _e[0]!==n.BACK&&(_e[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(_e)}function et(V){return g!==V?(n.useProgram(V),g=V,!0):!1}let lt={[ds]:n.FUNC_ADD,[rd]:n.FUNC_SUBTRACT,[od]:n.FUNC_REVERSE_SUBTRACT};lt[ad]=n.MIN,lt[ld]=n.MAX;let O={[cd]:n.ZERO,[hd]:n.ONE,[ud]:n.SRC_COLOR,[il]:n.SRC_ALPHA,[xd]:n.SRC_ALPHA_SATURATE,[md]:n.DST_COLOR,[dd]:n.DST_ALPHA,[fd]:n.ONE_MINUS_SRC_COLOR,[sl]:n.ONE_MINUS_SRC_ALPHA,[gd]:n.ONE_MINUS_DST_COLOR,[pd]:n.ONE_MINUS_DST_ALPHA,[_d]:n.CONSTANT_COLOR,[yd]:n.ONE_MINUS_CONSTANT_COLOR,[vd]:n.CONSTANT_ALPHA,[Md]:n.ONE_MINUS_CONSTANT_ALPHA};function re(V,ge,_e,Ne,fe,oe,D,H,te,le){if(V===Vi){x===!0&&(Te(n.BLEND),x=!1);return}if(x===!1&&(ee(n.BLEND),x=!0),V!==sd){if(V!==m||le!==M){if((p!==ds||_!==ds)&&(n.blendEquation(n.FUNC_ADD),p=ds,_=ds),le)switch(V){case Bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hh:n.blendFunc(n.ONE,n.ONE);break;case Wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}S=null,y=null,A=null,w=null,I.set(0,0,0),C=0,m=V,M=le}return}fe=fe||ge,oe=oe||_e,D=D||Ne,(ge!==p||fe!==_)&&(n.blendEquationSeparate(lt[ge],lt[fe]),p=ge,_=fe),(_e!==S||Ne!==y||oe!==A||D!==w)&&(n.blendFuncSeparate(O[_e],O[Ne],O[oe],O[D]),S=_e,y=Ne,A=oe,w=D),(H.equals(I)===!1||te!==C)&&(n.blendColor(H.r,H.g,H.b,te),I.copy(H),C=te),m=V,M=!1}function ae(V,ge){V.side===Ht?Te(n.CULL_FACE):ee(n.CULL_FACE);let _e=V.side===Kt;ge&&(_e=!_e),se(_e),V.blending===Bs&&V.transparent===!1?re(Vi):re(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ne=V.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),he(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):Te(n.SAMPLE_ALPHA_TO_COVERAGE)}function se(V){b!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),b=V)}function ie(V){V!==nd?(ee(n.CULL_FACE),V!==v&&(V===Vh?n.cullFace(n.BACK):V===id?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Te(n.CULL_FACE),v=V}function ye(V){V!==E&&(F&&n.lineWidth(V),E=V)}function he(V,ge,_e){V?(ee(n.POLYGON_OFFSET_FILL),(P!==ge||L!==_e)&&(n.polygonOffset(ge,_e),P=ge,L=_e)):Te(n.POLYGON_OFFSET_FILL)}function ve(V){V?ee(n.SCISSOR_TEST):Te(n.SCISSOR_TEST)}function $e(V){V===void 0&&(V=n.TEXTURE0+N-1),$!==V&&(n.activeTexture(V),$=V)}function Ke(V,ge,_e){_e===void 0&&($===null?_e=n.TEXTURE0+N-1:_e=$);let Ne=J[_e];Ne===void 0&&(Ne={type:void 0,texture:void 0},J[_e]=Ne),(Ne.type!==V||Ne.texture!==ge)&&($!==_e&&(n.activeTexture(_e),$=_e),n.bindTexture(V,ge||q[V]),Ne.type=V,Ne.texture=ge)}function U(){let V=J[$];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Q(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Me(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Fe(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ze(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ie(V){Se.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),Se.copy(V))}function Ye(V){Oe.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),Oe.copy(V))}function Ve(V,ge){let _e=c.get(ge);_e===void 0&&(_e=new WeakMap,c.set(ge,_e));let Ne=_e.get(V);Ne===void 0&&(Ne=n.getUniformBlockIndex(ge,V.name),_e.set(V,Ne))}function Ce(V,ge){let Ne=c.get(ge).get(V);l.get(ge)!==Ne&&(n.uniformBlockBinding(ge,Ne,V.__bindingPointIndex),l.set(ge,Ne))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},$=null,J={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,y=null,_=null,A=null,w=null,I=new Le(0,0,0),C=0,M=!1,b=null,v=null,E=null,P=null,L=null,Se.set(0,0,n.canvas.width,n.canvas.height),Oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:Te,bindFramebuffer:Ae,drawBuffers:Ee,useProgram:et,setBlending:re,setMaterial:ae,setFlipSided:se,setCullFace:ie,setLineWidth:ye,setPolygonOffset:he,setScissorTest:ve,activeTexture:$e,bindTexture:Ke,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:ze,texImage3D:me,updateUBOMapping:Ve,uniformBlockBinding:Ce,texStorage2D:Me,texStorage3D:Fe,texSubImage2D:Y,texSubImage3D:Q,compressedTexSubImage2D:Z,compressedTexSubImage3D:De,scissor:Ie,viewport:Ye,reset:qe}}function zy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,T){return f?new OffscreenCanvas(U,T):Pr("canvas")}function x(U,T,G){let Y=1,Q=Ke(U);if((Q.width>G||Q.height>G)&&(Y=G/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Z=Math.floor(Y*Q.width),De=Math.floor(Y*Q.height);u===void 0&&(u=g(Z,De));let Me=T?g(Z,De):u;return Me.width=Z,Me.height=De,Me.getContext("2d").drawImage(U,0,0,Z,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+De+")."),Me}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),U;return U}function m(U){return U.generateMipmaps}function p(U){n.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(U,T,G,Y,Q=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Z=T;if(T===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8)),T===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),T===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8)),T===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),T===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),T===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),T===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),T===n.RGBA){let De=Q?Do:dt.getTransfer(Y);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=De===_t?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(U,T){let G;return U?T===null||T===bs||T===Xr?G=n.DEPTH24_STENCIL8:T===An?G=n.DEPTH32F_STENCIL8:T===Wr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===bs||T===Xr?G=n.DEPTH_COMPONENT24:T===An?G=n.DEPTH_COMPONENT32F:T===Wr&&(G=n.DEPTH_COMPONENT16),G}function A(U,T){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ln&&U.minFilter!==fn?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function w(U){let T=U.target;T.removeEventListener("dispose",w),C(T),T.isVideoTexture&&h.delete(T)}function I(U){let T=U.target;T.removeEventListener("dispose",I),b(T)}function C(U){let T=i.get(U);if(T.__webglInit===void 0)return;let G=U.source,Y=d.get(G);if(Y){let Q=Y[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(U),Object.keys(Y).length===0&&d.delete(G)}i.remove(U)}function M(U){let T=i.get(U);n.deleteTexture(T.__webglTexture);let G=U.source,Y=d.get(G);delete Y[T.__cacheKey],o.memory.textures--}function b(U){let T=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(T.__webglFramebuffer[Y]))for(let Q=0;Q<T.__webglFramebuffer[Y].length;Q++)n.deleteFramebuffer(T.__webglFramebuffer[Y][Q]);else n.deleteFramebuffer(T.__webglFramebuffer[Y]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Y])}else{if(Array.isArray(T.__webglFramebuffer))for(let Y=0;Y<T.__webglFramebuffer.length;Y++)n.deleteFramebuffer(T.__webglFramebuffer[Y]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Y=0;Y<T.__webglColorRenderbuffer.length;Y++)T.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Y]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=U.textures;for(let Y=0,Q=G.length;Y<Q;Y++){let Z=i.get(G[Y]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(G[Y])}i.remove(U)}let v=0;function E(){v=0}function P(){let U=v;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),v+=1,U}function L(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function N(U,T){let G=i.get(U);if(U.isVideoTexture&&ve(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&G.__version!==U.version){let Y=U.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(G,U,T);return}}else U.isExternalTexture&&(G.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+T)}function F(U,T){let G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){q(G,U,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+T)}function k(U,T){let G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){q(G,U,T);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+T)}function B(U,T){let G=i.get(U);if(U.version>0&&G.__version!==U.version){ee(G,U,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+T)}let $={[ps]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[rl]:n.MIRRORED_REPEAT},J={[Ln]:n.NEAREST,[Pd]:n.NEAREST_MIPMAP_NEAREST,[la]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[zl]:n.LINEAR_MIPMAP_NEAREST,[fi]:n.LINEAR_MIPMAP_LINEAR},ue={[Nd]:n.NEVER,[Vd]:n.ALWAYS,[Fd]:n.LESS,[nu]:n.LEQUAL,[Bd]:n.EQUAL,[kd]:n.GEQUAL,[Od]:n.GREATER,[zd]:n.NOTEQUAL};function pe(U,T){if(T.type===An&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===fn||T.magFilter===zl||T.magFilter===la||T.magFilter===fi||T.minFilter===fn||T.minFilter===zl||T.minFilter===la||T.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,$[T.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,$[T.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,$[T.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,J[T.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,J[T.minFilter]),T.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,ue[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ln||T.minFilter!==la&&T.minFilter!==fi||T.type===An&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Se(U,T){let G=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",w));let Y=T.source,Q=d.get(Y);Q===void 0&&(Q={},d.set(Y,Q));let Z=L(T);if(Z!==U.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Q[Z].usedTimes++;let De=Q[U.__cacheKey];De!==void 0&&(Q[U.__cacheKey].usedTimes--,De.usedTimes===0&&M(T)),U.__cacheKey=Z,U.__webglTexture=Q[Z].texture}return G}function Oe(U,T,G){return Math.floor(Math.floor(U/G)/T)}function we(U,T,G,Y){let Z=U.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,G,Y,T.data);else{Z.sort((me,Ie)=>me.start-Ie.start);let De=0;for(let me=1;me<Z.length;me++){let Ie=Z[De],Ye=Z[me],Ve=Ie.start+Ie.count,Ce=Oe(Ye.start,T.width,4),qe=Oe(Ie.start,T.width,4);Ye.start<=Ve+1&&Ce===qe&&Oe(Ye.start+Ye.count-1,T.width,4)===Ce?Ie.count=Math.max(Ie.count,Ye.start+Ye.count-Ie.start):(++De,Z[De]=Ye)}Z.length=De+1;let Me=n.getParameter(n.UNPACK_ROW_LENGTH),Fe=n.getParameter(n.UNPACK_SKIP_PIXELS),ze=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let me=0,Ie=Z.length;me<Ie;me++){let Ye=Z[me],Ve=Math.floor(Ye.start/4),Ce=Math.ceil(Ye.count/4),qe=Ve%T.width,V=Math.floor(Ve/T.width),ge=Ce,_e=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),t.texSubImage2D(n.TEXTURE_2D,0,qe,V,ge,_e,G,Y,T.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Me),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,ze)}}function q(U,T,G){let Y=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Y=n.TEXTURE_3D);let Q=Se(U,T),Z=T.source;t.bindTexture(Y,U.__webglTexture,n.TEXTURE0+G);let De=i.get(Z);if(Z.version!==De.__version||Q===!0){t.activeTexture(n.TEXTURE0+G);let Me=dt.getPrimaries(dt.workingColorSpace),Fe=T.colorSpace===Gi?null:dt.getPrimaries(T.colorSpace),ze=T.colorSpace===Gi||Me===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let me=x(T.image,!1,s.maxTextureSize);me=$e(T,me);let Ie=r.convert(T.format,T.colorSpace),Ye=r.convert(T.type),Ve=y(T.internalFormat,Ie,Ye,T.colorSpace,T.isVideoTexture);pe(Y,T);let Ce,qe=T.mipmaps,V=T.isVideoTexture!==!0,ge=De.__version===void 0||Q===!0,_e=Z.dataReady,Ne=A(T,me);if(T.isDepthTexture)Ve=_(T.format===qr,T.type),ge&&(V?t.texStorage2D(n.TEXTURE_2D,1,Ve,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,Ve,me.width,me.height,0,Ie,Ye,null));else if(T.isDataTexture)if(qe.length>0){V&&ge&&t.texStorage2D(n.TEXTURE_2D,Ne,Ve,qe[0].width,qe[0].height);for(let fe=0,oe=qe.length;fe<oe;fe++)Ce=qe[fe],V?_e&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Ce.width,Ce.height,Ie,Ye,Ce.data):t.texImage2D(n.TEXTURE_2D,fe,Ve,Ce.width,Ce.height,0,Ie,Ye,Ce.data);T.generateMipmaps=!1}else V?(ge&&t.texStorage2D(n.TEXTURE_2D,Ne,Ve,me.width,me.height),_e&&we(T,me,Ie,Ye)):t.texImage2D(n.TEXTURE_2D,0,Ve,me.width,me.height,0,Ie,Ye,me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){V&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,Ve,qe[0].width,qe[0].height,me.depth);for(let fe=0,oe=qe.length;fe<oe;fe++)if(Ce=qe[fe],T.format!==qn)if(Ie!==null)if(V){if(_e)if(T.layerUpdates.size>0){let D=hu(Ce.width,Ce.height,T.format,T.type);for(let H of T.layerUpdates){let te=Ce.data.subarray(H*D/Ce.data.BYTES_PER_ELEMENT,(H+1)*D/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,H,Ce.width,Ce.height,1,Ie,te)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Ce.width,Ce.height,me.depth,Ie,Ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,Ve,Ce.width,Ce.height,me.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?_e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Ce.width,Ce.height,me.depth,Ie,Ye,Ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,Ve,Ce.width,Ce.height,me.depth,0,Ie,Ye,Ce.data)}else{V&&ge&&t.texStorage2D(n.TEXTURE_2D,Ne,Ve,qe[0].width,qe[0].height);for(let fe=0,oe=qe.length;fe<oe;fe++)Ce=qe[fe],T.format!==qn?Ie!==null?V?_e&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,Ce.width,Ce.height,Ie,Ce.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,Ve,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?_e&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Ce.width,Ce.height,Ie,Ye,Ce.data):t.texImage2D(n.TEXTURE_2D,fe,Ve,Ce.width,Ce.height,0,Ie,Ye,Ce.data)}else if(T.isDataArrayTexture)if(V){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,Ve,me.width,me.height,me.depth),_e)if(T.layerUpdates.size>0){let fe=hu(me.width,me.height,T.format,T.type);for(let oe of T.layerUpdates){let D=me.data.subarray(oe*fe/me.data.BYTES_PER_ELEMENT,(oe+1)*fe/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,me.width,me.height,1,Ie,Ye,D)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ie,Ye,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ve,me.width,me.height,me.depth,0,Ie,Ye,me.data);else if(T.isData3DTexture)V?(ge&&t.texStorage3D(n.TEXTURE_3D,Ne,Ve,me.width,me.height,me.depth),_e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ie,Ye,me.data)):t.texImage3D(n.TEXTURE_3D,0,Ve,me.width,me.height,me.depth,0,Ie,Ye,me.data);else if(T.isFramebufferTexture){if(ge)if(V)t.texStorage2D(n.TEXTURE_2D,Ne,Ve,me.width,me.height);else{let fe=me.width,oe=me.height;for(let D=0;D<Ne;D++)t.texImage2D(n.TEXTURE_2D,D,Ve,fe,oe,0,Ie,Ye,null),fe>>=1,oe>>=1}}else if(qe.length>0){if(V&&ge){let fe=Ke(qe[0]);t.texStorage2D(n.TEXTURE_2D,Ne,Ve,fe.width,fe.height)}for(let fe=0,oe=qe.length;fe<oe;fe++)Ce=qe[fe],V?_e&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Ie,Ye,Ce):t.texImage2D(n.TEXTURE_2D,fe,Ve,Ie,Ye,Ce);T.generateMipmaps=!1}else if(V){if(ge){let fe=Ke(me);t.texStorage2D(n.TEXTURE_2D,Ne,Ve,fe.width,fe.height)}_e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ie,Ye,me)}else t.texImage2D(n.TEXTURE_2D,0,Ve,Ie,Ye,me);m(T)&&p(Y),De.__version=Z.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function ee(U,T,G){if(T.image.length!==6)return;let Y=Se(U,T),Q=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+G);let Z=i.get(Q);if(Q.version!==Z.__version||Y===!0){t.activeTexture(n.TEXTURE0+G);let De=dt.getPrimaries(dt.workingColorSpace),Me=T.colorSpace===Gi?null:dt.getPrimaries(T.colorSpace),Fe=T.colorSpace===Gi||De===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let ze=T.isCompressedTexture||T.image[0].isCompressedTexture,me=T.image[0]&&T.image[0].isDataTexture,Ie=[];for(let oe=0;oe<6;oe++)!ze&&!me?Ie[oe]=x(T.image[oe],!0,s.maxCubemapSize):Ie[oe]=me?T.image[oe].image:T.image[oe],Ie[oe]=$e(T,Ie[oe]);let Ye=Ie[0],Ve=r.convert(T.format,T.colorSpace),Ce=r.convert(T.type),qe=y(T.internalFormat,Ve,Ce,T.colorSpace),V=T.isVideoTexture!==!0,ge=Z.__version===void 0||Y===!0,_e=Q.dataReady,Ne=A(T,Ye);pe(n.TEXTURE_CUBE_MAP,T);let fe;if(ze){V&&ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,qe,Ye.width,Ye.height);for(let oe=0;oe<6;oe++){fe=Ie[oe].mipmaps;for(let D=0;D<fe.length;D++){let H=fe[D];T.format!==qn?Ve!==null?V?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,D,0,0,H.width,H.height,Ve,H.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,D,qe,H.width,H.height,0,H.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,D,0,0,H.width,H.height,Ve,Ce,H.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,D,qe,H.width,H.height,0,Ve,Ce,H.data)}}}else{if(fe=T.mipmaps,V&&ge){fe.length>0&&Ne++;let oe=Ke(Ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,qe,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(me){V?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ie[oe].width,Ie[oe].height,Ve,Ce,Ie[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,qe,Ie[oe].width,Ie[oe].height,0,Ve,Ce,Ie[oe].data);for(let D=0;D<fe.length;D++){let te=fe[D].image[oe].image;V?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,D+1,0,0,te.width,te.height,Ve,Ce,te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,D+1,qe,te.width,te.height,0,Ve,Ce,te.data)}}else{V?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ve,Ce,Ie[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,qe,Ve,Ce,Ie[oe]);for(let D=0;D<fe.length;D++){let H=fe[D];V?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,D+1,0,0,Ve,Ce,H.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,D+1,qe,Ve,Ce,H.image[oe])}}}m(T)&&p(n.TEXTURE_CUBE_MAP),Z.__version=Q.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Te(U,T,G,Y,Q,Z){let De=r.convert(G.format,G.colorSpace),Me=r.convert(G.type),Fe=y(G.internalFormat,De,Me,G.colorSpace),ze=i.get(T),me=i.get(G);if(me.__renderTarget=T,!ze.__hasExternalTextures){let Ie=Math.max(1,T.width>>Z),Ye=Math.max(1,T.height>>Z);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,Fe,Ie,Ye,T.depth,0,De,Me,null):t.texImage2D(Q,Z,Fe,Ie,Ye,0,De,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),he(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Q,me.__webglTexture,0,ye(T)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Q,me.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(U,T,G){if(n.bindRenderbuffer(n.RENDERBUFFER,U),T.depthBuffer){let Y=T.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,Z=_(T.stencilBuffer,Q),De=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=ye(T);he(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,Z,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,Z,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Z,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,U)}else{let Y=T.textures;for(let Q=0;Q<Y.length;Q++){let Z=Y[Q],De=r.convert(Z.format,Z.colorSpace),Me=r.convert(Z.type),Fe=y(Z.internalFormat,De,Me,Z.colorSpace),ze=ye(T);G&&he(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,Fe,T.width,T.height):he(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze,Fe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Fe,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ee(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(T.depthTexture);Y.__renderTarget=T,(!Y.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),N(T.depthTexture,0);let Q=Y.__webglTexture,Z=ye(T);if(T.depthTexture.format===Rr)he(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(T.depthTexture.format===qr)he(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function et(U){let T=i.get(U),G=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let Y=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Y){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=Y}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Y=U.texture.mipmaps;Y&&Y.length>0?Ee(T.__webglFramebuffer[0],U):Ee(T.__webglFramebuffer,U)}else if(G){T.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Y]),T.__webglDepthbuffer[Y]===void 0)T.__webglDepthbuffer[Y]=n.createRenderbuffer(),Ae(T.__webglDepthbuffer[Y],U,!1);else{let Q=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Z)}}else{let Y=U.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ae(T.__webglDepthbuffer,U,!1);else{let Q=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(U,T,G){let Y=i.get(U);T!==void 0&&Te(Y.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&et(U)}function O(U){let T=U.texture,G=i.get(U),Y=i.get(T);U.addEventListener("dispose",I);let Q=U.textures,Z=U.isWebGLCubeRenderTarget===!0,De=Q.length>1;if(De||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=T.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[Me]=[];for(let Fe=0;Fe<T.mipmaps.length;Fe++)G.__webglFramebuffer[Me][Fe]=n.createFramebuffer()}else G.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let Me=0;Me<T.mipmaps.length;Me++)G.__webglFramebuffer[Me]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(De)for(let Me=0,Fe=Q.length;Me<Fe;Me++){let ze=i.get(Q[Me]);ze.__webglTexture===void 0&&(ze.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&he(U)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Me=0;Me<Q.length;Me++){let Fe=Q[Me];G.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Me]);let ze=r.convert(Fe.format,Fe.colorSpace),me=r.convert(Fe.type),Ie=y(Fe.internalFormat,ze,me,Fe.colorSpace,U.isXRRenderTarget===!0),Ye=ye(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,Ie,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,G.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ae(G.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),pe(n.TEXTURE_CUBE_MAP,T);for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0)for(let Fe=0;Fe<T.mipmaps.length;Fe++)Te(G.__webglFramebuffer[Me][Fe],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe);else Te(G.__webglFramebuffer[Me],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Me=0,Fe=Q.length;Me<Fe;Me++){let ze=Q[Me],me=i.get(ze),Ie=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ie=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ie,me.__webglTexture),pe(Ie,ze),Te(G.__webglFramebuffer,U,ze,n.COLOR_ATTACHMENT0+Me,Ie,0),m(ze)&&p(Ie)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Me=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,Y.__webglTexture),pe(Me,T),T.mipmaps&&T.mipmaps.length>0)for(let Fe=0;Fe<T.mipmaps.length;Fe++)Te(G.__webglFramebuffer[Fe],U,T,n.COLOR_ATTACHMENT0,Me,Fe);else Te(G.__webglFramebuffer,U,T,n.COLOR_ATTACHMENT0,Me,0);m(T)&&p(Me),t.unbindTexture()}U.depthBuffer&&et(U)}function re(U){let T=U.textures;for(let G=0,Y=T.length;G<Y;G++){let Q=T[G];if(m(Q)){let Z=S(U),De=i.get(Q).__webglTexture;t.bindTexture(Z,De),p(Z),t.unbindTexture()}}}let ae=[],se=[];function ie(U){if(U.samples>0){if(he(U)===!1){let T=U.textures,G=U.width,Y=U.height,Q=n.COLOR_BUFFER_BIT,Z=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(U),Me=T.length>1;if(Me)for(let ze=0;ze<T.length;ze++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Fe=U.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let ze=0;ze<T.length;ze++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),Me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[ze]);let me=i.get(T[ze]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,G,Y,0,0,G,Y,Q,n.NEAREST),l===!0&&(ae.length=0,se.length=0,ae.push(n.COLOR_ATTACHMENT0+ze),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ae.push(Z),se.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,se)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let ze=0;ze<T.length;ze++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,De.__webglColorRenderbuffer[ze]);let me=i.get(T[ze]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let T=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ye(U){return Math.min(s.maxSamples,U.samples)}function he(U){let T=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ve(U){let T=o.render.frame;h.get(U)!==T&&(h.set(U,T),U.update())}function $e(U,T){let G=U.colorSpace,Y=U.format,Q=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||G!==Oi&&G!==Gi&&(dt.getTransfer(G)===_t?(Y!==qn||Q!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function Ke(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=E,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=k,this.setTextureCube=B,this.rebindTextures=lt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=he}function ky(n,e){function t(i,s=Gi){let r,o=dt.getTransfer(s);if(i===Wn)return n.UNSIGNED_BYTE;if(i===Vl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zh)return n.BYTE;if(i===Jh)return n.SHORT;if(i===Wr)return n.UNSIGNED_SHORT;if(i===kl)return n.INT;if(i===bs)return n.UNSIGNED_INT;if(i===An)return n.FLOAT;if(i===Xn)return n.HALF_FLOAT;if(i===jh)return n.ALPHA;if(i===Qh)return n.RGB;if(i===qn)return n.RGBA;if(i===Rr)return n.DEPTH_COMPONENT;if(i===qr)return n.DEPTH_STENCIL;if(i===eu)return n.RED;if(i===Hl)return n.RED_INTEGER;if(i===tu)return n.RG;if(i===Wl)return n.RG_INTEGER;if(i===Xl)return n.RGBA_INTEGER;if(i===ca||i===ha||i===ua||i===fa)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ql||i===Yl||i===Zl||i===Jl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$l||i===Kl||i===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$l||i===Kl)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ql||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ql)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ec)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ic)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ac)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dc||i===pc||i===mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===dc)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gc||i===xc||i===_c||i===yc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Xo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Vn({vertexShader:Vy,fragmentShader:Gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tu=class extends zi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Su,p={},S=t.getContextAttributes(),y=null,_=null,A=[],w=[],I=new xe,C=null,M=new an;M.viewport=new xt;let b=new an;b.viewport=new xt;let v=[M,b],E=new Al,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=A[q];return ee===void 0&&(ee=new Fr,A[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=A[q];return ee===void 0&&(ee=new Fr,A[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=A[q];return ee===void 0&&(ee=new Fr,A[q]=ee),ee.getHandSpace()};function N(q){let ee=w.indexOf(q.inputSource);if(ee===-1)return;let Te=A[ee];Te!==void 0&&(Te.update(q.inputSource,q.frame,c||o),Te.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",k);for(let q=0;q<A.length;q++){let ee=w[q];ee!==null&&(w[q]=null,A[q].disconnect(ee))}P=null,L=null,m.reset();for(let q in p)delete p[q];e.setRenderTarget(y),f=null,d=null,u=null,s=null,_=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",F),s.addEventListener("inputsourceschange",k),S.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Ae=null,Ee=null;S.depth&&(Ee=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=S.stencil?qr:Rr,Ae=S.stencil?Xr:bs);let et={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(et),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new En(d.textureWidth,d.textureHeight,{format:qn,type:Wn,depthTexture:new _s(d.textureWidth,d.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Te={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new En(f.framebufferWidth,f.framebufferHeight,{format:qn,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),we.setContext(s),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(q){for(let ee=0;ee<q.removed.length;ee++){let Te=q.removed[ee],Ae=w.indexOf(Te);Ae>=0&&(w[Ae]=null,A[Ae].disconnect(Te))}for(let ee=0;ee<q.added.length;ee++){let Te=q.added[ee],Ae=w.indexOf(Te);if(Ae===-1){for(let et=0;et<A.length;et++)if(et>=w.length){w.push(Te),Ae=et;break}else if(w[et]===null){w[et]=Te,Ae=et;break}if(Ae===-1)break}let Ee=A[Ae];Ee&&Ee.connect(Te)}}let B=new z,$=new z;function J(q,ee,Te){B.setFromMatrixPosition(ee.matrixWorld),$.setFromMatrixPosition(Te.matrixWorld);let Ae=B.distanceTo($),Ee=ee.projectionMatrix.elements,et=Te.projectionMatrix.elements,lt=Ee[14]/(Ee[10]-1),O=Ee[14]/(Ee[10]+1),re=(Ee[9]+1)/Ee[5],ae=(Ee[9]-1)/Ee[5],se=(Ee[8]-1)/Ee[0],ie=(et[8]+1)/et[0],ye=lt*se,he=lt*ie,ve=Ae/(-se+ie),$e=ve*-se;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX($e),q.translateZ(ve),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ee[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Ke=lt+ve,U=O+ve,T=ye-$e,G=he+(Ae-$e),Y=re*O/U*Ke,Q=ae*O/U*Ke;q.projectionMatrix.makePerspective(T,G,Y,Q,Ke,U),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ue(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ee=q.near,Te=q.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),E.near=b.near=M.near=ee,E.far=b.far=M.far=Te,(P!==E.near||L!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),P=E.near,L=E.far),E.layers.mask=q.layers.mask|6,M.layers.mask=E.layers.mask&3,b.layers.mask=E.layers.mask&5;let Ae=q.parent,Ee=E.cameras;ue(E,Ae);for(let et=0;et<Ee.length;et++)ue(Ee[et],Ae);Ee.length===2?J(E,M,b):E.projectionMatrix.copy(M.projectionMatrix),pe(q,E,Ae)};function pe(q,ee,Te){Te===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(Te.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ir*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(q){return p[q]};let Se=null;function Oe(q,ee){if(h=ee.getViewerPose(c||o),g=ee,h!==null){let Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ae=!1;Te.length!==E.cameras.length&&(E.cameras.length=0,Ae=!0);for(let O=0;O<Te.length;O++){let re=Te[O],ae=null;if(f!==null)ae=f.getViewport(re);else{let ie=u.getViewSubImage(d,re);ae=ie.viewport,O===0&&(e.setRenderTargetTextures(_,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(_))}let se=v[O];se===void 0&&(se=new an,se.layers.enable(O),se.viewport=new xt,v[O]=se),se.matrix.fromArray(re.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(re.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ae.x,ae.y,ae.width,ae.height),O===0&&(E.matrix.copy(se.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Ae===!0&&E.cameras.push(se)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let O=u.getDepthInformation(Te[0]);O&&O.isValid&&O.texture&&m.init(O,s.renderState)}if(Ee&&Ee.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let O=0;O<Te.length;O++){let re=Te[O].camera;if(re){let ae=p[re];ae||(ae=new Xo,p[re]=ae);let se=u.getCameraImage(re);ae.sourceTexture=se}}}}for(let Te=0;Te<A.length;Te++){let Ae=w[Te],Ee=A[Te];Ae!==null&&Ee!==void 0&&Ee.update(Ae,ee,c||o)}Se&&Se(q,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}let we=new vp;we.setAnimationLoop(Oe),this.setAnimationLoop=function(q){Se=q},this.dispose=function(){}}},js=new Kn,Hy=new ct;function Wy(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ou(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),y=S.envMap,_=S.envMapRotation;y&&(m.envMap.value=y,js.copy(_),js.x*=-1,js.y*=-1,js.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),m.envMapRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(js)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Xy(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){let _=y.program;i.uniformBlockBinding(S,_)}function c(S,y){let _=s[S.id];_===void 0&&(g(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",m));let A=y.program;i.updateUBOMapping(S,A);let w=e.render.frame;r[S.id]!==w&&(d(S),r[S.id]=w)}function h(S){let y=u();S.__bindingPointIndex=y;let _=n.createBuffer(),A=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let y=s[S.id],_=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,I=_.length;w<I;w++){let C=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,b=C.length;M<b;M++){let v=C[M];if(f(v,w,M,A)===!0){let E=v.__offset,P=Array.isArray(v.value)?v.value:[v.value],L=0;for(let N=0;N<P.length;N++){let F=P[N],k=x(F);typeof F=="number"||typeof F=="boolean"?(v.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,E+L,v.__data)):F.isMatrix3?(v.__data[0]=F.elements[0],v.__data[1]=F.elements[1],v.__data[2]=F.elements[2],v.__data[3]=0,v.__data[4]=F.elements[3],v.__data[5]=F.elements[4],v.__data[6]=F.elements[5],v.__data[7]=0,v.__data[8]=F.elements[6],v.__data[9]=F.elements[7],v.__data[10]=F.elements[8],v.__data[11]=0):(F.toArray(v.__data,L),L+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,y,_,A){let w=S.value,I=y+"_"+_;if(A[I]===void 0)return typeof w=="number"||typeof w=="boolean"?A[I]=w:A[I]=w.clone(),!0;{let C=A[I];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return A[I]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(S){let y=S.uniforms,_=0,A=16;for(let I=0,C=y.length;I<C;I++){let M=Array.isArray(y[I])?y[I]:[y[I]];for(let b=0,v=M.length;b<v;b++){let E=M[b],P=Array.isArray(E.value)?E.value:[E.value];for(let L=0,N=P.length;L<N;L++){let F=P[L],k=x(F),B=_%A,$=B%k.boundary,J=B+$;_+=$,J!==0&&A-J<k.storage&&(_+=A-J),E.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=_,_+=k.storage}}}let w=_%A;return w>0&&(_+=A-w),S.__size=_,S.__cache={},this}function x(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){let y=S.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var pa=class{constructor(e={}){let{canvas:t=Gd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=Lt;let w=0,I=0,C=null,M=-1,b=null,v=new xt,E=new xt,P=null,L=new Le(0),N=0,F=t.width,k=t.height,B=1,$=null,J=null,ue=new xt(0,0,F,k),pe=new xt(0,0,F,k),Se=!1,Oe=new vi,we=!1,q=!1,ee=new ct,Te=new z,Ae=new xt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function lt(){return C===null?B:1}let O=i;function re(R,W){return t.getContext(R,W)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",fe,!1),O===null){let W="webgl2";if(O=re(W,R),O===null)throw re(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ae,se,ie,ye,he,ve,$e,Ke,U,T,G,Y,Q,Z,De,Me,Fe,ze,me,Ie,Ye,Ve,Ce,qe;function V(){ae=new c_(O),ae.init(),Ve=new ky(O,ae),se=new n_(O,ae,e,Ve),ie=new Oy(O,ae),se.reversedDepthBuffer&&d&&ie.buffers.depth.setReversed(!0),ye=new f_(O),he=new wy,ve=new zy(O,ae,ie,he,se,Ve,ye),$e=new s_(_),Ke=new l_(_),U=new _g(O),Ce=new e_(O,U),T=new h_(O,U,ye,Ce),G=new p_(O,T,U,ye),me=new d_(O,se,ve),Me=new i_(he),Y=new Ty(_,$e,Ke,ae,se,Ce,Me),Q=new Wy(_,he),Z=new Ay,De=new Dy(ae),ze=new Q1(_,$e,Ke,ie,G,f,l),Fe=new Fy(_,G,se),qe=new Xy(O,ye,se,ie),Ie=new t_(O,ae,ye),Ye=new u_(O,ae,ye),ye.programs=Y.programs,_.capabilities=se,_.extensions=ae,_.properties=he,_.renderLists=Z,_.shadowMap=Fe,_.state=ie,_.info=ye}V();let ge=new Tu(_,O);this.xr=ge,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=ae.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ae.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(F,k,!1))},this.getSize=function(R){return R.set(F,k)},this.setSize=function(R,W,K=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,k=W,t.width=Math.floor(R*B),t.height=Math.floor(W*B),K===!0&&(t.style.width=R+"px",t.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(F*B,k*B).floor()},this.setDrawingBufferSize=function(R,W,K){F=R,k=W,B=K,t.width=Math.floor(R*K),t.height=Math.floor(W*K),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(v)},this.getViewport=function(R){return R.copy(ue)},this.setViewport=function(R,W,K,j){R.isVector4?ue.set(R.x,R.y,R.z,R.w):ue.set(R,W,K,j),ie.viewport(v.copy(ue).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(pe)},this.setScissor=function(R,W,K,j){R.isVector4?pe.set(R.x,R.y,R.z,R.w):pe.set(R,W,K,j),ie.scissor(E.copy(pe).multiplyScalar(B).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(R){ie.setScissorTest(Se=R)},this.setOpaqueSort=function(R){$=R},this.setTransparentSort=function(R){J=R},this.getClearColor=function(R){return R.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,K=!0){let j=0;if(R){let X=!1;if(C!==null){let be=C.texture.format;X=be===Xl||be===Wl||be===Hl}if(X){let be=C.texture.type,Pe=be===Wn||be===bs||be===Wr||be===Xr||be===Vl||be===Gl,ke=ze.getClearColor(),Be=ze.getClearAlpha(),tt=ke.r,nt=ke.g,Je=ke.b;Pe?(g[0]=tt,g[1]=nt,g[2]=Je,g[3]=Be,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=tt,x[1]=nt,x[2]=Je,x[3]=Be,O.clearBufferiv(O.COLOR,0,x))}else j|=O.COLOR_BUFFER_BIT}W&&(j|=O.DEPTH_BUFFER_BIT),K&&(j|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),ze.dispose(),Z.dispose(),De.dispose(),he.dispose(),$e.dispose(),Ke.dispose(),G.dispose(),Ce.dispose(),qe.dispose(),Y.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",de),ge.removeEventListener("sessionend",Ge),it.stop()};function _e(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let R=ye.autoReset,W=Fe.enabled,K=Fe.autoUpdate,j=Fe.needsUpdate,X=Fe.type;V(),ye.autoReset=R,Fe.enabled=W,Fe.autoUpdate=K,Fe.needsUpdate=j,Fe.type=X}function fe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){let W=R.target;W.removeEventListener("dispose",oe),D(W)}function D(R){H(R),he.remove(R)}function H(R){let W=he.get(R).programs;W!==void 0&&(W.forEach(function(K){Y.releaseProgram(K)}),R.isShaderMaterial&&Y.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,K,j,X,be){W===null&&(W=Ee);let Pe=X.isMesh&&X.matrixWorld.determinant()<0,ke=Qt(R,W,K,j,X);ie.setMaterial(j,Pe);let Be=K.index,tt=1;if(j.wireframe===!0){if(Be=T.getWireframeAttribute(K),Be===void 0)return;tt=2}let nt=K.drawRange,Je=K.attributes.position,ht=nt.start*tt,bt=(nt.start+nt.count)*tt;be!==null&&(ht=Math.max(ht,be.start*tt),bt=Math.min(bt,(be.start+be.count)*tt)),Be!==null?(ht=Math.max(ht,0),bt=Math.min(bt,Be.count)):Je!=null&&(ht=Math.max(ht,0),bt=Math.min(bt,Je.count));let Gt=bt-ht;if(Gt<0||Gt===1/0)return;Ce.setup(X,j,ke,K,Be);let Rt,Tt=Ie;if(Be!==null&&(Rt=U.get(Be),Tt=Ye,Tt.setIndex(Rt)),X.isMesh)j.wireframe===!0?(ie.setLineWidth(j.wireframeLinewidth*lt()),Tt.setMode(O.LINES)):Tt.setMode(O.TRIANGLES);else if(X.isLine){let Qe=j.linewidth;Qe===void 0&&(Qe=1),ie.setLineWidth(Qe*lt()),X.isLineSegments?Tt.setMode(O.LINES):X.isLineLoop?Tt.setMode(O.LINE_LOOP):Tt.setMode(O.LINE_STRIP)}else X.isPoints?Tt.setMode(O.POINTS):X.isSprite&&Tt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))Tt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Qe=X._multiDrawStarts,Nt=X._multiDrawCounts,mt=X._multiDrawCount,Fn=Be?U.get(Be).bytesPerElement:1,fr=he.get(j).currentProgram.getUniforms();for(let Bn=0;Bn<mt;Bn++)fr.setValue(O,"_gl_DrawID",Bn),Tt.render(Qe[Bn]/Fn,Nt[Bn])}else if(X.isInstancedMesh)Tt.renderInstances(ht,Gt,X.count);else if(K.isInstancedBufferGeometry){let Qe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Nt=Math.min(K.instanceCount,Qe);Tt.renderInstances(ht,Gt,Nt)}else Tt.render(ht,Gt)};function te(R,W,K){R.transparent===!0&&R.side===Ht&&R.forceSinglePass===!1?(R.side=Kt,R.needsUpdate=!0,Ct(R,W,K),R.side=Bi,R.needsUpdate=!0,Ct(R,W,K),R.side=Ht):Ct(R,W,K)}this.compile=function(R,W,K=null){K===null&&(K=R),p=De.get(K),p.init(W),y.push(p),K.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),R!==K&&R.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let j=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let be=X.material;if(be)if(Array.isArray(be))for(let Pe=0;Pe<be.length;Pe++){let ke=be[Pe];te(ke,K,X),j.add(ke)}else te(be,K,X),j.add(be)}),p=y.pop(),j},this.compileAsync=function(R,W,K=null){let j=this.compile(R,W,K);return new Promise(X=>{function be(){if(j.forEach(function(Pe){he.get(Pe).currentProgram.isReady()&&j.delete(Pe)}),j.size===0){X(R);return}setTimeout(be,10)}ae.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let le=null;function ce(R){le&&le(R)}function de(){it.stop()}function Ge(){it.start()}let it=new vp;it.setAnimationLoop(ce),typeof self<"u"&&it.setContext(self),this.setAnimationLoop=function(R){le=R,ge.setAnimationLoop(R),R===null?it.stop():it.start()},ge.addEventListener("sessionstart",de),ge.addEventListener("sessionend",Ge),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(W),W=ge.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,W,C),p=De.get(R,y.length),p.init(W),y.push(p),ee.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Oe.setFromProjectionMatrix(ee,li,W.reversedDepth),q=this.localClippingEnabled,we=Me.init(this.clippingPlanes,q),m=Z.get(R,S.length),m.init(),S.push(m),ge.enabled===!0&&ge.isPresenting===!0){let be=_.xr.getDepthSensingMesh();be!==null&&Xe(be,W,-1/0,_.sortObjects)}Xe(R,W,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort($,J),et=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,et&&ze.addToRenderList(m,R),this.info.render.frame++,we===!0&&Me.beginShadows();let K=p.state.shadowsArray;Fe.render(K,R,W),we===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,X=m.transmissive;if(p.setupLights(),W.isArrayCamera){let be=W.cameras;if(X.length>0)for(let Pe=0,ke=be.length;Pe<ke;Pe++){let Be=be[Pe];Ze(j,X,R,Be)}et&&ze.render(R);for(let Pe=0,ke=be.length;Pe<ke;Pe++){let Be=be[Pe];He(m,R,Be,Be.viewport)}}else X.length>0&&Ze(j,X,R,W),et&&ze.render(R),He(m,R,W);C!==null&&I===0&&(ve.updateMultisampleRenderTarget(C),ve.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(_,R,W),Ce.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],we===!0&&Me.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Xe(R,W,K,j){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Oe.intersectsSprite(R)){j&&Ae.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ee);let Pe=G.update(R),ke=R.material;ke.visible&&m.push(R,Pe,ke,K,Ae.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Oe.intersectsObject(R))){let Pe=G.update(R),ke=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ae.copy(R.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ae.copy(Pe.boundingSphere.center)),Ae.applyMatrix4(R.matrixWorld).applyMatrix4(ee)),Array.isArray(ke)){let Be=Pe.groups;for(let tt=0,nt=Be.length;tt<nt;tt++){let Je=Be[tt],ht=ke[Je.materialIndex];ht&&ht.visible&&m.push(R,Pe,ht,K,Ae.z,Je)}}else ke.visible&&m.push(R,Pe,ke,K,Ae.z,null)}}let be=R.children;for(let Pe=0,ke=be.length;Pe<ke;Pe++)Xe(be[Pe],W,K,j)}function He(R,W,K,j){let X=R.opaque,be=R.transmissive,Pe=R.transparent;p.setupLightsView(K),we===!0&&Me.setGlobalState(_.clippingPlanes,K),j&&ie.viewport(v.copy(j)),X.length>0&&pt(X,W,K),be.length>0&&pt(be,W,K),Pe.length>0&&pt(Pe,W,K),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Ze(R,W,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new En(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Xn:Wn,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let be=p.state.transmissionRenderTarget[j.id],Pe=j.viewport||v;be.setSize(Pe.z*_.transmissionResolutionScale,Pe.w*_.transmissionResolutionScale);let ke=_.getRenderTarget(),Be=_.getActiveCubeFace(),tt=_.getActiveMipmapLevel();_.setRenderTarget(be),_.getClearColor(L),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),et&&ze.render(K);let nt=_.toneMapping;_.toneMapping=ui;let Je=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),we===!0&&Me.setGlobalState(_.clippingPlanes,j),pt(R,K,j),ve.updateMultisampleRenderTarget(be),ve.updateRenderTargetMipmap(be),ae.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let bt=0,Gt=W.length;bt<Gt;bt++){let Rt=W[bt],Tt=Rt.object,Qe=Rt.geometry,Nt=Rt.material,mt=Rt.group;if(Nt.side===Ht&&Tt.layers.test(j.layers)){let Fn=Nt.side;Nt.side=Kt,Nt.needsUpdate=!0,We(Tt,K,j,Qe,Nt,mt),Nt.side=Fn,Nt.needsUpdate=!0,ht=!0}}ht===!0&&(ve.updateMultisampleRenderTarget(be),ve.updateRenderTargetMipmap(be))}_.setRenderTarget(ke,Be,tt),_.setClearColor(L,N),Je!==void 0&&(j.viewport=Je),_.toneMapping=nt}function pt(R,W,K){let j=W.isScene===!0?W.overrideMaterial:null;for(let X=0,be=R.length;X<be;X++){let Pe=R[X],ke=Pe.object,Be=Pe.geometry,tt=Pe.group,nt=Pe.material;nt.allowOverride===!0&&j!==null&&(nt=j),ke.layers.test(K.layers)&&We(ke,W,K,Be,nt,tt)}}function We(R,W,K,j,X,be){R.onBeforeRender(_,W,K,j,X,be),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(_,W,K,j,R,be),X.transparent===!0&&X.side===Ht&&X.forceSinglePass===!1?(X.side=Kt,X.needsUpdate=!0,_.renderBufferDirect(K,W,j,X,R,be),X.side=Bi,X.needsUpdate=!0,_.renderBufferDirect(K,W,j,X,R,be),X.side=Ht):_.renderBufferDirect(K,W,j,X,R,be),R.onAfterRender(_,W,K,j,X,be)}function Ct(R,W,K){W.isScene!==!0&&(W=Ee);let j=he.get(R),X=p.state.lights,be=p.state.shadowsArray,Pe=X.state.version,ke=Y.getParameters(R,X.state,be,W,K),Be=Y.getProgramCacheKey(ke),tt=j.programs;j.environment=R.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(R.isMeshStandardMaterial?Ke:$e).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,tt===void 0&&(R.addEventListener("dispose",oe),tt=new Map,j.programs=tt);let nt=tt.get(Be);if(nt!==void 0){if(j.currentProgram===nt&&j.lightsStateVersion===Pe)return jt(R,ke),nt}else ke.uniforms=Y.getUniforms(R),R.onBeforeCompile(ke,_),nt=Y.acquireProgram(ke,Be),tt.set(Be,nt),j.uniforms=ke.uniforms;let Je=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Je.clippingPlanes=Me.uniform),jt(R,ke),j.needsLights=ii(R),j.lightsStateVersion=Pe,j.needsLights&&(Je.ambientLightColor.value=X.state.ambient,Je.lightProbe.value=X.state.probe,Je.directionalLights.value=X.state.directional,Je.directionalLightShadows.value=X.state.directionalShadow,Je.spotLights.value=X.state.spot,Je.spotLightShadows.value=X.state.spotShadow,Je.rectAreaLights.value=X.state.rectArea,Je.ltc_1.value=X.state.rectAreaLTC1,Je.ltc_2.value=X.state.rectAreaLTC2,Je.pointLights.value=X.state.point,Je.pointLightShadows.value=X.state.pointShadow,Je.hemisphereLights.value=X.state.hemi,Je.directionalShadowMap.value=X.state.directionalShadowMap,Je.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Je.spotShadowMap.value=X.state.spotShadowMap,Je.spotLightMatrix.value=X.state.spotLightMatrix,Je.spotLightMap.value=X.state.spotLightMap,Je.pointShadowMap.value=X.state.pointShadowMap,Je.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=nt,j.uniformsList=null,nt}function gt(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Jr.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function jt(R,W){let K=he.get(R);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function Qt(R,W,K,j,X){W.isScene!==!0&&(W=Ee),ve.resetTextureUnits();let be=W.fog,Pe=j.isMeshStandardMaterial?W.environment:null,ke=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Oi,Be=(j.isMeshStandardMaterial?Ke:$e).get(j.envMap||Pe),tt=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,nt=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Je=!!K.morphAttributes.position,ht=!!K.morphAttributes.normal,bt=!!K.morphAttributes.color,Gt=ui;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Gt=_.toneMapping);let Rt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Tt=Rt!==void 0?Rt.length:0,Qe=he.get(j),Nt=p.state.lights;if(we===!0&&(q===!0||R!==b)){let Tn=R===b&&j.id===M;Me.setState(j,R,Tn)}let mt=!1;j.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Nt.state.version||Qe.outputColorSpace!==ke||X.isBatchedMesh&&Qe.batching===!1||!X.isBatchedMesh&&Qe.batching===!0||X.isBatchedMesh&&Qe.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Qe.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Qe.instancing===!1||!X.isInstancedMesh&&Qe.instancing===!0||X.isSkinnedMesh&&Qe.skinning===!1||!X.isSkinnedMesh&&Qe.skinning===!0||X.isInstancedMesh&&Qe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Qe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Qe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Qe.instancingMorph===!1&&X.morphTexture!==null||Qe.envMap!==Be||j.fog===!0&&Qe.fog!==be||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Me.numPlanes||Qe.numIntersection!==Me.numIntersection)||Qe.vertexAlphas!==tt||Qe.vertexTangents!==nt||Qe.morphTargets!==Je||Qe.morphNormals!==ht||Qe.morphColors!==bt||Qe.toneMapping!==Gt||Qe.morphTargetsCount!==Tt)&&(mt=!0):(mt=!0,Qe.__version=j.version);let Fn=Qe.currentProgram;mt===!0&&(Fn=Ct(j,W,X));let fr=!1,Bn=!1,bo=!1,Ft=Fn.getUniforms(),Zn=Qe.uniforms;if(ie.useProgram(Fn.program)&&(fr=!0,Bn=!0,bo=!0),j.id!==M&&(M=j.id,Bn=!0),fr||b!==R){ie.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ft.setValue(O,"projectionMatrix",R.projectionMatrix),Ft.setValue(O,"viewMatrix",R.matrixWorldInverse);let Pn=Ft.map.cameraPosition;Pn!==void 0&&Pn.setValue(O,Te.setFromMatrixPosition(R.matrixWorld)),se.logarithmicDepthBuffer&&Ft.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ft.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Bn=!0,bo=!0)}if(X.isSkinnedMesh){Ft.setOptional(O,X,"bindMatrix"),Ft.setOptional(O,X,"bindMatrixInverse");let Tn=X.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ft.setValue(O,"boneTexture",Tn.boneTexture,ve))}X.isBatchedMesh&&(Ft.setOptional(O,X,"batchingTexture"),Ft.setValue(O,"batchingTexture",X._matricesTexture,ve),Ft.setOptional(O,X,"batchingIdTexture"),Ft.setValue(O,"batchingIdTexture",X._indirectTexture,ve),Ft.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&Ft.setValue(O,"batchingColorTexture",X._colorsTexture,ve));let Jn=K.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&me.update(X,K,Fn),(Bn||Qe.receiveShadow!==X.receiveShadow)&&(Qe.receiveShadow=X.receiveShadow,Ft.setValue(O,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Zn.envMap.value=Be,Zn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(Zn.envMapIntensity.value=W.environmentIntensity),Bn&&(Ft.setValue(O,"toneMappingExposure",_.toneMappingExposure),Qe.needsLights&&In(Zn,bo),be&&j.fog===!0&&Q.refreshFogUniforms(Zn,be),Q.refreshMaterialUniforms(Zn,j,B,k,p.state.transmissionRenderTarget[R.id]),Jr.upload(O,gt(Qe),Zn,ve)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Jr.upload(O,gt(Qe),Zn,ve),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ft.setValue(O,"center",X.center),Ft.setValue(O,"modelViewMatrix",X.modelViewMatrix),Ft.setValue(O,"normalMatrix",X.normalMatrix),Ft.setValue(O,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Tn=j.uniformsGroups;for(let Pn=0,eh=Tn.length;Pn<eh;Pn++){let Is=Tn[Pn];qe.update(Is,Fn),qe.bind(Is,Fn)}}return Fn}function In(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function ii(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,W,K){let j=he.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),he.get(R.texture).__webglTexture=W,he.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let K=he.get(R);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0};let si=O.createFramebuffer();this.setRenderTarget=function(R,W=0,K=0){C=R,w=W,I=K;let j=!0,X=null,be=!1,Pe=!1;if(R){let Be=he.get(R);if(Be.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(O.FRAMEBUFFER,null),j=!1;else if(Be.__webglFramebuffer===void 0)ve.setupRenderTarget(R);else if(Be.__hasExternalTextures)ve.rebindTextures(R,he.get(R.texture).__webglTexture,he.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Je=R.depthTexture;if(Be.__boundDepthTexture!==Je){if(Je!==null&&he.has(Je)&&(R.width!==Je.image.width||R.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(R)}}let tt=R.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Pe=!0);let nt=he.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(nt[W])?X=nt[W][K]:X=nt[W],be=!0):R.samples>0&&ve.useMultisampledRTT(R)===!1?X=he.get(R).__webglMultisampledFramebuffer:Array.isArray(nt)?X=nt[K]:X=nt,v.copy(R.viewport),E.copy(R.scissor),P=R.scissorTest}else v.copy(ue).multiplyScalar(B).floor(),E.copy(pe).multiplyScalar(B).floor(),P=Se;if(K!==0&&(X=si),ie.bindFramebuffer(O.FRAMEBUFFER,X)&&j&&ie.drawBuffers(R,X),ie.viewport(v),ie.scissor(E),ie.setScissorTest(P),be){let Be=he.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,Be.__webglTexture,K)}else if(Pe){let Be=W;for(let tt=0;tt<R.textures.length;tt++){let nt=he.get(R.textures[tt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+tt,nt.__webglTexture,K,Be)}}else if(R!==null&&K!==0){let Be=he.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Be.__webglTexture,K)}M=-1},this.readRenderTargetPixels=function(R,W,K,j,X,be,Pe,ke=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=he.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Be=Be[Pe]),Be){ie.bindFramebuffer(O.FRAMEBUFFER,Be);try{let tt=R.textures[ke],nt=tt.format,Je=tt.type;if(!se.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-j&&K>=0&&K<=R.height-X&&(R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ke),O.readPixels(W,K,j,X,Ve.convert(nt),Ve.convert(Je),be))}finally{let tt=C!==null?he.get(C).__webglFramebuffer:null;ie.bindFramebuffer(O.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(R,W,K,j,X,be,Pe,ke=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=he.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Be=Be[Pe]),Be)if(W>=0&&W<=R.width-j&&K>=0&&K<=R.height-X){ie.bindFramebuffer(O.FRAMEBUFFER,Be);let tt=R.textures[ke],nt=tt.format,Je=tt.type;if(!se.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ht),O.bufferData(O.PIXEL_PACK_BUFFER,be.byteLength,O.STREAM_READ),R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ke),O.readPixels(W,K,j,X,Ve.convert(nt),Ve.convert(Je),0);let bt=C!==null?he.get(C).__webglFramebuffer:null;ie.bindFramebuffer(O.FRAMEBUFFER,bt);let Gt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Hd(O,Gt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ht),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,be),O.deleteBuffer(ht),O.deleteSync(Gt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,K=0){let j=Math.pow(2,-K),X=Math.floor(R.image.width*j),be=Math.floor(R.image.height*j),Pe=W!==null?W.x:0,ke=W!==null?W.y:0;ve.setTexture2D(R,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,Pe,ke,X,be),ie.unbindTexture()};let Mo=O.createFramebuffer(),km=O.createFramebuffer();this.copyTextureToTexture=function(R,W,K=null,j=null,X=0,be=null){be===null&&(X!==0?(Lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=X,X=0):be=0);let Pe,ke,Be,tt,nt,Je,ht,bt,Gt,Rt=R.isCompressedTexture?R.mipmaps[be]:R.image;if(K!==null)Pe=K.max.x-K.min.x,ke=K.max.y-K.min.y,Be=K.isBox3?K.max.z-K.min.z:1,tt=K.min.x,nt=K.min.y,Je=K.isBox3?K.min.z:0;else{let Jn=Math.pow(2,-X);Pe=Math.floor(Rt.width*Jn),ke=Math.floor(Rt.height*Jn),R.isDataArrayTexture?Be=Rt.depth:R.isData3DTexture?Be=Math.floor(Rt.depth*Jn):Be=1,tt=0,nt=0,Je=0}j!==null?(ht=j.x,bt=j.y,Gt=j.z):(ht=0,bt=0,Gt=0);let Tt=Ve.convert(W.format),Qe=Ve.convert(W.type),Nt;W.isData3DTexture?(ve.setTexture3D(W,0),Nt=O.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ve.setTexture2DArray(W,0),Nt=O.TEXTURE_2D_ARRAY):(ve.setTexture2D(W,0),Nt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);let mt=O.getParameter(O.UNPACK_ROW_LENGTH),Fn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),fr=O.getParameter(O.UNPACK_SKIP_PIXELS),Bn=O.getParameter(O.UNPACK_SKIP_ROWS),bo=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Rt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Rt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,tt),O.pixelStorei(O.UNPACK_SKIP_ROWS,nt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Je);let Ft=R.isDataArrayTexture||R.isData3DTexture,Zn=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Jn=he.get(R),Tn=he.get(W),Pn=he.get(Jn.__renderTarget),eh=he.get(Tn.__renderTarget);ie.bindFramebuffer(O.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,eh.__webglFramebuffer);for(let Is=0;Is<Be;Is++)Ft&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,he.get(R).__webglTexture,X,Je+Is),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,he.get(W).__webglTexture,be,Gt+Is)),O.blitFramebuffer(tt,nt,Pe,ke,ht,bt,Pe,ke,O.DEPTH_BUFFER_BIT,O.NEAREST);ie.bindFramebuffer(O.READ_FRAMEBUFFER,null),ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||he.has(R)){let Jn=he.get(R),Tn=he.get(W);ie.bindFramebuffer(O.READ_FRAMEBUFFER,Mo),ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,km);for(let Pn=0;Pn<Be;Pn++)Ft?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jn.__webglTexture,X,Je+Pn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Jn.__webglTexture,X),Zn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Tn.__webglTexture,be,Gt+Pn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Tn.__webglTexture,be),X!==0?O.blitFramebuffer(tt,nt,Pe,ke,ht,bt,Pe,ke,O.COLOR_BUFFER_BIT,O.NEAREST):Zn?O.copyTexSubImage3D(Nt,be,ht,bt,Gt+Pn,tt,nt,Pe,ke):O.copyTexSubImage2D(Nt,be,ht,bt,tt,nt,Pe,ke);ie.bindFramebuffer(O.READ_FRAMEBUFFER,null),ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Zn?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Nt,be,ht,bt,Gt,Pe,ke,Be,Tt,Qe,Rt.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(Nt,be,ht,bt,Gt,Pe,ke,Be,Tt,Rt.data):O.texSubImage3D(Nt,be,ht,bt,Gt,Pe,ke,Be,Tt,Qe,Rt):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,be,ht,bt,Pe,ke,Tt,Qe,Rt.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,be,ht,bt,Rt.width,Rt.height,Tt,Rt.data):O.texSubImage2D(O.TEXTURE_2D,be,ht,bt,Pe,ke,Tt,Qe,Rt);O.pixelStorei(O.UNPACK_ROW_LENGTH,mt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Fn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,fr),O.pixelStorei(O.UNPACK_SKIP_ROWS,Bn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,bo),be===0&&W.generateMipmaps&&O.generateMipmap(Nt),ie.unbindTexture()},this.initRenderTarget=function(R){he.get(R).__webglFramebuffer===void 0&&ve.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ve.setTextureCube(R,0):R.isData3DTexture?ve.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ve.setTexture2DArray(R,0):ve.setTexture2D(R,0),ie.unbindTexture()},this.resetState=function(){w=0,I=0,C=null,ie.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function qy(){let n=new Ot({vertexColors:!0,shininess:24,specular:2763057}),e={value:0};return n.userData.blink=e,n.onBeforeCompile=t=>{t.uniforms.eyeClosure=e;let i=`varying vec3 rest; varying float finishID;
`;t.vertexShader=i+`attribute float finishIDIn;uniform float eyeClosure;
`+t.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   rest=position;
   finishID=finishIDIn;
   if(abs(finishIDIn-4.)<.1){
    transformed.y=mix(transformed.y,1.925,eyeClosure);
    transformed.z-=.04*eyeClosure;
   }
  `),t.fragmentShader=i+t.fragmentShader.replace("#include <color_fragment>",`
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
  `).replace("#include <lights_phong_fragment>",`
   #include <lights_phong_fragment>
   material.specularColor=mix(vec3(.025),vec3(.048,.039,.032),skin);
   material.specularColor=mix(material.specularColor,vec3(.062,.054,.049),hair);
   material.specularColor=mix(material.specularColor,vec3(.42,.44,.48),enamel);
   material.specularShininess=12.+skin*16.+hair*25.+enamel*80.;
  `).replace("#include <opaque_fragment>",`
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
  `)},n}function Eu(n,e){e?(n.tailoredMaterial||(n.standardMaterial=n.material,n.tailoredMaterial=qy(),n.addEventListener("removed",()=>n.standardMaterial.dispose())),n.material=n.tailoredMaterial):n.tailoredMaterial&&(n.material=n.standardMaterial),n.receiveShadow=e}function Au(n=""){return/swiftshader|llvmpipe|software|basic render|warp rasterizer/i.test(n)?"software":/GeForce\s+(?:RTX|GTX)\b|Radeon(?:\(TM\))?\s+RX\s+\d{3,4}\b|RTX A\d+/i.test(n)?"discrete":"standard"}var wp=n=>n==="discrete"?3:1;function Ep(n,e,t,i,s,r){if(s)return Math.min(2,i);let o=n==="discrete"?24e5:1280*720;return r*Math.min(1.5,i,Math.sqrt(o/Math.max(1,e*t)))}var Ec=class{constructor(e){this.profile=e,this.reset()}reset(){this.fast=0,this.slow=0,this.stuck=0}update(e,t,i,s){let o=this.profile==="software"?.245:e>=2?.68:.5;return!(i>=29.5&&i<=30.5&&s<.03)&&(i<36||s>.1)?(this.fast=0,++this.slow>=2&&(this.slow=0,t>o?(this.stuck=0,t=Math.max(o,t*(i<25?.74:.87))):e>=2&&++this.stuck>=2&&(e--,this.reset()))):(this.stuck=this.slow=0,i>=53&&s<.025?++this.fast>=5&&(t=Math.min(1,t+.06),this.fast=0):this.fast=0),{mode:e,scale:t}}};function Ts(n,e,t,i=.09,s=3){let r=new en(2,2,2,s,s,s),{position:o,normal:a}=r.attributes;i=Math.min(n*.49,e*.49,t*.49,i);let l=new z,c=h=>Math.sign(h)*Math.max(0,Math.abs(h)*s-1.00001);for(let h=0;h<o.count;h++){let u=o.getX(h),d=o.getY(h),f=o.getZ(h);l.set(c(u),c(d),c(f)).normalize(),o.setXYZ(h,Math.sign(u)*(n*.5-i)+l.x*i,Math.sign(d)*(e*.5-i)+l.y*i,Math.sign(f)*(t*.5-i)+l.z*i),a.setXYZ(h,l.x,l.y,l.z)}return r}function Ap(n){let e=Ts(2.65,.48,1.73,.092,n?3:5),{position:t,normal:i}=e.attributes,s=new z,r=[];for(let o=0;o<t.count;o++){let a=t.getY(o),l=(a+.24)/.48,c=t.getX(o),h=t.getZ(o),u=1-.31*l,d=1-.13*l;t.setXYZ(o,c*u+.052*l,a,h*d),s.fromBufferAttribute(i,o),s.x/=u,s.z/=d,s.y-=(s.x*(.052-.31*c)-s.z*.13*h)/.48,s.normalize(),i.setXYZ(o,s.x,s.y,s.z),r.push(.42+1.4*l)}return e.setAttribute("tone",new je(r,1)),e}function Cu(n,e,t=!1){let i=new pn(1,t?5:e?7:15,t?3:e?4:10),{position:s,normal:r}=i.attributes,o=[],a=new z;for(let l=0;l<s.count;l++){let c=s.getX(l),h=s.getY(l),u=s.getZ(l),d=6*c+3*u+n,f=7*h+5*u-n,g=1+.12*Math.sin(d)*Math.cos(f)+.042*Math.sin(11*u-7*c);s.setXYZ(l,c*g,h*g,u*g);let x=.23*Math.cos(d)*Math.cos(f),m=-.23*Math.sin(d)*Math.sin(f);a.set(c-x,h-m,u-x*.5-m*.7).normalize(),r.setXYZ(l,a.x,a.y,a.z),o.push(.79+.34*h+.9*(g-1))}return i.setAttribute("tone",new je(o,1)),i}function Cp(n,e){let t=n.createLinearGradient(0,0,0,256);for(let[s,r]of[[0,"#2875a1"],[.43,"#70c1e3"],[.65,"#bce4ea"],[1,"#16536a"]])t.addColorStop(s,r);n.fillStyle=t,n.fillRect(0,0,1024,256);for(let s=0;s<22;s++){let r=e()*1024,o=120+e()*60;n.fillStyle="#437c9577",n.fillRect(r,o,40+e()*120,145),n.fillStyle="#e9f8ff88",n.fillRect(r,o,67,3)}for(let s=0;s<2;s++)for(let r=0;r<120;r++){let o=e()*1024,a=170+s*53+e()*44+23*Math.cos(o*.024);n.fillStyle=s?"#143e50a0":"#28646985",n.beginPath(),n.arc(o,a,14+e()*32,0,2*Math.PI),n.fill()}for(let s of[96,680])for(let r of[100,16])n.fillStyle="#d7ffff30",n.beginPath(),n.moveTo(s,256),n.lineTo(s+176,0),n.lineTo(s+176+r,0),n.lineTo(s+r,256),n.fill(),s+=r+16;for(let s=0;s<8;s++){let r=s*128;if(n.fillStyle=s%3?"#0b3b5440":"#eaffff1c",n.fillRect(r,0,128,256),s===2||s===6)for(let o=85;o<150;o+=9)n.fillStyle="#eefbff48",n.fillRect(r,o,128,4);n.fillStyle="#183848",n.fillRect(r,0,6,256),n.fillStyle="#bee9f1",n.fillRect(r+6,0,2,256),n.fillStyle="#fffbd6ba",n.fillRect(r+28,48,73,5)}n.fillStyle="#234d59",n.fillRect(0,73,1024,5),n.fillRect(0,0,1024,11),n.fillStyle="#ffffed55",n.fillRect(0,81,1024,4);let i=n.createLinearGradient(0,0,0,56);i.addColorStop(0,"#092b49ad"),i.addColorStop(1,"#092b4900"),n.fillStyle=i,n.fillRect(0,0,1024,56)}var ma=Math.PI;function Wi(n,e,t,i=0,s=0,r=0,o={}){let a=new st(e,new Ot({color:t,specular:4604484,shininess:32,...o}));return a.position.set(i,s,r),n.add(a),a}function Hi(n,e,t,i,s,r,o,a,l,c){return Wi(n,Ts(r,o,a,l,5),e,t,i,s,c)}function Ru(n,e,t,i,s,r,o,a=!1){let l=a?new Wt({map:e}):new Ot({map:e,shininess:23,specular:2631475}),c=new st(new tn(r,o),l);return c.position.set(t,i,s),n.add(c),c}function Yy(n,e){let t={specular:11517893,shininess:66};Hi(n,11978967,0,0,0,.55,.022,.36,.011,t),Hi(n,3424855,0,-.007,0,.548,.005,.358,.002),Hi(n,8819620,0,.011,.105,.155,.002,.092,.001),Hi(n,11714766,0,.012,.105,.151,.002,.088,.001,t);let i=new ln;i.position.set(0,.012,-.17),i.rotation.x=-.22,n.add(i),Hi(i,11189192,0,.17,0,.55,.34,.019,.009,t),Hi(i,1186090,0,.17,.006,.546,.336,.012,.006),Wi(i,new pn(.003,10,6),2442593,0,.329,.012),Wi(i,new Dt(.014,.014,.46,18),3029058).rotation.z=ma/2;let s=e(896,512,o=>{let a=o.createLinearGradient(24,474,860,62);a.addColorStop(0,"#092043"),a.addColorStop(.66,"#156183"),a.addColorStop(1,"#269eab"),o.fillStyle=a,o.fillRect(0,0,896,512);for(let c=0;c<17;c++)o.strokeStyle="#78e5ff42",o.lineWidth=2,o.beginPath(),o.arc(853,428,90+c*30,0,ma*2),o.stroke();o.fillStyle="#ffcc45",o.fillRect(58,186,9,136),o.fillStyle="#fff",o.font="900 italic 92px sans-serif",o.fillText("BRISTOL",97,261),o.font="bold 30px sans-serif",o.fillText("CAMPUS   /   STUDIO  01",101,311);let l=["#e9f0ee","#ffd757","#31efef","#4bd368","#f066ba","#ed3e53","#3964df"];for(let c=0;c<l.length;c++)o.fillStyle=l[c],o.fillRect(60+c*40,433,40,14);o.font="bold 22px monospace",o.fillStyle="white",o.fillText("HD  1080p",704,448),o.fillStyle="#ffffff12",o.beginPath(),o.moveTo(0,0),o.lineTo(600,0),o.lineTo(0,420),o.fill()});Ru(i,s,0,.17,.0125,.516,.295,!0);let r=e(1024,384,o=>{o.fillStyle="#36404c",o.fillRect(0,0,1024,384),o.textAlign="center",o.font="bold 21px monospace";let a=["1234567890-=","QWERTYUIOP[]","ASDFGHJKL;'","ZXCVBNM,./",""];for(let l=0;l<5;l++){let c=a[l],h=5,u=(d,f)=>{o.fillStyle="#0f1822",o.beginPath(),o.roundRect(h,7+l*75,d-6,69,8),o.fill(),o.fillStyle="#243042",o.beginPath(),o.roundRect(h+2,9+l*75,d-10,62,6),o.fill(),o.fillStyle="#d8e5f1",o.fillText(f,h+d/2-4,46+l*75),h+=d};if(l===4){for(let d of["fn","ctrl","alt"])u(83,d);u(430,"");for(let d of["alt","\u25C0","\u25B2","\u25B6"])u(84,d)}else{u(63+14*l,["~","tab","caps","shift"][l]);for(let d of c)u(70,d);u(1019-h,["del","\\","enter","shift"][l])}}});Ru(n,r,0,.0116,-.054,.484,.184).rotation.x=-ma/2;for(let o of[-1,1])Hi(n,2240576,o*.274,-.001,-.11,.004,.007,.041,.002)}function Zy(n){let e=new pn(1,64,36),t=e.attributes.position;for(let r=0;r<t.count;r++){let o=t.getX(r),a=t.getY(r),l=t.getZ(r);t.setXYZ(r,.109*o*(.96+.084*l-.065*Math.cos(l*5)),.006+.086*Math.max(-.35,a)*(1+l*.32),l*.17)}e.computeVertexNormals();let i=Wi(n,e,15133161,0,0,0,{shininess:52});i.material.onBeforeCompile=r=>{r.vertexShader=`varying vec3 shellPt;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
shellPt=position;`),r.fragmentShader=`varying vec3 shellPt;
`+r.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   float split=min(abs(shellPt.x)+max(0.,shellPt.z-.006),abs(shellPt.z-.006));
   vec3 seam=vec3(.033,.046,.058);
   diffuseColor.rgb=mix(seam,diffuseColor.rgb,smoothstep(.0008,.0022,split));
   if(shellPt.y<.002)diffuseColor.rgb=seam;
   if(abs(shellPt.y-.001)<.002)diffuseColor.rgb=vec3(.0,.62,.63);
  `)};let s=Wi(n,new Dt(.027,.027,.024,36),2700357,0,.068,-.056);s.rotation.z=ma/2,Wi(n,new Dt(.0276,.0276,.005,36),1553344,0,.068,-.056).rotation.z=ma/2;for(let r of[-1,1])Hi(n,3162453,-.099,.01,r*.025,.009,.014,.043,.004)}function Jy(n,e){let t=e(128,512,r=>{r.fillStyle="#122b43",r.fillRect(0,0,128,512);for(let o=-80;o<540;o+=44){r.save(),r.translate(0,o),r.transform(1,.34,0,1,0,0);for(let[a,l]of[[0,"#041329"],[4,"#347085"],[9,"#128b92"]])r.fillStyle=l,r.fillRect(0,a,128,a===9?21:4);r.restore()}});Wi(n,new Dt(.038,.035,.425,32),16777215,0,-.04,0,{map:t}),Wi(n,new Dt(.042,.04,.024,32),1517627,0,-.25,0);let i=e(512,1024,(r,o)=>{r.fillStyle="#edc38b",r.fillRect(0,0,512,1024);for(let a=0;a<840;a++){let l=o()*512;r.strokeStyle=a%2?"#7a371322":"#ffeedb57",r.lineWidth=.25+o()*2.8,r.beginPath(),r.moveTo(l,-12),r.bezierCurveTo(l+7,421,l-16,577,l+o()*10,1030),r.stroke()}});Wi(n,Ts(.18,.544,.079,.017,7),16777215,0,.371,0,{map:i,shininess:16});let s=e(320,512,r=>{r.fillStyle="#082439",r.fillRect(0,0,320,512);for(let[o,a]of["#ff8241","#f7cb55","#eef4ea","#14acac","#0c7783"].entries())r.fillStyle=a,r.beginPath(),r.moveTo(0,36*o),r.lineTo(160,50+36*o),r.lineTo(320,36*o),r.lineTo(320,38+36*o),r.lineTo(160,88+36*o),r.lineTo(0,38+36*o),r.fill();r.fillStyle="#fafff6",r.textAlign="center",r.font="900 italic 123px sans-serif",r.fillText("CT",157,356),r.fillStyle="#ffcc45",r.font="bold 34px sans-serif",r.fillText("VARSITY",160,419),r.fillStyle="#13aaa6",r.fillRect(0,482,320,30)});Ru(n,s,0,.486,.0401,.141,.239);for(let[r,o]of[16218436,1520202,1285276].entries())Hi(n,o,0,.318-r*.015,0,.182,.014,.082,.006)}function Rp(n,e){let t=new ln;return n===1&&Yy(t,e),n===2&&Zy(t),n===3&&Jy(t,e),t}function Ip(n){let e=n.getExtension("EXT_disjoint_timer_query_webgl2");if(!e||!n.getQuery(e.TIME_ELAPSED_EXT,e.QUERY_COUNTER_BITS_EXT))return null;let t=[],i=[],s=0,r=!1;function o(){for(;t.length;)n.deleteQuery(t.shift())}function a(){if(n.getParameter(e.GPU_DISJOINT_EXT)){o(),i.length=0;return}for(;t.length&&n.getQueryParameter(t[0],n.QUERY_RESULT_AVAILABLE);){let l=t.shift(),c=n.getQueryParameter(l,n.QUERY_RESULT)/1e6;Number.isFinite(c)&&c>0&&i.push(c),n.deleteQuery(l)}}return{begin(){if(s++%6!==0||n.isContextLost()||(a(),t.length>=6||n.getQuery(e.TIME_ELAPSED_EXT,n.CURRENT_QUERY)))return;let l=n.createQuery();l&&(n.beginQuery(e.TIME_ELAPSED_EXT,l),t.push(l),r=!0)},end(){r&&(n.endQuery(e.TIME_ELAPSED_EXT),r=!1)},result(){if(n.isContextLost()||(a(),i.length<8))return null;i.sort((c,h)=>c-h);let l=Math.floor(i.length/2);return i.length%2?i[l]:(i[l-1]+i[l])*.5},discard:o}}function $y(n){let e=n.slice().sort((i,s)=>i-s),t=e.reduce((i,s)=>i+s,0);return{fps:Math.round(1e3*e.length/t),p95:e[Math.ceil(e.length*.95)-1],slow:100*e.filter(i=>i>1e3/30).length/e.length}}function Pp({lab:n,views:e,camera:t,renderer:i,mode:s,select:r,index:o,createTeam:a,onStart:l,ready:c}){let h=n.querySelector("#test"),u=h.querySelector("span"),d=n.querySelector("#result"),f=n.querySelector("#teamTest"),g=f.querySelector("span"),x=d.querySelector("span"),m=d.querySelector("#dismiss"),p=d.querySelector("#copyResult");p.onclick=async()=>{try{await navigator.clipboard.writeText(x.textContent),p.textContent="Copied"}catch{window.getSelection()?.selectAllChildren(x),p.textContent="Selected"}};let S=e.length*2e3,y=null;function _(){y&&(y.timer?.discard(),y.crew?.dispose(),r(y.view),t.position.copy(y.eye),t.quaternion.copy(y.angle),y=null),u.textContent="Test FPS",h.setAttribute("aria-pressed","false"),g.textContent="Team test",f.setAttribute("aria-pressed","false"),p.hidden=d.hidden=!0,p.textContent="Copy"}function A(M=!1){if(!c())return;let b=y&&!!y.crew===M;if(_(),b)return;l();let v=i.domElement;y={timer:Ip(i.getContext()),samples:[],start:null,last:null,view:o(),shot:-1,eye:t.position.clone(),angle:t.quaternion.clone(),crew:M?a():null,preset:s(),size:v.width+" \xD7 "+v.height};let E=M?f:h;E.setAttribute("aria-pressed","true"),E.querySelector("span").textContent="Stop test",d.hidden=!1,x.textContent=M?"Warming up \xB7 7 players on the quad":"Warming up\u2026",M&&(r(0),y.crew.advance(0))}h.onclick=()=>A(),f.onclick=()=>A(!0),m.onclick=_,addEventListener("resize",_),document.addEventListener("visibilitychange",()=>{document.hidden&&y&&_()});function w(M){if(!y)return;y.start===null&&(y.start=M+1300);let b=M-y.start;if(b<0){y.crew?.advance(0);return}if(y.last!==null&&M>y.last&&y.samples.push(M-y.last),y.last=M,b>=S&&y.samples.length){let F=$y(y.samples),k=y.timer?.result(),B=(y.crew?"Team":"Campus")+" \xB7 "+y.preset+" \xB7 "+y.size+"  |  "+F.fps+" FPS avg  \xB7  "+F.p95.toFixed(1)+" ms p95  \xB7  "+F.slow.toFixed(1)+"% over 33.3 ms"+(k?" \xB7 GPU median "+k.toFixed(2)+" ms":"");_(),x.textContent=B,d.hidden=p.hidden=!1;return}if(y.crew){y.crew.advance(b);let F=Math.ceil((S-b)/1e3);y.shot!==F&&(y.shot=F,x.textContent=y.preset+" \xB7 "+y.size+" \xB7 7 animated players \xB7 "+F+" s");return}let v=Math.min(e.length-1,Math.floor(b/2e3));y.shot!==v&&(y.shot=v,r(v),x.textContent=y.preset+"  \xB7  "+y.size+"  \xB7  "+(v+1)+" / "+e.length);let[,E,P]=e[v],L=b/2e3-v,N=Math.sin((L-.5)*Math.PI);t.position.fromArray(E),t.position.x+=N*.55,t.position.z-=.41*N,t.lookAt(P[0]+N*1.26,P[1]+.18*Math.sin(L*Math.PI),P[2])}function I(){y?.last!=null&&y.timer?.begin()}function C(){y?.timer?.end()}return{reset:_,start:A,advance:w,beginGPU:I,endGPU:C,get active(){return!!y},get withCrew(){return!!y?.crew}}}function Lp(n,e,t,i,s){let r=[];function o(y,_,A,w,I,C,M){let b=new z(C,0,M),v=new z(y,_,A),E=new z(C?.04:w,I,M?.04:w);r.push({normal:b,point:v,bounds:new hi().setFromCenterAndSize(v,E),plane:new kn().setFromNormalAndCoplanarPoint(b,v)})}for(let[y,_,A,w,I]of s)for(let C of[-1,1])o(y+C*(A/2+.085),I/2,_,w,I,C,0),o(y,I/2,_+C*(w/2+.085),A,I,0,C);for(let y of[-1,1])for(let _ of[-1,1])for(let A of[-1,1])o(34*y+5.29*_,2.34,5.4*A,6.77,2.03,_,0);let a=new En(1,1),l=new an,c=new vi,h=new xe,u=new z,d=new z,f=new kn,g=new ct,x=new xt,m=new xt,p={reflectedView:{value:a.texture},intoMirror:{value:g},activePlane:{value:new xt(0,0,0,1e3)},liveAmount:{value:0}};function S(y){if(p.liveAmount.value=0,!y)return;t.updateMatrixWorld(),t.getWorldDirection(u),c.setFromProjectionMatrix(g.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let _=null,A=0;for(let P of r){let L=-P.normal.dot(u);if(L<.19||P.plane.distanceToPoint(t.position)<.08||!c.intersectsBox(P.bounds))continue;let N=P.bounds.distanceToPoint(t.position);if(N>=14)continue;let F=(.35+L)/(1+N);F>A&&(A=F,_=P)}if(!_)return;let{normal:w,plane:I}=_,C=I.distanceToPoint(t.position);l.position.copy(t.position).addScaledVector(w,-2*C),l.up.set(0,1,0).applyQuaternion(t.quaternion).reflect(w),l.lookAt(d.copy(u).reflect(w).add(l.position)),l.updateMatrixWorld(),f.copy(I).applyMatrix4(l.matrixWorldInverse),x.set(f.normal.x,f.normal.y,f.normal.z,f.constant-.025),m.set(Math.sign(x.x),Math.sign(x.y),1,1).applyMatrix4(t.projectionMatrixInverse);let M=x.dot(m);if(M<1e-4)return;x.multiplyScalar(2/M),l.projectionMatrix.copy(t.projectionMatrix);let b=l.projectionMatrix.elements;b[2]=x.x,b[6]=x.y,b[10]=x.z+1,b[14]=x.w,l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),g.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),n.getDrawingBufferSize(h);let v=Math.min(.52,896/h.x,560/h.y);a.setSize(Math.max(1,Math.round(h.x*v)),Math.max(1,Math.round(h.y*v)));let E=n.getRenderTarget();i.visible=!1,t.visible=!1;try{n.setRenderTarget(a),n.render(e,l)}finally{n.setRenderTarget(E),i.visible=!0,t.visible=!0}p.activePlane.value.set(w.x,w.y,w.z,I.constant),p.liveAmount.value=(1-mn.smoothstep(_.bounds.distanceToPoint(t.position),10,14))*mn.smoothstep(-w.dot(u),.19,.45)}return{draw:S,uniforms:p,release:()=>a.dispose()}}var Ti=[[-13.5,1483940],[-10.5,16182753],[-1.5,14833991],[4.5,2254506],[10.5,16429881],[13.5,15725557]].map(([n,e])=>({x:25.3,z:n,color:e})),ga=.99,Kr=1.54;function Np({x:n,z:e}){return[[n,e,4.12,1.94,ga,0,"car"],[n+.14,e,2.6,1.72,1.23,ga,"car"],[n+.19,e,2.16,1.58,Kr,1.23,"car"]]}function Ac(n,e){if(Math.abs(n-25.3)>2.22)return 0;for(let t of Ti)if(!(Math.abs(e-t.z)>1.12))return Math.abs(n-t.x-.2)<=1.34&&Math.abs(e-t.z)<=1.03?Kr:ga;return 0}function Fp(n,e){let t=null,i=-1;for(let s of Ti){let r=s.x+.2-n.x,o=s.z-n.z;if(Math.abs(r)>3.56||Math.abs(o)>2.28)continue;let a=Math.hypot(r,o),l=(-Math.sin(e)*r-Math.cos(e)*o)/a;l<.46||l<=i||(i=l,t={car:!0,x:s.x+.2-Math.max(-.82,Math.min(.82,r)),z:s.z-Math.max(-.48,Math.min(.48,o))})}return t}var Dp=n=>n*n*(3-2*n);function Bp(n,e,t){e.elapsed+=t;let i=Math.min(1,e.elapsed/.62),s=Dp(Math.max(0,(i-.36)/.64));return n.x=e.startX+(e.x-e.startX)*s,n.z=e.startZ+(e.z-e.startZ)*s,n.y=e.startY+(Kr-e.startY)*Dp(Math.min(1,i/.62))+.12*Math.sin(Math.PI*i),i===1&&(n.y=Kr),i===1}var Up=(n,e)=>n*64+e,Ky=[];function Op(n){let e=new Map;for(let t of n){let[i,s,r,o]=t;for(let a=Math.floor((i-r/2-.6)/6);a<=Math.floor((i+r/2+.6)/6);a++)for(let l=Math.floor((s-o/2-.6)/6);l<=Math.floor((s+o/2+.6)/6);l++){let c=Up(a,l);e.has(c)||e.set(c,[]),e.get(c).push(t)}}return(t,i)=>e.get(Up(Math.floor(t/6),Math.floor(i/6)))||Ky}function Iu(n,e,t,i,s,r){for(let o of n){if(Math.abs(e-o[0])>=o[2]/2+i||Math.abs(t-o[1])>=o[3]/2+i)continue;let a=o[5]||0;if(!(r<a||s>=o[4]))return!0}return!1}function Dn(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new At,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=zp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=zp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function zp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new wt(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Pu=Math.PI*2;function kp(n,e,t){let i=new ln,s=[],r=[],o=275,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=(x,m,p,S,y,_,A)=>{let w=new en(y,_,A).translate(m,p,S),I=new Le(x),C=[];for(let M=0;M<24;M++)C.push(I.r,I.g,I.b);w.setAttribute("color",new je(C,3)),s.push(w)};for(let x of[-1,1])for(let m of[-1,1]){for(let[p,S]of[[x*6,m*6],[x*10,m*8]])for(let y of[-1,1]){for(let _=0;_<14;_++){let A=[10113846,11165762,12482642,8537389][Math.floor(a()*4)],w=(_-6.5)*.18;l(A,p+y*1.278,.474,S+w,.035,.535,.165),l(A,p+w,.474,S+y*1.278,.165,.535,.035)}for(let _ of[.196,.752])l(6439732,p+y*1.273,_,S,.036,.042,2.565),l(6439732,p,_,S+y*1.273,2.565,.042,.036)}for(let p of[-1,1]){let S=x*3.6+p*1.94;l(11630661,S,.72,8*m,.062,1.05,.634),l(3424845,S,1.222,8*m,.106,.09,.656)}}for(let[x,m,p,S,y]of n){let _=Math.abs(x)<Math.abs(m),A=_?-Math.sign(m):-Math.sign(x),w=p>10||S>10,I=(M,b,v,E,P,L,N)=>{_?l(M,x+b,v,m+A*(S/2+E),P,L,N):l(M,x+A*(p/2+E),v,m+b,N,L,P)},C=w?11:4.8;for(let M=0;M<8;M++)I(10051648,0,2.857,.38+.19*M,C-.12,.035,.17);for(let M of[-1,1]){I(6848908,M*C*.434,2.974,.86,.095,.206,1.56);for(let b=1.6;b<y;b+=3)M>0&&b>2&&I(13089962,0,b-.943,.153,(_?p:S)-.9,.065,.16);if(w){I(2570567,M*7,y-.94,.622,1.23,.073,.33);let b=new tn(1.12,y*.45,8,24);b.rotateY(_?A>0?0:Math.PI:A*Math.PI/2),b.translate(x+(_?M*7:A*(p/2+.617)),y*.775-1,m+(_?A*(S/2+.617):M*7)),r.push(b)}}}let c=new st(Dn(s),new Ot({vertexColors:!0,shininess:29,specular:3748913}));c.receiveShadow=c.castShadow=!0,i.add(c);for(let x of s)x.dispose();let h=document.createElement("canvas");h.width=384,h.height=1536;let u=h.getContext("2d");u.fillStyle="#06334d",u.fillRect(0,0,384,1536);for(let[x,m,p]of[[0,16,"#ffbd47"],[368,16,"#ffbd47"],[25,5,"#2da4ac"],[354,5,"#2da4ac"]])u.fillStyle=p,u.fillRect(x,0,m,1536);u.save(),u.translate(192,237);for(let x=0;x<8;x++)u.rotate(Pu/8),u.fillStyle=x%2?"#d58a37":"#ffe2a1",u.beginPath(),u.moveTo(-29,-13),u.lineTo(0,x%2?-82:-130),u.lineTo(29,-13),u.lineTo(0,3),u.fill();u.restore(),u.fillStyle="#fcead0",u.textAlign="center",u.font="900 150px sans-serif";for(let x=0;x<7;x++)u.fillText("BRISTOL"[x],192,520+149*x);let d=new jn(h);d.colorSpace=Lt,d.anisotropy=4;let f=new zt({map:d,side:Ht});f.onBeforeCompile=x=>{x.uniforms.breeze=t,x.vertexShader=`uniform float breeze;varying float ripple;
`+x.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   ripple=sin(uv.x*15.+uv.y*3.+breeze*1.2);
   float wave=sin(uv.y*7.+uv.x*2.+breeze*2.7);
   transformed+=normal*(1.-uv.y)*(.069+.035*ripple+.034*wave);
   transformed.y+=.018*wave*(1.-uv.y);
  `),x.fragmentShader=`varying float ripple;
`+x.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   diffuseColor.rgb*=1.+ripple*.12;
  `)};let g=new st(Dn(r),f);g.receiveShadow=!0,i.add(g);for(let x of r)x.dispose();return i.add(jy(a,t),Qy(Ti)),i}function jy(n,e){let t=[],i=[],s=[];function r(d,f,g,x,m,p){t.push(d,f,g),i.push(x.r*m,x.g*m,x.b*m),s.push(p)}let o=[4480536,8360491,9350187,5210677,10858316].map(d=>new Le(d)),a=[7951787,10914292,15391705,10121679].map(d=>new Le(d));for(let d of[-1,1])for(let f of[-1,1])for(let[g,x]of[[6*d,6*f],[10*d,8*f]])for(let m=0;m<90;m++){let p=m%4,S=p<2?1:-1,y=p%2?1:-1,_=n(),A=g+S*(p%3===0?1.06:_),w=x+y*(p%3===0?_:1.06);for(let b=0;b<6;b++){let v=n()*Pu,E=.1+n()*.268,P=o[Math.floor(n()*o.length)],L=.017+.015*n(),N=Math.sin(v),F=Math.cos(v),k=N*.12,B=F*.12,$=[A-F*L+k*.45,1.24+E*.68,w+N*L+B*.45],J=[A+F*L+k*.45,1.24+E*.68,w-N*L+B*.45];r(A,1.23,w,P,.39,0),r(...$,P,.83,.5),r(...J,P,.71,.5),r(...$,P,.83,.5),r(A+k,1.24+E,w+B,P,1.26,1),r(...J,P,.71,.5)}if(m%5!==2)continue;let I=1.53+n()*.234,C=.048*(n()-.5),M=a[Math.floor(n()*4)];r(A-.012,1.22,w,o[0],.54,0),r(A+C,I,w,o[1],1,1),r(A+.012,1.22,w+.01,o[0],.59,0);for(let b=0;b<11;b++){let v=b*2.4,E=.037-.0018*b,P=I-.16+b*.016,L=Math.sin(v)*E,N=Math.cos(v)*E;r(A+C,P-.014,w,M,.72,.82),r(A+C+L-N*.51,P+.014,w+N+L*.51,M,1.36,.92),r(A+C+L+N*.51,P+.024,w+N-L*.51,M,1.68,1)}}let l=new At;l.setAttribute("position",new je(t,3)),l.setAttribute("color",new je(i,3)),l.setAttribute("tip",new je(s,1));let c=new Float32Array(t.length);for(let d=1;d<c.length;d+=3)c[d]=1;l.setAttribute("normal",new wt(c,3));let h=new zt({vertexColors:!0,side:Ht});h.onBeforeCompile=d=>{d.uniforms.breeze=e,d.vertexShader=`uniform float breeze;attribute float tip;
`+d.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   transformed.x+=tip*.027*sin(position.z*1.5+position.x*2.1+breeze*2.76);
  `),d.fragmentShader=d.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal*=gl_FrontFacing?1.:-1.;`)};let u=new st(l,h);return u.receiveShadow=!0,u}function Qy(n){let e=document.createElement("canvas");e.width=512,e.height=1024;let t=e.getContext("2d"),i=[];function s(c,h,u,d,f,g,x,m){let p=new tn(f,g);p.rotateY(d*Math.PI/2),p.translate(c,h,u);let S=p.getAttribute("uv");for(let y=0;y<S.count;y++)S.setY(y,1-(x+2+(m-4)*(1-S.getY(y)))/1024);i.push(p)}let r=t.createLinearGradient(0,0,0,190);r.addColorStop(0,"#070e1b"),r.addColorStop(.47,"#48688b"),r.addColorStop(.7,"#162332"),r.addColorStop(1,"#8097af"),t.fillStyle=r,t.fillRect(0,0,512,190),t.fillStyle="#daf6ff",t.fillRect(12,9,488,15);for(let c=0;c<3;c++){let h=88+c*168,u=t.createRadialGradient(h,106,8,h,106,73);for(let[d,f]of[[0,"#ffffff"],[.43,"#b9ebff"],[.58,"#203955"],[.8,"#051324"],[.9,"#acc2cf"],[1,"#18293a"]])u.addColorStop(d,f);t.fillStyle=u,t.beginPath(),t.arc(h,105,73,0,Pu),t.fill()}t.textAlign="center",n.forEach(({x:c,z:h},u)=>{let d=208+134*u;t.fillStyle="#192838",t.fillRect(0,d,512,134),t.fillStyle="#e8e9dc",t.fillRect(10,d+10,492,114),t.fillStyle="#187479",t.fillRect(10,d+10,492,25),t.fillStyle="#182a41",t.font="900 88px monospace",t.fillText("CT \u2022 10"+u,256,d+111),t.fillStyle="#fff",t.font="900 21px sans-serif",t.fillText("B R I S T O L",256,d+30);for(let f of[-1,1])s(c-2.049,.81,h+f*.654,-1,.298,.169,0,190),s(c+(f<0?-2.068:2.038),f<0?.649:.749,h,f,.477,.146,d,134)});let o=new jn(e);o.anisotropy=4,o.colorSpace=Lt;let a=new Ot({map:o,specular:5464944,shininess:69,emissiveMap:o,emissive:9999758}),l=new st(Dn(i),a);for(let c of i)c.dispose();return l}var ev=`
 varying vec2 coords;
 void main(){
  coords=uv;
  gl_Position=vec4(position.xy,0.,1.);
 }
`,tv=`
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
`;function Vp(n,e,t,i,s){let r=n.getContext(),o=n.extensions.has("EXT_color_buffer_float"),a=r.getInternalformatParameter(r.RENDERBUFFER,o?r.RGBA16F:r.RGBA8,r.SAMPLES),l=s?0:Math.min(4,a[0]||0),c=new En(1,1,{type:o?Xn:Wn,depthTexture:new _s(1,1),minFilter:fi,generateMipmaps:!0,samples:l}),h=new En(1024,1024,{depthTexture:new _s(1024,1024)}),u=new Mi(-26,26,26,-26,1,90);u.layers.set(3);let d=new Gr({side:Ht,colorWrite:!1}),f=new xe,g=new z,x=new z,m={colorBuffer:{value:c.texture},depthBuffer:{value:c.depthTexture},actors:{value:h.depthTexture},intoLight:{value:new ct},inverseProjection:{value:t.projectionMatrixInverse},source:{value:new z},lightDir:{value:new z},texel:{value:new xe},hasActors:{value:!1},portrait:{value:!1}},p=new xs,S=new st(new tn(2,2),new Vn({uniforms:m,vertexShader:ev,fragmentShader:tv,depthTest:!1,depthWrite:!1}));S.frustumCulled=!1,p.add(S);let y=new Mi(-1,1,1,-1,0,1);function _(A,w){m.portrait.value=w,A=A&&!w,n.getDrawingBufferSize(f),c.setSize(f.x,f.y),c.samples=f.x*f.y>4e6?0:l,m.texel.value.set(1/f.x,1/f.y),m.hasActors.value=A,n.setRenderTarget(c),n.render(e,t),g.copy(i.position).normalize();let I=m.source.value.copy(g).transformDirection(t.matrixWorldInverse),C=mn.smoothstep(-I.z,.49,.8);if(C>0?(I.applyMatrix4(t.projectionMatrix).multiplyScalar(.5).addScalar(.5),I.z=C*(1-mn.smoothstep(Math.max(Math.abs(I.x-.5),Math.abs(I.y-.5)),.4,.55))):I.z=0,A){t.getWorldDirection(x).multiplyScalar(11).add(t.position),x.y=2,u.position.copy(x).addScaledVector(g,44),u.lookAt(x),n.setRenderTarget(h),e.overrideMaterial=d;try{n.render(e,u)}finally{e.overrideMaterial=null}m.intoLight.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse).multiply(t.matrixWorld),m.lightDir.value.copy(g).transformDirection(t.matrixWorldInverse)}n.setRenderTarget(null),n.render(p,y)}return _.release=()=>{c.dispose(),h.dispose()},_}var jr=Math.PI*2;function nv(n){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d");t.translate(512,512);let i=(l,c)=>{t.fillStyle=c,t.beginPath(),t.arc(0,0,l,0,jr),t.fill()},s=t.createLinearGradient(-410,-300,410,300);for(let[l,c]of[[0,"#af7234"],[.25,"#fff1ad"],[.38,"#efc16c"],[.6,"#a76b32"],[.83,"#ffe6a2"],[1,"#935521"]])s.addColorStop(l,c);for(let[l,c]of[[512,"#674125"],[505,s],[491,"#172c37"],[483,"#d2bc99"],[458,"#744831"],[452,s],[447,"#153240"],[381,s],[375,"#193e4e"],[358,"#d6b274"],[355,"#245767"]])i(l,c);for(let l=0;l<144;l++)t.rotate(jr/144),t.fillStyle=s,l%36>2&&l%36<34&&t.fillRect(-1.6,386,3.2,l%3?18:34),l%6===0&&(t.fillStyle="#85633e",t.fillRect(-1,458,2,25));t.textAlign="center",t.textBaseline="middle",t.font="bold 54px Georgia,serif";for(let l of"NESW")t.fillStyle="#ffe3a7",t.fillText(l,0,-411),t.rotate(jr/4);for(let l=0;l<16;l++){t.rotate(jr/16);let c=l%2?195:l%4?279:350,h=l%2?39:66;for(let u of[-1,1])t.fillStyle=u>0?"#ffe9ae":s,t.strokeStyle="#594431",t.lineWidth=2.2,t.beginPath(),t.moveTo(0,0),t.lineTo(h*u,-84),t.lineTo(0,-c),t.closePath(),t.fill(),t.stroke()}i(67,"#132734"),i(57,s),i(40,"#205266"),i(22,s);let r=new jn(e);r.colorSpace=Lt,r.anisotropy=8;let o=new Ot({map:r,shininess:33,specular:10786169,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});o.onBeforeCompile=l=>{l.uniforms.patina={value:n.stone},l.fragmentShader=`uniform sampler2D patina;
`+l.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   diffuseColor.rgb*=.71+texture2D(patina, vMapUv*3.).g*1.59;
  `)};let a=new st(new ks(2.36,128),o);return a.rotation.x=-Math.PI*.5,a.position.y=.007,a.receiveShadow=!0,a}function Lu(n,e){let t=[],i=[],s=[];function r(a,l,c,h,u,d){t.push(a,l,c),i.push(h.r*u,h.g*u,h.b*u),s.push(d)}function o(){let a=new At;a.setAttribute("position",new je(t,3)),a.setAttribute("color",new je(i,3)),a.setAttribute("bend",new je(s,1));let l=new Float32Array(t.length);for(let h=1;h<l.length;h+=3)l[h]=1;a.setAttribute("normal",new wt(l,3));let c=new st(a,e);c.receiveShadow=!0,c.frustumCulled=!1,n.add(c)}return{vertex:r,finish:o}}function Gp(n,e,t,i,s){let r=new ln;r.add(nv(n));let o=186,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=e.image.getContext("2d").getImageData(0,0,2048,2048).data,c=new zt({vertexColors:!0,side:Ht});c.onBeforeCompile=p=>{p.uniforms.breeze=s,p.vertexShader=`uniform float breeze;attribute float bend;
`+p.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float gust=sin(position.x*2.7+position.z*1.6+breeze*2.3);
   transformed.x+=bend*(.012+.025*gust);
  `),p.fragmentShader=p.fragmentShader.replace("#include <normal_fragment_begin>",`
   #include <normal_fragment_begin>
   normal*=gl_FrontFacing?1.0:-1.0;
  `)};let h=Lu(r,c),u=[7376933,7838007,5863726,10069811,4348698].map(p=>new Le(p));for(let p=0;p<(i?16e3:92e3);p++){let S=a()*56-28,y=a()*54-27,_=(Math.floor((S+48)*2048/96)+2048*Math.floor((y+48)*2048/96))*4;if(l[_+1]-Math.max(l[_],l[_+2])<28)continue;let A=.035+a()*.077;for(let w=0;w<3;w++){let I=a()*jr,C=.007+a()*.009,M=C*Math.cos(I),b=C*Math.sin(I),v=u[Math.floor(a()*u.length)];h.vertex(S-M,.003,y-b,v,.4,0),h.vertex(S+M,.003,y+b,v,.55,0),h.vertex(S+b*2,A*(1-.13*w),y-M*3,v,1.48,1)}}h.finish();let d=Lu(r,new zt({vertexColors:!0,side:Ht})),f=[12676374,15377447,9978908,15705140,9190422].map(p=>new Le(p)),g=(p,S,y,_,A,w,I,C)=>{let M=[[-.18,-.45],[-.78,-.37],[-.55,-.1],[-1,.45],[-.37,.31],[0,1.25],[.35,.31],[1,.45],[.55,-.1],[.78,-.37],[.19,-.45],[0,-.91]],b=v=>{let[E,P]=M[v%M.length];p.vertex(S+A*(Math.cos(w)*E+Math.sin(w)*P),y+.011*Math.abs(E),_+A*(Math.cos(w)*P-Math.sin(w)*E),I,.94,C)};for(let v=0;v<M.length;v++)p.vertex(S,y+.006,_,I,v<5?1.45:.73,C),b(v),b(v+1)},x=new Wt({vertexColors:!0,side:Ht});x.onBeforeCompile=p=>{p.uniforms.breeze=s,p.vertexShader=`uniform float breeze;attribute float bend;
`+p.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float phase=breeze*.72+bend;
   float drop=mod(breeze*.46+bend,4.6);
   transformed.x+=sin(phase*1.48)*.65+drop*.51;
   transformed.z+=cos(phase)*.78;
   transformed.y+=4.6-drop+.08*sin(phase*4.)+.48*(sin(phase*5.+position.x*1.8)-sin(phase*5.+position.x*1.75))*.2;
  `)};let m=Lu(r,x);for(let[p,S]of t)for(let y=0;y<98;y++){let _=a()*jr,A=1.57+a()**1.5*4.4,w=p+A*Math.cos(_),I=S+A*Math.sin(_);if(w*w+I*I<5.65)continue;let C=.029+a()*.052,M=f[Math.floor(a()*f.length)];g(d,w,.012,I,C,_,M,0),y<3&&g(m,w,.06,I,C,_,M,a()*46)}return d.finish(),m.finish(),r}function Hp(n,e){let t=[];function i(c,h,u,d,f){let g=new Float32Array(c.attributes.position.count*3),x=new Le(h);for(let m=0;m<g.length;m+=3)x.toArray(g,m);c.setAttribute("color",new wt(g,3)),t.push(c.translate(u,d,f))}let s=(c,h,u,d,f,g,x)=>i(new en(f,g,x),c,h,u,d),r=13226453,o=3361110,a=1384747;for(let{x:c,z:h}of Ti){for(let u of[-1,1]){s(o,c-2.001,.806,h+u*.69,.092,.235,.407),s(16756257,c-2.038,.804,h+u*.843,.032,.172,.055),s(r,c-.01,.432,h+u*.928,1.85,.04,.036);for(let d of[-1,1]){let f=c+1.29*d,g=h+1.02*u;i(new Dt(.195,.195,.024,24).rotateX(Math.PI/2),a,f,.4,g);for(let x=0;x<7;x++){let m=x*2*Math.PI/7;i(new en(.155,.035,.022).rotateZ(m),r,f+.126*Math.cos(m),.4+.126*Math.sin(m),g+.019*u)}i(new Dt(.064,.064,.022,12).rotateX(Math.PI/2),r,f,.4,g+.027*u),i(new Xs(.202,.012,4,26),r,f,.4,g+.022*u)}}for(let u=-4;u<=4;u++)s(a,c-2.046,.757,h+u*.106,.017,.205,.018);for(let u=0;u<3;u++)s(a,c-2.054,.67+u*.071,h,.017,.042,1.02)}for(let[c,h,u,d,f]of e){let g=u*.5,x=d*.58;for(let m of[-1,1]){s(o,c,f+.86,h+m*(x/2+.014),g*.92,.75,.032),s(o,c+m*(g/2+.014),f+.86,h,.032,.75,x*.92);for(let p=0;p<6;p++){let S=f+.54+p*.13;s(r,c,S,h+m*(x/2+.051),g*.92,.035,.06),s(r,c+m*(g/2+.051),S,h,.06,.035,x*.92)}for(let p of[-1,1]){let S=p<0?u:d,y=Math.ceil(S/1.75);for(let _=1;_<y;_++){let A=_*1.75-S/2;if(Math.abs(A)>S/2-.56)continue;let w=p<0?c+A:c+m*(u/2+.103),I=p<0?h+m*(d/2+.103):h+A*m;s(4479335,w,f/2-.04,I,.075,f-.98,.075)}}}s(9016733,c,f+1.39,h,g+.13,.093,x+.13)}for(let c of[-1,1])for(let h of[-1,1])for(let u of[3,9,15])s(a,h*1.79,.925,c*u,.191,.07,.191),s(o,h*1.79,.682,c*u,.177,.06,.177),s(o,h*1.79,.051,c*u,.237,.09,.237);let l=new st(Dn(t),new Ot({vertexColors:!0,specular:5725542,shininess:68}));l.castShadow=l.receiveShadow=!0,n.add(l)}var Cc=class extends ia{constructor(e){super(e),this.type=Xn}parse(e){let o=function(C,M){switch(C){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(M||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(M||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(M||""))}},u=function(C,M,b){M=M||1024;let E=C.pos,P=-1,L=0,N="",F=String.fromCharCode.apply(null,new Uint16Array(C.subarray(E,E+128)));for(;0>(P=F.indexOf(`
`))&&L<M&&E<C.byteLength;)N+=F,L+=F.length,E+=128,F+=String.fromCharCode.apply(null,new Uint16Array(C.subarray(E,E+128)));return-1<P?(b!==!1&&(C.pos+=L+P+1),N+F.slice(0,P)):!1},d=function(C){let M=/^#\?(\S+)/,b=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,v=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*FORMAT=(\S+)\s*$/,P=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},N,F;for((C.pos>=C.byteLength||!(N=u(C)))&&o(1,"no header found"),(F=N.match(M))||o(3,"bad initial token"),L.valid|=1,L.programtype=F[1],L.string+=N+`
`;N=u(C),N!==!1;){if(L.string+=N+`
`,N.charAt(0)==="#"){L.comments+=N+`
`;continue}if((F=N.match(b))&&(L.gamma=parseFloat(F[1])),(F=N.match(v))&&(L.exposure=parseFloat(F[1])),(F=N.match(E))&&(L.valid|=2,L.format=F[1]),(F=N.match(P))&&(L.valid|=4,L.height=parseInt(F[1],10),L.width=parseInt(F[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||o(3,"missing format specifier"),L.valid&4||o(3,"missing image size specifier"),L},f=function(C,M,b){let v=M;if(v<8||v>32767||C[0]!==2||C[1]!==2||C[2]&128)return new Uint8Array(C);v!==(C[2]<<8|C[3])&&o(3,"wrong scanline width");let E=new Uint8Array(4*M*b);E.length||o(4,"unable to allocate buffer space");let P=0,L=0,N=4*v,F=new Uint8Array(4),k=new Uint8Array(N),B=b;for(;B>0&&L<C.byteLength;){L+4>C.byteLength&&o(1),F[0]=C[L++],F[1]=C[L++],F[2]=C[L++],F[3]=C[L++],(F[0]!=2||F[1]!=2||(F[2]<<8|F[3])!=v)&&o(3,"bad rgbe scanline format");let $=0,J;for(;$<N&&L<C.byteLength;){J=C[L++];let pe=J>128;if(pe&&(J-=128),(J===0||$+J>N)&&o(3,"bad scanline data"),pe){let Se=C[L++];for(let Oe=0;Oe<J;Oe++)k[$++]=Se}else k.set(C.subarray(L,L+J),$),$+=J,L+=J}let ue=v;for(let pe=0;pe<ue;pe++){let Se=0;E[P]=k[pe+Se],Se+=v,E[P+1]=k[pe+Se],Se+=v,E[P+2]=k[pe+Se],Se+=v,E[P+3]=k[pe+Se],P+=4}B--}return E},g=function(C,M,b,v){let E=C[M+3],P=Math.pow(2,E-128)/255;b[v+0]=C[M+0]*P,b[v+1]=C[M+1]*P,b[v+2]=C[M+2]*P,b[v+3]=1},x=function(C,M,b,v){let E=C[M+3],P=Math.pow(2,E-128)/255;b[v+0]=ms.toHalfFloat(Math.min(C[M+0]*P,65504)),b[v+1]=ms.toHalfFloat(Math.min(C[M+1]*P,65504)),b[v+2]=ms.toHalfFloat(Math.min(C[M+2]*P,65504)),b[v+3]=ms.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=d(m),S=p.width,y=p.height,_=f(m.subarray(m.pos),S,y),A,w,I;switch(this.type){case An:I=_.length/4;let C=new Float32Array(I*4);for(let b=0;b<I;b++)g(_,b*4,C,b*4);A=C,w=An;break;case Xn:I=_.length/4;let M=new Uint16Array(I*4);for(let b=0;b<I;b++)x(_,b*4,M,b*4);A=M,w=Xn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:S,height:y,data:A,header:p.string,gamma:p.gamma,exposure:p.exposure,type:w}}setDataType(e){return this.type=e,this}load(e,t,i,s){function r(o,a){switch(o.type){case An:case Xn:o.colorSpace=Oi,o.minFilter=fn,o.magFilter=fn,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,i,s)}};var Mn=z,Qr=Math.PI;function Du(){let n=27;return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function iv(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d"),t=Du();e.translate(256,256);for(let s=0;s<365;s++){let r=6.283*t(),o=Math.sqrt(t())*(185+33*Math.sin(r*5)+13*Math.sin(r*9)),a=o*Math.cos(r),l=o*Math.sin(r),c=(.46+.54*t())*(1-l*74e-5)*(.62+.38*s/365);e.save(),e.translate(a,l),e.rotate(r+Qr/2+2.8*(t()-.5));let h=.38+t()*.67;e.scale(h,h),e.beginPath(),e.moveTo(0,17);for(let[u,d]of[[-6,10],[-15,9],[-11,4],[-22,-9],[-12,-8],[-13,-16],[-6,-10],[0,-29],[6,-11],[14,-16],[12,-6],[22,-10],[12,4],[16,9],[6,11]])e.lineTo(u,d);e.closePath(),e.fillStyle="rgb("+[242*c,248*c,256*c].join(",")+")",e.fill(),e.beginPath(),e.moveTo(0,18),e.lineTo(0,-23),e.strokeStyle="#ffffed44",e.lineWidth=1.4,e.stroke(),e.restore()}let i=new jn(n);return i.colorSpace=Lt,i}function Wp(n,e,t,i,s,r){let o=Du(),a=iv(),l=[],c=new Mn(0,1,0),h=s.bark.clone();h.repeat.set(1.4,2.3),h.needsUpdate=!0;let u=new zt({color:9598565,map:h});function d(v,E,P,L){let N=new Mn().subVectors(E,v),F=new Dt(L,P,N.length(),P>.12?10:5,1,!0);F.applyQuaternion(new ci().setFromUnitVectors(c,N.normalize()));let k=v.clone().lerp(E,.5);F.translate(k.x,k.y,k.z),l.push(F)}let f=new zt({map:a,vertexColors:!0,alphaTest:.38,side:Ht});f.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <alphatest_fragment>",`
  // Fade grazing cards before their edges turn into spikes.
  vec3 plane=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
  float facing=abs(dot(plane,normalize(vViewPosition)));
  diffuseColor.a*=smoothstep(.085,.37,facing);
  #include <alphatest_fragment>
  `).replace("#include <normal_fragment_begin>",`
  #include <normal_fragment_begin>
  normal*=gl_FrontFacing?1.0:-1.0;
  `)};let g=[],x=[],m=[],p=[],S=[];function y(v,E,P,L,N,F,k){let B=new Mn(Math.cos(L),.24*(o()-.5),Math.sin(L)).multiplyScalar(E/2),$=new Mn(-Math.sin(L)*Math.sin(N),Math.cos(N),Math.cos(L)*Math.sin(N)).multiplyScalar(P/2),J=g.length/3;for(let ue of[-1,1])for(let pe of[-1,1]){let Se=v.clone().addScaledVector(B,pe).addScaledVector($,ue);g.push(Se.x,Se.y,Se.z),x.push(F.x,F.y+.18*ue,F.z),m.push(.5+pe*.5,.5+ue*.5);let Oe=1+.26*ue;p.push(Oe*k.r,Oe*k.g,Oe*k.b)}S.push(J,J+1,J+2,J+1,J+3,J+2)}function _(v=!0){if(!S.length)return;let E=new At;for(let[L,N]of Object.entries({position:g,normal:x,uv:m,color:p}))E.setAttribute(L,new je(N,L==="uv"?2:3));E.setIndex(S);let P=new st(E,f);P.renderOrder=4,P.receiveShadow=P.castShadow=v,n.add(P),g=[],x=[],m=[],p=[],S=[]}let A=[[12535571,16749590,16760101,15754765],[4744214,9940005,6720279,10397237],[10167829,15943947,14364689,16476430]];for(let[v,E,P]of e){let L=.92+o()*.22,N=new Mn(v,0,E),F=new Mn(v+.07,2.12,E-.06);d(N,F,.3,.17),d(F,new Mn(v-.12,5.86*L,E),.18,.05);for(let k=0;k<19;k++){let B=k*2.4+v,$=k/19,J=(1.16+o()*1.33)*Math.sqrt(1-$),ue=new Mn(Math.cos(B),0,Math.sin(B)),pe=F.clone().lerp(new Mn(v,4.88*L,E),$),Se=new Mn(v,(3.49+$*2.94+.45*o())*L,E).addScaledVector(ue,J),Oe=pe.clone().lerp(Se,.52);Oe.y-=.29,d(pe,Oe,.096-$*.047,.05),d(Oe,Se,.054,.012),r||d(Oe,Se.clone().add(new Mn(o()-.5,.34,o()-.5)),.035,.012);let we=r?8:15;for(let q=0;q<we;q++){let ee=6.28*o(),Te=2*o()-1,Ae=Math.sqrt(1-Te*Te),Ee=new Mn(Math.sin(ee)*Ae,Te,Math.cos(ee)*Ae),et=Se.clone().addScaledVector(Ee,.98*o()),lt=ue.clone().multiplyScalar(.6).addScaledVector(Ee,.65).addScaledVector(c,.28+$*.74).normalize(),O=new Le(A[P][Math.floor(o()*4)]).multiplyScalar(.92+$*.67+o()*.6),re=(r?1.79:1.47)+.61*o();y(et,re,re,o()*Qr,o()*2.7-1.35,lt,O)}}_()}let w=new st(Dn(l),u);w.castShadow=w.receiveShadow=!0,n.add(w);for(let[v,E,P,L,N,F]of t)for(let k=0;k<(r?5:8);k++){let B=k*2.4,$=o()*.91,J=new Mn(Math.cos(B),1,Math.sin(B)).normalize(),ue=new Le(k%2?7575080:4817451).multiplyScalar(1.32);y(new Mn(v+$*L*J.x,E+N*.29,P+$*F*J.z),2.57*L,2.55*N,B,(o()-.5)*2,J,ue)}_();let I=[],C=new Ws(1,0);function M(v,E,P,L,N,F,k){let B=C.clone().scale(N,F,k).translate(E,P,L),$=B.attributes.position.count,J=new Le(v),ue=new Float32Array($*3);for(let pe=0;pe<$;pe++)J.toArray(ue,pe*3);B.setAttribute("color",new wt(ue,3)),I.push(B)}for(let[v,E,P,L]of i)for(let N=0;N<3;N++){let F=v+Math.cos(N*2.1)*.105,k=P+Math.sin(N*2.1)*.105,B=E+o()*.08;M(4286243,F,B-.12,k,.018,.16,.018);for(let $=0;$<6;$++){let J=$*Qr/3;M(L,F+Math.cos(J)*.047,B+.014*Math.cos(J),k+Math.sin(J)*.047,.052,.032,.052)}M(16755724,F,B+.026,k,.041,.026,.041)}let b=new st(Dn(I),new zt({vertexColors:!0}));b.receiveShadow=!0,n.add(b);for(let v=0;v<8;v++){for(let E=0;E<46;E++){let P=(v+E/46)*Qr/4,L=56+o()*11,N=new Mn(Math.sin(P),.67,Math.cos(P)).normalize(),F=new Le([14381339,7958306,10634520,5599274,4678188][E%5]).multiplyScalar(.46+o()*.88);y(new Mn(Math.sin(P)*L,2+o()*4,Math.cos(P)*L),9+o()*10,9+o()*10,-P,0,N,F)}_(!1)}}function Xp(n,e,t){let i=Du(),s=[[],[],[]];function r(o,a,l,c,h,u,d){let f=new tn(h,u);f.rotateY(c),f.translate(o,a,l),s[d].push(f)}for(let[o,a,l]of e)for(let c=0;c<3;c++)r(o,4.5,a,o+c*Qr/3,8.7,9,l);for(let o=0;o<76;o++){let a=2*Qr*o/76;r(58*Math.sin(a),1,58*Math.cos(a),a,18,14+i()*9,o%3)}s.forEach((o,a)=>{let l=new st(Dn(o),new Wt({map:t[a],side:Ht,alphaTest:.39,toneMapped:!1}));l.renderOrder=3,n.add(l)})}var sv=new Set(Ti.map(n=>n.color)),rv=new Set([12149570,13598801,11297093,11360058]),ov=new Set([3701576,3308612,4755251,3967034,2578754,3509076]);function Jp(n){return rv.has(n)?1:sv.has(n)?2:n===2581374||n===5674411?3:n===16776142||n===16772513||n===16777179?5:ov.has(n)?4:0}async function $p(n=""){let e=new sa,t=["leafy_grass","asphalt_02","brushed_concrete","brick_wall_001","bark_brown_01"],i=async(u,d=!1,f=!1)=>{let g=await e.loadAsync(u);return d&&(g.wrapS=g.wrapT=ps,g.anisotropy=4),f||(g.colorSpace=Lt),g},[s,r,o,...a]=await Promise.all([i("brick_wall_001.jpg",!0),...["sky-lite","lightmap","crown0","crown1","crown2"].map(u=>i(u+".webp"))]),l,c,h={masonry:s,panorama:r,baked:o,crowns:a,ready:u=>u<2||!!(h.sky&&(u===2||h.normals)),async prepare(u){u<2||(l??=Promise.all([new Cc().loadAsync(n+"sky.hdr"),...[0,1,2,4].map(d=>i(n+t[d]+".jpg",!0))]).then(([d,f,g,x,m])=>Object.assign(h,{sky:d,grass:f,road:g,stone:x,bark:m})).catch(d=>{throw l=null,d}),u===3&&(c??=Promise.all(t.slice(0,4).map(d=>i(n+d+"_nor.jpg",!0,!0))).then(d=>{h.normals=d}).catch(d=>{throw c=null,d})),await Promise.all([l,u===3&&c]))}};return h}function qp(n,e,t=!1){let i=t?new Ot({map:e,specular:3289652,shininess:18}):new zt({map:e});return t&&(i.defines={TERRACE:1}),i.onBeforeCompile=s=>{for(let r of["grass","road","stone"])s.uniforms[r]={value:n[r]};if(s.fragmentShader=`uniform sampler2D grass, road, stone;
`+s.fragmentShader.replace("#include <map_fragment>",`
  #include <map_fragment>
  vec2 p=vMapUv*96.0;
  vec3 ink=diffuseColor.rgb;
  float lawnMask=smoothstep(.015,.105,ink.g-max(ink.r,ink.b));
  float tarMask=smoothstep(.025,.085,ink.b-ink.g)*(1.0-step(.15,ink.r));
  vec3 base=texture2D(stone,p*.37).rgb;
  vec3 leaf=texture2D(grass,p*.42).rgb;
  vec3 tar=texture2D(road,p*.24).rgb;
  float wash=texture2D(stone,p*.036).g;
  vec3 path=ink*clamp(.38+base*3.65,.24,1.2)*vec3(.78,.83,.9);
  path*=clamp(.76+texture2D(stone,p*1.35).g*1.6,.69,1.3);
  vec3 asphalt=ink*clamp(.32+tar*4.,.23,1.58)*vec3(.94,.83,.72);
  vec3 turf=clamp(leaf*vec3(.93,2.04,1.04),.02,.68)*vec3(.76,.86,.72);
  turf*=clamp(ink.g*1.65,.22,1.12)*(.75+wash*1.6);
  #ifdef TERRACE
   vec2 edge=abs(abs(p-48.)-12.*clamp(round(abs(p-48.)/12.),0.,1.));
   float run=min(edge.x,edge.y);
   if(run<1.69&&abs(p.y-48.)<15.7&&abs(p.x-48.)<22.65&&dot(p-48.,p-48.)>7.05){
    vec2 xy=abs(p-48.);
    float crossline=edge.x<edge.y?xy.y:xy.x;
    float t=fract(crossline*.5);
    float a=fwidth(t)*.2+.002;
    float joint=smoothstep(.003,.003+a,min(t,1.-t));
    float curb=smoothstep(1.43,1.45,run);
    vec3 border=vec3(.42,.235,.124)*(.71+base.g*2.);
    float inset=smoothstep(.015,.03,abs(run-1.44));
    vec3 slab=vec3(.68,.607,.509)*(.56+base*2.69);
    path=mix(slab,border,curb)*(.58+.42*joint*inset);
   }
  #endif
  diffuseColor.rgb=mix(mix(path,asphalt,tarMask),turf,lawnMask);
  #ifdef TERRACE
   // Warm spill from the rows of path lights and cooler shaded stone.
   vec2 ground=abs(p-48.);
   vec2 lampDistance=ground-vec2(1.79,3.+6.*clamp(round((ground.y-3.)/6.),0.,2.));
   float pool=exp(-1.42*dot(lampDistance,lampDistance));
   totalEmissiveRadiance+=vec3(.184,.092,.028)*pool;
   diffuseColor.rgb*=.96+.08*smoothstep(.09,.35,wash);
  #endif
  `),t){for(let[r,o]of["turfN","tarN","paverN"].entries())s.uniforms[o]={value:n.normals[r]};s.fragmentShader=`uniform sampler2D turfN,tarN,paverN;
`+s.fragmentShader.replace("#include <normal_fragment_maps>",`
    vec3 nt=texture2D(turfN,p*.42).xyz*2.-1.;
    vec3 na=texture2D(tarN,p*.24).xyz*2.-1.;
    vec3 np=texture2D(paverN,p*.37).xyz*2.-1.;
    vec3 local=mix(mix(np,na,tarMask),nt,lawnMask);
    float strength=mix(.68,.43,lawnMask)*(1.-smoothstep(5.,26.,length(vViewPosition)));
    normal=normalize(mat3(viewMatrix)*vec3(local.x*strength,1.,-local.y*strength));
    specularStrength*=mix(.36,.91,tarMask)*(1.-lawnMask);
   `)}},i}var Kp=`
 uniform samplerCube campus;
 varying vec3 vSite;
 vec3 reflectedCampus(vec3 n,vec3 viewDir){
  vec3 r=reflect(-viewDir,n);
  #ifdef RELIEF
   // Box projection gives the car paint and windshields local parallax.
   vec3 ray=sign(r+vec3(.00001))*max(abs(r),vec3(.0001));
   vec3 t=(sign(ray)*vec3(30.,15.,43.)-vSite)/ray;
   float farHit=min(min(t.x,t.y),t.z);
   if(farHit>0.)r=normalize(vSite+farHit*ray-vec3(0.,2.5,3.));
  #endif
  return textureCube(campus,r).rgb;
 }
`;function Yp(n,e,t=!1){let i=new Ot({vertexColors:!0,specular:2368548,shininess:48});return t&&(i.defines={RELIEF:1}),i.onBeforeCompile=s=>{s.uniforms.campus=e,t&&(s.uniforms.brickN={value:n.normals[3]});for(let r of["stone","masonry","grass"])s.uniforms[r]={value:n[r]};s.vertexShader=`attribute float finish; varying float vFinish; varying vec3 vSite;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFinish=finish; vSite=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=Kp+`uniform sampler2D brickN,stone,masonry,grass; varying float vFinish;
`+s.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 n=normalize(inverseTransformDirection(normalize(vNormal),viewMatrix));
    vec2 wall=abs(n.x)>.7?vSite.zy:vSite.xy;
    if(abs(n.y)>.7)wall=vSite.xz;
    vec3 grain=texture2D(stone,wall*.42).rgb;
    vec3 brick=texture2D(masonry,wall*vec2(.39,.44)).rgb;
    vec3 greenery=texture2D(grass,wall*.56).rgb;
    vec3 col=diffuseColor.rgb;
    if(vFinish>.5&&vFinish<1.5)col=brick*vec3(1.9,1.6,1.52);
    else if(vFinish>3.5&&vFinish<4.5)col=greenery*vec3(.32,1.14,.52);
    else if(vFinish<.5)col*=clamp(.71+grain*1.72,.45,1.17);
    col=mix(col,vec3(dot(col,vec3(.26,.64,.10))),.075);
    diffuseColor.rgb=col*mix(.51,1.,smoothstep(.0,1.15,vSite.y));
   `).replace("#include <normal_fragment_maps>",`
    #ifdef RELIEF
     vec3 delta=texture2D(brickN,wall*vec2(.39,.44)).xyz*2.-1.;
     if(vFinish>.5&&vFinish<1.5){
      vec3 tang=abs(n.x)>.7?vec3(0.,0.,1.):vec3(1.,0.,0.);
      vec3 bitang=abs(n.y)>.7?vec3(0.,0.,1.):vec3(0.,1.,0.);
      normal=normalize(mat3(viewMatrix)*(n+.87*(tang*delta.x+bitang*delta.y)));
     }
    #endif
   `).replace("#include <opaque_fragment>",`
   if(vFinish>1.5&&vFinish<3.5){
    vec3 eye=normalize(cameraPosition-vSite);
    float fres=pow(1.-max(0.,dot(n,eye)),4.);
    bool glass=vFinish>2.5;
    vec3 light=reflectedCampus(n,eye);
    #ifdef RELIEF
     vec3 sunbeam=normalize(vec3(65.,42.,-32.));
     float sparkle=pow(max(0.,dot(normalize(eye+sunbeam),n)),132.);
     vec3 clearCoat=light*vec3(.91,1.01,1.09);
     if(glass)clearCoat*=vec3(.49,.72,.84);
     vec3 finishColor=glass?outgoingLight*.27+vec3(.004,.014,.022):outgoingLight*.99;
     outgoingLight=mix(finishColor,clearCoat,(glass?.34:.13)+fres*.51);
     outgoingLight+=vec3(1.6,1.32,.86)*sparkle;
    #else
     outgoingLight=mix(outgoingLight*(glass?.43:.94),light,(glass?.41:.105)+.47*fres);
    #endif
   }
   if(vFinish>4.5)outgoingLight+=vec3(2.,1.48,.71);
   #ifdef RELIEF
    vec3 lightOffset=abs(vSite)-vec3(1.79,.81,3.+6.*clamp(round((abs(vSite.z)-3.)/6.),0.,2.));
    outgoingLight+=vec3(.094,.051,.016)*exp(-5.*dot(lightOffset,lightOffset));
    if(vFinish>.5&&vFinish<1.5){
     outgoingLight*=.84+.16*smoothstep(.05,.93,vSite.y)+.06*sin(vSite.y*1.82+grain.g);
    }
   #endif
   #include <opaque_fragment>`)},i}function Zp(n,e){let t=!!e,i=new Wt;return t&&(i.defines={INTERIOR:1}),i.onBeforeCompile=s=>{s.uniforms.campus=n,e&&Object.assign(s.uniforms,e.uniforms);let r=`varying vec3 vFacade; varying vec2 vPanel;
`;s.vertexShader=r+`varying vec3 vSite;
`+s.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vSite=(modelMatrix*vec4(position,1.)).xyz;
   vFacade=mat3(modelMatrix)*normal;vPanel=uv;
  `),s.fragmentShader=r+Kp+`
   #ifdef INTERIOR
    uniform sampler2D reflectedView;
    uniform mat4 intoMirror;
    uniform vec4 activePlane;
    uniform float liveAmount;
   #endif
  `+s.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 eye=normalize(cameraPosition-vSite);
   vec2 tile=vPanel*vec2(8.,1.);
   vec2 f=fract(tile);
   float id=fract(sin(dot(floor(tile)+floor((vSite.y+.15)/3.),vec2(41.33,19.17)))*2631.);
   vec3 n=normalize(vFacade+vec3(.009*id,.012*id+.0008*sin(f.x*6.28),.014*id));
   float fres=pow(1.-max(0.,dot(n,eye)),3.);
   vec3 mirrored=reflectedCampus(n,eye);
   float blinds=step(.78,id)*smoothstep(.46,.55,f.y);
   float strip=step(.795,f.y)*step(f.y,.811)*step(.2,f.x)*step(f.x,.8);
   vec3 inside=mix(vec3(.008,.032,.048),vec3(.14,.16,.16)*(.83+.17*sin(f.y*112.)),blinds);
   #ifdef INTERIOR
    if(liveAmount>.0&&abs(dot(activePlane,vec4(vSite,1.)))<.035){
     vec4 q=intoMirror*vec4(vSite,1.);
     vec2 coord=q.xy/q.w*.5+.5+vec2(.0006,.0003)*sin(f*6.283);
     vec3 live=texture2D(reflectedView,clamp(coord,.001,.999)).rgb;
     mirrored=mix(mirrored,live,liveAmount);
    }
    // Intersect a virtual room behind each pane. This keeps the ceiling,
    // back wall and partitions in perspective while the viewer moves.
    vec3 ray=-vec3(dot(eye,vec3(n.z,0.,-n.x)),eye.y,dot(eye,n));
    vec3 origin=vec3(f-.5,.5);
    vec3 hit=(sign(ray)*.5-origin)/(ray+vec3(.000001));
    float dist=min(hit.z,min(hit.x,hit.y));
    vec3 room=origin+ray*dist;
    float ceiling=step(.498,room.y);
    float divider=step(.498,abs(room.x));
    float frame=step(.46,abs(room.z));
    float tube=(1.-smoothstep(.034,.054,abs(room.z+.11)))*(1.-smoothstep(.22,.26,abs(room.x)));
    vec3 lamp=mix(vec3(1.45,.84,.33),vec3(1.12,1.38,1.5),step(.46,id));
    vec3 office=lamp*(.016+id*.042)*(1.+.46*room.y);
    office+=ceiling*(.016+lamp*tube*1.69);
    office+=divider*vec3(.025,.035,.04)*(.62+room.z*.47);
    office*=1.-.34*frame*divider;
    float slats=.7+.3*smoothstep(-.24,.35,sin(f.y*112.));
    float desk=(1.-step(.026,abs(room.y+.147)))*(1.-step(.41,abs(room.x)));
    float screen=(1.-step(.093,abs(room.y+.018)))*(1.-step(.153,abs(room.x+.063)));
    if(room.z<-.497&&id>.3){
     office=mix(office,vec3(.036,.021,.014),desk);
     office=mix(office,vec3(.021,.121,.164)*(.7+id),screen);
    }
    inside=mix(office,inside*slats,blinds);
    mirrored*=vec3(1.04,1.24,1.33);
   #else
    inside+=strip*vec3(.6,.56,.43);
   #endif
   vec3 pane=inside+mirrored*mix(vec3(.24,.41,.51),vec3(.85,.9,.94),fres)*(.65+id*.45);
   pane*=.59+.41*smoothstep(.0,.147,1.-f.y);
   float seam=min(abs(f.x-.5)*-1.+.5,min(min(f.y,1.-f.y),abs(f.y-.72)));
   float aa=max(.002,.5*fwidth(seam));
   vec3 rail=mix(vec3(.018,.036,.05),vec3(.37,.43,.47),smoothstep(.008,.016,seam));
   outgoingLight=mix(rail,pane,smoothstep(.014-aa,.014+aa,seam));
   #include <opaque_fragment>`)},i}function jp(n,e){let t=n.image.getContext("2d");t.save(),t.resetTransform(),t.scale(2048/96,2048/96),t.translate(48,48);for(let[i,s,r,o,a,l]of e)l||a<.2||r<.11||o<.11||(t.shadowColor="#142231af",t.shadowBlur=13,t.fillStyle="#15233777",t.fillRect(i-r*.48,s-o*.48,r*.96,o*.96));t.restore(),n.needsUpdate=!0}function Qp({renderer:n,cam:e,scene:t,world:i,classicTrees:s,real:r,sun:o,hemi:a,sky:l,surfaces:c,trees:h,beds:u,flowers:d,tex:f,software:g,lowWalls:x,compact:m}){if(g)for(let T of Object.values(f))T.isTexture&&(T.anisotropy=1);let p=new Nr(g?128:384,{generateMipmaps:!0,minFilter:Yh}),S=new Ur(.16,148,p),y={value:null},_=Yp(f,y),A=[];r.traverse(T=>{T.isMesh&&(T.material=_,A.push(T))});let w=c.grass,I=c.windows,C=w.material,M=I.material,b=qp(f,c.lawn),v=Zp(y),E=t.fog,P=new gs(11847127,.0085),L=new pn(118,48,24),N=new st(L,new Wt({map:f.panorama,side:Kt,depthWrite:!1,fog:!1,toneMapped:!1}));N.scale.x=-1,N.renderOrder=9,N.rotation.y=-.9458641614573415;let F=o.position.clone(),k=.32,B,$,J,ue,pe,Se,Oe,we,q={value:0};function ee(){B=new st(L,new Wt({map:f.sky,side:Kt,depthWrite:!1,fog:!1})),B.scale.x=-1,B.renderOrder=9;let{data:T,width:G,height:Y}=f.sky.image,Q=0,Z=0;for(let De=0;De<T.length;De+=4)T[De+1]>Q&&(Q=T[De+1],Z=De/4);ue=(.5-Math.floor(Z/G)/Y)*Math.PI,pe=Z%G/G*Math.PI*2,$=Math.PI-pe,J=new z(Math.cos(k)*Math.cos(ue),Math.sin(ue),Math.sin(k)*Math.cos(ue)).multiplyScalar(85),r.add(B),Hp(r,c.buildings),Wp(r,h,u,d,f,g),Se=r.children.filter(De=>De.renderOrder===4),Oe=Se[0].material}let Te=x[0].material,Ae=new zt({map:f.masonry.clone(),color:16768965});Ae.map.repeat.set(1.72,.58),Ae.map.needsUpdate=!0;let Ee=new ln;t.add(Ee),Xp(Ee,h,f.crowns);let et=new Wt({map:f.baked,toneMapped:!1});Ee.add(N);let lt,O,re,ae,se;function ie(){lt=Lp(n,t,e,I,c.buildings),O=Yp(f,y,!0),re=Zp(y,lt),ae=qp(f,c.lawn,!0),se=new Ot({map:Ae.map,normalMap:f.normals[3].clone(),normalScale:new xe(.93,.93),specular:2368036}),se.normalMap.repeat.copy(Ae.map.repeat),we=Oe.clone(),we.customProgramCacheKey=()=>"wind",we.onBeforeCompile=T=>{Oe.onBeforeCompile(T),T.uniforms.breeze=q,T.vertexShader=`uniform float breeze;
`+T.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    float angle=position.x*.48+position.z*.33+breeze*1.4;
    float weight=smoothstep(.25,5.,position.y);
    transformed.x+=weight*(.063*sin(angle)+.017*cos(position.y*4.+angle*2.));
    transformed.z+=weight*.035*cos(angle*1.2+position.z);
   `)}}let ye=!1,he,ve,$e=new z(65,42,-32).normalize().multiplyScalar(85),Ke=new gs(13028824,.0067);function U(T){let G=T>=2,Y=T===1,Q=T===3;G&&!B&&ee(),Q&&!he&&(ie(),he=Gp(f,c.lawn,h,g,q),he.add(kp(c.buildings,h,q)),r.add(he),ve=Vp(n,t,e,o,g)),he?.visible&&!Q&&(ve.release(),lt.release()),he&&(he.visible=Q);for(let Z of A)Z.material=Q?O:_;if(G)for(let Z of Se)Z.material=Q?we:Oe;Ee.visible=Y,i.visible=!G,s.visible=l.visible=T===0,r.visible=G,n.toneMapping=T?Fl:ui,n.toneMappingExposure=Q?1.21:G?1.1:1,t.fog=Q?Ke:T?P:E,a.color.set(Q?12901887:G?12770047:14742015),a.groundColor.set(Q?14922901:G?14860193:16768715),a.intensity=Q?1.58:G?1.51:1.68,o.color.set(Q?16767915:G?16770239:16773075),o.intensity=Q?3.95:G?3.24:2.24,o.position.copy(Q?$e:G?J:F),G&&(B.rotation.y=Q?pe-Math.atan2($e.z,$e.x):$-k),G&&(B.scale.y=Q?Math.tan(Math.asin($e.y/85))/Math.tan(ue):1),w.material=Q?ae:G?b:Y?et:C,I.material=Q?re:G?v:M;for(let Z of x)Z.material=Q?se:T?Ae:Te;Object.assign(o.shadow.camera,{left:-61,right:61,top:61,bottom:-61,near:1,far:G?171:106}),o.shadow.camera.updateProjectionMatrix(),o.shadow.normalBias=G?.026:.045,o.shadow.bias=G?-8e-5:-15e-5,n.shadowMap.enabled=o.castShadow=G||!m&&!Y,n.shadowMap.needsUpdate=!0,G&&!ye&&(S.position.set(0,2.5,3),I.visible=!1,S.update(n,t),I.visible=!0,y.value=p.texture,ye=!0,n.shadowMap.needsUpdate=!0)}return U.draw=(T,G,Y,Q)=>{q.value=T*.001,lt.draw(Y&&!g&&!Q),ve(G,Q)},U}var Rc=(n,e,t)=>Math.max(e,Math.min(t,n)),Ic=class{frames=[];pose={};push(e,t,i=!1){let[s,r,o,a,l=0]=e.pos,c=e.tick??e.time,h={x:s,y:r-1.65+.84*l,z:o,yaw:a,duck:l,t:c,arrival:t,stamp:e.time,timed:e.tick!=null},u=this.frames,d=u.at(-1);if(d&&!i&&e.time<d.stamp)return!1;let f=d?c-d.t:0;return d&&!i&&d.timed===h.timed&&f===0?!1:!d||i||h.timed!==d.timed||f<=0||f>600||Math.hypot(s-d.x,h.y-d.y,o-d.z)>2+f*.012?(u.length=0,this.interval=65,this.offset=t-c+65,this.previous=t,this.clock=c-65,u.push(h),!0):(u.push(h),u.length>16&&u.shift(),this.interval+=.15*(Math.min(160,f)-this.interval),!1)}read(e){let t=this.frames,i=t.at(-1),s=this.pose,r=1/0;for(let f of t)r=Math.min(r,f.arrival-f.t);let o=.08*Rc(e-this.previous,0,80);this.previous=e,this.offset+=Rc(r+Rc(this.interval,52,115)-this.offset,-o,o);let a=this.clock=Math.max(this.clock,e-this.offset),l=t.length-1;for(;l>0&&t[l-1].t>a;)l--;let c=t[l],h=t[Math.max(0,l-1)],u=h===c?1:Rc((a-h.t)/(c.t-h.t),0,1);for(let f of["x","y","z","duck"])s[f]=h[f]+u*(c[f]-h[f]);let d=c.yaw-h.yaw;if(s.yaw=h.yaw+u*Math.atan2(Math.sin(d),Math.cos(d)),s.dx=s.dz=0,a>i.t&&t.length>1){let f=t.at(-2),g=i.t-f.t,x=i.x-f.x,m=i.z-f.z;if(g<=250&&Math.hypot(x,m)<=.009*g){let p=a-i.t,S=(p<=60?p:60+45*(1-Math.exp((60-p)/45)))/g;s.dx=x*S,s.dz=m*S}}return s}};var wi=(n,e)=>Math.abs(Math.abs(n)-34)<=5.7&&Math.abs(e)<=9.7,Nu=[-1,1].flatMap(n=>[-1,1].map(e=>({x:n*30.1,end:e})));function Fu(n,e){return Nu.find(t=>Math.abs(n.x-t.x)<1.22&&Math.abs(n.z-t.end*(e?8.52:10.15))<1.18&&(e||n.z*t.end>9.46))}var Uu=1.95,em=n=>n<=0?0:n>=1?1:n*n*(3-2*n);function Bu(n,e,t){let{x:i,end:s,down:r,startX:o,startZ:a}=e;e.elapsed=Math.min(Uu,e.elapsed+t);let l=e.elapsed/Uu,c=r?1-l:l,h=em(l/.16),u=em((c-.78)/.22),d=5.075*Math.max(0,Math.min(1,(c-.17)/.6));return n.x=o+(i-o)*h,n.z=a+(s*(10.15-1.9*u)-a)*h,n.y=d,e.elapsed>=Uu}function tm(n,e,t,i){let s=Math.sign(t),r=1652302,o=16760340;function a(l,c,h,u,d,f){e.push([l,c,h,u,5.075+d,5.075]),n(f,l,5.075+(d-.22)/2,c,h,d-.22,u),n(i,l,5.075+d-.15,c,h+.02,.14,u+.02),n(15265777,l,5.075+d-.04,c,h+.04,.08,u+.04)}a(t,0,2.8,3.5,2.43,5533316);for(let l of[-1,1]){let c=s*30.1;n(5664385,t+l*2.46,5.075+.012,0,.065,.02,17.85),n(5664385,t,5.075+.012,l*7.58,10.35,.02,.055);for(let h=-3;h<=3;h++)n(o,c+h*.21,5.075+.029,8.03*l,.092,.03,.37).rotation.y=.5;n(12965084,t+4.28*l,5.075+.022,0,.07,.02,17.85);for(let h of[-1,1]){n(o,c+h*.56,3.14,l*9.64,.112,6.28,.125),n(r,c+h*.56,6.28,l*9.64,.13,.09,.145);for(let u of[.55,2.7,4.76])n(r,c+h*.56,u,l*9.44,.11,.14,.43);n(o,c+h*.56,5.075+.02,l*8.82,.08,.035,1.2)}for(let h=0;h<13;h++)n(h%3?16767573:o,c,.27+.39*h,l*9.64,1.12,.086,.11);n(r,c,.019,l*10.22,1.56,.035,1.12);for(let h of[-1,1])n(o,c+h*.23,.045,l*10.22,.62,.024,.115).rotation.y=-h*l*.59;n(9676724,t+1.42*l,5.075+1.08,0,.07,1.62,2.8);for(let h=0;h<7;h++)n(r,t+1.47*l,5.075+.43+h*.21,0,.06,.112,2.57);a(t-4.94*s,4.25*l,.46,3.55,1.26,r),a(t+4.9*s,3.4*l,.53,3.85,1.25,r),a(t+.94*s,l*8.96,4.9,.48,1.24,r),a(t+1.64*s,l*5.38,2.5,1.12,1.42,6322830),n(3362401,t+1.64*s,5.075+.7,l*5.38,2.52,.58,1.14);for(let h=-2;h<=2;h++)n(9217976,t+s*1.64+h*.4,5.075+.7,l*5.38,.096,.61,1.17)}}function Ou(n,e){n.scale(2048/96,2048/96),n.translate(48,48);let t=(a,l,c,h,u)=>{n.fillStyle=a,n.fillRect(l-h/2,c-u/2,h,u)};function i(a,l,c,h){n.fillStyle=a,n.beginPath(),n.arc(l,c,h,0,Math.PI*2),n.fill()}let s=[-1,1],r="#e5d7c3",o="#526078";for(let a=-48;a<48;a+=2)t(a%4?"#88bf42":"#95c94c",a+1,0,2,96);for(let a=0;a<8e4;a++)t(a%2?"#ffec8070":"#34592442",95*e()-47.5,84*e()-42,.035,.04+.13*e());for(let[a,l]of[[6,"#fff3db"],[5.85,"#bd624d"],[4.65,"#f6ddbe"],[4.57,"#c16a51"],[3.38,"#fff2cd"],[3.22,"#87ba42"]])n.fillStyle=l,n.beginPath(),n.roundRect(-30-a,-28-a,60+a*2,56+a*2,a+3),n.fill();for(let a of s)t(r,0,a*34,3.12,16),t(r,a*34,0,3.12,60),t(r,a*43,0,10,3.12);for(let a of s){for(let[l,c]of[[4.9,"#aab0a9"],[4.52,"#ddd5c7"]])t(c,0,a*38.4,91,l),t(c,a*43.3,0,l,77);for(let l=-42;l<=42;l+=2)t("#beb8b2",l,a*38.4,.05,4.52);t("#465b73",a*43.4,0,6.4,32);for(let l of s){n.save(),n.translate(a*43.4,l*2.6),l>0&&n.rotate(Math.PI),n.fillStyle="#f9e8b1",n.font="900 .86px sans-serif",n.textAlign="center",n.fillText(a>0?"BAY 01":"BAY 02",0,0),n.restore(),t("#ffd160",a*43.4,l*10,5.6,.12),t("#ffd160",a*43.4,l*4,5.6,.12);for(let c=0;c<10;c++)n.save(),n.translate(a*43.4-2.36+c*.51,l*15.16),n.rotate(.44),t("#ffc13d",0,0,.24,1.12),n.restore()}}for(let a of[0,-12,12]){for(let[l,c]of[[3.42,"#527040"],[3.36,"#bc7654"],[3.05,"#fff2da"],[2.94,r]])t(c,a,0,l,84),t(c,0,a,95,l);for(let l=-28;l<=28;l+=2)t("#ac9e91",a,l,2.94,.035),t("#ac9e91",l,a,.035,2.94),t("#fff4db",a,l+.041,2.94,.04),t("#fff4db",l+.041,a,.04,2.94)}for(let a of s){for(let l of s){let c=12*a,h=12*l;t("#cc8660",c,h,3.35,3.35),t("#fff2db",c,h,3.08,3.08),t(r,c,h,2.96,2.96)}t("#f0dbb3",0,a*19,95,6.4),t(o,0,a*19,95,6);for(let l of s){t("#fac565",0,a*19+.1*l,95,.09),t("#f2eddb",0,a*19+2.65*l,95,.07),t(o,l*12,a*19,3.6,6);for(let c=-2;c<=2;c++)t("#fff4df",l*12,a*19+c*1.01,2.9,.5)}}t(o,26.2,0,6.8,32);for(let a=-5;a<=5;a++)t("#fff1c4",25.5,3*a,5.3,.1);for(let[a,l]of[[6.75,r],[6.58,o],[4.38,"#ffd672"],[4.28,o],[4.15,r],[3.76,"#639c3a"]])i(l,0,20,a);n.save(),n.rotate(Math.PI/4);for(let[a,l]of[[5.3,"#b87250"],[5,"#ffebc8"],[4.85,"#d9b496"]])t(l,0,0,a,a);for(let[a,l]of[[2.34,"#fff0d0"],[2.18,"#265068"],[1.81,"#f6db9e"],[1.73,"#287b88"]])i(l,0,0,a);for(let a=0;a<8;a++){n.rotate(Math.PI/4);for(let l of s)n.fillStyle=l>0?"#fffadd":"#e9ac40",n.beginPath(),n.moveTo(0,0),n.lineTo(.27*l,.36),n.lineTo(0,a%2?1.12:1.68),n.fill()}i("#153450",0,0,.34),i("#ffe5a6",0,0,.21),n.restore();for(let a=0;a<8e4;a++)t(a%2?"#fff4d124":"#40262119",95*e()-47.5,84*e()-42,.035+.056*e(),.041);for(let a=0;a<900;a++){let l=(a%2?1:-1)*(2+e()*9),c=(a%3?1:-1)*(1+e()*10);(Math.abs(l-6)+Math.abs(c-6)<5||Math.abs(l+6)+Math.abs(c+6)<5)&&(n.save(),n.translate(l,c),n.rotate(e()*6),t(a%2?"#eb9729":"#ffc64d",0,0,.14,.063),n.restore())}}function nm(n,e,t){n.save(),n.scale(2048/96,2048/96),n.translate(48,48);for(let[i,s,r,o,a,l]of e){if(l)continue;if(a>=3.3&&r<.6&&r>.3){let u=n.createRadialGradient(i,s,0,i,s,2.9);u.addColorStop(0,"#1a294885"),u.addColorStop(1,"#21405200"),n.fillStyle=u,n.fillRect(i-3,s-3,6,6)}if(n.shadowBlur=t?12:7,n.shadowColor="#142745a0",n.fillStyle="#182e4880",n.fillRect(i-r/2,s-o/2,r,o),n.shadowBlur=0,!t)continue;n.shadowBlur=0;let c=a*.49,h=a*.37;n.fillStyle="#1b2a515e",n.beginPath();for(let[u,d]of[[-c,-h],[r-c,-h],[r,0],[r,o],[0,o],[-c,o-h]])n.lineTo(i-r/2+u,s-o/2+d);if(n.fill(),a>=3.3&&r<.6&&r>.3){n.beginPath();for(let u=0;u<10;u++){let d=u*Math.PI/5,f=i-2.15+1.64*Math.cos(d),g=s-1.62+1.45*Math.sin(d);n.moveTo(f+1.28,g),n.arc(f,g,1.28,0,Math.PI*2)}n.fill()}}n.restore()}function im(n,e){let t=n.createLinearGradient(0,0,0,530);for(let[i,s]of[[0,"#1554c7"],[.65,"#3696fa"],[.89,"#79caff"],[1,"#fff3d6"]])t.addColorStop(i,s);n.fillStyle=t,n.fillRect(0,0,2048,1024);for(let i=0;i<23;i++){let s=85+e()*1850,r=295+e()*190,o=12+e()*28;for(let a=0;a<35;a++){let l=e()*2-1,c=o*(.21+e()*.45),h=s+l*o*1.35,u=r-e()*o*.72*(1-l*l),d=n.createRadialGradient(h,u,0,h,u,c);d.addColorStop(0,"#fffefda0"),d.addColorStop(.7,"#ffffff53"),d.addColorStop(1,"#ffffff00"),n.fillStyle=d,n.fillRect(h-c,u-c,c*2,c*2)}}}var av=["BRISTOL CAMPUS","BROADCAST CENTER","CREATIVE LAB","SPORTS STUDIO","STUDIO A","STUDIO B","STUDIO C","STUDIO D","EAST HALL","WEST HALL"],zu=["#09b8b3","#ed7041","#8672d8","#258bd5","#009c97","#df6041","#7061c9","#1576b8","#00b7bc","#f67734"];function sm(n){n.textAlign="center",n.textBaseline="middle",av.forEach((e,t)=>{let i=t*128;n.fillStyle="#122e4c",n.fillRect(0,i,1024,128),n.fillStyle=zu[t],n.fillRect(0,i,120,128),n.fillRect(0,i+118,1024,10),n.fillStyle="#ffffff",n.font="900 italic 74px sans-serif",n.fillText(t<4?"0"+(t+1):t>7?e[0]:e.slice(-1),60,i+62,102),n.font="900 italic 88px sans-serif",n.fillText(e,570,i+63,848)})}var xa=47.5,ws=42;function rm(n,e,t,i,s,r=n){function o(l,c,h,u,d,f,g=0,x=0,m,p=0){e.push([c,h,u,d,f,g]),r(l,c,(g+f-x)/2,h,u,f-g-x,d),x&&n(m,c,f-x/2,h,u+p,x,d+p)}for(let l of[-1,1]){let c=l*34,h=l>0?48833:16743736,u=1520721,d=l>0?8:9;n(7373979,c,.012,0,10,.024,18),n(3164261,c,.03,0,3.42,.012,18),n(3164261,c,.04,0,10,.012,3.42),o(2505041,c,0,10.9,18.9,5.075,4.55,.208,16773852,.02),tm(n,e,c,h);for(let f of[-1,1]){n(h,c+f*1.63,.06,0,.09,.015,18),n(h,c,.06,f*1.63,10,.015,.09);for(let x of[-1,1]){let m=c+f*5,p=x*5.4;o(14147550,m,p,.48,7.2,4.55),o(15002086,c+f*3.4,x*9,3.2,.48,4.55),n(2383995,m+f*.25,2.34,p,.06,2.04,6.8),n(1521746,m+f*.27,2.94,p,.06,.085,6.8);for(let S=-1;S<=1;S++)n(u,m+f*.28,2.32,p+S*1.7,.06,2.06,.085);n(3429483,m-f*.25,1,p,.045,2,7.19),n(h,m-f*.28,2,p,.05,.15,7.19),n(h,m,1.65,x*1.88,.64,3.3,.16),n(h,c+f*1.88,1.65,x*9,.16,3.3,.64),o(u,c+f*4.8,x*8.91,.92,.92,4.54),n(16775105,c+f*2.6,4.49,x*4,.32,.11,5.8)}o(u,c+f*5,0,.5,3.6,4.55,3.3),o(u,c,f*9,3.6,.5,4.55,3.3),o(u,c+f*5.28,0,.12,6.7,4.55,3.33),o(u,c,f*9.28,6.7,.12,4.55,3.33),t(d,c+f*5.36,3.94,0,6.54,1.07,f*Math.PI/2),t(d,c,3.94,f*9.36,6.54,1.07,f<0?Math.PI:0),n(h,c+f*5.38,3.32,0,.46,.12,6.85),n(h,c,3.32,f*9.38,6.85,.12,.46),o(u,c+f*2.92,f*3.6,2.74,1.23,1.37,0,.12,15980198,.025),n(h,c+f*2.92,.94,f*3.6,2.76,.12,1.25),o(1780801,c-f*3,f*5.7,1.67,1.47,2.78);for(let x=0;x<5;x++)n(4217204,c-f*3,.4+x*.48,f*5.7,1.69,.32,1.45),n(h,c-f*2.52,.4+x*.48,f*5.7,.43,.08,1.49);let g=f*30;for(let[x,m,p,S,y]of[[8,31,5,1.1,1.3],[23,28,1.25,5,2.55],[32,33,5,1.2,1.3],[38,23,1.3,4,1.31],[32,15,3.6,1.1,1.35]])o(y>2?u:11297093,l*x,f*m,p,S,y,0,.16,y>2?h:16772562,.09);i(l*16,g,1+(l===f?1:0)),e.push([l*16,g,.55,.55,3.45]),i(l*28,f*25,l===f?0:1),e.push([l*28,f*25,.55,.55,3.45]),o(u,l*27,f*35,4.8,.42,2.55),o(h,l*27,f*34.4,5,1.82,2.65,2.47),n(16237952,l*27,.52,f*34.6,4.75,.17,.64),e.push([l*27,f*34.6,4.75,.64,.6])}}function a(l,c,h,u,d,f){o(1651269,l,c,h,u,d),n(f,l,.53*d,c,h+.02,.71*d,u+.02);for(let g of[-1,1]){n(12833754,l,d*.5+g*d*.39,c,h+.045,.068,u+.045),n(1189689,l,.59*d,c+g*(u*.5+.021),.52,.23,.045),n(14673884,l,.61*d,c+g*(u*.5+.055),.37,.056,.04);for(let x of[-1,1])n(10137534,l+g*(h/2-.04),(d-.03)/2,c+x*(u/2-.04),.103,d-.03,.103)}}for(let l of[-1,1]){let c=l>0?363667:12212528;for(let h of[-1,1]){a(l*42.8,h*7,1.86,2.2,1.27,c),a(l*44.6,h*13,1.38,2.22,2.15,3496048),a(l*32,h*38.4,2.75,1.24,1.29,c);let u=l*16,d=h*38.7;o(11360058,u,d,5,1.54,1.04,0,.16,16770239,.12),n(3967034,u,1.13,d,4.78,.35,1.31),e.push([u,d,4.78,1.31,1.31,1.04]);for(let f=-3;f<=3;f++)s(f%2?7186739:5348667,u+f*.65,1.2,d,.53,.36,.67,0),s(f%2?16767549:16732769,u+f*.65,1.43,d-.38*h,.22,.16,.24,0);n(7815730,u,.16,d,5.03,.19,1.57);for(let f of[.37,.61,.85])n(14588014,u,f,d,5.02,.023,1.56);i(l*40,h*34,1+(l===h?1:0)),e.push([l*40,h*34,.57,.57,3.45]);for(let f of[-1,1]){let g=l*34+f*3.35,x=h*9.27;n(4216693,g,.44,x,2.98,.88,.085);for(let m of[1.12,2.92])n(12108223,g,m,x,2.88,.05,.065);if(f!==-l){n(c,g,2.02,x,1.65,1.39,.092),n(15137261,g,2.03,x+h*.055,1.01,.14,.025);for(let m of[-1,1])n(15137261,g-f*.39,2.03+m*.15,x+h*.056,.135,.53,.026).rotation.z=-f*m*.78}}}}}var Cn=[["Alex","IT Systems Engineer",[8,1,0,1,0]],["Casey","Broadcast Director",[9,1,0,0,1]],["Morgan","Sports Studio Anchor",[10,4,0,0,2]],["Rico","Live Truck A/V Tech",[11,2,0,0,3]],["Sloane","Creative Tech Producer",[12,3,0,0,4]]],Vu=["#ff7139","#19bbbc","#b674ef","#ffbe17","#ed4873","#3677ec","#92ce35","#ed76c9","#388987","#303e55","#233450","#52677c","#969aa5"],Gu=["#ffe0bb","#f5ba8f","#cf885c","#935232","#6e3c28"],ku=z,di=Math.PI;function Pc(n,e=!1,t=!1){let[i,s,r,o,a=0]=n,l=a===1||a===4,c=a===1,h=a===2||a===4,u=a===3,d=Gu[s],f=Vu[i],g=["#422729","#281922","#241b23","#45302a","#301f2a"][a],x=["#1c2940","#323844","#c6ad85","#755941","#213853"][a],m=["#f1eee0","#454859","#354357","#513927","#292d39"][a],p="#172135",S="#fff4df",y="#49bfc2",_="#b5c7cf",A=c?"#9da5b0":h?"#192838":f,w=[],I=[],C=[],M=[],b=[],v=[],E=[],P=[],L=e?28:10;function N(D,H,te,le,ce=0){let de=new Br,Ge=new ku(te,le,ce);return de.name=D,de.position.copy(Ge),de.userData.slot=w.length,H&&(de.position.sub(I[H.userData.slot]),H.add(de)),w.push(de),I.push(Ge),de}let F=N("Pelvis",null,0,1.02),k=N("Spine",F,0,1.13),B=N("Head",k,0,1.748),$=new Le;function J(D,H,te,le,ce,de=1){E.push(D,H,te),b.push(se.get(le)??0),$.set(le).multiplyScalar(de),v.push($.r,$.g,$.b);let[Ge,it,Xe]=typeof ce=="function"?ce(H):[ce,ce,0];C.push(Ge.userData.slot,it.userData.slot,0,0),M.push(1-Xe,Xe,0,0)}function ue(D,H,te,le=.068){return ce=>[D,H,mn.smoothstep(te-ce,-le,le)]}function pe(D,H,te,le,ce,de=L,{angles:Ge,open:it=!1}={}){if(!e&&ce.length>2&&ce[0][0]>.1&&ce.at(-1)[0]<1.75&&(ce=ce.filter((He,Ze)=>!Ze||Ze===ce.length-1||He[0]-ce[Ze-1][0]>.031)),t&&(de=Math.min(6,de),ce.length>4&&(ce=ce.filter((He,Ze)=>Ze%2===0||Ze===ce.length-1))),e&&ce.length>2){let He=ce.map(([Ze,pt,We,Ct=0,gt=0,jt=1])=>[Ze,pt,We,Ct,gt,jt]);ce=[];for(let Ze=0;Ze<He.length-1;Ze++){let pt=He[Ze],We=He[Ze+1],Ct=He[Ze-1]||pt,gt=He[Ze+2]||We;ce.push(pt,pt.map((jt,Qt)=>Qt===0?(jt+We[Qt])/2:(9*(jt+We[Qt])-Ct[Qt]-gt[Qt])/16))}ce.push(He.at(-1))}let Xe=E.length/3;for(let He=0;He<ce.length;He++){let[Ze,pt,We,Ct=0,gt=0,jt=1]=ce[He];for(let Qt=0;Qt<de;Qt++){let In=Ge?Ge[Qt]:2*di*Qt/de,ii=Math.cos(In);if(J(te+Ct+pt*Math.sin(In),Ze,le+gt+We*ii,H,D,jt*(.92+.08*ii)),He){let si=Xe+(He-1)*de+Qt,Mo=Xe+(He-1)*de+(Qt+1)%de;P.push(si,Mo,si+de,Mo,Mo+de,si+de)}}}for(let He of it?[0]:[0,1]){let Ze=Xe+He*(ce.length-1)*de,pt=E.length/3;for(let We=0;We<de;We++){let Ct=(Ze+We)*3;J(E[Ct],E[Ct+1],E[Ct+2],H,D,He?1:.68)}for(let We=1;We<de-1;We++)P.push(pt,pt+We+1-He,pt+We+He)}if(it)return{start:Xe+(ce.length-1)*de,count:de}}let Se=[];function Oe(D,H,te,le,ce,de,Ge=0,it=0,Xe=0){let He=E.length/3;te.rotateX(it),te.rotateY(Xe),te.rotateZ(Ge),te.translate(le,ce,de);let Ze=te.attributes.position;for(let We=0;We<Ze.count;We++)J(Ze.getX(We),Ze.getY(We),Ze.getZ(We),H,D);te.computeBoundingSphere();let pt=!e&&te.boundingSphere.radius<.094?Se:P;for(let We=0;We<(te.index?.count||Ze.count);We++)pt.push(He+(te.index?te.index.getX(We):We));te.dispose()}let we=(D,H,te,le,ce,de,Ge,it,Xe=0,He=0,Ze=!1)=>Oe(D,H,new pn(1,Ze?e?16:10:e?9:6,Ze?e?10:7:e?6:4).scale(de,Ge,it),te,le,ce,Xe,He),q=(D,H,te,le,ce,de,Ge,it,Xe=0,He=0,Ze=0)=>Oe(D,H,new en(de,Ge,it),te,le,ce,Xe,He,Ze);function ee(D,H,te,le,ce=e?5:3){if(t)return;let de=new Vs(te.map(Ge=>new ku(...Ge)));Oe(D,H,new Vr(de,(te.length-1)*(e?3:1),le,ce,!1),0,0,0)}function Te(D,H,te){for(let le of[te,te.slice().reverse()]){let ce=E.length/3;for(let de of le)J(...de,H,D);for(let de=1;de<le.length-1;de++)P.push(ce,ce+de,ce+de+1)}}let Ae=l?.173:.207,Ee=l?.216:.25,et=new Le(d),lt=et.clone().multiply(new Le("#d16c66")),O=et.clone().multiply(new Le("#faad97")),re=new Le(g).multiplyScalar(a===2?1.42:1.84),ae=["#68442e","#542e22","#40251d","#335969","#64382b"][a],se=new Map;for(let[D,H]of[[1,[f,x,A,p,m]],[2,[d,lt,O]],[3,[g,re]],[4,[ae,"#fffbef","#20161d","#130e19","#ffffff"]],[5,[_,"#f5b752","#bca27b","#171728"]]])for(let te of H)se.set(te,D);let ie=ue(k,F,1.13,.131);pe(F,x,0,0,[[.882,.063,.059,0,0,.69],[.917,.141,.096],[.979,.198,.121],[1.035,.207,.137],[1.095,Ae,.131]]);let ye=h?.926:c?1.005:u?1.093:1.014,he=pe(ie,f,0,0,[[ye,h?.249:Ae+.035,h?.182:.16,0,0,.63],[ye+.019,h?.251:Ae+.034,h?.18:.161],[ye+.041,h?.249:Ae+.03,h?.179:.154],[1.145,Ae+.007,.142],[1.208,Ae+.004,.144],[1.24,Ae,.14],[1.395,Ee-.011,.159],[1.5,Ee+.015,.166],[1.56,Ee+.014,.152]],e?32:16,{open:!0}),ve=a===4,$e=ve?.055:u?.106:.09;function Ke(D,H,te,le=!0){let ce=E.length/3;for(let de=0;de<H;de++)if(te(2*di*de/H),le){let Ge=(de+1)%H;de<H/2?P.push(D+de,D+Ge,ce+Ge,D+de,ce+Ge,ce+de):P.push(D+de,D+Ge,ce+de,D+Ge,ce+Ge,ce+de)}return ce}let{start:U,count:T}=he,G=(D,H)=>(c||h)&&H>0&&Math.abs(D)<(ve?.128:.11)?A:f;if(c||h)for(let D=U;D<U+T;D++){let H=D*3;G(E[H],E[H+2])===A&&$.set(A).toArray(v,H)}let Y=D=>ve?Math.max(0,Math.cos(D))**1.8:Math.max(0,1-Math.abs(Math.sin(D))/.72)*Math.max(0,Math.cos(D)),Q=D=>[.09*Math.sin(D),1.701-$e*Y(D),.087*Math.cos(D)+.053*Y(D)],Z=U;for(let[D,H,te,le]of[[Ee-.009,1.63,.125,.48],[.165,1.671,.102,.8],[.09,1.701,.087,1]])Z=Ke(Z,T,ce=>{let de=Y(ce),Ge=D*Math.sin(ce),it=Math.cos(ce),Xe=G(Ge,it);J(Ge,H-$e*le*de,te*it+.053*le*le*de,Xe,k,.98-.12*le)});let De=ue(B,k,1.748,.049);Z=Ke(Z,T,D=>J(...Q(D),d,k,.79),!1);for(let[D,H,te,le]of[[1.724,.081,.078,.92],[1.768,.077,.078,.88],[1.821,.083,.082,.63]])Z=Ke(Z,T,ce=>J(H*Math.sin(ce),D,te*Math.cos(ce),d,De,le));if(ve){let D=0;for(let[H,te]of[[1,1.04],[.34,1.24],[0,.66]])D=Ke(D,T,le=>{let[ce,de,Ge]=Q(le);J(ce*(1.01+.19*H),de+.004-.016*H,Ge+(.002+.007*H)*Math.cos(le),A,k,te)},H!==1)}else{let D=c||h?A:f,H=u?1.55:1.571,te=[[[.007,1.701-$e+.012,.145],[.067,H,.159]],[[.033,1.666,.117],[.1,1.619,.136]],[[.052,1.692,.089],[.116,1.65,.098]],[[.077,1.705,.055],[.132,1.672,.05]],[[.092,1.712,0],[.133,1.677,0]],[[.079,1.714,-.049],[.115,1.672,-.058]],[[.046,1.715,-.084],[.067,1.666,-.098]],[[0,1.715,-.097],[0,1.664,-.11]]];for(let le of[-1,1]){let ce=E.length/3;for(let[de,[Ge,it]]of te.entries())for(let[Xe,He]of[0,.16,.72,1].entries()){let[Ze,pt,We]=Ge.map((gt,jt)=>gt+(it[jt]-gt)*He),Ct=Math.sin(di*He);if(J(le*Ze,pt+.004*Ct,We+Math.sign(We)*.005*Ct,D,k,[.93,1.38,1.25,1.12][Xe]),de&&Xe){let gt=ce+4*de+Xe;le<0?P.push(gt-5,gt-1,gt,gt-5,gt,gt-4):P.push(gt-5,gt,gt-1,gt-5,gt-4,gt)}}if(!t){let de=[0,1,2,3,7,11,15,19,23,27,31];for(let[Ge,it]of de.entries()){let Xe=(ce+it)*3,He=E[Xe],Ze=E[Xe+1],pt=E[Xe+2],We=E.length/3;J(He,Ze,pt,D,k,.83),J(.99*He,Ze-.004,pt*.975,D,k,.61),Ge&&(le>0?P.push(We-2,We-1,We,We,We-1,We+1):P.push(We-2,We,We-1,We,We+1,We-1))}}}}let Me=new Le(f).multiplyScalar(1.42),Fe=new Le(f).multiplyScalar(.54);if(se.set(Me,1),se.set(Fe,1),h||c)for(let D of[-1,1])ee(ie,Fe,[[D*.078,ye+.01,.172],[D*.06,1.146,.142],[D*.069,1.436,.167],[D*.08,1.54,.146]],.006);else for(let D of[-1,1])ee(k,Fe,[[0,1.584,-.148],[D*.115,1.589,-.132],[D*.209,1.584,-.095]],.004);if(h||c){let D=[[ye,.069,.188],[1.12,.055,.162],[1.28,.062,.158],[1.49,.078,.173],[1.56,.087,.1525]];for(let H=1;H<D.length;H++){let[te,le,ce]=D[H-1],[de,Ge,it]=D[H];Te(ie,A,[[-le,te,ce],[le,te,ce],[Ge,de,it],[-Ge,de,it]])}if(h)for(let H of[-1,1]){let te=i<8?Me:a===2?"#354963":"#b9bdc2";se.set(te,1);let le=(Xe,He,Ze)=>[H*Xe,He,Ze],ce=le(.08,1.594,.151),de=le(.126,1.592,.134),Ge=le(.073,1.475,.177),it=le(.127,1.475,.156);Te(k,te,[le(.084,1.645,.124),le(.09,1.69,.059),le(.137,1.657,.094),le(.168,1.613,.11),de,ce]),Te(k,te,[ce,de,le(.164,1.574,.13),it,Ge]),Te(k,te,[Ge,it,le(.055,1.272,.171)]),q(ie,f,.14*H,1.115,.121,.099,.045,.023,0,0,H*.53)}}else{ee(ie,f,[[0,ye,.163],[0,1.22,.149],[0,1.5,.166],[0,1.597,.148]],.01);for(let D of[1.12,1.22,1.33,1.44,1.55])we(ie,S,0,D,D<1.27?.155:D>1.6?.14:.169,.007,.007,.006)}for(let D of[-1,1])if(ee(k,p,[[D*.096,1.694,.027],[D*.103,1.674,ve?.085:.072],[D*.119,1.631,.126],[D*.102,1.57,.159],[D*.068,1.47,.184],[D*.009,1.306,.169]],.007),u||c||!h&&D===-1){let H=D*.139;if(q(k,Fe,H,1.433,.145,.114,.118,.023,0,0,D*.42),q(k,c?p:Me,H,1.49,.155,.118,.031,.02,0,0,D*.42),we(k,_,H,1.48,.168,.007,.007,.006),c&&(q(k,_,D*.151,1.601,.113,.096,.022,.015,0,0,D*.42),q(ie,p,H,1.21,.114,.1,.123,.046,0,0,D*.58),D===-1))for(let te=0;te<3;te++)q(k,["#d55634",S,"#258fc4"][te],H+te*.021,1.491,.17,.009,.061,.01)}q(k,_,0,1.302,.18,.027,.033,.018),q(k,S,0,1.236,.18,.09,.116,.012),q(k,"#367d9b",0,1.282,.189,.089,.018,.005),q(k,p,0,1.201,.189,.064,.009,.006),q(k,f,0,1.22,.19,.041,.022,.005),we(k,d,0,1.244,.193,.015,.019,.006),u&&(pe(F,"#483629",0,0,[[1.017,.224,.164],[1.103,.223,.161]]),q(F,"#bca27b",0,1.065,.173,.087,.052,.019),q(F,p,.223,1.044,0,.07,.156,.093),q(F,p,.24,1.17,0,.012,.113,.012),q(F,"#59412a",-.214,1.005,0,.06,.163,.132));let ze=[];for(let D of[-1,1]){let H=.112*D,te=D<0?"R":"L",le=Ee*D,ce=N("Thigh_"+te,F,H,1.02),de=N("Shin_"+te,ce,H,.55,.018),Ge=N("Foot_"+te,de,H,.123),it=N("UpperArm_"+te,k,le,1.592),Xe=N("Forearm_"+te,it,le+D*.055,1.287),He=N("Hand_"+te,Xe,le+D*.07,.997,.03);ze.push({j:D,thigh:ce,shin:de,foot:Ge,arm:it,fore:Xe,hand:He});let Ze=ue(ce,de,.55,.095),pt=l?.093:.109;pe(Ze,x,H,0,[[.115,.069,.072],[.154,.079,.084],[.194,.082,.086,0,0,.76],[.213,.073,.074],[.263,.071,.076,0,-.002],[.38,.087,.099,0,-.014],[.46,.085,.087,0,-.009],[.49,.079,.081,0,.006],[.519,.081,.087,0,.009,.78],[.56,.081,.092,0,.015],[.598,.079,.09,0,.012],[.743,pt+.006,.111],[.86,pt+.003,.125,-D*.009],[.936,h?.093:pt,.109,-D*.023],[1.01,.094,.1,-D*.027,0,.79]]);let We=new Le(x).multiplyScalar(.59);if((u||c)&&(pe(ce,x,H+D*.092,.004,[[.66,.022,.064],[.69,.038,.089],[.807,.037,.093],[.834,.026,.078]],e?12:6),q(ce,We,H+D*.119,.798,.009,.031,.046,.167),q(ce,u?"#b89254":"#57bbb7",H+D*.136,.79,.026,.006,.02,.043)),e&&(ee(de,We,[[H+D*.08,.186,0],[H+D*.074,.271,0],[H+D*.088,.382,-.01],[H+D*.079,.49,.009]],.003),ee(ce,We,[[H+D*.069,.549,.059],[H+D*.016,.543,.109],[H-D*.062,.57,.078]],.003)),pe(Ge,m,H,0,[[.042,.093,.162,0,.052],[.077,.098,.166,0,.05],[.106,.092,.148,0,.034],[.138,.085,.103,0,.005],[u?.213:.169,.075,.086]]),pe(Ge,u?"#322824":"#e7e6dd",H,0,[[.005,.087,.157,0,.047],[.019,.098,.171,0,.05],[.049,.1,.17,0,.05],[.06,.098,.168,0,.05]],e?24:12),e){for(let In=0;In<4;In++){let ii=.146-In*.01,si=.09+In*.026;ee(Ge,u?"#ad8559":a===0?"#7e899f":S,[[H-.049,ii-.008,si-.009],[H,ii+.004,si],[H+.049,ii-.008,si-.009]],.004)}ee(Ge,a===0?p:Me,[[H+D*.098,.071,.092],[H+D*.095,.081,.047],[H+D*.085,.118,-.004]],.01)}let Ct=a!==2,gt=ue(it,Xe,1.287,.068),jt=Ct?1.229:.983;pe(gt,c?A:f,le,0,[[jt,.066,.069,D*.06,Ct?0:.03],[jt+.048,.079,.081,D*.059],[1.279,.071,.072,D*.054,0,.72],[1.32,.076,.079,D*.054],[1.36,.072,.074,D*.05],[1.459,.091,.096,D*.029],[1.546,.1,.105,D*.017],[1.6,.094,.099,D*.005],[1.641,.073,.082,-D*.015],[1.666,.046,.063,-D*.048]],e?20:9),Ct&&(pe(Xe,d,le,0,[[.967,.047,.051,D*.07,.032],[1.039,.048,.053,D*.069,.025],[1.128,.065,.069,D*.069,.014],[1.179,.068,.074,D*.064,.01],[1.254,.062,.065,D*.055,0,.66]],e?18:10),pe(Xe,a===4?"#ced1cf":c?A:f,le,0,[[1.221,.074,.077,D*.058],[1.25,.08,.084,D*.057],[1.27,.074,.079,D*.056]],e?20:10),pe(Xe,c?_:Me,le,0,[[1.237,.08,.084,D*.057],[1.245,.082,.086,D*.057]],e?18:9)),D===1&&(pe(Xe,p,le+D*.07,.027,[[1.015,.053,.059],[1.054,.056,.062]],9),q(Xe,"#273541",le+D*.119,1.036,.027,.019,.051,.047));let Qt=le+D*.07;if(pe(He,d,Qt,.034,[[.881,.039,.057],[.909,.047,.068],[.957,.047,.063],[.986,.043,.052],[1.018,.041,.047]],e?16:8),!e)we(He,d,Qt,.865,.04,.043,.048,.058);else for(let In=0;In<4;In++){let ii=.846+.008*Math.abs(In-1),si=.078-In*.03;pe(He,d,Qt,si,[[ii,.009,.01,-D*.014],[ii+.012,.017,.015,-D*.006],[.881,.02,.016,D*.013],[.908,.018,.016,D*.009]],e?10:5)}we(He,d,Qt-D*.034,.924,.086,.024,.052,.024,-D*.51)}let me=[.123,.111,.133,.135,.115][a],Ie=t?6:e?36:14,Ye=Array.from({length:Ie},(D,H)=>2*di*H/Ie),Ve=t?[]:e?[.034,.069,.112,.244]:[.105,.233];for(let D of Ve)Ye.push(D,2*di-D);Ye.sort((D,H)=>D-H);let Ce=E.length/3;pe(B,d,0,0,[[1.759,.045,.057,0,.057,.66],[1.771,.072,.081,0,.045,.82],[1.803,me*.91,.105,0,.038,.94],[1.84,me,.122,0,.025],...e?[[1.863,.136,.134,0,.016],[1.873,.14,.138,0,.0134]]:[],[1.88,.143,.141,0,.011],[1.888,.146,.144,0,.008],[1.902,.149,.147,0,.004],[1.927,.149,.146,0,.002],[1.962,.151,.151],[2.009,.148,.149],[2.06,.129,.13],[2.095,.094,.092],[2.112,.036,.045]],Ye.length,{angles:Ye});for(let D=Ce*3;D<E.length;D+=3){let H=Math.abs(E[D]),te=E[D+1],le=E[D+2],ce=(Xe,He,Ze,pt)=>Math.exp(-(((H-Xe)/Ze)**2+((te-He)/pt)**2)),de=ce(.087,1.881,.042,.037),Ge=ce(.066,1.933,.046,.024);if(le>.05){let Xe=.008*ce(0,1.914,.017,.035),He=.015*ce(0,1.889,.016,.0135),Ze=.004*ce(.015,1.883,.01,.008);E[D+2]+=Xe+He+Ze+.006*de-.008*Ge+.005*ce(0,1.795,.05,.021),v[D+1]*=1-.18*de,v[D+2]*=1-.17*de}let it=u?.55*mn.smoothstep(1.867+H*.33-te,0,.043):0;for(let Xe=0;Xe<3;Xe++)v[D+Xe]*=(1-it)*(1-.3*Ge)}function qe(D,H,te,le,ce=.75,de=e?9:4){if(t&&le<.035)return;let Ge=new Vs(te.map(Ze=>new ku(...Ze))),it=(te.length-1)*(e?5:1),Xe=new Vr(Ge,it,le,de,!1),He=Xe.attributes.position;for(let Ze=0;Ze<=it;Ze++){let pt=Ze/it,We=Ge.getPointAt(pt),Ct=1-ce+ce*Math.pow(Math.sin(di*pt),.54);for(let gt=0;gt<=de;gt++){let jt=Ze*(de+1)+gt;He.setXYZ(jt,We.x+(He.getX(jt)-We.x)*Ct,We.y+(He.getY(jt)-We.y)*Ct,We.z+(He.getZ(jt)-We.z)*Ct)}}Oe(D,H,Xe,0,0,0)}let V=1.924;for(let D of[-1,1]){let H=function(te,le,ce,de,Ge,it,Xe){Oe(B,te,new pn(1,e?18:8,e?12:5).scale(Ge,it,Xe),D*le,V+ce,de,D*.052,0,D*.38)};we(B,d,D*.146,1.895,.002,.028,.048,.033,0,0,!0),e&&we(B,O,D*.156,1.897,.025,.013,.029,.009),H("#fffbef",.064,0,.13,.043,.024,.015),H("#20161d",.061,0,.144,.021,.022,.007),H(ae,.061,-8e-4,.146,.018,.019,.007),e&&H("#130e19",.061,.001,.15,.011,.013,.005),we(B,"#ffffff",D*.061-.005,V+.009,.155,.0055,.0055,.003),qe(B,g,[[D*.021,1.924,.148],[D*.04,1.943,.148],[D*.066,1.948,.136],[D*.093,1.941,.122],[D*(l?.114:.106),1.93,.105]],l?.005:.0036,.9),qe(B,g,[[D*.019,1.967,.154],[D*.04,1.971,.151],[D*.079,1.978,.133],[D*.106,1.965,.112]],l?.007:.01,.66),e&&l&&we(B,"#f5b752",D*.151,1.859,.024,.009,.01,.008),o&&(ee(B,"#171728",[[D*.012,1.949,.172],[D*.02,1.898,.17],[D*.054,1.891,.164],[D*.102,1.899,.15],[D*.118,1.948,.143],[D*.071,1.955,.16],[D*.012,1.949,.172]],.0065),ee(B,p,[[D*.116,1.944,.144],[D*.15,1.937,.08],[D*.15,1.933,0]],.006))}o&&q(B,p,0,1.937,.171,.035,.01,.008),qe(B,lt,[[-.043,1.843,.14],[-.02,1.822,.148],[.01,1.819,.149],[.047,1.845,.139]],.007,.94),qe(B,"#542329",[[-.048,1.844,.139],[-.023,1.836,.148],[.013,1.833,.15],[.041,1.842,.142],[.052,1.85,.136]],.012,.98),qe(B,"#fff4e1",[[-.042,1.842,.145],[-.022,1.838,.155],[.012,1.836,.157],[.041,1.844,.146]],.0065,.94);let ge=E.length/3,_e=e?42:t?8:14,Ne=e?13:t?3:5;for(let D=0;D<=Ne;D++)for(let H=0;H<_e;H++){let te=H*2*di/_e,le=Math.cos(te),ce=D/Ne,Ge=(2.18-1.06*mn.smoothstep(le,-.45,.74)+.043*Math.sin(5*te))*(1-ce)+.005*ce,it=a===2?.165:.17;if(J(it*Math.sin(Ge)*Math.sin(te),1.968+Math.cos(Ge)*(a===2?.165:.18),-.006+it*Math.sin(Ge)*le,g,B,.66+.45*ce),D){let Xe=ge+(D-1)*_e+H,He=ge+(D-1)*_e+(H+1)%_e;P.push(Xe,He,Xe+_e,He,He+_e,Xe+_e)}}for(let D=0;D<_e;D++){let H=(ge+D)*3;J(E[H]*.81,E[H+1]+.015,E[H+2]*.81,g,B,.63);let te=ge+D,le=ge+(D+1)%_e,ce=(Ne+1)*_e;P.push(te+ce,le+ce,te,le+ce,le,te)}if(r!==1)if(a===2){if(e)for(let D=-5;D<=5;D++){let H=D*.023,te=Math.sqrt(1-(H/.163)**2);qe(B,re,[[H,1.963+.097*te,.109*te],[H,1.968+.156*te,.047*te],[H,1.968+.155*te,-.05*te],[H,1.968+.11*te,-.097*te]],.004)}}else if(a===4)for(let D=-5;D<=5;D+=e?1:2){let H=D*.03,te=Math.sqrt(1-(H/.171)**2);qe(B,D%2?re:g,[[H*.89,1.97+.081*te,.12*te],[H,1.968+.123*te,.124*te],[H,1.968+.177*te,.028*te],[H*.93,1.974+.162*te,-.077*te],[H*.67,2.02,-.135],[H*.23,1.934,-.168]],.019,.62)}else if(c)for(let D of[-1,1]){for(let H=0;H<3;H++)qe(B,H===1?re:g,[[.024,2.056+H*.022,.123-H*.029],[D*.082,2.045+H*.028,.131-H*.024],[D*(.142+H*.008),1.993+H*.02,.077-H*.027],[D*.131,1.916,-.076]],.035,.63);qe(B,g,[[D*.085,2.056,.105],[D*.136,1.974,.09],[D*.142,1.89,.066],[D*.133,1.832,.087]],.015,.94)}else{we(B,g,.002,2.069,.049,.16,.094,.115,0,0,!0);for(let D=0;D<5;D+=e?1:2){let H=D/4;qe(B,D%2?re:g,[[-.125,1.989+.064*H,.077-.089*H],[-.054,2.055+.083*H,.156-.118*H],[.064,2.099+.056*H,.135-.126*H],[.146,2.074+.027*H,.065-.091*H],[.132,2.014,-.012-.049*H]],u?.035:.041,.92)}for(let D of[-1,1])qe(B,g,[[D*.14,1.92,.042],[D*.143,1.993,.064],[D*.154,2.034,.012],[D*.127,2.055,-.093]],.027,.93)}if(l&&r!==2){we(B,p,0,1.95,-.168,.064,.052,.046);for(let D=-2;D<=2;D+=e?1:2)qe(B,D%2?re:g,[[0,1.955,-.173],[D*.027,1.867,-.22],[D*.029+.028,1.723,-.201],[D*.018+.06,1.569+.015*D,-.214]],.035,.76)}if(r===1&&(we(B,f,0,2.079,-.012,.187,.119,.19,0,0,!0),we(B,f,0,2.043,.152,.169,.019,.121)),r===2&&we(B,g,0,2.104,-.14,.099,.101,.094,0,0,!0),c||r===3){let D=r===3,H=D?B:k;for(let te of[-1,1]){let le=te*(D?.167:.138),ce=D?1.909:1.683,de=D?0:.105;we(H,p,le,ce,de,.058,.085,.077),we(H,"#4f6776",le+te*.04,ce,de,.028,.062,.056)}D?ee(H,p,[[-.175,1.94,0],[-.146,2.105,0],[0,2.168,0],[.146,2.105,0],[.175,1.94,0]],.017):ee(H,p,[[-.14,1.68,.12],[-.144,1.7,-.062],[0,1.72,-.128],[.144,1.7,-.062],[.14,1.68,.12]],.021)}let fe=new At;fe.setAttribute("position",new je(E,3)),fe.setAttribute("color",new je(v,3)),fe.setAttribute("finishIDIn",new Oo(b,1)),fe.setAttribute("skinIndex",new zs(C,4)),fe.setAttribute("skinWeight",new je(M,4)),fe.userData.distantCount=P.length,fe.setIndex(P.concat(Se)),fe.computeVertexNormals();let oe=new Go(fe,e?new Ot({vertexColors:!0,specular:1644322,shininess:17}):new zt({vertexColors:!0}));return oe.name=Cn[a][0],oe.add(F),oe.bind(new Wo(w)),oe.frustumCulled=!1,oe.addEventListener("removed",()=>oe.skeleton.dispose()),{mesh:oe,joints:ze,root:F,chest:k,head:B,phase:0,pace:0,bend:0,flight:0,throwing:0,swing:0}}function _a(n,e,t,i=0,s=0,r=0,o=0,a=1){let l=n.mesh.material.userData.blink;if(l){let C=(t+n.mesh.id*.239)%4.37;l.value=1-mn.smoothstep(Math.abs(C-.089),.006,.088)}let c=1-Math.exp(-14*e),{root:h,chest:u,head:d}=n;n.pace+=(Math.min(1,i/5.4)-n.pace)*c,n.bend+=(s-n.bend)*c,n.flight+=(Math.min(1,r*5)-n.flight)*c;let f=n.bend,g=n.flight,x=n.pace*(1-g);n.phase+=e*(5+x*8)*Math.min(1,n.pace*5);let m=Math.sin(n.phase),p=Math.abs(Math.cos(n.phase)),S=Math.sin(t*2.3);n.throwing=Math.max(0,n.throwing-e),n.swing=Math.max(0,n.swing-e);let y=1-n.throwing/.55,_=1-n.swing/.36,A=Math.sin(y*di),w=Math.sin(_*di),I=.035+.17*x+1.04*f+.1*g;h.position.set(.016*m*x,1.02-.479*f-.066*x*p-.095*g,-.228*f),h.rotation.y=m*.088*x,u.rotation.set(I+S*.012,.2*m*x-.64*Math.sin(2*di*y)+.83*Math.sin(2*di*_),-.05*x*o),d.rotation.set(-I*.9-.014*S,-u.rotation.y*.5,.02*Math.sin(t*1.3));for(let{j:C,thigh:M,shin:b,foot:v,arm:E,fore:P,hand:L}of n.joints){let N=m*C*x,F=Math.max(0,-C*Math.cos(n.phase))*x,k=1.98*f+(.15+.96*F)*x+g*(C===1?.86:1.5);M.rotation.set(-1.24*f-.55*N*a-.3*F-.16*x-g*(C===1?1.12:.27),0,C*.036+.48*N*o),b.rotation.x=k,v.rotation.x=-(M.rotation.x+k)*.82+.25*F;let B=C===-1?1:.26;E.rotation.set(.18+N*.64-.4*f-.32*g-B*(A*(2.86-1.4*y)+w*1.38),C*.08+B*w*.88,C*(.092+.055*S+.11*x+.4*g+B*(.63*w+.56*A))),P.rotation.x=-.24-.86*x-.31*f-B*(.7*w+.91*A*(1-y)),L.rotation.z=C*.07}}var Hu=[35,52,18,80],om=n=>Number.isInteger(n)&&n>=0&&n<=6?Hu[n%4]:0,lv=[[44,2],[-44,-2],[42,-26],[-42,26],[8,39],[-8,-39],[-38,-39],[38,39],[34,0],[-34,0],[34,13],[-34,13],[34,-13],[-34,-13],[20,32],[-20,32],[20,-32],[-20,-32],[0,33],[0,-33],[36,29],[-36,-29],[-26,0],[-24,10],[26,-6],[26,8],[5,24],[-4,-24],[-13,6],[13,-6],[13,6],[-13,-6],[0,15],[0,-15],[6,10],[-6,-10],[6,-10],[-6,10],[19,0],[-19,0],[4,3],[-4,-3],[-16,18],[16,-18],[16,18],[-16,-18]];function am(n,e=0){let t=lv.filter(([r,o])=>n.every(a=>Math.hypot(r-a.x,o-a.z)>6)),[i,s]=t[Math.floor(Math.random()*t.length)];return{x:i,z:s,ready:e}}function lm(){let n=[];for(;n.length<8;)n.push(am(n));return n}function cv(n,e=0){let t=om(n);if(n>=3)return t;let i=Math.min(.2,.02*Math.max(0,e)/4.572);return Math.round(t*(1-i))}function Wu(n,e,t,i=0){if(n.out>e||!om(t))return!1;let s=n.hp||100;return n.hp=Math.max(0,s-cv(t,i)),n.hp||(n.out=e+3e3),s-n.hp}function cm(n,e,t,i,s){if(n.out>s||(n.hp||(n.hp=100),n.hp>=100))return;let r=e.findIndex(o=>o.ready<=s&&Math.hypot(t-o.x,i-o.z)<1.45);if(r>=0)return n.hp=Math.min(100,n.hp+35),e[r]=am(e,s+8500),!0}var ne=n=>document.querySelector(n),ba=ne("section"),ei=ne("dialog"),dm=ne("#hud"),Yc=ne("main"),uv={pin:"M19 10q0 5-7 12Q5 15 5 10a7 7 0 1 1 14 0M14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0",sound:"M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14",mute:"M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2q-2 1-2 3M12 17v.1",user:"M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21q0-7 8-7t8 7",team:"M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21q0-7 7-7t7 7M17 4q6 3 0 7M18 15q4 1 4 6",plus:"M12 4v16M4 12h16",solo:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 1v4m0 14v4M1 12h4m14 0h4"},Xi=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+uv[n]+'"/></svg>';ne("#place").innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/></svg>Graphics lab';ne("#help").insertAdjacentHTML("afterbegin",Xi("help"));var tr,Yu=!1;function is(n=500,e=.12){if(!Yu)try{tr??=new AudioContext;let t=tr.createOscillator(),i=tr.createGain();t.frequency.value=n,t.frequency.exponentialRampToValueAtTime(n*1.65,tr.currentTime+e),i.gain.value=.06,i.gain.exponentialRampToValueAtTime(.001,tr.currentTime+e),t.connect(i).connect(tr.destination),t.start(),t.stop(tr.currentTime+e)}catch{}}ne("#sound").innerHTML=Xi("sound");ne("#sound").onclick=()=>{ne("#sound").innerHTML=Xi((Yu=!Yu)?"mute":"sound"),is()};function of(n){ei.innerHTML=n,ei.showModal()}ne("#help").onclick=()=>of("<h2>How to play</h2><p>Tag teammates with a toss. Each hit earns one point. Most points when time runs out wins! Start with "+100+" HP. Hearts restore up to "+35+' HP. At zero, you respawn after three seconds. Throws lose 2% of base damage per 15 feet, up to 20%. Swings stay at full power.</p><p>Run through the east and west halls. Crouch behind the counters for cover. Face a parked car and press <b>Space</b> or tap <b>Mantle car</b> to climb on. At either end of each hall, find the yellow ladder and press <b>E</b> or tap the prompt to go up or down.</p><p><b>WASD</b> move \xB7 <b>Click</b> to enable mouse look<br><b>Click again</b> throw \xB7 <b>Space</b> jump<br><b>1\u20134</b> or scroll to switch<br><b>Esc</b> game menu</p><p>On touchscreens, drag Move to walk, swipe to aim and tap an item to switch.</p><p>Tap <b>Ctrl</b> to crouch or stand. Release it before pressing W. On touch, tap Crouch. Use <b>F</b>, right-click or tap Swing for a close tag with any item. The cricket bat has extra reach.</p><button class="gold" onclick="this.parentNode.close()">Got it</button>');var pm=location.hostname==="grittymcduff.github.io"?"https://campus-toss-bristol.timothy-cronin554517.chatgpt.site/sync":"/sync",hn="",Zi="",gn=crypto.randomUUID(),ft,Mt=!1,Pt=!1,un=!1,zc=0,ya=0,Dc=!1,cr=[],ho=[],af=0,no=location.hash.slice(1).toUpperCase(),Zc=0,lf=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"),Nn=()=>Date.now()+zc,gi=()=>ft.players[gn];function xo(n,e){try{return JSON.parse(localStorage.getItem("ct-"+n))??e}catch{return e}}function ss(n,e){try{localStorage.setItem("ct-"+n,JSON.stringify(e))}catch{}}var Sa=Vu,cf=Gu,Ai=xo("avatar",Cn[0][2]),oo=xo("minutes",5),Aa="",ni=xo("recent",null);Zi=xo("name","");function Jc([n,e,t,i]){let s=['<path d="M23 39Q19 8 52 11Q80 9 77 39L66 28Q43 39 31 29L26 41Z" fill="#47281f"/>','<path d="M22 35Q25 8 50 9Q78 9 78 35Z" fill="'+Sa[n]+'"/><rect x="20" y="30" width="67" height="8" rx="4" fill="#173355"/>','<circle cx="50" cy="17" r="16" fill="#432822"/><path d="M22 39Q20 12 50 14Q81 15 78 39L50 26Z" fill="#432822"/>','<path d="M19 40Q20 10 50 10T81 40" fill="none" stroke="#18305b" stroke-width="6"/><path d="M19 39v15M81 39v15" stroke="'+Sa[n]+'" stroke-width="11"/>'][t];return'<svg class="face" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#beeaff"/><path d="M10 100Q12 70 50 70T90 100" fill="'+Sa[n]+'"/><path d="M36 74L50 94L64 74" stroke="#153050" stroke-width="4" fill="none"/><rect x="44" y="88" width="12" height="12" rx="2" fill="white"/><rect x="23" y="17" width="54" height="59" rx="25" fill="'+cf[e]+'"/>'+s+'<circle cx="38" cy="46" r="3"/><circle cx="62" cy="46" r="3"/><path d="M42 60Q50 67 58 60" stroke="#542922" stroke-width="3" fill="none"/>'+(i?'<g fill="none" stroke="#18223a" stroke-width="3"><rect x="26" y="38" width="21" height="17" rx="6"/><rect x="53" y="38" width="21" height="17" rx="6"/><path d="M47 44h6"/></g>':"")+"</svg>"}var nr;function fv(){let n=[...Ai],e,t=-.25,i=0,s,r=null,o=0,a=0;n.length===4&&n.push(0),ei.classList.add("studio"),of(`<div class="studioTop"><h2>Choose your player</h2><button aria-label="Close" id="closeStudio">\xD7</button></div>
 <div class="studioBody"><div class="leftPane">
 <div id="stage"><div id="model"></div><button id="zoomCrew" aria-pressed="false">Close-up</button><div class="turnInfo">Drag to rotate</div></div>
 <div class="choices" id="motion">${["Idle","Run","Duck","Throw"].map((w,I)=>'<button aria-pressed="'+(I===0)+'">'+w+"</button>").join("")}</div>
 </div><div class="wardrobe">
 <div id="people">${Cn.map(([w,I,C],M)=>'<button data-role="'+M+'"><span>'+w+"</span><small>"+I+"</small></button>").join("")}</div>
 <div class="optionLabel">Shirt color</div><div class="choices" id="dyes"></div>
 <div class="optionLabel">Skin tone</div><div class="choices" id="tones"></div>
 <div class="choices" id="hair"></div><div class="choices" id="glasses"></div>
 <button class="gold" id="saveLook">Save player</button>
 </div></div>`);let l=ne("#model"),c=ne("#stage"),h=new xs,u=new Mi(-1,1,2.36,-.14,.1,16);u.position.set(0,.23,6),u.lookAt(0,0,0),h.add(new Hr(16317695,16768973,1.78));let d=new Ys(16770749,2.13),f=new Ys(13036287,2.4);d.position.set(3,5,4),f.position.set(-3,3,-2),h.add(d,f);function g(){ei.close()}ne("#closeStudio").onclick=g,ei.addEventListener("close",()=>{cancelAnimationFrame(s),ei.classList.remove("studio"),e&&Un(e.mesh),nr?.domElement.remove()},{once:!0});try{nr??=new pa({alpha:!0,antialias:!0}),l.appendChild(nr.domElement)}catch{l.textContent="Enable WebGL to see your player."}let x=ne("#zoomCrew"),m=!1;x.onpointerdown=w=>w.stopPropagation(),x.onclick=()=>{m=!m,x.setAttribute("aria-pressed",String(m)),x.textContent=m?"Full body":"Close-up",c.classList.toggle("portraitMode",m),y=0};let p=w=>{r!==null&&(t+=(w.clientX-r)*.016,r=w.clientX)};c.onpointerdown=w=>{r=w.clientX,c.setPointerCapture(w.pointerId)},c.onpointermove=p,c.onlostpointercapture=()=>r=null;function S(){e&&Un(e.mesh),e=Pc(n,!0),Eu(e.mesh,!0),h.add(e.mesh),ei.querySelectorAll("[data-role]").forEach((I,C)=>I.setAttribute("aria-pressed",C===n[4]));let w=[[Cn[n[4]][2][0],0,1,2,3,4,5,6,7],[0,1,2,3,4],["Hair","Cap","Bun","Headset"],["No glasses","Glasses"]];["#dyes","#tones","#hair","#glasses"].forEach((I,C)=>{let M=ne(I);M.innerHTML=w[C].map((b,v)=>{let E=C===0?["Uniform","Orange","Teal","Purple","Gold","Red","Blue","Green","Pink"][v]:C===1?"Tone "+(v+1):b,P=C<2?' style="background:'+(C?cf:Sa)[b]+'"':"";return'<button title="'+E+'" aria-label="'+E+'" aria-pressed="'+(n[C]===(C<2?b:v))+'"'+P+">"+(C>=2?E:"")+"</button>"}).join(""),M.querySelectorAll("button").forEach((b,v)=>b.onclick=()=>{n[C]=C<2?w[C][v]:v,S()})})}ei.querySelectorAll("[data-role]").forEach((w,I)=>w.onclick=()=>{n=[...Cn[I][2]],S()}),ne("#motion").querySelectorAll("button").forEach((w,I)=>w.onclick=()=>{o=I,a=0,ne("#motion").querySelectorAll("button").forEach((C,M)=>C.setAttribute("aria-pressed",M===o))}),ne("#saveLook").onclick=()=>{Ai=n,ss("avatar",Ai),ne("#custom").innerHTML=Jc(Ai)+"Customize",g()},S();let y=0,_=0;function A(w){if(s=requestAnimationFrame(A),!(w-i<30||!nr)){if(y!==l.clientWidth||_!==l.clientHeight){if(y=l.clientWidth,_=l.clientHeight,!y||!_)return;u.top=m?2.27:2.36,u.bottom=m?1.24:-.14,u.right=(u.top-u.bottom)*.5*y/_,u.left=-u.right,u.updateProjectionMatrix(),nr.setPixelRatio(Math.min(devicePixelRatio,1.5)),nr.setSize(y,_,!1)}o===3&&w>a&&(e.throwing=.55,a=w+1400),_a(e,Math.min(.05,(w-i)*.001),w*.001,o===1?5.8:0,o===2?1:0),u.position.y=.23+(m?e.root.position.y-1.02-.34*e.bend:0),e.mesh.rotation.y=t,nr.render(h,u),i=w}}s=requestAnimationFrame(A)}function hm(){!Mt&&hn&&(ni={code:hn,at:Date.now()},ss("recent",ni),ss("room-"+hn,{id:gn,secret:Aa,name:Zi}),history.replaceState(null,"",location.pathname+"#"+hn))}function sr(){return ft.duration||12e4}function ao(n=!1,e=""){ne("#place").hidden=!1,ba.innerHTML='<div class="row profile"><label for="name">Your name</label><button id="custom">'+Jc(Ai)+'Customize</button></div><label><div class="field">'+Xi("user")+'<input id="name" autocomplete="nickname" maxlength="16" placeholder="Enter your name"></div></label>'+(n?'<label>Room code<input id="code" maxlength="5" placeholder="ABCDE" style="text-transform:uppercase"></label><button class="gold" id="enter">'+Xi("team")+'Join Room</button><button class="plain" id="back">Back</button>':'<button class="gold" id="create">'+Xi("plus")+'Create Room</button><button id="join">'+Xi("team")+'Join Room</button><button class="plain" id="solo">'+Xi("solo")+"Solo Practice</button>")+'<b id="error" hidden></b>',ne("#custom").onclick=fv,!n&&ni&&Date.now()-ni.at<864e5&&(ba.insertAdjacentHTML("beforeend",'<button class="return" id="return">Rejoin '+lf(ni.code)+"</button>"),ne("#return").onclick=()=>{no=ni.code,ao(!0),io("join")}),ne("#name").value=Zi,ne("#name").oninput=t=>Zi=t.target.value,e&&(ne("#error").hidden=!1,ne("#error").textContent=e),n?(ne("#code").value=no,xo("room-"+no,null)&&(ne("#enter").innerHTML=Xi("team")+"Rejoin Room"),ne("#enter").onclick=()=>io("join"),ne("#back").onclick=()=>{no="",location.hash="",ao()}):(ne("#create").onclick=()=>io("create"),ne("#join").onclick=()=>ao(!0),ne("#solo").onclick=()=>io("solo")),ba.onkeydown=t=>{t.key==="Enter"&&t.target.tagName==="INPUT"&&ne(n?"#enter":"#create").click()}}ao(/^[A-Z0-9]{5}$/.test(no));function io(n){if(is(),Zi=Zi.trim()||"Player "+(10+Math.floor(Math.random()*90)),ss("name",Zi),Mt=n==="solo",zc=0,Zc=0,cr=[],ho=[],gn=crypto.randomUUID(),Aa=crypto.randomUUID(),Mt){ft={host:gn,players:{[gn]:{name:Zi,look:Ai,score:0},a:{name:"Casey",look:Cn[1][2],score:0},b:{name:"Morgan",look:Cn[2][2],score:0},c:{name:"Sloane",look:Cn[4][2],score:0}},duration:oo*6e4,end:Date.now()+oo*6e4+3e3},Em();return}if(hn=n==="join"?ne("#code").value.trim().toUpperCase():Array.from(crypto.getRandomValues(new Uint8Array(5)),t=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[t%32]).join(""),!/^[A-Z0-9]{5}$/.test(hn))return ao(!0,"Enter the five-character room code.");let e=xo("room-"+hn,null);n==="join"&&e&&(gn=e.id,Aa=e.secret),ba.innerHTML="<h2>Connecting\u2026</h2>",hf(n)}var ji=!1,Ji=0,Et=0,Uc=0,Zu="",ti=0;function dv(){return[...Ue.position.toArray(),es,Ji].map(n=>Math.round(n*1e3)/1e3)}function pv(){return Pt&&Et<1.5&&gi()?.hp<100&&ft.hearts?.some(n=>n.ready<=Nn()&&Math.hypot(Ue.position.x-n.x,Ue.position.z-n.z)<1.45)}var Ju,va="",Ca=0;async function hf(n="poll"){if(Dc){n!=="poll"&&(va=n);return}clearTimeout(Ju),Dc=!0;let e=ya,t=Date.now(),i=500;try{let s=await fetch(pm,{method:"POST",body:JSON.stringify({modern:!0,code:hn,id:gn,secret:Aa,name:Zi,action:n,minutes:oo,look:Ai,pos:Pt?dv():null,tick:Math.round(performance.timeOrigin+Gc),pickup:!!pv(),shots:cr,hits:ho}),signal:AbortSignal.timeout(5e3)}),r=await s.json();if(e!==ya)return;if(!s.ok){if((s.status===404||s.status===403)&&(ss("room-"+hn,null),ni?.code===hn&&(ni=null,ss("recent",null))),s.status===503)throw Error();return Ra(r,n==="join")}Ca=0,ft=r,(n==="create"||n==="join")&&(Zc=gi()?.last||0,hm()),ni&&Date.now()-ni.at>6e4&&hm();let o=Date.now()-t;Uc=Uc?.8*Uc+.2*o:o;let a=r.now-t-o/2;if(zc=Pt?zc*.92+a*.08:a,ft.end>Nn()&&af!==ft.end&&(Pt&&xf(),Em(),!Pt))return;Pt?(wm(),i=Math.max(2,60-(Date.now()-t))):gm()}catch{if(e!==ya)return;if(++Ca>8||!ft)return Ra("Connection lost. Rejoin with your room code.",!1,!0);Pt&&yo("Reconnecting\u2026"),i=500}finally{e===ya&&(Dc=!1,Ju=setTimeout(()=>{let s=va||"poll";va="",hf(s)},va?0:i))}}async function mm(n){let e=location.origin+location.pathname+"#"+hn;try{await navigator.clipboard.writeText(e),n.target.textContent="Link copied!",setTimeout(()=>n.target.textContent="Copy invite link",2e3)}catch{prompt("Copy this link",e)}}var kc="";function gm(){ne("#place").hidden=!0;let n=ft.host===gn,e=ft.end>0,t=Object.entries(ft.players).sort((s,r)=>r[1].score-s[1].score),i=JSON.stringify([n,e,t.map(([s,r])=>[s,r.name,r.score])]);i!==kc&&(kc=i,ba.innerHTML="<h2>"+(e?"Time\u2019s up!":"Room "+hn)+"</h2>"+(Mt?"":'<button id="copy">Copy invite link'+(e?" \xB7 "+hn:"")+"</button>")+'<div class="row"><b>'+(e?"Final scores":"Players \xB7 "+t.length+"/8")+'</b></div><div class="list">'+t.map(([s,r])=>'<div class="row"><span class="who">'+Jc(r.look||[1,1,0,0])+lf(r.name)+(s===gn?" (you)":"")+"</span><b>"+(e?r.score:s===ft.host?"Host":"")+"</b></div>").join("")+"</div>"+(n?'<button class="gold" id="start">'+(e?"Play Again":"Start Round")+"</button>":"<p>Waiting for the host to start\u2026</p>")+'<button class="plain" id="leave">Leave</button>',n&&(ne("#start").insertAdjacentHTML("beforebegin",'<div id="length" class="choices"><span>Round</span>'+[2,5,10].map(s=>'<button data-time="'+s+'" aria-pressed="'+(s===oo)+'">'+s+" min</button>").join("")+"</div>"),ne("#length").querySelectorAll("button").forEach(s=>s.onclick=()=>{oo=Number(s.dataset.time),ss("minutes",oo),ne("#length").querySelectorAll("button").forEach(r=>r.setAttribute("aria-pressed",r===s))})),Mt||(ne("#copy").onclick=mm),n&&(ne("#start").onclick=()=>Mt?io("solo"):hf("start")),ne("#leave").onclick=()=>Ra())}function Ra(n="",e=!1,t=!1){!Mt&&!t&&ft&&!n&&(ss("room-"+hn,null),ni?.code===hn&&(ni=null,ss("recent",null))),!Mt&&ft&&!t&&!n&&fetch(pm,{method:"POST",body:JSON.stringify({id:gn,code:hn,secret:Aa,action:"leave"}),keepalive:!0}).catch(()=>{}),ya++,Dc=!1,Ca=0,va="",clearTimeout(Ju),xf(),ft=null,gn=crypto.randomUUID(),kc="",af=0,no="",history.replaceState(null,"",location.pathname),ao(e,n)}var vt,Ue,Yt,Qi,kt,Ut=[],bn={},Ia=[],Pa=[],es=0,uo=0,Ei=0,St=0,rr=0,$i={},La=[0,0],Ci=matchMedia("(pointer:coarse)").matches,Zt=z,xm=new z(0,1,0),yt=Math.PI,mv=[16740665,1686460,11957487,16760343,15550579,3569644,9621045,15562441];function Vt(n,e,t,i,s,r){let o=new st(e,new zt({color:t,flatShading:!1}));return o.position.set(i,s,r),n.add(o),o}function qt(n,e,t,i,s,r,o,a){return Vt(n,new en(r,o,a),e,t,i,s)}function pi(n,e,t,i,s,r,o=r,a=r,l=1){let c=Vt(n,new Ws(1,l),e,t,i,s);return c.scale.set(r,o,a),c}function rn(n,e=0,t=0,i=0){let s=new ln;return n.add(s),s.position.set(e,t,i),s}var _m=[],ym=[],um=new vi,gv=new ct;function Es(n,e=!1,t=!1){let i=[],s=[];n.updateWorldMatrix(!0,!0);let r=n.matrixWorld.clone().invert(),o=new Zt(21,43,16).normalize(),a=new Le(16773075).multiplyScalar(2.24/yt),l=new Le(14742015),c=new Le(16768715),h=new Le,u=new Zt;n.traverse(g=>{if(!g.isMesh)return;let x=g.geometry.clone();if(e&&x.type==="BoxGeometry"&&x.attributes.position.count>24){x.computeBoundingBox();let _=x.boundingBox.getSize(new Zt);if(Math.min(_.x,_.y,_.z)<.29||_.length()<1.25){let A=x.boundingBox.getCenter(new Zt);x.dispose(),x=new en(_.x,_.y,_.z).translate(A.x,A.y,A.z)}}x.applyMatrix4(new ct().multiplyMatrices(r,g.matrixWorld));let m=x.attributes.position.count,p=new Float32Array(m*3);x.index||x.setIndex(Array.from({length:m},(_,A)=>A));for(let _=0;_<m;_++)if(e){u.fromBufferAttribute(x.attributes.normal,_),h.copy(c).lerp(l,.5+.5*u.y).multiplyScalar(1.68/yt);let A=Math.max(0,u.dot(o));h.r+=a.r*A,h.g+=a.g*A,h.b+=a.b*A,h.multiply(g.material.color).toArray(p,_*3)}else g.material.color.toArray(p,_*3);if(x.attributes.tone){let _=x.attributes.tone;for(let A=0;A<m;A++)for(let w=0;w<3;w++)p[A*3+w]*=_.getX(A);x.deleteAttribute("tone")}x.setAttribute("color",new wt(p,3)),t&&x.setAttribute("finish",new wt(new Float32Array(m).fill(Jp(g.material.color.getHex())),1)),x.deleteAttribute("uv"),e&&x.deleteAttribute("normal"),e&&x.computeBoundingBox();let S=e&&x.boundingBox.getSize(new Zt),y=e&&S.y<=.23&&Math.min(S.x,S.z)>.4;e&&!y&&(S.length()<3.4&&Math.min(S.x,S.y,S.z)<.19||S.length()<.65)?s.push(x):i.push(x),g.geometry.dispose(),g.material.dispose()});let d=e?new Wt({vertexColors:!0}):new zt({vertexColors:!0}),f=Dn(i.concat(s));e&&s.length&&i.length&&(f.computeBoundingSphere(),f.userData.distantCount=i.reduce((g,x)=>g+x.index.count,0),_m.push(f)),n.clear(),n.add(new st(f,d))}function ts(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=1941,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;t(i.getContext("2d"),r);let o=new jn(i);return o.colorSpace=Lt,o.anisotropy=ut?1:4,o}function xv(){let n=ts(2048,2048,Ou),e=[];function t(l,c,h,u,d,f,g){let x=new tn(d,f),m=x.attributes.uv;for(let p=0;p<m.count;p++)m.setY(p,1-(l+.99-.98*m.getY(p))/10);x.rotateY(g),x.translate(c,h,u),e.push(x)}let i=new st(new tn(96,96),new zt({map:n}));i.rotation.x=-yt/2,i.receiveShadow=!0,Yt.add(i);let s=ts(1024,256,Cp);s.wrapS=s.wrapT=ps;let r=[],o=[];function a(l,c,h,u,d){o.push([l,c,h,u,d]);for(let f=1.6;f<d;f+=3)for(let g=0;g<4;g++){let x=g%2?u:h,m=new tn(x,2).toNonIndexed(),p=m.attributes.uv;for(let S=0;S<p.count;S++)p.setX(S,p.getX(S)*x/14);m.translate(0,f,(g%2?h:u)*.5+.085),m.rotateY(g*yt/2),m.translate(l,0,c),r.push(m)}}for(let l of[-1,1])for(let c of[-1,1])for(let h of[-1,1]){let u=new tn(6.77,2.03).toNonIndexed();u.rotateY(Math.PI*c/2),u.translate(34*l+5.29*c,2.34,5.4*h),r.push(u)}return{glazing:a,label:t,lawn:n,grass:i,buildings:o,finish(){let l=new st(Dn(e),new Wt({map:ts(1024,1280,sm)}));Yt.add(l);let c=new st(Dn(r),new Wt({map:s}));this.windows=c,Yt.add(c)}}}function vm(n,e=!1){let t=e?ts(1024,512,(a,l)=>{a.fillStyle="#672617",a.fillRect(0,0,1024,512);for(let c=0;c<104;c++)for(let h=0;h<180;h++){let u=h*5.8+c%2*2.9+l()*.86,d=c*5+l()*.73;a.fillStyle=["#974023","#9b3b21","#a34628","#a44323"][l()*4|0],a.beginPath(),a.ellipse(u,d,2.9,2.51,l()*.28,0,2*yt),a.fill(),a.fillStyle="#f9914d88",a.fillRect(u-1.5,d-1.9,2.8,1.15)}a.fillStyle="#ffe8c4";for(let c of[127,360])a.fillRect(0,c,1024,25);for(let c=0;c<1024;c+=256){a.fillStyle="#4d1b13",a.fillRect(c-2,0,5,512),a.fillStyle="#dc7846",a.fillRect(c+3,0,1,512);for(let h=5;h<510;h+=9)for(let u of[-1,1])a.fillRect(c+u*6,h,1.5,5)}a.translate(308,256),a.rotate(-yt/2),a.fillStyle="#ffd696",a.font="italic 900 21px sans-serif",a.textAlign="center",a.fillText("CAMPUS",0,0)}):ts(512,256,(a,l)=>{a.fillStyle="#a64024",a.fillRect(0,0,512,256);for(let c=0;c<23e3;c++)a.fillStyle=c%2?"#4b1c1980":"#ffbc844d",a.fillRect(l()*512,l()*256,1.3,1.2);a.fillStyle="#fff1d8";for(let c of[61,183])a.fillRect(0,c,512,12);a.fillStyle="#56221a";for(let c of[0,128,256,384])a.fillRect(c,0,2,256)}),i=new pn(1,e?76:ut?16:36,e?56:ut?12:28),s=i.attributes.position;for(let a=0;a<s.count;a++){let l=s.getY(a),c=.149*(1-.32*l*l);s.setXYZ(a,s.getX(a)*c,.248*l,s.getZ(a)*c)}i.rotateZ(-yt/2),i.rotateX(-.58),i.computeVertexNormals();let r=new st(i,new Ot({map:t,bumpMap:t,bumpScale:.0023,specular:3552052,shininess:24}));n.add(r);let o=rn(n);o.rotation.x=-.58;for(let a=-4;a<=4;a++){let l=a*.023,c=.151-.149*.82*(l/.248)**2;pi(o,16774623,l,0,c,.007,.026,.005,e?3:1)}pi(o,16774879,0,0,.15,.112,.006,.005,2),Es(o)}function Mm(){let n=document.createElement("canvas").getContext("webgl2"),e=n?.getExtension("WEBGL_debug_renderer_info"),t=Au(e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):"")==="discrete";n?.getExtension("WEBGL_lose_context")?.loseContext(),vt=new pa({antialias:t,powerPreference:"high-performance"}),document.body.prepend(vt.domElement);let i=vt.getContext?.(),s=i?.getExtension("WEBGL_debug_renderer_info");so=Au(s?i.getParameter(s.UNMASKED_RENDERER_WEBGL):""),ut=so==="software",cn=so!=="discrete",uf=new Ec(so),ut&&(ns=.33),Yt=new xs,Ue=new an(70,1,.025,150),Ue.rotation.order="YXZ",Yt.add(Ue),Yt.background=new Le(7915513),Yt.fog=new gs(13756924,.011);let r=new Hr(14742015,16768715,1.68);Yt.add(r);let o=new Ys(16773075,2.24);o.position.set(21,43,16),Yt.add(o);let a=new st(new pn(114,32,16),new Wt({map:ts(2048,1024,im),side:Kt,depthWrite:!1,fog:!1}));Yt.add(a),vt.shadowMap&&(vt.shadowMap.enabled=!0,vt.shadowMap.type=Cl,vt.shadowMap.autoUpdate=!1,vt.shadowMap.needsUpdate=!0,o.castShadow=!0,o.shadow.mapSize.set(ut?1024:cn||Ci?2048:4096,ut?1024:cn||Ci?2048:4096),Object.assign(o.shadow.camera,{left:-60,right:60,bottom:-60,top:60,near:1,far:106}),o.shadow.camera.updateProjectionMatrix(),o.shadow.normalBias=.045,o.shadow.bias=-15e-5);let l=[],c=[],h=[],u=[],d=rn(Yt),f=rn(Yt),g=new Set,x=new Set;kt=rn(Yt);let m=(...v)=>qt(kt,...v),p=(v,E,P,L,N,F,k,B=1)=>{let $=pi(kt,v,E,P,L,N,F,k,cn?B:Math.max(1,B));return!B&&cn&&$.geometry.attributes.normal.copy($.geometry.attributes.position),N>.32?c.push([E,P,L,N,F,k]):h.push([E,P,L,v]),g.add($),$},S=(v,E,P,L,N,F,k,B)=>cn&&!B&&Math.min(N,F,k)<.18?m(v,E,P,L,N,F,k):Vt(kt,Ts(N,F,k,B),v,E,P,L),y=xv();function _(v,E,P){l.push([v,E,P]);let L=kt.children.length,N=[[12929824,16021528,16755993,16764473],[3307830,5743405,8700978,11918396],[10433073,14500649,16277800,16748852]][P];Vt(kt,new Dt(.17,.32,3.45,7),7618859,v,1.725,E);for(let k of[-1,1])Vt(kt,new Dt(.072,.17,1.9,7),7882033,v+k*.48,2.83,E).rotation.z=-k*.65;let F=cn?6:13;for(let k=0;k<F;k++){let B=k*2.4+v,$=k/F,J=k?1.62*Math.sqrt(1-$):0,ue=k?3.35+$*2.62:4.36,pe=k?1.15+.18*Math.sin(k*5):1.97,Se=Vt(kt,Cu(B,cn),N[k?Math.min(3,Math.floor($*3.55+.32*Math.sin(B)+.35)):0],v+J*Math.cos(B),ue,E+J*Math.sin(B));Se.scale.set(pe*1.17,pe,pe),x.add(Se),Se.rotation.y=B}for(let k of kt.children.slice(L))g.add(k)}function A(v,E,P,L,N,F){let k=rn(kt,v-N*L*.44*Math.sin(F),P,E);k.rotation.z=F*N;let B=new pn(L,ut?16:28,6,0,2*yt,0,1.2),$=Vt(k,B,16447727,0,0,0);$.scale.y=.44,$.rotation.z=yt;let J=B.clone();J.scale(-1,1,1),J.computeVertexNormals();let ue=Vt(k,J,15267327,0,.04,0);ue.scale.copy($.scale),ue.rotation.copy($.rotation);let pe=-L*.44*Math.cos(1.2),Se=L*Math.sin(1.2);Vt(k,new Dt(Se+.04,Se+.04,.12,ut?16:28,1,!0),10795207,0,pe,0);for(let Oe=0;Oe<3;Oe++){let we=Oe*2*yt/3,q=new z(Se*Math.cos(we),pe-1.31,Se*Math.sin(we));qt(k,6058369,q.x/2,1.31+q.y/2,q.z/2,.064,q.length(),.064).quaternion.setFromUnitVectors(new z(0,1,0),q.normalize())}Vt(k,new Dt(.21,.31,.53,10),16777215,0,1.36,0),Vt(k,new Dt(.23,.23,.09,10),2188669,0,1.56,0),Ut.push([v,E,.7,.7,P-1.015,P-2.165]);for(let Oe=-3;Oe<=3;Oe++){let we=Oe*Se/3.5,q=Math.sqrt(Se*Se-we*we),ee=k.position.x+we*Math.cos(F)-pe*Math.sin(F)*N,Te=P+we*Math.sin(F)*N+pe*Math.cos(F);Ut.push([ee,E,2*Se/7,q*1.85,Te+.18,Math.max(1.95,Te-.67)])}m(5994378,v,P-1.59,E,.7,1.15,.7),m(2193550,v,1.65,E,L===3?1.84:1.31,.22,L===3?1.84:1.31)}let w=0;function I(v,E,P,L,N){let F=w++,k=zu[F];y.glazing(v,E,P,L,N),Ut.push([v,E,P+.36,L+.36,N+.41]),S(F%2?12149570:13598801,v,N/2,E,P,N,L);for(let we=1.6;we<N;we+=3)S(16772821,v,we-1,E,P+.39,.16,L+.39),S(2248808,v,we+1.04,E,P+.32,.17,L+.32);for(let we of[-1,1])for(let q of[-1,1])S(16181716,v+we*(P/2-.25),N/2,E+q*(L/2-.25),.86,N,.86,.24);S(16776174,v,N,E,P+.7,.4,L+.7),S(4350069,v,N+.4,E,P+.22,.42,L+.22),S(12307413,v,N+.7,E,P*.5,1.3,L*.58);let B=F===0?0:F===3?yt:-Math.sign(v)*yt/2,$=F<4,J=$?11:4.8,ue=(Math.sin(B)**2>.5?P:L)/2,pe=rn(kt,v,0,E);pe.rotation.y=B;let Se=(we,q,ee,Te,Ae,Ee,et)=>{let lt=!ut&&et>.16?Vt(pe,Ts(Ae,Ee,et,.11),we,q,ee,ue+Te):qt(pe,we,q,ee,ue+Te,Ae,Ee,et),O=Math.round(Math.cos(B)),re=Math.round(Math.sin(B));return et>.1&&Ut.push([v+O*q+re*(ue+Te),E-re*q+O*(ue+Te),re?et:Ae,re?Ae:et,ee+Ee/2,ee-Ee/2]),lt},Oe=$?N+.33:4.65;Se(1191500,0,Oe,.23,J+.2,J/7+.15,.46),y.label(F,v+Math.sin(B)*(ue+.48),Oe,E+Math.cos(B)*(ue+.48),J,J/7,B),Se(1718611,0,1.45,.17,J*.73,2.9,.22);for(let we of[-1,1])Se(5674411,we*.66,1.41,.31,1.22,2.64,.08),Se(16377023,we*.15,1.3,.39,.055,.72,.065),Se(k,we*J*.39,1.48,.21,.29,2.96,.44),$&&(Se(12149570,we*7,N/2,.12,1.48,N,.48),Se(16772827,we*7,N-.5,.4,1.56,.24,.12),Se(k,we*7,N*.61,.4,.82,3.6,.12));Se(1587792,0,3.04,.74,J,.34,1.86),Se(k,0,3.16,1.68,J,.18,.09),Se(16774099,0,2.86,1.3,J*.92,.06,.44)}I(0,-48,42,10,12),I(-53,0,8,36,9),I(54,2,10,34,6),I(2,48,36,10,9),rm(m,Ut,y.label,_,p,S);for(let v of[-1,1])for(let E of[-1,1]){I(19*v,7*E,6,6,6);for(let N of[0,1]){let F=(6+N*4)*v,k=(6+N*2)*E;S(14402466,F,.44,k,2.53,.88,2.53),m(10254686,F,.17,k,2.55,.12,2.55),S(16773330,F,.84,k,2.6,.18,2.6),S(3308612,F,1,k,2.34,.52,2.34);for(let B of[-1,0,1])for(let $ of[-1,0,1])p([4820017,7581238,8832838][(B*$+v*E+3)%3],F+B*.76,1.13,k+$*.76,.61,.37,.61,0);Ut.push([F,k,2.65,2.65,1.44]),N||(Ut.push([F,k,.55,.6,3.5]),_(F,k,v*E>0?0:1));for(let B=0;B<12;B++)p([16732778,16761140,16773054][B%3],F+Math.sin(B*yt/6)*1.03,1.42,k+Math.cos(B*yt/6)*1.03,.17,.16,.17,0)}let P=v*18,L=E*14;Ut.push([P,L,2,2,3]),m(13884636,P,1.4,L,1.8,2.8,1.8),A(P,L,4.22,3,v,.65)}for(let v=0;v<(ut?40:64);v++){let E=ut?v*yt/20:v*.61,P=Math.sin(E)*63,L=Math.cos(E)*63;Vt(kt,Cu(v,!0,ut),[15239461,8632119,3438927][v%3],P,4,L).scale.set(6,5+v%6,6),g.add(kt.children.at(-1)),x.add(kt.children.at(-1))}for(let v of[-8,8])for(let E of[-14,14,0]){m(2578754,v,.44,E,4,.85,1),m(4755251,v,.92,E,4.06,.52,1.12);for(let P=0;P<7;P++)p(P%2?6992696:8962872,v-1.71+P*.57,1.04,E,.49,.33,.65,0);Ut.push([v,E,4.28,1.22,1.32])}let C=new zt({map:ts(1024,320,(v,E)=>{v.fillStyle="#d6a78b",v.fillRect(0,0,1024,320);for(let P=0;P<5;P++)for(let L=-1;L<8;L++){let N=L*128+P%2*64,F=P*64;v.fillStyle=["#af523b","#c96b47","#b55a40","#c06345","#ad5134"][Math.floor(E()*5)],v.fillRect(N+2,F+2,124,60),v.fillStyle="#ffcd9170",v.fillRect(N+2,F+59,124,3),v.fillStyle="#68271a70",v.fillRect(N+2,F+2,124,4)}for(let P=0;P<14e3;P++)v.fillStyle=P%2?"#ffc89227":"#6e30272d",v.fillRect(E()*1024,E()*320,E()*6,2)})});for(let v of[-1,1])for(let E of[-1,1]){let P=3.6*v,L=8*E,N=new en(4.2,1.3,.62),F=N.attributes.uv;for(let B=0;B<F.count;B++)F.setX(B,F.getX(B)*(B<8?.15:1));let k=new st(N,C);k.position.set(P,.65,L),k.castShadow=k.receiveShadow=!0,Yt.add(k),u.push(k),m(7552306,P,1.26,L,4.24,.075,.65),m(13020304,P,.095,L,4.27,.19,.68),S(16182478,P,1.34,L,4.34,.13,.72),Ut.push([P,L,4.34,.72,1.405]),P=v*14.5,L=E*3.5,S(1592422,P,1.36,L,.55,2.72,3.5),m(2336682,P,1.5,L,.58,1.92,3.2),m(16767057,P,2.68,L,.62,.13,3.58);for(let B of[-1,1]){let $=rn(kt,P+B*.31,0,L);$.rotation.y=B*yt/2,qt($,1191500,0,1.5,0,2.86,1.68,.05);for(let J=0;J<3;J++)y.label(J===0?0:J===1?3:4+(v>0?2:0)+(E>0?1:0),P+B*.347,2-J*.51,L,2.72,.43,B*yt/2)}Ut.push([P,L,.62,3.58,2.75])}m(16119278,0,3.6,20,.13,7,.13),m(1281432,1.12,6.25,20,2.24,1.18,.065),m(16763459,.47,6.25,20,.28,1.19,.075),Ut.push([0,20,.2,.2,7],[1.12,20,2.24,.07,6.84,5.66]);for(let v=0;v<14;v++){let E=2*yt*v/14,P=Math.cos(E)*2.9,L=20+Math.sin(E)*2.9;Ut.push([P,L,1.22,1.22,.73]),p(3509076,P,.35,L,.75,.42,.72),p([16302901,16083072,16777215][v%3],P,.7,L,.19,.17,.19,0)}for(let v of[-1,1])for(let E of[-16,-6,6,16]){let P=v*22.8;m(2309974,P,2,E,.115,4,.115),m(2309974,P-.35*v,4,E,.9,.14,.28),m(16777179,P-.53*v,3.92,E,.54,.08,.27),Ut.push([P,E,.16,.16,4],[P-.35*v,E,.9,.28,4.08,3.84])}for(let{x:v,z:E,color:P}of Ti){Vt(kt,Ts(4,.68,1.84,.19,ut?3:5),P,v,.65,E),Vt(kt,Ap(ut),2581374,v+.14,1.225,E),S(P,v+.195,1.49,E,1.97,.1,1.56),m(1060422,v+.195,1.43,E,1.93,.041,1.55),m(10279917,v-1.06,1.117,E,.044,.105,1.59).rotation.z=-.77,m(15333372,v-2.012,.922,E,.035,.047,1.3);for(let L of[.65,.76,.87])m(4546676,v-2.05,L,E,.02,.031,.96);S(2177361,v+2.02,.47,E,.1,.16,1.8),m(16449502,v+2.015,.75,E,.04,.19,.5),S(14608622,v-2,.52,E,.12,.16,1.74),m(1519685,v-2,.76,E,.09,.25,1.03),m(16575703,v-2.055,.68,E,.04,.16,.49),S(2242635,v,.38,E,3.95,.15,1.86);for(let L of[-1,1]){S(16776142,v-2,.82,E+L*.68,.09,.2,.37),S(14171704,v+2,.84,E+L*.63,.08,.21,.51),m(1390407,v+.23,1.22,E+L*.817,.098,.5,.06).rotation.x=-L*.22;for(let N of[-1,1])m(P,v+.17+N*1.09,1.22,E+L*.81,.1,.65,.08).rotation.set(-L*.21,0,N*(N<0?.76:.62));m(13953256,v+.14,.992,E+L*.88,2.67,.043,.048),m(2639193,v+.24,.65,E+L*.922,.024,.62,.022),m(15727615,v+.91,.87,E+L*.93,.23,.055,.043),m(1257031,v-1.51,ga+.002,E+L*.58,.74,.01,.021),S(1782853,v-.74,1.09,E+L*.945,.23,.14,.18),m(14871279,v+.06,.87,E+L*.93,.23,.055,.043);for(let N of[-1,1])Vt(kt,ut?new Dt(.365,.365,.23,12):new ta([[.21,-.115],[.32,-.115],[.365,-.071],[.365,.071],[.32,.115],[.21,.115]].map(([F,k])=>new xe(F,k)),22),1911872,v+1.29*N,.4,E+.88*L).rotation.x=yt/2,Vt(kt,new Dt(.229,.229,.25,ut?12:22),12833242,v+1.29*N,.4,E+.88*L).rotation.x=yt/2}for(let L of[-1,1])for(let N of[-1,1])Vt(kt,new Dt(.135,.135,.03,6),3557728,v+1.29*L,.4,E+1.012*N).rotation.x=yt/2;Ut.push(...Np({x:v,z:E}))}for(let[v,E]of[[-25,-14],[-25,-6],[-25,6],[-25,14],[-21,-23],[21,-23],[-21,23],[21,23],[-8,-24],[8,-24]])Ut.push([v,E,.46,.48,3.3]),_(v,E,(Math.abs(E)+(v>0?1:0))%3);for(let v of[-1,1])for(let E of[-1,1]){let P=17*v,L=23*E;m(15787727,P,.11,L,4.2,.22,3.8),Ut.push([P,L,4.2,3.8,.22,0,"step"]),m(12505051,P,1.18,L,1.26,2.18,1.26),Ut.push([P,L,1.26,1.26,2.3]),A(P,L,3.79,2.65,v,.68)}for(let v of[-1,1])S(3701576,0,.56,v*(ws+.25),xa*2+1,1.12,.55),S(3701576,v*(xa+.25),.56,0,.55,1.12,ws*2);y.finish();for(let v of[-1,1])for(let E of[-1,1]){let P=v*3.8,L=E*12;for(let N of[-1,1])m(2570571,P+N*.86,.33,L,.09,.64,.5);for(let N of[.62,.86,1.08])m(12214835,P,N,L-E*.22,2.24,.17,.083);m(15110468,P,.55,L,2.24,.095,.56),Ut.push([P,L,2.24,.56,1.18]);for(let N of[3,9,15])m(1849677,v*1.79,.44,E*N,.14,.88,.14),m(16772513,v*1.79,.81,E*N,.16,.17,.16),Ut.push([v*1.79,E*N,.14,.14,.91])}if(vo=Op(Ut),cn){let v=y.lawn.image.getContext("2d");v.resetTransform(),nm(v,Ut,!0)}let M=new Map;for(let v of[...kt.children]){let E=Math.round(v.position.x/14)+","+Math.round(v.position.z/14);M.has(E)||M.set(E,rn(kt)),M.get(E).add(v)}for(let v of M.values()){let E=rn(d);for(let N of v.children)g.has(N)||E.add(N.clone());E.children.length&&(Es(E,!1,!0),E.children[0].castShadow=E.children[0].receiveShadow=!0);let P=rn(f);for(let N of[...v.children])x.has(N)&&P.add(N);if(P.children.length&&(Es(P,cn),P.children[0].castShadow=P.children[0].receiveShadow=!0),!v.children.length)continue;Es(v,cn);let L=v.children[0];L.castShadow=L.receiveShadow=!0,cn&&(L.geometry.computeBoundingBox(),ym.push(L))}let b=ts(2048,2048,Ou);jp(b,Ut),bf=Qp({renderer:vt,cam:Ue,scene:Yt,world:kt,classicTrees:f,real:d,sun:o,hemi:r,sky:a,surfaces:{...y,lawn:b},trees:l,beds:c,flowers:h,tex:Wc,software:ut,lowWalls:u,compact:cn}),Qi=rn(Ue),_o()}var ns=1,ut=!1,so,cn,uf,Vc=0,ro=0,Nc=0,Fc=0;function _o(){vt&&(Ue.aspect=innerWidth/innerHeight,Ue.updateProjectionMatrix(),vt.setPixelRatio(Ep(so,innerWidth,innerHeight,devicePixelRatio,Ki,ns)),vt.setSize(innerWidth,innerHeight))}function Rs(n=performance.now()){Vc=n,ro=0,Fc=0,Nc=0,uf?.reset()}function bm(n){if(document.hidden||un){Rs(n);return}Fc&&n-Fc>1e3/30+.5&&Nc++,Fc=n;let e=n-Vc;if(ro++,e<850)return;let t=ro*1e3/e,i=Nc/ro;if(ef.textContent=Math.round(t)+" FPS \xB7 "+Cs[Jt]+(Ci?"":" [G] \xB7 "+vt.domElement.width+"\xD7"+vt.domElement.height),Qc(t),ef.style.color=t<30?"#ffcb60":"#e1fff2",ro=0,Vc=n,Nc=0,Ki||mi||ar!==null)return;let s=uf.update(Jt,ns,t,i);s.mode!==Jt&&(Yi(s.mode),yo(Cs[Jt]+" \xB7 Auto")),s.scale!==ns&&(ns=s.scale,_o())}addEventListener("resize",()=>{_o(),Rs(),ur()});document.addEventListener("visibilitychange",()=>Rs());function $c(n,e){let t=rn(n);if(e===0){pi(t,11356194,0,0,0,.245,.149,.149,ut?2:4);for(let i of[-1,1])pi(t,16774886,i*.158,0,0,.019,.119,.119,ut?1:3);qt(t,16244657,0,.121,.084,.16,.012,.014);for(let i=-3;i<=3;i++)qt(t,16777215,i*.021,.121,.084,.009,.012,.052).rotation.x=.63}else if(e===1){qt(t,11715540,0,0,0,.55,.025,.36),qt(t,2439243,0,.015,-.05,.48,.01,.18),qt(t,7899803,0,.014,.105,.14,.01,.09);let i=rn(t,0,0,-.17);i.rotation.x=-.22,qt(i,1516341,0,.17,0,.55,.34,.024),qt(i,3585005,0,.17,.014,.51,.29,.008),qt(i,16777215,0,.17,.02,.08,.08,.01).rotation.z=.78}else if(e===3){qt(t,1390681,0,-.035,0,.066,.42,.064);for(let i=0;i<5;i++)qt(t,2671544,0,-.19+i*.055,0,.07,.024,.07);qt(t,16764789,0,.37,0,.18,.53,.075),qt(t,820116,0,.49,0,.184,.18,.081),qt(t,16740416,0,.38,0,.185,.035,.082),qt(t,16773035,0,.63,0,.185,.035,.082)}else pi(t,16777215,0,0,0,.11,.084,.17,ut?1:3),qt(t,2241605,0,.076,-.038,.023,.036,.07),qt(t,3360087,0,.058,-.09,.005,.032,.08);return t}function Un(n){n.removeFromParent(),n.traverse(e=>{e.geometry?.dispose(),e.material?.map?.dispose(),e.material?.dispose()})}var lo=[];function Sm(n){let e=lo[n];if(e){if(Jt===3&&!e.deluxe){let t=e.deluxe=Rp(n,ts);n===0&&vm(t,!0),t.rotation.copy(e.basic.rotation),e.add(t)}e.basic.visible=Jt!==3,e.deluxe&&(e.deluxe.visible=Jt===3)}}function Kc(n){if(!(ti>0)){if(St=(n+4)%4,ti=0,ne("#throw").textContent=St===3?"Swing":"Toss",Qi.clear(),lo[St])Qi.add(lo[St]);else{let h=function(d,f,g,x,m){let p=a.clone().lerp(l,(f+g)/2);Vt(s,new Dt(m,x,a.distanceTo(l)*(g-f),ut?12:24),d,p.x,p.y,p.z).quaternion.setFromUnitVectors(xm,c)},e=lo[St]=rn(Qi),t;St===0?(t=rn(e),vm(t),t.rotation.set(.12,-.39,.32)):(t=$c(e,St),Es(t),t.rotation.set(.25,-.45,.21)),St===3&&t.rotation.set(-.45,-.2,.12),e.basic=t;let i=[-.15,-.075,-.09,-.09][St],s=rn(e),r=cf[Ai[1]],o=Ai[4]===1?"#9da5b0":Sa[Ai[0]];St===1&&s.position.set(-.025,-.025,.095);let a=new Zt(.06,i-.029,.146),l=new Zt(.164,i-.108,.454),c=l.clone().sub(a).normalize();pi(s,r,.043,i,.086,.088,.075,.101,2),h(r,-.14,.48,.067,.079),h(o,.35,1,.089,.116),h(new Le(o).multiplyScalar(.59),.29,.37,.088,.092),h(new Le(o).multiplyScalar(1.22),.31,.425,.091,.095),h(o,.43,.49,.096,.094);let u=pi(s,r,-.015,i+.055,.134,.036,.076,.04,2);u.rotation.z=.51,pi(s,r,-.043,i+.103,.135,.033,.044,.034,2).rotation.z=.4,pi(s,new Le(r).lerp(new Le("#ffe6ce"),.29),-.049,i+.11,.162,.019,.024,.006,1).rotation.z=.41;for(let d=0;d<4;d++){let f=St===0,g=pi(s,r,f?.119-d*.041:.082,i+(f?.056:.048-d*.029),f?-.046:-.005,.022,.048,.034,2);g.rotation.x=f?-.46:1.25}Es(s)}Sm(St),ne("#items").innerHTML=["Football","Laptop","Mouse","Cricket bat"].map((e,t)=>'<span style="color:'+(t===St?"#ffce32":"white")+'">'+(t+1)+" "+e+"<small>"+Hu[t]+" BASE</small></span>").join(""),ne("#items").childNodes.forEach((e,t)=>e.onclick=()=>Kc(t))}}function ff(n){let e=Pc(n,!1,ut);e.look=n,e.mesh.layers.enable(3),cn&&(e.mesh.boundingSphere=new yi(new Zt(0,1.06,0),1.68),e.mesh.frustumCulled=!0),e.standard=e.mesh.geometry;let t=rn(Yt);t.add(e.mesh),t.addEventListener("removed",()=>{e.mesh.skeleton.dispose(),e.mesh.tailoredMaterial&&(e.mesh.material===e.mesh.tailoredMaterial?e.mesh.standardMaterial:e.mesh.tailoredMaterial).dispose(),e.close&&(e.mesh.geometry===e.close?e.standard:e.close).dispose()});let i=Vt(t,new ks(.54,16),1522742,0,.128,0);return i.rotation.x=-yt/2,i.material.transparent=!0,i.material.opacity=.2,i.material.depthWrite=!1,{g:t,rig:e}}function df(n){let e=n.g.position.distanceToSquared(Ue.position),t=e>(ut?49:cn&&Jt<2?196:625),i=Jt===3&&e<625;if(Eu(n.rig.mesh,i),!n.rig.close&&(!cn||Jt>=2||ut)){let r=Pc(n.rig.look,!ut).mesh;n.rig.close=r.geometry,r.material.dispose(),r.skeleton.dispose()}if(n.rig.close){let r=cn&&Jt<2&&!ut?0:(n.rig.mesh.geometry===n.rig.close?7:6)*(Jt===3?2:1);n.rig.mesh.geometry=e<r**2&&(ut||ns>.62)?n.rig.close:n.rig.standard}let s=n.rig.mesh.geometry;s.setDrawRange(0,t?s.userData.distantCount:1/0)}function _v(n,e,t){let{g:i,rig:s}=ff(e.look||Cn[t%5][2]),r=document.createElement("div");r.className="nameTag",r.textContent=e.name,r.hidden=!0,ne("#labels").appendChild(r);let o=rn(s.joints[0].hand,0,-.078,.026);o.visible=!1,o.scale.setScalar(1.2);let a=$c(o,3);return a.rotation.x=1.38,bn[n]={g:i,tag:r,bat:o,prop:a,propIndex:3,rig:s,travel:new Zt,target:new Zt,predicted:new Zt,motion:new Ic,last:0,ready:0,duck:0,swing:0}}var $u=[],Bc,to=100,Ku=0;function yv(){let n=rn(Yt),e=new Gs;e.moveTo(0,.145),e.bezierCurveTo(-.055,.145,-.078,.303,-.215,.303),e.bezierCurveTo(-.398,.303,-.448,.082,-.305,-.074),e.bezierCurveTo(-.209,-.18,-.04,-.302,0,-.348),e.bezierCurveTo(.04,-.302,.209,-.18,.305,-.074),e.bezierCurveTo(.448,.082,.398,.303,.215,.303),e.bezierCurveTo(.078,.303,.055,.145,0,.145);let t=new kr(e,{curveSegments:ut?5:9,depth:.1,bevelThickness:.064,bevelSize:.038,bevelSegments:ut?2:4});Vt(n,t,16717640,0,0,-.05);let i=new Gs;i.moveTo(-.052,.159);for(let[r,o]of[[.052,.159],[.052,.052],[.159,.052],[.159,-.052],[.052,-.052],[.052,-.159],[-.052,-.159],[-.052,-.052],[-.159,-.052],[-.159,.052],[-.052,.052]])i.lineTo(r,o);i.closePath(),Vt(n,new kr(i,{depth:.016,bevelEnabled:!1}),16777215,0,0,.11);let s=Vt(n,new Xs(.51,.032,ut?4:6,ut?16:32),16773038,0,-.87,0);return s.rotation.x=yt/2,Es(n),n}function Tm(n){let e=gi(),t=Nn();Mt&&Et<1.5&&ft.end-t<=sr()&&cm(e,ft.hearts,Ue.position.x,Ue.position.z,t);let i=e.out>t,s=i?0:e.hp||100;if(i&&Ku!==e.out&&(Yn=null,Ku=e.out,xi=Da=!1,ti=0,Ei=0,Ue.position.copy(Bc),Et=0,Ji=0,ji=!1,ne("#duck").textContent="Crouch",uo=0,es=Math.atan2(Bc.x,Bc.z)),s>to&&to>0&&(yo("+"+(s-to)+" HP"),is(720)),s!==to||!ne("#life").textContent){let r=ne("#life");r.firstElementChild||(r.innerHTML="<b>\u271A</b><div><i></i></div><strong></strong>"),r.querySelector("strong").textContent=s+" HP",r.style.setProperty("--hp",s+"%"),r.style.setProperty("--tint",s<=25?"#ff5773":s<=50?"#ffbe32":"#43edb2"),r.setAttribute("aria-valuenow",s)}to=s;for(let[r,o]of(ft.hearts||[]).entries()){let a=$u[r]??=yv();a.visible=o.ready<=t,a.position.set(o.x,1+.09*Math.sin(n*3+r),o.z),a.rotation.y=Math.atan2(Ue.position.x-o.x,Ue.position.z-o.z)+.16*Math.sin(n*2+r)}return i}function wm(){let n=gi()?.shots||[];cr=cr.filter(e=>!n.some(t=>t[0]===e[0])),ho=ho.filter(([e,t])=>{let i=n.find(s=>s[0]===e&&s[8]===t);return i?.[10]&&Um(t,i[10]),!i});for(let e in bn)ft.players[e]||(bn[e].tag.remove(),Un(bn[e].g),delete bn[e]);Object.entries(ft.players).forEach(([e,t],i)=>{if(e===gn||!t.pos)return;bn[e]&&bn[e].style!==JSON.stringify(t.look)&&(bn[e].tag.remove(),Un(bn[e].g),delete bn[e]);let s=bn[e]||_v(e,t,i);s.style=JSON.stringify(t.look);let r=!(t.out>Nn());(Mt||s.motion.push(t,performance.now(),r&&!s.g.visible))&&(s.duck=t.pos[4]||0,s.target.fromArray(t.pos),s.target.y-=1.65-.84*s.duck,s.g.position.copy(s.target),s.g.rotation.y=t.pos[3]+yt,s.height=1-.445*s.duck),s.g.visible=r,Mt&&(s.ready=performance.now()+5e3+i*1100);for(let o of t.shots||[])if(o[0]>s.last)if(s.last=o[0],o[1]>=3){let a=o[1]===3?3:o[1]-4;a!==s.propIndex&&a>=0&&a<4&&(Un(s.prop),s.prop=$c(s.bat,a),s.prop.rotation.x=1.38,s.propIndex=a),s.rig.swing=.36}else s.rig.throwing=.55,o[8]||yf(o,e);for(let o of t.shots||[])o[8]===gn&&o[0]>(s.tagged||0)&&(s.tagged=o[0],yo(t.name+" tagged you!"),is(180))})}var jc=Math.ceil(xa),As=jc*2+1,Ta=As*(ws*2+1),ir,eo,ju=0,fo=new Map;function Oc(n,e=!1){return Math.round(n.z+ws)*As+Math.round(n.x+jc)+(e?Ta:0)}function Qu(n){let e=[n-As,n+As,n-1,n+1];return fo.has(n)&&e.push(fo.get(n).next),e}function vv(){if(!eo){eo=Array.from({length:Ta*2},(i,s)=>{let r=s%As-jc,o=Math.floor(s%Ta/As)-ws;return s<Ta?!hr(r,o,0):wi(r,o)&&!hr(r,o,5.075)});for(let i of Nu){let s=Oc({x:i.x,z:i.end*10}),r=Oc({x:i.x,z:i.end*8},!0);fo.set(s,{ladder:i,next:r}),fo.set(r,{ladder:i,next:s})}}ir=new Int16Array(eo.length).fill(9999);let n=Et>=5.075&&wi(Ue.position.x,Ue.position.z),e=Oc(Ue.position,n);eo[e]||(e=Qu(e).find(i=>eo[i])??e);let t=[e];ir[e]=0;for(let i=0;i<t.length;i++){let s=t[i];for(let r of Qu(s))eo[r]&&ir[r]===9999&&(ir[r]=ir[s]+1,t.push(r))}}function Mv(n,e,t,i){if(n.ride)return Bu(n.target,n.ride,i)&&(n.ride=null),!1;let s=t*.52+e*2.1,r=n.g.position,o=Ue.position,a=r.y>=5.075,l=Math.hypot(r.x-o.x,r.z-o.z),c=new Zt(o.x+Math.cos(s)*(5+e*2),r.y,o.z+Math.sin(s)*(5+e*2)),h=r.clone();h.y+=1.5;let u=or(h,o);if(!u||l>14||a!==(Et>=5.075&&wi(o.x,o.z))){let f=Oc(r,a),g=Qu(f).reduce((x,m)=>ir[m]<ir[x]?m:x,f);if(fo.get(f)?.next===g){let{ladder:x}=fo.get(f);return n.ride=Lm(x,r,a),n.g.rotation.y=x.end>0?yt:0,!1}g!==f&&c.set(g%As-jc,r.y,Math.floor(g%Ta/As)-ws)}let d=c.sub(r).clampLength(0,i*(2.35+e*.43));n.target.copy(r);for(let f of["x","z"])n.target[f]+=d[f],(a&&!wi(n.target.x,n.target.z)||hr(n.target.x,n.target.z,r.y))&&(n.target[f]=r[f]);return n.g.lookAt(o.x,r.y,o.z),u&&l<24}var qi=ne("#guide"),ef=ne("#fps"),pf=0,tf=0,fm=!1;function bv(){let n=Ci?[["Move","Walk"],["Swipe","Look"],["Toss","Throw"],["Swing","Melee"],["Crouch","Duck"],["Item","Switch"]]:[["W A S D","Move"],["Mouse","Look"],["Ctrl","Crouch"],["Click","Throw"],["Space","Jump"],["F","Melee"],["1 \u2013 4","Switch"],["Esc","Menu"]];qi.innerHTML='<div class="heading">Get ready <b id="seconds">3</b></div><div class="bindings">'+n.map(([e,t])=>"<div><kbd>"+e+"</kbd>"+t+"</div>").join("")+"</div>",qi.hidden=!1,pf=performance.now()+3e3,tf=3}var Gc=0,mf,gf=0,xi=!1;function yo(n){ne("#flash").textContent=n,gf=performance.now()+850}function Em(){ut&&!Ki&&Jt>=2&&Yi(1),ns=ut?.33:1,Ue.fov=70,_o();try{vt||Mm()}catch(s){console.error(s),Ra("3D graphics unavailable. Enable WebGL and try again.");return}ei.close(),Yc.hidden=ne("nav").hidden=ne("#place").hidden=!0,dm.hidden=vt.domElement.hidden=!1,ne("#touch").hidden=!Ci,Yn=null,Qi.visible=!0,wa.hidden=!0,Da=!1,Ji=Et=ti=0,ji=!1,Zu="",ne("#duck").textContent="Crouch",Pt=!0,af=ft.end,un=!1,$i={},cr=[],ho=[],uo=Ei=rr=0,kc="";let n=Object.keys(ft.players).indexOf(gn),[e,t]=Mt?[0,10]:[[0,28],[0,-28],[34,0],[-34,0],[24,23],[-24,-23],[24,-23],[-24,23]][n]||[0,10];Ue.position.set(e,1.65,t),Bc=Ue.position.clone(),to=100,Ku=0,ne("#life").textContent="",es=Math.atan2(e,t);let i=gi()?.pos;if(!Mt&&i&&i.every(Number.isFinite)){let[s,r,o,a]=i,l=r>5.075&&wi(s,o)?5.075:Ac(s,o);hr(s,o,l)||(Et=l,Ue.position.set(s,1.65+Et,o),es=a)}if(Kc(0),Mt){ju=0,ft.hearts=lm();for(let r of Object.values(ft.players))r.hp=100;let s=0;for(let r of["a","b","c"])ft.players[r].pos=[(s++-1)*4,1.65,-4,yt];wm()}if(Ue.rotation.set(uo,es,0,"YXZ"),Qi.position.set(Math.min(.49,Ue.aspect*.31),-.25,-.68),Tm(0),!fm){wf(performance.now());let s=vt.getContext?.();s&&s.readPixels(0,0,1,1,s.RGBA,s.UNSIGNED_BYTE,new Uint8Array(4)),fm=!0}Mt&&(ft.end=Nn()+sr()+3e3),ft.end-Nn()>sr()?bv():(qi.hidden=!0,pf=0),Rs(),ef.textContent="",rs=!1,Gc=performance.now(),mf=requestAnimationFrame(Bm)}function xf(){Pt=!1,rs=!1,xi=!1,cancelAnimationFrame(mf),document.exitPointerLock?.(),ei.close(),vt&&(vt.domElement.hidden=!0),Yc.hidden=ne("nav").hidden=ne("#place").hidden=!1,dm.hidden=!0;for(let n of Object.values(bn))n.tag.remove(),Un(n.g);for(let n of[...Ia,...Pa])Un(n.g);for(let n of lo)n&&Un(n);lo.length=0;for(let n of $u)Un(n);$u=[],bn={},Ia=[],Pa=[],La=[0,0],gf=0}var rs=!1;function Am(){if(!(!Pt||un||Ci||document.pointerLockElement)){rs=!0;try{vt.domElement.requestPointerLock?.()?.catch(()=>{})}catch{}}}function Sv(){return Object.entries(ft.players).sort(([,n],[,e])=>e.score-n.score).map(([n,e])=>'<div class="row"><span class="who">'+Jc(e.look||[1,1,0,0])+lf(e.name)+(n===gn?" (you)":"")+"</span><b>"+e.score+"</b></div>").join("")}function _f(){if(!Pt||un)return;un=!0,rs=!1,xi=!1,$i={},document.exitPointerLock?.(),of("<h2>"+(Mt?"Practice":"Room "+hn)+'</h2><div class="list">'+Sv()+"</div><p>Round timer is running.</p>"+(Mt?"":'<button id="invite">Copy invite link</button>')+'<button class="gold" id="resume">Resume</button><button id="quit">Leave Round</button>'),ne("#resume").insertAdjacentHTML("beforebegin",'<button id="changeMode" class="plain"></button>');let n=ne("#changeMode"),e=()=>n.textContent="Graphics \xB7 "+Cs[Jt]+"  \u21C4";e(),n.onclick=async()=>{n.textContent="Loading\u2026",await Yi(((ar??Jt)+1)%Cs.length),e()},n.insertAdjacentHTML("afterend",'<button class="plain" id="resolution"></button>');let t=ne("#resolution"),i=()=>t.textContent=(Ki?"Native":"Auto")+" \xB7 "+vt.domElement.width+" \xD7 "+vt.domElement.height+"  \u21C4";i(),t.onclick=()=>{ne("#density").click(),i()},Mt||(ne("#invite").onclick=mm),ne("#resume").onclick=()=>{ei.close(),un=!1,Am()},ne("#quit").onclick=()=>Ra()}ne("#pause").onclick=_f;ei.oncancel=n=>{Pt&&n.preventDefault()};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement?!Pt||un?document.exitPointerLock():rs=!0:Pt&&rs&&_f()});addEventListener("keydown",n=>{if(!(!Pt||un)){if(n.code==="ControlLeft"||n.code==="ControlRight"){n.preventDefault?.(),n.repeat||(ji=!ji);return}n.ctrlKey&&["KeyW","KeyA","KeyS","KeyD","KeyF","Digit1","Digit2","Digit3","Digit4"].includes(n.code)&&n.preventDefault?.(),$i[n.code]=!0,(n.code==="Escape"||n.code==="KeyP")&&_f(),n.key>="1"&&n.key<="4"&&Kc(+n.key-1),n.code==="KeyF"&&!n.repeat&&mo(!0),n.code==="KeyE"&&!n.repeat&&sf(),n.code==="Space"&&!Yn&&Pm()&&!Ji&&!n.repeat&&(n.preventDefault(),Mf()?.car?sf():Ei=6.4)}});addEventListener("keyup",n=>$i[n.code]=!1);addEventListener("blur",()=>{$i={},xi=!1});addEventListener("wheel",n=>{Pt&&!un&&Kc(St+Math.sign(n.deltaY))});function Cm(n,e){es-=n*.003,uo=mn.clamp(uo-e*.003,-1.4,1.4)}var Hc;addEventListener("pointerdown",n=>{if(!(!Pt||un||n.target!==vt.domElement)){if(n.pointerType!=="mouse"){Hc=n.pointerId;return}if(n.button===2){mo(!0);return}if(n.button===0){if(Ci&&(Ci=!1,ne("#touch").hidden=!0),!rs){Am();return}xi=!0,mo()}}});document.addEventListener("mousemove",n=>{Pt&&!un&&rs&&Cm(n.movementX,n.movementY)});addEventListener("pointermove",n=>{Pt&&!un&&Hc===n.pointerId&&Cm(n.movementX,n.movementY)});function Rm(n){n.pointerId===Hc&&(Hc=null),n.pointerType==="mouse"&&(xi=!1)}addEventListener("pointerup",Rm);addEventListener("pointercancel",Rm);addEventListener("mouseup",()=>xi=!1);addEventListener("contextmenu",n=>{Pt&&!un&&n.preventDefault()});ne("#melee").onpointerdown=()=>mo(!0);ne("#throw").onpointerdown=()=>{xi=!0,mo()};ne("#throw").onpointerup=ne("#throw").onpointercancel=()=>xi=!1;ne("#duck").onclick=()=>{ji=!ji,ne("#duck").textContent=ji?"Stand":"Crouch"};var po=ne("#stick");po.onpointerdown=n=>{po.setPointerCapture(n.pointerId),Im(n)};function Im(n){let e=po.getBoundingClientRect();La=[(n.clientX-e.x-42)/38,(n.clientY-e.y-42)/38]}po.onpointermove=n=>{po.hasPointerCapture(n.pointerId)&&Im(n)};po.onlostpointercapture=()=>La=[0,0];var nf=[[],[],[]];function Xu(n){return nf[n.type].length<10?(n.g.removeFromParent(),nf[n.type].push(n.g)):Un(n.g),!1}function yf(n,e){let[t,i,s,r,o,a,l,c]=n;if(!Number.isInteger(i)||i<0||i>2)return;let h=nf[i].pop();h?Yt.add(h):(h=$c(Yt,i),Es(h)),h.rotation.set(0,0,0),h.position.set(s,r,o),Ia.push({n:t,g:h,k:e,type:i,release:new Zt(s,r,o),vel:new Zt(a,l,c),age:0})}var Da=!1;function mo(n=!1){if(!Mt&&Ca||!Pt||un||Yn||ti>0||gi().out>Nn()||rr>0||ft.end-Nn()>sr())return;if(St===3||n){ti=.36,rr=St===3?.61:.68,is(165),Da=!0;return}let e=Ue.getWorldDirection(new Zt).multiplyScalar([28,21,34][St]);e.y+=[1.55,1.9,1.15][St];let t=[++Zc,St,...Ue.position.toArray(),...e.toArray()];yf(t,gn),Mt||cr.push(t),is([260,140,640][St]),rr=[.51,.76,.26][St]}function Tv(){Da=!1;let n=Ue.getWorldDirection(new Zt),e=++Zc;Mt||cr.push([e,St===3?3:4+St,...Ue.position.toArray(),...n.toArray()]);let t=St===3?2.55:1.89,i;for(let[s,r]of Object.entries(bn)){if(!r.g.visible)continue;let o=r.g.position.clone();o.y+=1.33*r.height;let a=o.clone().sub(Ue.position),l=a.length();l<t&&a.normalize().dot(n)>.48&&or(Ue.position,o)&&(t=l,i=[s,o])}i&&Nm(e,...i,St===3?3:4+St)}var wa=ne("#ladder"),Yn=null;function vf(n,e){return Math.abs(Math.abs(n)-17)<2.1&&Math.abs(Math.abs(e)-23)<1.9?.22:Ac(n,e)}function Pm(){return Ei===0&&(Et===5.075||Et===vf(Ue.position.x,Ue.position.z))}function Mf(){if(un||Yn||!Pm()||gi().out>Nn())return null;let n=Fu(Ue.position,Et===5.075);if(n||Et>=Kr)return n;let e=Fp(Ue.position,es);if(!e)return null;for(let t=1;t<=10;t++){let i=Ue.position.x+(e.x-Ue.position.x)*t/10,s=Ue.position.z+(e.z-Ue.position.z)*t/10;if(vo(i,s).some(r=>r[6]!=="car"&&Iu([r],i,s,.37,0,3.3)))return null}return e}function Lm(n,e,t){return{...n,elapsed:0,startX:e.x,startZ:e.z,down:t}}function sf(){if(!Pt||ti>0)return;let n=Mf();n&&(Yn={...Lm(n,Ue.position,Et===5.075),startY:Et},xi=ji=!1,ne("#duck").textContent="Crouch",is(440,.055))}wa.onclick=sf;var vo;function Dm(n,e,t){return Math.abs(n)>xa-t||Math.abs(e)>ws-t}function hr(n,e,t){let i=t>=5.075?5.075:0,s=vo(n,e);if(Dm(n,e,.38))return!0;for(let r of s)if(!(Math.abs(n-r[0])>=r[2]/2+.38||Math.abs(e-r[1])>=r[3]/2+.38)&&r[6]!=="step"){if(r[6]==="car"){if(t<Ac(n,e))return!0}else if(r[4]>i&&(r[5]||0)<Math.max(i+1.86,t+1.75))return!0}return!1}function wv(n,e,t){if(Yn){let i=Yn.car?Bp(n,Yn,t):Bu(n,Yn,t);Et=n.y,i&&(Yn=null,is(640,.07))}else{for(let s of["x","z"]){let r=n[s];n[s]+=e[s],(hr(n.x,n.z,Et)||Et>=5.075&&!wi(n.x,n.z)&&hr(n.x,n.z,0)||Et>3&&Et<5.075&&wi(n.x,n.z))&&(n[s]=r)}let i=Et>=5.075&&wi(n.x,n.z)?5.075:vf(n.x,n.z);if(Ei>0){for(let[s,r,o,a,,l]of vo(n.x,n.z))if(l>Et+1.7&&l<Et+1.92+Ei*t&&Math.abs(n.x-s)<o/2+.2&&Math.abs(n.z-r)<a/2+.2){Ei=0;break}}Ei-=17*t,Et=Math.max(i,Et+Ei*t),Et===i&&(Ei=0)}n.y=1.65+Et-.84*Ji}function Ev(n,e){return Dm(n.x,n.z,e)||Iu(vo(n.x,n.z),n.x,n.z,e,n.y-e,n.y+e)}function or(n,e){let t=e.x-n.x,i=e.y-n.y,s=e.z-n.z,r=Math.max(Math.abs(t),Math.abs(s))<.59?vo(n.x,n.z):Ut,o=Math.min(n.x,e.x),a=Math.max(n.x,e.x),l=Math.min(n.z,e.z),c=Math.max(n.z,e.z),h=Math.min(n.y,e.y),u=Math.max(n.y,e.y);for(let d=0;d<r.length;d++){let f=r[d],g=f[0],x=f[1],m=f[2]*.5,p=f[3]*.5,S=f[5]||0;if(g+m<o||g-m>a||x+p<l||x-p>c||f[4]<h||S>u)continue;let y=0,_=1;if(t){let A=(g-m-n.x)/t,w=(g+m-n.x)/t;y=Math.max(y,Math.min(A,w)),_=Math.min(_,Math.max(A,w))}if(s){let A=(x-p-n.z)/s,w=(x+p-n.z)/s;y=Math.max(y,Math.min(A,w)),_=Math.min(_,Math.max(A,w))}if(!(y>_)){if(i){let A=(S-n.y)/i,w=(f[4]-n.y)/i;y=Math.max(y,Math.min(A,w)),_=Math.min(_,Math.max(A,w))}if(y<=_)return!1}}return!0}function Um(n,e){yo("+1  "+(ft.players[n]?.name||"Tag")+" \xB7 \u2212"+e+" HP")}function Nm(n,e,t,i,s=0){if(Mt){let r=Wu(ft.players[e],Nn(),i,s);if(!r)return;gi().score++,Um(e,r)}else ho.push([n,e]);Fm(t),is(850)}function Fm(n){for(let e=0;e<8;e++){let t=qt(Yt,mv[e%8],n.x,n.y,n.z,.038,.066,.025);Pa.push({g:t,v:new Zt(Math.random()*8-4,Math.random()*6,Math.random()*8-4),age:0})}}function Av(n){Ia=Ia.filter(e=>{let t=e.g.position,i=t.clone();if(e.age+=n,e.vel.y-=7*n,t.addScaledVector(e.vel,n),e.g.rotation.x+=n*9,e.g.rotation.z+=n*4,t.y<.05||Ev(t,[.14,.21,.09][e.type])||e.age>3||n>.012&&!or(i,t))return Xu(e);if(e.k===gn)for(let[s,r]of Object.entries(bn)){if(!r.g.visible)continue;let o=r.g.position,a=2.16*r.height;if(t.y<o.y+a+.1&&t.y>o.y-.1&&Math.hypot(t.x-o.x,t.z-o.z)<[.61,.76,.54][e.type]&&or(t,new Zt(o.x,Math.min(o.y+a,t.y),o.z)))return Nm(e.n,s,t,e.type,e.release.distanceTo(new Zt(o.x,o.y+1.65-.84*r.duck,o.z))),Xu(e)}else if(Mt&&t.distanceTo(Ue.position)<.68&&t.y<Ue.position.y+.42&&or(t,Ue.position)&&Wu(gi(),Nn(),e.type,e.release.distanceTo(Ue.position)))return ft.players[e.k].score++,yo(ft.players[e.k].name+" tagged you!"),Fm(t),Xu(e);return!0}),Pa=Pa.filter(e=>(e.g.position.addScaledVector(e.v,n),e.v.y-=12*n,e.g.rotation.z+=n*10,(e.age+=n)>.55?(Un(e.g),!1):!0))}function Bm(n){let e=mn.clamp((n-Gc)/1e3,0,.07);Gc=n;let t=ft.end-Nn(),i=Math.ceil(Math.min(sr(),t)/1e3);if(t<=0){xf(),gm();return}let s=n/1e3,r=Math.ceil((t-sr())/1e3);if(bm(n),!qi.hidden){let d=Math.min(3,Math.ceil((pf-n)/1e3));d<=0?qi.hidden=!0:tf!==d&&(tf=d,ne("#seconds").textContent=d)}let o=(Mt?"Practice":hn)+" &nbsp; \xB7 &nbsp; <b>"+Math.floor(i/60)+":"+String(i%60).padStart(2,"0")+"</b> &nbsp; \xB7 &nbsp; "+gi().score+" pts"+(Mt?"":" \xB7 "+Math.round(Uc)+" ms")+(Ji>.5?" \xB7 Low":"");o!==Zu&&(ne("#bar").innerHTML=o,Zu=o);let a=Mf(),l=!qi.hidden||Yn||a?"":Ca?"Reconnecting\u2026":Ci?"":rs?document.pointerLockElement?t>sr()-6e3?"Ctrl crouch  \xB7  F melee  \xB7  1\u20134 switch  \xB7  Esc menu":"":"Mouse look limited to window  \xB7  Esc for menu":"Click to enable mouse look";ne("#hint").textContent!==l&&(ne("#hint").textContent=l);let c=Tm(s);if(wa.hidden=!a||!qi.hidden,a){let d=(Ci?"":"E  \xB7  ")+(a.car?"Mantle car":Et===5.075?"Climb down":"Climb to roof");wa.textContent!==d&&(wa.textContent=d)}if(c?ne("#flash").textContent="Respawning in "+Math.ceil((gi().out-Nn())/1e3):r>0&&qi.hidden?ne("#flash").textContent=r:n>gf&&(ne("#flash").textContent=""),rr=Math.max(0,rr-e),!un&&!c){xi&&mo(),Ji=mn.clamp(Ji+(ji?1:-1)*8*e,0,1);let d=new Zt(+!!$i.KeyD-+!!$i.KeyA+La[0],0,+!!$i.KeyS-+!!$i.KeyW+La[1]).clampLength(0,1).applyAxisAngle(new Zt(0,1,0),es).multiplyScalar((7-4*Ji)*e),f=Ue.position;wv(f,d,e),Ue.rotation.set(uo,es,0,"YXZ"),ti=Math.max(0,ti-e),Da&&ti<=.195&&Tv();let g=1-ti/.36,x=Math.sin(yt*g),m=x*(g*2.55-.38);Qi.rotation.set(-x*.78,x*.32,m*.92),Qi.visible=!Yn,Qi.position.set(Math.min(.49,Ue.aspect*.31)-m*.48,-.25+Math.sin(s*8)*Math.min(1,d.length()*8)*.009+x*.102-(St===3||ti?0:Math.min(.29,rr*.74)),-.68-x*.24)}Ue.updateMatrixWorld(),Mt&&n>=ju&&(vv(),ju=n+420);let h=0,u=[];for(let[d,f]of Object.entries(bn)){if(Mt){if(f.g.visible=!(ft.players[d].out>Nn()),!f.g.visible){f.tag.hidden=!0,h++;continue}if(r<=0&&Mv(f,h,s,e)&&n>f.ready){f.rig.throwing=.55,f.ready=n+3400+Math.random()*2300+h*600;let I=f.g.position.clone();I.y+=1.5;let C=Ue.position.clone().sub(I),M=C.length();C.normalize().multiplyScalar(14),C.y+=M*.25,C.x+=Math.random()*2-1,yf([0,h,...I.toArray(),...C.toArray()],d)}h++}let g=f.target;if(!Mt){let w=f.motion.read(n);if(g.set(w.x,w.y,w.z),w.dx||w.dz){let I=f.predicted.set(w.x+w.dx,w.y,w.z+w.dz);!hr(I.x,I.z,I.y+.01)&&or(g,I)&&(g=I)}f.g.rotation.y=w.yaw+yt,f.duck=w.duck,f.height=1-.445*f.duck}let x=Mt?1:1-Math.exp(-36*e);f.travel.subVectors(g,f.g.position),f.travel.y=0;let m=e>0?f.travel.length()*x/e:0;f.travel.normalize().applyAxisAngle(xm,-f.g.rotation.y),f.g.position.lerp(g,x),df(f);let p=f.g.position.y,S=wi(f.g.position.x,f.g.position.z)&&p>5.075-.3;if(_a(f.rig,e,s,m,f.duck,Math.max(0,p-(S?5.075:vf(f.g.position.x,f.g.position.z))),f.travel.x,f.travel.z),!S&&p>.05&&p<5.075&&Fu(f.g.position,!1))for(let{j:w,arm:I,fore:C,thigh:M,shin:b}of f.rig.joints){let v=w*Math.sin(p*8);I.rotation.set(-2.48+v*.42,0,w*.18),C.rotation.x=-.34,M.rotation.x=-.54-v*.4,b.rotation.x=.7+v*.56}f.bat.visible=f.rig.swing>0,f.bat.rotation.set(0,.68*Math.sin(yt*f.rig.swing/.36),0);let y=f.g.position.clone();y.y+=1.88*f.height;let _=y.clone();_.y+=.48*f.height,_.project(Ue);let A=f.g.visible&&qi.hidden&&_.z>0&&_.z<1&&Math.abs(_.x)<1&&Math.abs(_.y)<1&&or(Ue.position,y);if(f.tag.hidden===A&&(f.tag.hidden=!A),A){let w=Math.round((_.x+1)*innerWidth*.5),I=Math.min(74,14+f.tag.textContent.length*4.5),C=Math.round((1-_.y)*innerHeight*.5);for(;u.some(M=>Math.abs(M.x-w)<I+M.half&&Math.abs(M.y-C)<25);)C-=25;u.push({x:w,y:C,half:I}),f.tag.style.transform="translate3d("+w+"px,"+C+"px,0) translate(-50%,-100%)"}}for(let d=0;d<5;d++)Av(e/5);wf(n),mf=requestAnimationFrame(Bm)}var mi=!1,Jt=1,ar=null,Lc=0,Ki=!1,Wc,bf,rf,lr=0,Cs=["Classic","Balanced","Realistic","Ultra"],Ma=[["Central quad",[-.38,1.6,7.05],[.22,2.6,-9]],["East Hall",[20.6,1.65,2.42],[29.8,1.94,-3.6]],["Studio gardens",[-1.55,1.55,3.12],[-8.1,1.83,6.2]],["Broadcast roof",[31.4,6.725,1.47],[3,.2,-1]],["South drive",[-7,1.65,23.8],[5,2.9,16]],["Autumn walk",[-26.9,1.55,-.65],[-16,4.2,-6.1]]],Sf=ne("#lab");function Cv(){let n=[[-4.3,.15,.76,0],[4.3,.15,.76,0],[-2.15,-.74,.67,0],[2.15,-.74,.67,0],[-.8,-3.3,0,1.28],[.8,-3.3,0,1.28],[0,1.43,1.07,0]],e=n.map((i,s)=>{let r=Cn[s%5][2].slice();s>=5&&(r[0]=s===5?0:1);let o=ff(r);return o.rig.phase=1.42*s,o}),t=0;return{advance(i){let s=i/1e3,r=Math.min(.07,Math.max(0,s-t));t=s,Ue.position.set(Math.sin(.9*s)*.8,1.64+.035*Math.cos(7*s),6.93+.32*Math.sin(s)),Ue.lookAt(Math.sin(1.23*s)*.87,1.23,-2.9),e.forEach((o,a)=>{let[l,c,h,u]=n[a],d=2.35*s+a*2.1,f=Math.sin(d),g=Math.cos(d)*2.35;o.g.position.set(l+h*f,0,c+u*f),o.g.rotation.y=-l*.12;let x=(s+.45*a)%3.4;x<.55&&(o.rig.throwing=.55-x),_a(o.rig,r,s,Math.abs(g)*(h+u),a%3===1&&x>2.72?1:0,0,h?Math.sign(g):0,u?Math.sign(g):0),df(o)})},dispose(){for(let i of e)Un(i.g)}}}var Rn,Sn=null,Ea=0,go=ne("#crewView");function Om(n){Sn&&Un(Sn.actor.g),Ea=(n+Cn.length)%Cn.length;let[e,t,i]=Cn[Ea],s=ff(i);s.g.rotation.y=1.41,Sn={actor:s,last:performance.now()},go.setAttribute("aria-pressed","true"),go.textContent="Campus",ne("#shot").textContent=e,ne("#idx").textContent="0"+(Ea+1)+" / 0"+Cn.length,ne("#caption").textContent=t,ne("#tipText").textContent="Drag to rotate",ne("#previous").ariaLabel="Previous character",ne("#next").ariaLabel="Next character",Ue.position.set(1.28,1.72,.36),Ue.lookAt(0,1.714,0),ur()}function Xc(){Sn&&(Un(Sn.actor.g),Sn=null,go.setAttribute("aria-pressed","false"),go.textContent="Crew",ne("#caption").textContent="Bristol Campus",ne("#tipText").textContent="Drag to look around",ne("#previous").ariaLabel="Previous viewpoint",ne("#next").ariaLabel="Next viewpoint",qc(lr))}go.onclick=()=>{Rn.reset(),Sn?Xc():Om(Ea)};var zm=0,Tf=!0;document.addEventListener("visibilitychange",()=>{mi&&!document.hidden&&(ur(),Rs())});function ur(){Tf=!0,zm=performance.now()+3400}function qc(n){ur(),lr=(n+Ma.length)%Ma.length;let[e,t,i]=Ma[lr];Ue.position.fromArray(t),Ue.lookAt(...i),ne("#shot").textContent=e,ne("#idx").textContent="0"+(lr+1)+" / 0"+Ma.length}function Qc(n){mi&&n&&(Tf=!1);let e=vt.domElement;ne("#meter").textContent=n?Math.round(n)+" FPS":"\u2014 FPS",ne("#meter").classList.toggle("slow",!!n&&n<30),ne("#pixels").textContent=e.width+" \xD7 "+e.height}function wf(n){if(cn&&Jt<=1){Ue.updateMatrixWorld(),um.setFromProjectionMatrix(gv.multiplyMatrices(Ue.projectionMatrix,Ue.matrixWorldInverse));for(let e of ym)e.visible=um.intersectsBox(e.geometry.boundingBox)}for(let e of _m){let t=Ue.position.distanceToSquared(e.boundingSphere.center)>324;e.setDrawRange(0,t?e.userData.distantCount:1/0)}Jt===3?bf.draw(n,Pt||!!Sn||!!Rn?.withCrew,Ki||ns>=.8,!!Sn):vt.render(Yt,Ue)}async function Yi(n){let e=++Lc;Rn?.reset();let t=ne("#assetStatus");if(ar=null,t.hidden=!0,!Wc.ready(n)){ar=n,t.textContent="Loading "+Cs[n]+"\u2026",t.hidden=!1;try{await Wc.prepare(n)}catch(i){if(e!==Lc)return;console.warn("Preset unavailable",i),t.textContent=Cs[n]+" could not load. Using Balanced.",n=1}if(e!==Lc)return;n!==1?t.hidden=!0:setTimeout(()=>{e===Lc&&(t.hidden=!0)},4e3),ar=null,Rn?.reset()}Jt=n,bf(n),Sm(St),ne("#ultra").setAttribute("aria-pressed",n===3),ne("#high").setAttribute("aria-pressed",n===2),ne("#mid").setAttribute("aria-pressed",n===1),ne("#classic").setAttribute("aria-pressed",n===0),Rs(),Qc(),ur()}function Rv(){un=!1,mi=!0,Yc.hidden=ne("nav").hidden=ne("#place").hidden=!0,vt.domElement.hidden=Sf.hidden=!1,ns=ut?.88:1,Ue.fov=58,_o(),qc(lr),Qc(),Rs();function n(e){if(mi){if(Rn.advance(e),e<zm||Tf||Rn.active||(Jt===3||Sn)&&!ut){if(Sn){let{actor:t,last:i}=Sn;df(t),_a(t.rig,Math.min(.065,Math.max(0,(e-i)*.001)),e*.001),Sn.last=e}Rn.beginGPU();try{wf(e)}finally{Rn.endGPU()}bm(e)}else Vc=e,ro=0;rf=requestAnimationFrame(n)}}rf=requestAnimationFrame(n)}function qu(){Rn?.reset(),Xc(),mi=!1,cancelAnimationFrame(rf),Sf.hidden=!0,vt.domElement.hidden=!0,Yc.hidden=ne("nav").hidden=ne("#place").hidden=!1}async function Iv(){try{let t=location.hostname==="campus-toss-bristol.timothy-cronin554517.chatgpt.site";Wc=await $p(t?"https://grittymcduff.github.io/campus-toss/docs/":""),Mm(),Rn=Pp({lab:Sf,views:Ma,camera:Ue,renderer:vt,mode:()=>Cs[Jt],select:qc,index:()=>lr,createTeam:Cv,onStart:Xc,ready:()=>ar===null}),await Yi(wp(so)),qu(),ne("#loading").hidden=!0}catch(t){console.error(t),ne("#loading").textContent="Couldn\u2019t load the campus. Check your connection and WebGL, then reload.";return}ne("#classic").onclick=()=>Yi(0),ne("#mid").onclick=()=>Yi(1),ne("#high").onclick=()=>Yi(2),ne("#ultra").onclick=()=>Yi(3);let n=t=>{Rn.reset(),Sn?Om(Ea+t):qc(lr+t)};ne("#previous").onclick=()=>n(-1),ne("#next").onclick=()=>n(1),ne("#density").onclick=()=>{Rn.reset(),Ki=!Ki,ne("#density span").textContent=Ki?"Native":"Auto",ne("#density span").toggleAttribute("data-native",Ki),_o(),Qc(),ur(),Rs()},ne("#practice").onclick=()=>{qu(),io("solo")},ne("#lobby").onclick=qu,ne("#place").onclick=()=>{ft||Rv()},addEventListener("keydown",t=>{t.repeat||t.ctrlKey||t.altKey||t.metaKey||un||((mi||Pt)&&t.code==="KeyG"&&Yi(((ar??Jt)+1)%Cs.length),(mi||Pt)&&t.code==="KeyN"&&ne("#density").click(),mi&&(t.code==="KeyB"&&Rn.start(t.shiftKey),t.code==="KeyC"&&go.click(),t.code==="Escape"&&(Rn.reset(),Xc()),(t.code==="ArrowRight"||t.code==="ArrowLeft")&&n(t.code==="ArrowRight"?1:-1)))});let e=vt.domElement;e.onpointerdown=t=>{mi&&(Rn.reset(),e.setPointerCapture(t.pointerId))},e.onpointermove=t=>{if(!(!mi||!e.hasPointerCapture(t.pointerId))){if(ur(),Sn){Sn.actor.g.rotation.y+=t.movementX*.012;return}Ue.rotation.y-=t.movementX*.003,Ue.rotation.x=mn.clamp(Ue.rotation.x-t.movementY*.003,-1.36,1.36)}}}Iv();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
