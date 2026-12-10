(()=>{var Nr=new Map,Pp=["hk_cafe_lang","hk_cafe_market_v1","hk_cafe_audio_v1"],ei,pc=!1,mc=!1,Ya=!1,gc=!1,_c=0,Ou=-1/0,Fu,ss=()=>Fu?.(),Uu=async(s,e,t)=>{let i;try{return await Promise.race([s,new Promise(n=>{i=setTimeout(()=>n(e),t)})])}catch{return e}finally{clearTimeout(i)}};async function Hu(){let s=window.bridge;if(!s)return;document.addEventListener("visibilitychange",ss);let e=!1;try{e=await Uu(Promise.resolve(s.initialize()).then(()=>!0),!1,4200)}catch{}if(e){ei=s;try{pc=ei.platform.isPaused===!0,mc=ei.platform.isAudioEnabled===!1;let t=ei.EVENT_NAME;ei.platform.on(t.PAUSE_STATE_CHANGED,i=>{pc=i===!0,ss()}),ei.platform.on(t.AUDIO_STATE_CHANGED,i=>{mc=i===!1,ss()}),ei.advertisement.on(t.INTERSTITIAL_STATE_CHANGED,i=>{i==="opened"&&(window.clearTimeout(_c),Ya=!0,ss()),(i==="closed"||i==="failed")&&Ka()}),ei.setGameLoadingProgress(30),await Promise.all(Pp.map(async i=>{try{let n=await Uu(ei.storage.get(i),null,1150);typeof n=="string"?Nr.set(i,n):n!==null&&typeof n=="object"&&Nr.set(i,JSON.stringify(n))}catch{}}))}catch{}}}function zu(){return ei?.platform.language}var rs=()=>document.hidden||pc||Ya,Gu=()=>rs()||mc;function Vu(s){Fu=s,ss()}function un(s){if(Nr.has(s))return Nr.get(s);try{return window.localStorage.getItem(s)}catch{return null}}function Ds(s,e){if(un(s)!==e){Nr.set(s,e);try{window.localStorage.setItem(s,e)}catch{}try{ei&&Promise.resolve(ei.storage.set(s,e)).catch(()=>{})}catch{}}}function xc(){if(!gc){gc=!0;try{ei?.setGameLoadingProgress(100),ei?.platform.sendMessage("game_ready")}catch{}}}function Ka(){window.clearTimeout(_c),Ya=!1,ss()}function as(s){if(!(!gc||rs()||performance.now()-Ou<9e4))try{if(!ei?.advertisement.isInterstitialSupported)return;Ya=!0,Ou=performance.now(),ss(),_c=window.setTimeout(Ka,4200),Promise.resolve(ei.advertisement.showInterstitial(s)).catch(Ka)}catch{Ka()}}var Ad=0,th=1,Rd=2;var ws=1,Cd=2,fr=3,an=0,ci=1,hi=2,Li=0,pr=1,pa=2,ih=3,nh=4,Id=5;var Ts=100,Pd=101,Ld=102,kd=103,Nd=104,Dd=200,Bd=201,Od=202,Ud=203,sh=204,rh=205,Fd=206,Hd=207,zd=208,Gd=209,Vd=210,Wd=211,Xd=212,$d=213,qd=214,To=0,Eo=1,Ao=2,Js=3,Ro=4,Co=5,Io=6,Po=7,ah=0,Kd=1,Yd=2,Wi=0,ma=1,ga=2,_a=3,Es=4,xa=5,ya=6,va=7,Vc="attached",Zd="detached",oh=300,Yn=301,As=302,Yo=303,Zo=304,ba=306,Vi=1e3,Pi=1001,js=1002,Dt=1003,Jo=1004;var Rs=1005;var Bt=1006,mr=1007;var Xi=1008;var yi=1009,lh=1010,ch=1011,gr=1012,jo=1013,$i=1014,Ei=1015,Jt=1016,Qo=1017,el=1018,_r=1020,hh=35902,uh=35899,dh=1021,fh=1022,Ai=1023,en=1026,Zn=1027,tl=1028,il=1029,Jn=1030,nl=1031;var sl=1033,Sa=33776,Ma=33777,wa=33778,Ta=33779,rl=35840,al=35841,ol=35842,ll=35843,cl=36196,hl=37492,ul=37496,dl=37488,fl=37489,Ea=37490,pl=37491,ml=37808,gl=37809,_l=37810,xl=37811,yl=37812,vl=37813,bl=37814,Sl=37815,Ml=37816,wl=37817,Tl=37818,El=37819,Al=37820,Rl=37821,Cl=36492,Il=36494,Pl=36495,Ll=36283,kl=36284,Aa=36285,Nl=36286;var ds=2300,fs=2301,So=2302,Wc=2303,Xc=2400,$c=2401,qc=2402,Jd=2500;var ph=0,Ra=1,xr=2,jd=3200;var Dl=0,Qd=1,An="",vt="srgb",oi="srgb-linear",Xr="linear",it="srgb";var Mo=7680;var ef=519,tf=512,nf=513,sf=514,Bl=515,rf=516,af=517,Ol=518,of=519,mh=35044;var gh="300 es",zi=2e3,Qs=2001;function Lp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function kp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function er(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lf(){let s=er("canvas");return s.style.display="block",s}var Wu={},tr=null;function $r(...s){let e="THREE."+s.shift();tr?tr("log",e,...s):console.log(e,...s)}function cf(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ie(...s){s=cf(s);let e="THREE."+s.shift();if(tr)tr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Oe(...s){s=cf(s);let e="THREE."+s.shift();if(tr)tr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function us(...s){let e=s.join(" ");e in Wu||(Wu[e]=!0,Ie(...s))}function hf(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var uf={[To]:Eo,[Ao]:Io,[Ro]:Po,[Js]:Co,[Eo]:To,[Io]:Ao,[Po]:Ro,[Co]:Js},tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xu=1234567,Vr=Math.PI/180,ps=180/Math.PI;function Gi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ti[s&255]+ti[s>>8&255]+ti[s>>16&255]+ti[s>>24&255]+"-"+ti[e&255]+ti[e>>8&255]+"-"+ti[e>>16&15|64]+ti[e>>24&255]+"-"+ti[t&63|128]+ti[t>>8&255]+"-"+ti[t>>16&255]+ti[t>>24&255]+ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]).toLowerCase()}function Je(s,e,t){return Math.max(e,Math.min(t,s))}function _h(s,e){return(s%e+e)%e}function Np(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function Dp(s,e,t){return s!==e?(t-s)/(e-s):0}function Wr(s,e,t){return(1-t)*s+t*e}function Bp(s,e,t,i){return Wr(s,e,1-Math.exp(-t*i))}function Op(s,e=1){return e-Math.abs(_h(s,e*2)-e)}function Up(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Fp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Hp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function zp(s,e){return s+Math.random()*(e-s)}function Gp(s){return s*(.5-Math.random())}function Vp(s){s!==void 0&&(Xu=s);let e=Xu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wp(s){return s*Vr}function Xp(s){return s*ps}function $p(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function qp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Kp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Yp(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(n){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Hi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ct(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var xh={DEG2RAD:Vr,RAD2DEG:ps,generateUUID:Gi,clamp:Je,euclideanModulo:_h,mapLinear:Np,inverseLerp:Dp,lerp:Wr,damp:Bp,pingpong:Op,smoothstep:Up,smootherstep:Fp,randInt:Hp,randFloat:zp,randFloatSpread:Gp,seededRandom:Vp,degToRad:Wp,radToDeg:Xp,isPowerOfTwo:$p,ceilPowerOfTwo:qp,floorPowerOfTwo:Kp,setQuaternionFromProperEuler:Yp,normalize:ct,denormalize:Hi},Re=class s{static{s.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mi=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let w=Math.acos(m),E=Math.sin(w);p=Math.sin(p*w)/E,o=Math.sin(o*w)/E,l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+_*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+_*o;let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{static{s.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($u.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yc.copy(this).projectOnVector(e),this.sub(yc)}reflect(e){return this.sub(yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yc=new L,$u=new Mi,Ue=class s{static{s.prototype.isMatrix3=!0}constructor(e,t,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=n[0],m=n[3],p=n[6],w=n[1],E=n[4],v=n[7],b=n[2],M=n[5],A=n[8];return r[0]=a*_+o*w+l*b,r[3]=a*m+o*E+l*M,r[6]=a*p+o*v+l*A,r[1]=c*_+h*w+u*b,r[4]=c*m+h*E+u*M,r[7]=c*p+h*v+u*A,r[2]=d*_+f*w+g*b,r[5]=d*m+f*E+g*M,r[8]=d*p+f*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(n*c-h*i)*_,e[2]=(o*i-n*a)*_,e[3]=d*_,e[4]=(h*t-n*l)*_,e[5]=(n*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return us("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(e,t)),this}rotate(e){return us("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-e)),this}translate(e,t){return us("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vc=new Ue,qu=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zp(){let s={enabled:!0,workingColorSpace:oi,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===it&&(n.r=xn(n.r),n.g=xn(n.g),n.b=xn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(n.r=Zs(n.r),n.g=Zs(n.g),n.b=Zs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===An?Xr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return us("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return us("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[oi]:{primaries:e,whitePoint:i,transfer:Xr,toXYZ:qu,fromXYZ:Ku,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:i,transfer:it,toXYZ:qu,fromXYZ:Ku,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),s}var Ve=Zp();function xn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Bs,Lo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bs===void 0&&(Bs=er("canvas")),Bs.width=e.width,Bs.height=e.height;let n=Bs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Bs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=er("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=xn(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xn(t[i]/255)*255):t[i]=xn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jp=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(bc(n[a].image)):r.push(bc(n[a]))}else r=bc(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function bc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Lo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var jp=0,Sc=new L,Xt=class s extends tn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=Pi,n=Pi,r=Bt,a=Xi,o=Ai,l=yi,c=s.DEFAULT_ANISOTROPY,h=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Gi(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Sc).x}get height(){return this.source.getSize(Sc).y}get depth(){return this.source.getSize(Sc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case js:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case js:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=oh;Xt.DEFAULT_ANISOTROPY=1;var ht=class s{static{s.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,v=(f+1)/2,b=(p+1)/2,M=(h+d)/4,A=(u+_)/4,y=(g+m)/4;return E>v&&E>b?E<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(E),n=M/i,r=A/i):v>b?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=M/n,r=y/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=A/r,n=y/r),this.set(i,n,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends tn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let n={width:e,height:t,depth:i.depth},r=new Xt(n),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends ko{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},qr=class extends Xt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var No=class extends Xt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var oe=class s{static{s.prototype.isMatrix4=!0}constructor(e,t,i,n,r,a,o,l,c,h,u,d,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,h,u,d,f,g,_,m)}set(e,t,i,n,r,a,o,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),a=1/Os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qp,e,em)}lookAt(e,t,i){let n=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),Fn.crossVectors(i,bi),Fn.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),Fn.crossVectors(i,bi)),Fn.normalize(),Za.crossVectors(bi,Fn),n[0]=Fn.x,n[4]=Za.x,n[8]=bi.x,n[1]=Fn.y,n[5]=Za.y,n[9]=bi.y,n[2]=Fn.z,n[6]=Za.z,n[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],w=i[3],E=i[7],v=i[11],b=i[15],M=n[0],A=n[4],y=n[8],T=n[12],P=n[1],C=n[5],I=n[9],U=n[13],k=n[2],B=n[6],V=n[10],X=n[14],re=n[3],K=n[7],ie=n[11],se=n[15];return r[0]=a*M+o*P+l*k+c*re,r[4]=a*A+o*C+l*B+c*K,r[8]=a*y+o*I+l*V+c*ie,r[12]=a*T+o*U+l*X+c*se,r[1]=h*M+u*P+d*k+f*re,r[5]=h*A+u*C+d*B+f*K,r[9]=h*y+u*I+d*V+f*ie,r[13]=h*T+u*U+d*X+f*se,r[2]=g*M+_*P+m*k+p*re,r[6]=g*A+_*C+m*B+p*K,r[10]=g*y+_*I+m*V+p*ie,r[14]=g*T+_*U+m*X+p*se,r[3]=w*M+E*P+v*k+b*re,r[7]=w*A+E*C+v*B+b*K,r[11]=w*y+E*I+v*V+b*ie,r[15]=w*T+E*U+v*X+b*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],w=l*f-c*d,E=o*f-c*u,v=o*d-l*u,b=a*f-c*h,M=a*d-l*h,A=a*u-o*h;return t*(_*w-m*E+p*v)-i*(g*w-m*b+p*M)+n*(g*E-_*b+p*A)-r*(g*v-_*M+m*A)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],w=t*o-i*a,E=t*l-n*a,v=t*c-r*a,b=i*l-n*o,M=i*c-r*o,A=n*c-r*l,y=h*_-u*g,T=h*m-d*g,P=h*p-f*g,C=u*m-d*_,I=u*p-f*_,U=d*p-f*m,k=w*U-E*I+v*C+b*P-M*T+A*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/k;return e[0]=(o*U-l*I+c*C)*B,e[1]=(n*I-i*U-r*C)*B,e[2]=(_*A-m*M+p*b)*B,e[3]=(d*M-u*A-f*b)*B,e[4]=(l*P-a*U-c*T)*B,e[5]=(t*U-n*P+r*T)*B,e[6]=(m*v-g*A-p*E)*B,e[7]=(h*A-d*v+f*E)*B,e[8]=(a*I-o*P+c*y)*B,e[9]=(i*P-t*I-r*y)*B,e[10]=(g*M-_*v+p*w)*B,e[11]=(u*v-h*M-f*w)*B,e[12]=(o*T-a*C-l*y)*B,e[13]=(t*C-i*T+n*y)*B,e[14]=(_*E-g*b-m*w)*B,e[15]=(h*b-u*E+d*w)*B,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,w=l*c,E=l*h,v=l*u,b=i.x,M=i.y,A=i.z;return n[0]=(1-(_+p))*b,n[1]=(f+v)*b,n[2]=(g-E)*b,n[3]=0,n[4]=(f-v)*M,n[5]=(1-(d+p))*M,n[6]=(m+w)*M,n[7]=0,n[8]=(g+E)*A,n[9]=(m-w)*A,n[10]=(1-(d+_))*A,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Os.set(n[0],n[1],n[2]).length(),o=Os.set(n[4],n[5],n[6]).length(),l=Os.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Bi.copy(this);let c=1/a,h=1/o,u=1/l;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=u,Bi.elements[9]*=u,Bi.elements[10]*=u,t.setFromRotationMatrix(Bi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,r,a,o=zi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-n),d=(t+e)/(t-e),f=(i+n)/(i-n),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===zi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Qs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=zi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),f=-(i+n)/(i-n),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===zi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Qs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Os=new L,Bi=new oe,Qp=new L(0,0,0),em=new L(1,1,1),Fn=new L,Za=new L,bi=new L,Yu=new oe,Zu=new Mi,yn=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tm=0,Ju=new L,Us=new Mi,dn=new oe,Ja=new L,Dr=new L,im=new L,nm=new Mi,ju=new L(1,0,0),Qu=new L(0,1,0),ed=new L(0,0,1),td={type:"added"},sm={type:"removed"},Fs={type:"childadded",child:null},Mc={type:"childremoved",child:null},wt=class s extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new yn,i=new Mi,n=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new oe},normalMatrix:{value:new Ue}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(ju,e)}rotateY(e){return this.rotateOnAxis(Qu,e)}rotateZ(e){return this.rotateOnAxis(ed,e)}translateOnAxis(e,t){return Ju.copy(e).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ju,e)}translateY(e){return this.translateOnAxis(Qu,e)}translateZ(e){return this.translateOnAxis(ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ja.copy(e):Ja.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(Dr,Ja,this.up):dn.lookAt(Ja,Dr,this.up),this.quaternion.setFromRotationMatrix(dn),n&&(dn.extractRotation(n.matrixWorld),Us.setFromRotationMatrix(dn),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(td),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sm),Mc.child=e,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(td),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};wt.DEFAULT_UP=new L(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mt=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},rm={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Mt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},ja={h:0,s:0,l:0};function wc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ee=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ve.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Ve.workingColorSpace){if(e=_h(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=wc(a,r,e+1/3),this.g=wc(a,r,e),this.b=wc(a,r,e-1/3)}return Ve.colorSpaceToWorking(this,n),this}setStyle(e,t=vt){function i(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let i=df[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return Ve.workingToColorSpace(ii.copy(this),e),Math.round(Je(ii.r*255,0,255))*65536+Math.round(Je(ii.g*255,0,255))*256+Math.round(Je(ii.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.workingToColorSpace(ii.copy(this),t);let i=ii.r,n=ii.g,r=ii.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ve.workingColorSpace){return Ve.workingToColorSpace(ii.copy(this),t),e.r=ii.r,e.g=ii.g,e.b=ii.b,e}getStyle(e=vt){Ve.workingToColorSpace(ii.copy(this),e);let t=ii.r,i=ii.g,n=ii.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(ja);let i=Wr(Hn.h,ja.h,t),n=Wr(Hn.s,ja.s,t),r=Wr(Hn.l,ja.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new Ee;Ee.NAMES=df;var Yr=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zr=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Oi=new L,fn=new L,Tc=new L,pn=new L,Hs=new L,zs=new L,id=new L,Ec=new L,Ac=new L,Rc=new L,Cc=new ht,Ic=new ht,Pc=new ht,Xn=class s{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Oi.subVectors(e,t),n.cross(Oi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Oi.subVectors(n,t),fn.subVectors(i,t),Tc.subVectors(e,t);let a=Oi.dot(Oi),o=Oi.dot(fn),l=Oi.dot(Tc),c=fn.dot(fn),h=fn.dot(Tc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pn.x),l.addScaledVector(a,pn.y),l.addScaledVector(o,pn.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return Cc.setScalar(0),Ic.setScalar(0),Pc.setScalar(0),Cc.fromBufferAttribute(e,t),Ic.fromBufferAttribute(e,i),Pc.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Ic,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(e,t,i,n){return Oi.subVectors(i,t),fn.subVectors(e,t),Oi.cross(fn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Oi.cross(fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;Hs.subVectors(n,i),zs.subVectors(r,i),Ec.subVectors(e,i);let l=Hs.dot(Ec),c=zs.dot(Ec);if(l<=0&&c<=0)return t.copy(i);Ac.subVectors(e,n);let h=Hs.dot(Ac),u=zs.dot(Ac);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Hs,a);Rc.subVectors(e,r);let f=Hs.dot(Rc),g=zs.dot(Rc);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(zs,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return id.subVectors(r,n),o=(u-h)/(u-h+(f-g)),t.copy(n).addScaledVector(id,o);let p=1/(m+_+d);return a=_*p,o=d*p,t.copy(i).addScaledVector(Hs,a).addScaledVector(zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ui):Ui.fromBufferAttribute(r,a),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qa.copy(i.boundingBox)),Qa.applyMatrix4(e.matrixWorld),this.union(Qa)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Br),eo.subVectors(this.max,Br),Gs.subVectors(e.a,Br),Vs.subVectors(e.b,Br),Ws.subVectors(e.c,Br),zn.subVectors(Vs,Gs),Gn.subVectors(Ws,Vs),os.subVectors(Gs,Ws);let t=[0,-zn.z,zn.y,0,-Gn.z,Gn.y,0,-os.z,os.y,zn.z,0,-zn.x,Gn.z,0,-Gn.x,os.z,0,-os.x,-zn.y,zn.x,0,-Gn.y,Gn.x,0,-os.y,os.x,0];return!Lc(t,Gs,Vs,Ws,eo)||(t=[1,0,0,0,1,0,0,0,1],!Lc(t,Gs,Vs,Ws,eo))?!1:(to.crossVectors(zn,Gn),t=[to.x,to.y,to.z],Lc(t,Gs,Vs,Ws,eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mn=[new L,new L,new L,new L,new L,new L,new L,new L],Ui=new L,Qa=new wi,Gs=new L,Vs=new L,Ws=new L,zn=new L,Gn=new L,os=new L,Br=new L,eo=new L,to=new L,ls=new L;function Lc(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){ls.fromArray(s,r);let o=n.x*Math.abs(ls.x)+n.y*Math.abs(ls.y)+n.z*Math.abs(ls.z),l=e.dot(ls),c=t.dot(ls),h=i.dot(ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var zt=new L,io=new Re,am=0,Nt=class extends tn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:am++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mh,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Hi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ct(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),n=ct(n,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Jr=class extends Nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var jr=class extends Nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends Nt{constructor(e,t,i){super(new Float32Array(e),t,i)}},om=new wi,Or=new L,kc=new L,gi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):om.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);let t=Or.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Or,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(kc)),this.expandByPoint(Or.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lm=0,Ii=new oe,Nc=new wt,Xs=new L,Si=new wi,Ur=new wi,Yt=new L,Tt=class s extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lp(e)?jr:Jr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ue().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,i){return Ii.makeTranslation(e,t,i),this.applyMatrix4(Ii),this}scale(e,t,i){return Ii.makeScale(e,t,i),this.applyMatrix4(Ii),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(Si.min,Ur.min),Si.expandByPoint(Yt),Yt.addVectors(Si.max,Ur.max),Si.expandByPoint(Yt)):(Si.expandByPoint(Ur.min),Si.expandByPoint(Ur.max))}Si.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yt.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(e,c),Yt.add(Xs)),n=Math.max(n,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Nt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let y=0;y<i.count;y++)o[y]=new L,l[y]=new L;let c=new L,h=new L,u=new L,d=new Re,f=new Re,g=new Re,_=new L,m=new L;function p(y,T,P){c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,P),d.fromBufferAttribute(r,y),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,P),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),o[y].add(_),o[T].add(_),o[P].add(_),l[y].add(m),l[T].add(m),l[P].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let y=0,T=w.length;y<T;++y){let P=w[y],C=P.start,I=P.count;for(let U=C,k=C+I;U<k;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let E=new L,v=new L,b=new L,M=new L;function A(y){b.fromBufferAttribute(n,y),M.copy(b);let T=o[y];E.copy(T),E.sub(b.multiplyScalar(b.dot(T))).normalize(),v.crossVectors(M,T);let C=v.dot(l[y])<0?-1:1;a.setXYZW(y,E.x,E.y,E.z,C)}for(let y=0,T=w.length;y<T;++y){let P=w[y],C=P.start,I=P.count;for(let U=C,k=C+I;U<k;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Nt(d,h,u)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mh,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},ai=new L,rr=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyMatrix4(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyNormalMatrix(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.transformDirection(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Hi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ct(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),n=ct(n,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Dc=new L,cm=new L,hm=new Ue,Fi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Dc.subVectors(i,t).cross(cm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Dc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||hm.getNormalMatrix(e),n=this.coplanarPoint(Dc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},um=0,_i=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=pr,this.side=an,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gn=new L,Bc=new L,no=new L,so=new L,ms=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gn.copy(this.origin).addScaledVector(this.direction,t),gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Bc.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),so.copy(this.origin).sub(Bc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(no),o=so.dot(this.direction),l=-so.dot(no),c=so.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Bc).addScaledVector(no,d),f}intersectSphere(e,t){if(e.radius<0)return null;gn.subVectors(e.center,this.origin);let i=gn.dot(this.direction),n=gn.dot(gn)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,gn)!==null}intersectTriangle(e,t,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=i.x-a.x,w=i.y-a.y,E=i.z-a.z,v=Math.abs(l),b=Math.abs(c),M=Math.abs(h),A,y,T,P,C,I,U,k,B,V,X,re;if(v>=b&&v>=M?(T=l,I=u,B=g,re=p,l>=0?(A=c,y=h,P=d,C=f,U=_,k=m,V=w,X=E):(A=h,y=c,P=f,C=d,U=m,k=_,V=E,X=w)):b>=M?(T=c,I=d,B=_,re=w,c>=0?(A=h,y=l,P=f,C=u,U=m,k=g,V=E,X=p):(A=l,y=h,P=u,C=f,U=g,k=m,V=p,X=E)):(T=h,I=f,B=m,re=E,h>=0?(A=l,y=c,P=u,C=d,U=g,k=_,V=p,X=w):(A=c,y=l,P=d,C=u,U=_,k=g,V=w,X=p)),T===0)return null;let K=A/T,ie=y/T,se=1/T,De=P-K*I,ke=C-ie*I,mt=U-K*B,Qe=k-ie*B,st=V-K*re,Y=X-ie*re,te=st*Qe-Y*mt,Me=De*Y-ke*st,Fe=mt*ke-Qe*De;if(n){if(te<0||Me<0||Fe<0)return null}else if((te<0||Me<0||Fe<0)&&(te>0||Me>0||Fe>0))return null;let ve=te+Me+Fe;if(ve===0)return null;let $e=se*(te*I+Me*B+Fe*re);return(ve>0?$e<0:$e>0)?null:this.at($e/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},li=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nd=new oe,cs=new ms,ro=new gi,sd=new L,ao=new L,oo=new L,lo=new L,Oc=new L,co=new L,rd=new L,ho=new L,ee=class extends wt{constructor(e=new Tt,t=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Oc.fromBufferAttribute(u,e),a?co.addScaledVector(Oc,h):co.addScaledVector(Oc.sub(t),h))}t.add(co)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ro.copy(i.boundingSphere),ro.applyMatrix4(r),cs.copy(e.ray).recast(e.near),!(ro.containsPoint(cs.origin)===!1&&(cs.intersectSphere(ro,sd)===null||cs.origin.distanceToSquared(sd)>(e.far-e.near)**2))&&(nd.copy(r).invert(),cs.copy(e.ray).applyMatrix4(nd),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],w=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,b=E;v<b;v+=3){let M=o.getX(v),A=o.getX(v+1),y=o.getX(v+2);n=uo(this,p,e,i,c,h,u,M,A,y),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let w=o.getX(m),E=o.getX(m+1),v=o.getX(m+2);n=uo(this,a,e,i,c,h,u,w,E,v),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],w=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,b=E;v<b;v+=3){let M=v,A=v+1,y=v+2;n=uo(this,p,e,i,c,h,u,M,A,y),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let w=m,E=m+1,v=m+2;n=uo(this,a,e,i,c,h,u,w,E,v),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function dm(s,e,t,i,n,r,a,o){let l;if(e.side===ci?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===an,o),l===null)return null;ho.copy(o),ho.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ho);return c<t.near||c>t.far?null:{distance:c,point:ho.clone(),object:s}}function uo(s,e,t,i,n,r,a,o,l,c){s.getVertexPosition(o,ao),s.getVertexPosition(l,oo),s.getVertexPosition(c,lo);let h=dm(s,e,t,i,ao,oo,lo,rd);if(h){let u=new L;Xn.getBarycoord(rd,ao,oo,lo,u),n&&(h.uv=Xn.getInterpolatedAttribute(n,o,l,c,u,new Re)),r&&(h.uv1=Xn.getInterpolatedAttribute(r,o,l,c,u,new Re)),a&&(h.normal=Xn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Xn.getNormal(ao,oo,lo,d.normal),h.face=d,h.barycoord=u}return h}var Fr=new ht,ad=new ht,od=new ht,fm=new ht,ld=new oe,fo=new L,Uc=new gi,cd=new oe,Fc=new ms,Qr=class extends ee{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vc,this.bindMatrix=new oe,this.bindMatrixInverse=new oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,fo),this.boundingBox.expandByPoint(fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,fo),this.boundingSphere.expandByPoint(fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uc.copy(this.boundingSphere),Uc.applyMatrix4(n),e.ray.intersectsSphere(Uc)!==!1&&(cd.copy(n).invert(),Fc.copy(e.ray).applyMatrix4(cd),!(this.boundingBox!==null&&Fc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Fc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;ad.fromBufferAttribute(n.attributes.skinIndex,e),od.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(Fr.copy(t),t.set(0,0,0,0)):(Fr.set(...t,1),t.set(0,0,0)),Fr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=od.getComponent(r);if(a!==0){let o=ad.getComponent(r);ld.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(fm.copy(Fr).applyMatrix4(ld),a)}}return t.isVector4&&(t.w=Fr.w),t.applyMatrix4(this.bindMatrixInverse)}},ar=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},or=class extends Xt{constructor(e=null,t=1,i=1,n,r,a,o,l,c=Dt,h=Dt,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hd=new oe,pm=new oe,ea=class s{constructor(e=[],t=[]){this.uuid=Gi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new oe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:pm;hd.multiplyMatrices(o,t[r]),hd.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new or(t,e,e,Ai,Ei);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ie("Skeleton: No bone found with UUID:",r),a=new ar),this.bones.push(a),this.boneInverses.push(new oe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,r=t.length;n<r;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},vn=class extends Nt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$s=new oe,ud=new oe,po=[],dd=new wi,mm=new oe,Hr=new ee,zr=new gi,ta=class extends ee{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,mm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),dd.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(dd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),zr.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(i),e.ray.intersectsSphere(zr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,$s),ud.multiplyMatrices(i,$s),Hr.matrixWorld=ud,Hr.raycast(e,po);for(let a=0,o=po.length;a<o;a++){let l=po[a];l.instanceId=r,l.object=this,t.push(l)}po.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new or(new Float32Array(n*this.count),n,this.count,tl,Ei));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hs=new gi,gm=new Re(.5,.5),mo=new L,lr=class{constructor(e=new Fi,t=new Fi,i=new Fi,n=new Fi,r=new Fi,a=new Fi){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zi,i=!1){let n=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],w=r[12],E=r[13],v=r[14],b=r[15];if(n[0].setComponents(c-a,f-h,p-g,b-w).normalize(),n[1].setComponents(c+a,f+h,p+g,b+w).normalize(),n[2].setComponents(c+o,f+u,p+_,b+E).normalize(),n[3].setComponents(c-o,f-u,p-_,b-E).normalize(),i)n[4].setComponents(l,d,m,v).normalize(),n[5].setComponents(c-l,f-d,p-m,b-v).normalize();else if(n[4].setComponents(c-l,f-d,p-m,b-v).normalize(),t===zi)n[5].setComponents(c+l,f+d,p+m,b+v).normalize();else if(t===Qs)n[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);let t=gm.distanceTo(e.center);return hs.radius=.7071067811865476+t,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(mo.x=n.normal.x>0?e.max.x:e.min.x,mo.y=n.normal.y>0?e.max.y:e.min.y,mo.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $n=class extends _i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Do=new L,Bo=new L,fd=new oe,Gr=new ms,go=new gi,Hc=new L,pd=new L,gs=class extends wt{constructor(e=new Tt,t=new $n){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)Do.fromBufferAttribute(t,n-1),Bo.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Do.distanceTo(Bo);e.setAttribute("lineDistance",new ot(i,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(n),go.radius+=r,e.ray.intersectsSphere(go)===!1)return;fd.copy(n).invert(),Gr.copy(e.ray).applyMatrix4(fd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){let p=h.getX(_),w=h.getX(_+1),E=_o(this,e,Gr,l,p,w,_);E&&t.push(E)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=_o(this,e,Gr,l,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){let p=_o(this,e,Gr,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=_o(this,e,Gr,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _o(s,e,t,i,n,r,a){let o=s.geometry.attributes.position;if(Do.fromBufferAttribute(o,n),Bo.fromBufferAttribute(o,r),t.distanceSqToSegment(Do,Bo,Hc,pd)>i)return;Hc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Hc);if(!(c<e.near||c>e.far))return{distance:c,point:pd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var md=new L,gd=new L,_s=class extends gs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)md.fromBufferAttribute(t,n),gd.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+md.distanceTo(gd);e.setAttribute("lineDistance",new ot(i,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ia=class extends gs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},cr=class extends _i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_d=new oe,Kc=new ms,xo=new gi,yo=new L,na=class extends wt{constructor(e=new Tt,t=new cr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(n),xo.radius+=r,e.ray.intersectsSphere(xo)===!1)return;_d.copy(n).invert(),Kc.copy(e.ray).applyMatrix4(_d);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);yo.fromBufferAttribute(u,m),xd(yo,m,l,n,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)yo.fromBufferAttribute(u,g),xd(yo,g,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xd(s,e,t,i,n,r,a){let o=Kc.distanceSqToPoint(s);if(o<t){let l=new L;Kc.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var sa=class extends Xt{constructor(e=[],t=Yn,i,n,r,a,o,l,c,h){super(e,t,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xs=class extends Xt{constructor(e,t,i,n,r,a,o,l,c){super(e,t,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qn=class extends Xt{constructor(e,t,i=$i,n,r,a,o=Dt,l=Dt,c,h=en,u=1){if(h!==en&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Oo=class extends qn{constructor(e,t=$i,i=Yn,n,r,a=Dt,o=Dt,l,c=en){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ra=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Se=class s extends Tt{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,n,a,2),g("x","z","y",1,-1,e,i,-t,n,a,3),g("x","y","z",1,-1,e,t,i,n,r,4),g("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function g(_,m,p,w,E,v,b,M,A,y,T){let P=v/A,C=b/y,I=v/2,U=b/2,k=M/2,B=A+1,V=y+1,X=0,re=0,K=new L;for(let ie=0;ie<V;ie++){let se=ie*C-U;for(let De=0;De<B;De++){let ke=De*P-I;K[_]=ke*w,K[m]=se*E,K[p]=k,c.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[p]=M>0?1:-1,h.push(K.x,K.y,K.z),u.push(De/A),u.push(1-ie/y),X+=1}}for(let ie=0;ie<y;ie++)for(let se=0;se<A;se++){let De=d+se+B*ie,ke=d+se+B*(ie+1),mt=d+(se+1)+B*(ie+1),Qe=d+(se+1)+B*ie;l.push(De,ke,Qe),l.push(ke,mt,Qe),re+=6}o.addGroup(f,re,T),f+=re,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var nt=class s extends Tt{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=i/2,p=0;w(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function w(){let v=new L,b=new L,M=0,A=(t-e)/i;for(let y=0;y<=r;y++){let T=[],P=y/r,C=P*(t-e)+e;for(let I=0;I<=n;I++){let U=I/n,k=U*l+o,B=Math.sin(k),V=Math.cos(k);b.x=C*B,b.y=-P*i+m,b.z=C*V,u.push(b.x,b.y,b.z),v.set(B,A,V).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-P),T.push(g++)}_.push(T)}for(let y=0;y<n;y++)for(let T=0;T<r;T++){let P=_[T][y],C=_[T+1][y],I=_[T+1][y+1],U=_[T][y+1];(e>0||T!==0)&&(h.push(P,C,U),M+=3),(t>0||T!==r-1)&&(h.push(C,I,U),M+=3)}c.addGroup(p,M,0),p+=M}function E(v){let b=g,M=new Re,A=new L,y=0,T=v===!0?e:t,P=v===!0?1:-1;for(let I=1;I<=n;I++)u.push(0,m*P,0),d.push(0,P,0),f.push(.5,.5),g++;let C=g;for(let I=0;I<=n;I++){let k=I/n*l+o,B=Math.cos(k),V=Math.sin(k);A.x=T*V,A.y=m*P,A.z=T*B,u.push(A.x,A.y,A.z),d.push(0,P,0),M.x=B*.5+.5,M.y=V*.5*P+.5,f.push(M.x,M.y),g++}for(let I=0;I<n;I++){let U=b+I,k=C+I;v===!0?h.push(k,k+1,U):h.push(k+1,k,U),y+=3}c.addGroup(p,y,v===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ti=class s extends Tt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let w=p*d-a;for(let E=0;E<c;E++){let v=E*u-r;g.push(v,-w,0),_.push(0,0,1),m.push(E/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let E=w+c*p,v=w+c*(p+1),b=w+1+c*(p+1),M=w+1+c*p;f.push(E,v,M),f.push(v,b,M)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},aa=class s extends Tt{constructor(e=.5,t=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/n,f=new L,g=new Re;for(let _=0;_<=n;_++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<n;_++){let m=_*(i+1);for(let p=0;p<i;p++){let w=p+m,E=w,v=w+i+1,b=w+i+2,M=w+1;o.push(E,v,M),o.push(v,b,M)}}this.setIndex(o),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ys=class s extends Tt{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let w=[],E=p/i,v=a+E*o,b=e*Math.cos(v),M=Math.sqrt(e*e-b*b),A=0;p===0&&a===0?A=.5/t:p===i&&l===Math.PI&&(A=-.5/t);for(let y=0;y<=t;y++){let T=y/t,P=n+T*r;u.x=-M*Math.cos(P),u.y=b,u.z=M*Math.sin(P),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+A,1-E),w.push(c++)}h.push(w)}for(let p=0;p<i;p++)for(let w=0;w<t;w++){let E=h[p][w+1],v=h[p][w],b=h[p+1][w],M=h[p+1][w+1];(p!==0||a>0)&&f.push(E,v,M),(p!==i-1||l<Math.PI)&&f.push(v,b,M)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var oa=class s extends Tt{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new L,f=new L,g=new L;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let p=0;p<=n;p++){let w=p/n*r;f.x=(e+t*Math.cos(m))*Math.cos(w),f.y=(e+t*Math.cos(m))*Math.sin(w),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(w),d.y=e*Math.sin(w),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/n),u.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=n;m++){let p=(n+1)*_+m-1,w=(n+1)*(_-1)+m-1,E=(n+1)*(_-1)+m,v=(n+1)*_+m;l.push(p,w,v),l.push(w,E,v)}this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Cs(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];if(yd(n))n.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(yd(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function si(s){let e={};for(let t=0;t<s.length;t++){let i=Cs(s[t]);for(let n in i)e[n]=i[n]}return e}function yd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function _m(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function yh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}var Rn={clone:Cs,merge:si},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ot=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=_m(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Ee().setHex(n.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(n.value);break;case"v3":this.uniforms[i].value=new L().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ht().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ue().fromArray(n.value);break;case"m4":this.uniforms[i].value=new oe().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hr=class extends Ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},le=class extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ni=class extends le{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Uo=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fo=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wn(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function wo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function vm(s){function e(n,r){return s[n]-s[r]}let t=s.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function vd(s,e,t){let i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)n[a++]=s[o+l]}return n}function bm(s,e,t,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=s[n++];while(r!==void 0)}var nn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ho=class extends nn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case $c:r=e,o=2*t-i;break;case qc:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:a=e,l=2*i-t;break;case qc:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(n-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,w=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,E=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let b=0;b!==o;++b)r[b]=p*a[h+b]+w*a[c+b]+E*a[l+b]+v*a[u+b];return r}},zo=class extends nn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Go=class extends nn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Vo=class extends nn{interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-t)/(n-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],p=f*d+g*2,w=u[p],E=u[p+1],v=e*d+g*2,b=h[v],M=h[v+1],A=Mm(i,t,w,b,n);r[g]=ff(A,_,E,M,m)}return r}};function ff(s,e,t,i,n){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function Sm(s,e,t,i,n){let r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function Mm(s,e,t,i,n){let r=(s-e)/(n-e);for(let a=0;a<8;a++){let o=ff(r,e,t,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Sm(r,e,t,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xi=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wn(t,this.TimeBufferType),this.values=Wn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Wn(e.times,Array),values:Wn(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),wo(e.settings)&&(i.settings={inTangents:Wn(e.settings.inTangents,Array),outTangents:Wn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ds:t=this.InterpolantFactoryMethodDiscrete;break;case fs:t=this.InterpolantFactoryMethodLinear;break;case So:t=this.InterpolantFactoryMethodSmooth;break;case Wc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ie("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ds;case this.InterpolantFactoryMethodLinear:return fs;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;wo(this.settings)&&(bd(this.settings.inTangents,e),bd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Oe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&kp(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===So,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,wo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function bd(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=fs;var bn=class extends xi{constructor(e,t,i){super(e,t,i)}};bn.prototype.ValueTypeName="bool";bn.prototype.ValueBufferType=Array;bn.prototype.DefaultInterpolation=ds;bn.prototype.InterpolantFactoryMethodLinear=void 0;bn.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends xi{constructor(e,t,i,n){super(e,t,i,n)}};la.prototype.ValueTypeName="color";var Sn=class extends xi{constructor(e,t,i,n){super(e,t,i,n)}};Sn.prototype.ValueTypeName="number";var Wo=class extends nn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)Mi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Mn=class extends xi{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}};Mn.prototype.ValueTypeName="quaternion";Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends xi{constructor(e,t,i){super(e,t,i)}};wn.prototype.ValueTypeName="string";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=ds;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends xi{constructor(e,t,i,n){super(e,t,i,n)}};Kn.prototype.ValueTypeName="vector";var ca=class{constructor(e="",t=-1,i=[],n=Jd){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=Gi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Tm(i[a]).scale(n));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(xi.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=vm(l);l=vd(l,1,h),c=vd(c,1,h),!n&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Sn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=n[u];d||(n[u]=d=[]),d.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function wm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Sn;case"vector":case"vector2":case"vector3":case"vector4":return Kn;case"color":return la;case"quaternion":return Mn;case"bool":case"boolean":return bn;case"string":return wn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Tm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=wm(s.type);if(s.times===void 0){let i=[],n=[];bm(s.keys,i,n,"value"),s.times=i,s.values=n}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),wo(s.settings)&&(t.settings={inTangents:Wn(s.settings.inTangents,Float32Array),outTangents:Wn(s.settings.outTangents,Float32Array)}),t}var Qi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Sd(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Sd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Sd(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Xo=class{constructor(e,t,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pf=new Xo,sn=class{constructor(e){this.manager=e!==void 0?e:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};sn.DEFAULT_MATERIAL_NAME="__DEFAULT";var _n={},Yc=class extends Error{constructor(e,t){super(e),this.response=t}},ur=class extends sn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Qi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(_n[e]!==void 0){_n[e].push({onLoad:t,onProgress:i,onError:n});return}_n[e]=[],_n[e].push({onLoad:t,onProgress:i,onError:n});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=_n[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){w();function w(){u.read().then(({done:E,value:v})=>{if(E)p.close();else{_+=v.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let M=0,A=h.length;M<A;M++){let y=h[M];y.onProgress&&y.onProgress(b)}p.enqueue(v),w()}},E=>{p.error(E)})}}});return new Response(m)}else throw new Yc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Qi.add(`file:${e}`,c);let h=_n[e];delete _n[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=_n[e];if(h===void 0)throw this.manager.itemError(e),c;delete _n[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qs=new WeakMap,$o=class extends sn{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Qi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=qs.get(a);u===void 0&&(u=[],qs.set(a,u)),u.push({onLoad:t,onError:n})}return a}let o=er("img");function l(){h(),t&&t(this);let u=qs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}qs.delete(this),r.manager.itemEnd(e)}function c(u){h(),n&&n(u),Qi.remove(`image:${e}`);let d=qs.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}qs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Qi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var vs=class extends sn{constructor(e){super(e)}load(e,t,i,n){let r=new Xt,a=new $o(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,n),r}},bs=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ha=class extends bs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zc=new oe,Md=new L,wd=new L,dr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Md.setFromMatrixPosition(e.matrixWorld),t.position.copy(Md),wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(zc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;e.coordinateSystem===Qs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vo=new L,bo=new Mi,ji=new L,ua=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vo,bo,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,bo,ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(vo,bo,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,bo,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vn=new L,Td=new Re,Ed=new Re,Pt=class extends ua{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,Td,Ed),t.subVectors(Ed,Td)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vr*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zc=class extends dr{constructor(){super(new Pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=ps*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||n!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=n,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},da=class extends bs{constructor(e,t,i=0,n=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Zc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Jc=class extends dr{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0}},Tn=class extends bs{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Jc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rn=class extends ua{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jc=class extends dr{constructor(){super(new rn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new jc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var En=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Gc=new WeakMap,fa=class extends sn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Qi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Gc.has(a)===!0?(n&&n(Gc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Qi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){n&&n(c),Gc.set(l,c),Qi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Qi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ks=-90,Ys=1,qo=class extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Pt(Ks,Ys,e,t);n.layers=this.layers,this.add(n);let r=new Pt(Ks,Ys,e,t);r.layers=this.layers,this.add(r);let a=new Pt(Ks,Ys,e,t);a.layers=this.layers,this.add(a);let o=new Pt(Ks,Ys,e,t);o.layers=this.layers,this.add(o);let l=new Pt(Ks,Ys,e,t);l.layers=this.layers,this.add(l);let c=new Pt(Ks,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===zi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ko=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ms=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Em.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Em(){this._document.hidden===!1&&this.reset()}var vh="\\[\\]\\.:\\/",Am=new RegExp("["+vh+"]","g"),bh="[^"+vh+"]",Rm="[^"+vh.replace("\\.","")+"]",Cm=/((?:WC+[\/:])*)/.source.replace("WC",bh),Im=/(WCOD+)?/.source.replace("WCOD",Rm),Pm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),Lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),km=new RegExp("^"+Cm+Im+Pm+Lm+"$"),Nm=["material","materials","bones","map"],Qc=class{constructor(e,t,i){let n=i||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ft=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Am,"")}static parseTrackName(e){let t=km.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Nm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=Qc;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qy=new Float32Array(1);var eh=class s{static{s.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};function Sh(s,e,t,i){let n=Dm(i);switch(t){case dh:return s*e;case tl:return s*e/n.components*n.byteLength;case il:return s*e/n.components*n.byteLength;case Jn:return s*e*2/n.components*n.byteLength;case nl:return s*e*2/n.components*n.byteLength;case fh:return s*e*3/n.components*n.byteLength;case Ai:return s*e*4/n.components*n.byteLength;case sl:return s*e*4/n.components*n.byteLength;case Sa:case Ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wa:case Ta:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case al:case ll:return Math.max(s,16)*Math.max(e,8)/4;case rl:case ol:return Math.max(s,8)*Math.max(e,8)/2;case cl:case hl:case dl:case fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ul:case Ea:case pl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case yl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case bl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Al:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Cl:case Il:case Pl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ll:case kl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Aa:case Nl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dm(s){switch(s){case yi:case lh:return{byteLength:1,components:1};case gr:case ch:case Jt:return{byteLength:2,components:1};case Qo:case el:return{byteLength:2,components:4};case $i:case jo:case Ei:return{byteLength:4,components:1};case hh:case uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Bf(){let s=null,e=!1,t=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Om(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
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
#endif`,Xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$m=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jm=`#ifdef USE_IRIDESCENCE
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
#endif`,jm=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,og=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,lg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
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
}`,Eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Ig=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Bg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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

		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );

		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );

		irradiance *= sheenEnergyComp;

	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Og=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hg=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kg=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`#ifdef USE_MORPHTARGETS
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
#endif`,t0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,n0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o0=`#ifdef USE_NORMALMAP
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
#endif`,l0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER

		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {

	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,p0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif

				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,S0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,M0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,w0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,R0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`#include <common>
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
}`,X0=`#if DEPTH_PACKING == 3200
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
}`,$0=`#define DISTANCE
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
}`,q0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`uniform float scale;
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
}`,J0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,Q0=`uniform vec3 diffuse;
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
}`,e_=`#define LAMBERT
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
}`,t_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,i_=`#define MATCAP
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
}`,n_=`#define MATCAP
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
}`,s_=`#define NORMAL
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
}`,r_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,a_=`#define PHONG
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
}`,o_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,l_=`#define STANDARD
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
}`,c_=`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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

		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;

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
}`,h_=`#define TOON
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
}`,u_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,d_=`uniform float size;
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
}`,f_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,g_=`uniform float rotation;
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
}`,__=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Um,alphahash_pars_fragment:Fm,alphamap_fragment:Hm,alphamap_pars_fragment:zm,alphatest_fragment:Gm,alphatest_pars_fragment:Vm,aomap_fragment:Wm,aomap_pars_fragment:Xm,batching_pars_vertex:$m,batching_vertex:qm,begin_vertex:Km,beginnormal_vertex:Ym,bsdfs:Zm,iridescence_fragment:Jm,bumpmap_pars_fragment:jm,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:tg,clipping_planes_vertex:ig,color_fragment:ng,color_pars_fragment:sg,color_pars_vertex:rg,color_vertex:ag,common:og,cube_uv_reflection_fragment:lg,defaultnormal_vertex:cg,displacementmap_pars_vertex:hg,displacementmap_vertex:ug,emissivemap_fragment:dg,emissivemap_pars_fragment:fg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:_g,envmap_pars_fragment:xg,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Ig,envmap_vertex:vg,fog_vertex:bg,fog_pars_vertex:Sg,fog_fragment:Mg,fog_pars_fragment:wg,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:Eg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Rg,lights_pars_begin:Cg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Lg,lights_phong_fragment:kg,lights_phong_pars_fragment:Ng,lights_physical_fragment:Dg,lights_physical_pars_fragment:Bg,lights_fragment_begin:Og,lights_fragment_maps:Ug,lights_fragment_end:Fg,lightprobes_pars_fragment:Hg,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Wg,map_fragment:Xg,map_pars_fragment:$g,map_particle_fragment:qg,map_particle_pars_fragment:Kg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:Zg,morphinstance_vertex:Jg,morphcolor_vertex:jg,morphnormal_vertex:Qg,morphtarget_pars_vertex:e0,morphtarget_vertex:t0,normal_fragment_begin:i0,normal_fragment_maps:n0,normal_pars_fragment:s0,normal_pars_vertex:r0,normal_vertex:a0,normalmap_pars_fragment:o0,clearcoat_normal_fragment_begin:l0,clearcoat_normal_fragment_maps:c0,clearcoat_pars_fragment:h0,iridescence_pars_fragment:u0,opaque_fragment:d0,packing:f0,premultiplied_alpha_fragment:p0,project_vertex:m0,dithering_fragment:g0,dithering_pars_fragment:_0,roughnessmap_fragment:x0,roughnessmap_pars_fragment:y0,shadowmap_pars_fragment:v0,shadowmap_pars_vertex:b0,shadowmap_vertex:S0,shadowmask_pars_fragment:M0,skinbase_vertex:w0,skinning_pars_vertex:T0,skinning_vertex:E0,skinnormal_vertex:A0,specularmap_fragment:R0,specularmap_pars_fragment:C0,tonemapping_fragment:I0,tonemapping_pars_fragment:P0,transmission_fragment:L0,transmission_pars_fragment:k0,uv_pars_fragment:N0,uv_pars_vertex:D0,uv_vertex:B0,worldpos_vertex:O0,background_vert:U0,background_frag:F0,backgroundCube_vert:H0,backgroundCube_frag:z0,cube_vert:G0,cube_frag:V0,depth_vert:W0,depth_frag:X0,distance_vert:$0,distance_frag:q0,equirect_vert:K0,equirect_frag:Y0,linedashed_vert:Z0,linedashed_frag:J0,meshbasic_vert:j0,meshbasic_frag:Q0,meshlambert_vert:e_,meshlambert_frag:t_,meshmatcap_vert:i_,meshmatcap_frag:n_,meshnormal_vert:s_,meshnormal_frag:r_,meshphong_vert:a_,meshphong_frag:o_,meshphysical_vert:l_,meshphysical_frag:c_,meshtoon_vert:h_,meshtoon_frag:u_,points_vert:d_,points_frag:f_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:__},me={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},ln={basic:{uniforms:si([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:si([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:si([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:si([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:si([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:si([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:si([me.points,me.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:si([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:si([me.common,me.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:si([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:si([me.sprite,me.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:si([me.common,me.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:si([me.lights,me.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};ln.physical={uniforms:si([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Ul={r:0,b:0,g:0},x_=new oe,Of=new Ue;Of.set(-1,0,0,0,1,0,0,0,1);function y_(s,e,t,i,n,r){let a=new Ee(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function f(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){let v=w.backgroundBlurriness>0;E=e.get(E,v)}return E}function g(w){let E=!1,v=f(w);v===null?m(a,o):v&&v.isColor&&(m(v,1),E=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(w,E){let v=f(E);v&&(v.isCubeTexture||v.mapping===ba)?(c===void 0&&(c=new ee(new Se(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:Cs(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x_.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Of),c.material.toneMapped=Ve.getTransfer(v.colorSpace)!==it,(h!==v||u!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ee(new Ti(2,2),new Ot({name:"BackgroundMaterial",uniforms:Cs(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ve.getTransfer(v.colorSpace)!==it,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,E){w.getRGB(Ul,yh(s)),t.buffers.color.setClear(Ul.r,Ul.g,Ul.b,E,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,E=1){a.set(w),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,m(a,o)},render:g,addToRenderList:_,dispose:p}}function v_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(C,I,U,k,B){let V=!1,X=u(C,k,U,I);r!==X&&(r=X,c(r.object)),V=f(C,k,U,B),V&&g(C,k,U,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(C,I,U,k),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function u(C,I,U,k){let B=k.wireframe===!0,V=i[I.id];V===void 0&&(V={},i[I.id]=V);let X=C.isInstancedMesh===!0?C.id:0,re=V[X];re===void 0&&(re={},V[X]=re);let K=re[U.id];K===void 0&&(K={},re[U.id]=K);let ie=K[B];return ie===void 0&&(ie=d(l()),K[B]=ie),ie}function d(C){let I=[],U=[],k=[];for(let B=0;B<t;B++)I[B]=0,U[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:k,object:C,attributes:{},index:null}}function f(C,I,U,k){let B=r.attributes,V=I.attributes,X=0,re=U.getAttributes();for(let K in re)if(re[K].location>=0){let se=B[K],De=V[K];if(De===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(De=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(De=C.instanceColor)),se===void 0||se.attribute!==De||De&&se.data!==De.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function g(C,I,U,k){let B={},V=I.attributes,X=0,re=U.getAttributes();for(let K in re)if(re[K].location>=0){let se=V[K];se===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(se=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(se=C.instanceColor));let De={};De.attribute=se,se&&se.data&&(De.data=se.data),B[K]=De,X++}r.attributes=B,r.attributesNum=X,r.index=k}function _(){let C=r.newAttributes;for(let I=0,U=C.length;I<U;I++)C[I]=0}function m(C){p(C,0)}function p(C,I){let U=r.newAttributes,k=r.enabledAttributes,B=r.attributeDivisors;U[C]=1,k[C]===0&&(s.enableVertexAttribArray(C),k[C]=1),B[C]!==I&&(s.vertexAttribDivisor(C,I),B[C]=I)}function w(){let C=r.newAttributes,I=r.enabledAttributes;for(let U=0,k=I.length;U<k;U++)I[U]!==C[U]&&(s.disableVertexAttribArray(U),I[U]=0)}function E(C,I,U,k,B,V,X){X===!0?s.vertexAttribIPointer(C,I,U,B,V):s.vertexAttribPointer(C,I,U,k,B,V)}function v(C,I,U,k){_();let B=k.attributes,V=U.getAttributes(),X=I.defaultAttributeValues;for(let re in V){let K=V[re];if(K.location>=0){let ie=B[re];if(ie===void 0&&(re==="instanceMatrix"&&C.instanceMatrix&&(ie=C.instanceMatrix),re==="instanceColor"&&C.instanceColor&&(ie=C.instanceColor)),ie!==void 0){let se=ie.normalized,De=ie.itemSize,ke=e.get(ie);if(ke===void 0)continue;let mt=ke.buffer,Qe=ke.type,st=ke.bytesPerElement,Y=Qe===s.INT||Qe===s.UNSIGNED_INT||ie.gpuType===jo;if(ie.isInterleavedBufferAttribute){let te=ie.data,Me=te.stride,Fe=ie.offset;if(te.isInstancedInterleavedBuffer){for(let ve=0;ve<K.locationSize;ve++)p(K.location+ve,te.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ve=0;ve<K.locationSize;ve++)m(K.location+ve);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let ve=0;ve<K.locationSize;ve++)E(K.location+ve,De/K.locationSize,Qe,se,Me*st,(Fe+De/K.locationSize*ve)*st,Y)}else{if(ie.isInstancedBufferAttribute){for(let te=0;te<K.locationSize;te++)p(K.location+te,ie.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let te=0;te<K.locationSize;te++)m(K.location+te);s.bindBuffer(s.ARRAY_BUFFER,mt);for(let te=0;te<K.locationSize;te++)E(K.location+te,De/K.locationSize,Qe,se,De*st,De/K.locationSize*te*st,Y)}}else if(X!==void 0){let se=X[re];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(K.location,se);break;case 3:s.vertexAttrib3fv(K.location,se);break;case 4:s.vertexAttrib4fv(K.location,se);break;default:s.vertexAttrib1fv(K.location,se)}}}}w()}function b(){T();for(let C in i){let I=i[C];for(let U in I){let k=I[U];for(let B in k){let V=k[B];for(let X in V)h(V[X].object),delete V[X];delete k[B]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;let I=i[C.id];for(let U in I){let k=I[U];for(let B in k){let V=k[B];for(let X in V)h(V[X].object),delete V[X];delete k[B]}}delete i[C.id]}function A(C){for(let I in i){let U=i[I];for(let k in U){let B=U[k];if(B[C.id]===void 0)continue;let V=B[C.id];for(let X in V)h(V[X].object),delete V[X];delete B[C.id]}}}function y(C){for(let I in i){let U=i[I],k=C.isInstancedMesh===!0?C.id:0,B=U[k];if(B!==void 0){for(let V in B){let X=B[V];for(let re in X)h(X[re].object),delete X[re];delete B[V]}delete U[k],Object.keys(U).length===0&&delete i[I]}}}function T(){P(),a=!0,r!==n&&(r=n,c(r.object))}function P(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:T,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function b_(s,e,t){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function S_(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(A){return!(A!==Ai&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let y=A===Jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==yi&&A!==Ei&&!y&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:v,maxSamples:b,samples:M}}function M_(s){let e=this,t=null,i=0,n=!1,r=!1,a=new Fi,o=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,E=w*4,v=p.clippingState||null;l.value=v,v=h(g,d,E,f);for(let b=0;b!==E;++b)v[b]=t[b];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,v=f;E!==_;++E,v+=4)a.copy(u[E]).applyMatrix4(w,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var vr=4,w_=6,T_=20,E_=256,Ca=new rn,mf=new Ee,Mh=null,wh=0,Th=0,Eh=!1,A_=new L,Is=new L,Hl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){let{size:a=256,position:o=A_}=r;Mh=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,n,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Mh,wh,Th),this._renderer.xr.enabled=Eh,e.scissorTest=!1,yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yn||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mh=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:Jt,format:Ai,colorSpace:oi,depthBuffer:!1},n=gf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gf(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=R_(r)),this._blurMaterial=I_(r,e,t),this._ggxMaterial=C_(r,e,t)}return n}_compileMaterial(e){let t=new ee(new Tt,e);this._renderer.compile(t,Ca)}_sceneToCubeUV(e,t,i,n,r){let l=new Pt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(mf),u.toneMapping=Wi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ee(new Se,new li({name:"PMREM.Background",side:ci,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,w=e.background;w?w.isColor&&(m.color.copy(w),e.background=null,p=!0):(m.color.copy(mf),p=!0);for(let E=0;E<6;E++){let v=E%3;v===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[E],r.y,r.z)):v===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[E]));let b=this._cubeSize;yr(n,v*b,E>2?b:0,b,b),u.setRenderTarget(n),p&&u.render(_,l),u.render(e,l)}u.toneMapping=f,u.autoClear=d,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Yn||e.mapping===As;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_f());let r=n?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;yr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Ca)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodMeshes.length;for(let r=1;r<n;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let n=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=c*1.25,f=u*d,{_lodMax:g}=this,_=this._sizeLods[i],m=3*_*(i>g-vr?i-g+vr:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,yr(r,m,p,3*_,2*_),n.setRenderTarget(r),n.render(o,Ca),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,yr(e,m,p,3*_,2*_),n.setRenderTarget(e),n.render(o,Ca)}_blur(e,t,i,n){let r=this._pingPongRenderTarget,a=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,n,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[n];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[n],u=3*h*(n>this._lodMax-vr?n-this._lodMax+vr:0),d=4*(this._cubeSize-h);yr(t,u,d,3*h,2*h),a.setRenderTarget(t),a.render(l,Ca)}};function R_(s){let e=[],t=[],i=s,n=s-vr+1+w_;for(let r=0;r<n;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,f=3,g=new Float32Array(f*d*u),_=new Float32Array(f*d*u);for(let p=0;p<u;p++){let w=p%3*2/3-1,E=p>2?0:-1,v=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];g.set(v,f*d*p);for(let b=0;b<d;b++){let M=h[b*2]*2-1,A=h[b*2+1]*2-1;p===0?Is.set(1,A,M):p===1?Is.set(-M,1,-A):p===2?Is.set(-M,A,1):p===3?Is.set(-1,A,-M):p===4?Is.set(-M,-1,A):Is.set(M,A,-1),Is.toArray(_,(p*d+b)*f)}}let m=new Tt;m.setAttribute("position",new Nt(g,f)),m.setAttribute("outputDirection",new Nt(_,f)),t.push(new ee(m,null)),i>vr&&i--}return{lodMeshes:t,sizeLods:e}}function gf(s,e,t){let i=new Gt(s,e,t);return i.texture.mapping=ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yr(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function C_(s,e,t){return new Ot({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:E_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Gl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function I_(s,e,t){return new Ot({name:"SphericalGaussianBlur",defines:{SAMPLES:T_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Gl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function _f(){return new Ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function xf(){return new Ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Gl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var zl=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new sa(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Se(5,5,5),r=new Ot({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ci,blending:Li});r.uniforms.tEquirect.value=t;let a=new ee(n,r),o=t.minFilter;return t.minFilter===Xi&&(t.minFilter=Bt),new qo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}};function P_(s){let e=new WeakMap,t=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Yo||f===Zo)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new zl(g.height);return _.fromEquirectangularTexture(s,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let f=d.mapping,g=f===Yo||f===Zo,_=f===Yn||f===As;if(g||_){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Hl(s)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let w=d.image;return g&&w&&w.height>0||_&&w&&l(w)?(i===null&&(i=new Hl(s)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Yo?d.mapping=Yn:f===Zo&&(d.mapping=As),d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function L_(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&us("WebGLRenderer: "+i+" extension not supported."),n}}}function k_(s,e,t,i){let n={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete n[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(g===void 0)return;if(f!==null){let w=f.array;_=f.version;for(let E=0,v=w.length;E<v;E+=3){let b=w[E+0],M=w[E+1],A=w[E+2];d.push(b,M,M,A,A,b)}}else{let w=g.array;_=g.version;for(let E=0,v=w.length/3-1;E<v;E+=3){let b=E+0,M=E+1,A=E+2;d.push(b,M,M,A,A,b)}}let m=new(g.count>=65535?jr:Jr)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function N_(s,e,t){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function D_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function B_(s,e,t){let i=new WeakMap,n=new ht;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let T=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let v=o.attributes.position.count*E,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*b*4*u),A=new qr(M,v,b,u);A.type=Ei,A.needsUpdate=!0;let y=E*4;for(let P=0;P<u;P++){let C=m[P],I=p[P],U=w[P],k=v*b*4*P;for(let B=0;B<C.count;B++){let V=B*y;f===!0&&(n.fromBufferAttribute(C,B),M[k+V+0]=n.x,M[k+V+1]=n.y,M[k+V+2]=n.z,M[k+V+3]=0),g===!0&&(n.fromBufferAttribute(I,B),M[k+V+4]=n.x,M[k+V+5]=n.y,M[k+V+6]=n.z,M[k+V+7]=0),_===!0&&(n.fromBufferAttribute(U,B),M[k+V+8]=n.x,M[k+V+9]=n.y,M[k+V+10]=n.z,M[k+V+11]=U.itemSize===4?n.w:1)}}d={count:u,texture:A,size:new Re(v,b)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function O_(s,e,t,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var U_={[ma]:"LINEAR_TONE_MAPPING",[ga]:"REINHARD_TONE_MAPPING",[_a]:"CINEON_TONE_MAPPING",[Es]:"ACES_FILMIC_TONE_MAPPING",[ya]:"AGX_TONE_MAPPING",[va]:"NEUTRAL_TONE_MAPPING",[xa]:"CUSTOM_TONE_MAPPING"};function F_(s,e,t,i,n,r){let a=new Gt(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Tt;c.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ot([0,2,0,0,2,0],2));let h=new hr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ee(c,h),d=new rn(-1,1,1,-1,0,1),f=null,g=null,_=!1,m,p=null,w=[],E=!1;this.setSize=function(v,b){a.setSize(v,b),o!==null&&o.setSize(v,b),l!==null&&l.setSize(v,b);for(let M=0;M<w.length;M++){let A=w[M];A.setSize&&A.setSize(v,b)}},this.setEffects=function(v){w=v,E=w.length>0&&w[0].isRenderPass===!0;let b=a.width,M=a.height;w.length>0&&o===null&&(o=new Gt(b,M,{type:Jt,depthBuffer:!1,stencilBuffer:!1}),l=new Gt(b,M,{type:Jt,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<w.length;A++){let y=w[A];y.setSize&&y.setSize(b,M)}},this.begin=function(v,b){if(_||v.toneMapping===Wi&&w.length===0)return!1;if(p=b,b!==null){let M=b.width,A=b.height;(a.width!==M||a.height!==A)&&this.setSize(M,A)}return E===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=Wi,!0},this.hasRenderPass=function(){return E},this.end=function(v,b){v.toneMapping=m,_=!0;let M=a,A=o;for(let y=0;y<w.length;y++){let T=w[y];T.enabled!==!1&&(T.render(v,A,M,b),T.needsSwap!==!1&&(M=A,A=A===o?l:o))}if(f!==v.outputColorSpace||g!==v.toneMapping){f=v.outputColorSpace,g=v.toneMapping,h.defines={},Ve.getTransfer(f)===it&&(h.defines.SRGB_TRANSFER="");let y=U_[g];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,v.setRenderTarget(p),v.render(u,d),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Uf=new Xt,Ch=new qn(1,1),Ff=new qr,Hf=new No,zf=new sa,yf=[],vf=[],bf=new Float32Array(16),Sf=new Float32Array(9),Mf=new Float32Array(4);function Sr(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=yf[n];if(r===void 0&&(r=new Float32Array(n),yf[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function $t(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function qt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Vl(s,e){let t=vf[e];t===void 0&&(t=new Int32Array(e),vf[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function H_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function z_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2fv(this.addr,e),qt(t,e)}}function G_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;s.uniform3fv(this.addr,e),qt(t,e)}}function V_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4fv(this.addr,e),qt(t,e)}}function W_(s,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if($t(t,i))return;Mf.set(i),s.uniformMatrix2fv(this.addr,!1,Mf),qt(t,i)}}function X_(s,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if($t(t,i))return;Sf.set(i),s.uniformMatrix3fv(this.addr,!1,Sf),qt(t,i)}}function $_(s,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if($t(t,i))return;bf.set(i),s.uniformMatrix4fv(this.addr,!1,bf),qt(t,i)}}function q_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function K_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2iv(this.addr,e),qt(t,e)}}function Y_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3iv(this.addr,e),qt(t,e)}}function Z_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4iv(this.addr,e),qt(t,e)}}function J_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function j_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2uiv(this.addr,e),qt(t,e)}}function Q_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3uiv(this.addr,e),qt(t,e)}}function ex(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4uiv(this.addr,e),qt(t,e)}}function tx(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Ch.compareFunction=t.isReversedDepthBuffer()?Ol:Bl,r=Ch):r=Uf,t.setTexture2D(e||r,n)}function ix(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Hf,n)}function nx(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||zf,n)}function sx(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Ff,n)}function rx(s){switch(s){case 5126:return H_;case 35664:return z_;case 35665:return G_;case 35666:return V_;case 35674:return W_;case 35675:return X_;case 35676:return $_;case 5124:case 35670:return q_;case 35667:case 35671:return K_;case 35668:case 35672:return Y_;case 35669:case 35673:return Z_;case 5125:return J_;case 36294:return j_;case 36295:return Q_;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return sx}}function ax(s,e){s.uniform1fv(this.addr,e)}function ox(s,e){let t=Sr(e,this.size,2);s.uniform2fv(this.addr,t)}function lx(s,e){let t=Sr(e,this.size,3);s.uniform3fv(this.addr,t)}function cx(s,e){let t=Sr(e,this.size,4);s.uniform4fv(this.addr,t)}function hx(s,e){let t=Sr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ux(s,e){let t=Sr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function dx(s,e){let t=Sr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function fx(s,e){s.uniform1iv(this.addr,e)}function px(s,e){s.uniform2iv(this.addr,e)}function mx(s,e){s.uniform3iv(this.addr,e)}function gx(s,e){s.uniform4iv(this.addr,e)}function _x(s,e){s.uniform1uiv(this.addr,e)}function xx(s,e){s.uniform2uiv(this.addr,e)}function yx(s,e){s.uniform3uiv(this.addr,e)}function vx(s,e){s.uniform4uiv(this.addr,e)}function bx(s,e,t){let i=this.cache,n=e.length,r=Vl(t,n);$t(i,r)||(s.uniform1iv(this.addr,r),qt(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ch:a=Uf;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,r[o])}function Sx(s,e,t){let i=this.cache,n=e.length,r=Vl(t,n);$t(i,r)||(s.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Hf,r[a])}function Mx(s,e,t){let i=this.cache,n=e.length,r=Vl(t,n);$t(i,r)||(s.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||zf,r[a])}function wx(s,e,t){let i=this.cache,n=e.length,r=Vl(t,n);$t(i,r)||(s.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Ff,r[a])}function Tx(s){switch(s){case 5126:return ax;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return _x;case 36294:return xx;case 36295:return yx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return wx}}var Ih=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rx(t.type)}},Ph=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tx(t.type)}},Lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},Ah=/(\w+)(\])?(\[|\.)?/g;function wf(s,e){s.seq.push(e),s.map[e.id]=e}function Ex(s,e,t){let i=s.name,n=i.length;for(Ah.lastIndex=0;;){let r=Ah.exec(i),a=Ah.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){wf(t,c===void 0?new Ih(o,s,e):new Ph(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Lh(o),wf(t,u)),t=u}}}var br=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ex(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Tf(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var Ax=37297,Rx=0;function Cx(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Ef=new Ue;function Ix(s){Ve._getMatrix(Ef,Ve.workingColorSpace,s);let e=`mat3( ${Ef.elements.map(t=>t.toFixed(4))} )`;switch(Ve.getTransfer(s)){case Xr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Af(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Cx(s.getShaderSource(e),o)}else return r}function Px(s,e){let t=Ix(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Lx={[ma]:"Linear",[ga]:"Reinhard",[_a]:"Cineon",[Es]:"ACESFilmic",[ya]:"AgX",[va]:"Neutral",[xa]:"Custom"};function kx(s,e){let t=Lx[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fl=new L;function Nx(){Ve.getLuminanceCoefficients(Fl);let s=Fl.x.toFixed(4),e=Fl.y.toFixed(4),t=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function Bx(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ox(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Pa(s){return s!==""}function Rf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(s){return s.replace(Ux,Hx)}var Fx=new Map;function Hx(s,e){let t=Xe[e];if(t===void 0){let i=Fx.get(e);if(i!==void 0)t=Xe[i],Ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return kh(t)}var zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(s){return s.replace(zx,Gx)}function Gx(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Pf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Vx={[ws]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function Wx(s){return Vx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xx={[Yn]:"ENVMAP_TYPE_CUBE",[As]:"ENVMAP_TYPE_CUBE",[ba]:"ENVMAP_TYPE_CUBE_UV"};function $x(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Xx[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var qx={[As]:"ENVMAP_MODE_REFRACTION"};function Kx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":qx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yx={[ah]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[Yd]:"ENVMAP_BLENDING_ADD"};function Zx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Yx[s.combine]||"ENVMAP_BLENDING_NONE"}function Jx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function jx(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Wx(t),c=$x(t),h=Kx(t),u=Zx(t),d=Jx(t),f=Dx(t),g=Bx(r),_=n.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pa).join(`
`),p.length>0&&(p+=`
`)):(m=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),p=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Wi?kx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Px("linearToOutputTexel",t.outputColorSpace),Nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),a=kh(a),a=Rf(a,t),a=Cf(a,t),o=kh(o),o=Rf(o,t),o=Cf(o,t),a=If(a),o=If(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=w+m+a,v=w+p+o,b=Tf(n,n.VERTEX_SHADER,E),M=Tf(n,n.FRAGMENT_SHADER,v);n.attachShader(_,b),n.attachShader(_,M),t.index0AttributeName!==void 0?n.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function A(C){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(_)||"",U=n.getShaderInfoLog(b)||"",k=n.getShaderInfoLog(M)||"",B=I.trim(),V=U.trim(),X=k.trim(),re=!0,K=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(re=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,_,b,M);else{let ie=Af(n,b,"vertex"),se=Af(n,M,"fragment");Oe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+ie+`
`+se)}else B!==""?Ie("WebGLProgram: Program Info Log:",B):(V===""||X==="")&&(K=!1);K&&(C.diagnostics={runnable:re,programLog:B,vertexShader:{log:V,prefix:m},fragmentShader:{log:X,prefix:p}})}n.deleteShader(b),n.deleteShader(M),y=new br(n,_),T=Ox(n,_)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(_,Ax)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=M,this}var Qx=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dh(e),t.set(e,i)),i}},Dh=class{constructor(e){this.id=Qx++,this.code=e,this.usedTimes=0}};function ey(s){return s===Jn||s===Ea||s===Aa}function ty(s,e,t,i,n,r){let a=new Kr,o=new Nh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,T,P,C,I,U){let k=C.fog,B=I.geometry,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,re=e.get(y.envMap||V,X),K=re&&re.mapping===ba?re.image.height:null,ie=f[y.type];y.precision!==null&&(d=i.getMaxPrecision(y.precision),d!==y.precision&&Ie("WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let se=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,De=se!==void 0?se.length:0,ke=0;B.morphAttributes.position!==void 0&&(ke=1),B.morphAttributes.normal!==void 0&&(ke=2),B.morphAttributes.color!==void 0&&(ke=3);let mt,Qe,st,Y;if(ie){let _t=ln[ie];mt=_t.vertexShader,Qe=_t.fragmentShader}else{mt=y.vertexShader,Qe=y.fragmentShader;let _t=o.getVertexShaderStage(y),rt=o.getFragmentShaderStage(y);o.update(y,_t,rt),st=_t.id,Y=rt.id}let te=s.getRenderTarget(),Me=s.state.buffers.depth.getReversed(),Fe=I.isInstancedMesh===!0,ve=I.isBatchedMesh===!0,$e=!!y.map,Wt=!!y.matcap,Ye=!!re,tt=!!y.aoMap,gt=!!y.lightMap,je=!!y.bumpMap&&y.wireframe===!1,St=!!y.normalMap,Kt=!!y.displacementMap,mi=!!y.emissiveMap,Rt=!!y.metalnessMap,Ft=!!y.roughnessMap,O=y.anisotropy>0,jt=y.clearcoat>0,lt=y.dispersion>0,R=y.retroreflectivity>0,x=y.iridescence>0,F=y.sheen>0,G=y.transmission>0,q=O&&!!y.anisotropyMap,ae=jt&&!!y.clearcoatMap,ce=jt&&!!y.clearcoatNormalMap,Z=jt&&!!y.clearcoatRoughnessMap,Q=x&&!!y.iridescenceMap,he=x&&!!y.iridescenceThicknessMap,Pe=F&&!!y.sheenColorMap,pe=F&&!!y.sheenRoughnessMap,ue=!!y.specularMap,Le=!!y.specularColorMap,Be=!!y.specularIntensityMap,Ge=G&&!!y.transmissionMap,D=G&&!!y.thicknessMap,de=!!y.gradientMap,j=!!y.alphaMap,fe=y.alphaTest>0,xe=!!y.alphaHash,ne=!!y.extensions,Ne=Wi;y.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ne=s.toneMapping);let Ae={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:mt,fragmentShader:Qe,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:ve,batchingColor:ve&&I._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&I.instanceColor!==null,instancingMorph:Fe&&I.morphTexture!==null,outputColorSpace:te===null?s.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ve.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:$e,matcap:Wt,envMap:Ye,envMapMode:Ye&&re.mapping,envMapCubeUVHeight:K,aoMap:tt,lightMap:gt,bumpMap:je,normalMap:St,displacementMap:Kt,emissiveMap:mi,normalMapObjectSpace:St&&y.normalMapType===Qd,normalMapTangentSpace:St&&y.normalMapType===Dl,packedNormalMap:St&&y.normalMapType===Dl&&ey(y.normalMap.format),metalnessMap:Rt,roughnessMap:Ft,anisotropy:O,anisotropyMap:q,clearcoat:jt,clearcoatMap:ae,clearcoatNormalMap:ce,clearcoatRoughnessMap:Z,dispersion:lt,retroreflection:R,iridescence:x,iridescenceMap:Q,iridescenceThicknessMap:he,sheen:F,sheenColorMap:Pe,sheenRoughnessMap:pe,specularMap:ue,specularColorMap:Le,specularIntensityMap:Be,transmission:G,transmissionMap:Ge,thicknessMap:D,gradientMap:de,opaque:y.transparent===!1&&y.blending===pr&&y.alphaToCoverage===!1,alphaMap:j,alphaTest:fe,alphaHash:xe,combine:y.combine,mapUv:$e&&g(y.map.channel),aoMapUv:tt&&g(y.aoMap.channel),lightMapUv:gt&&g(y.lightMap.channel),bumpMapUv:je&&g(y.bumpMap.channel),normalMapUv:St&&g(y.normalMap.channel),displacementMapUv:Kt&&g(y.displacementMap.channel),emissiveMapUv:mi&&g(y.emissiveMap.channel),metalnessMapUv:Rt&&g(y.metalnessMap.channel),roughnessMapUv:Ft&&g(y.roughnessMap.channel),anisotropyMapUv:q&&g(y.anisotropyMap.channel),clearcoatMapUv:ae&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:ce&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:pe&&g(y.sheenRoughnessMap.channel),specularMapUv:ue&&g(y.specularMap.channel),specularColorMapUv:Le&&g(y.specularColorMap.channel),specularIntensityMapUv:Be&&g(y.specularIntensityMap.channel),transmissionMapUv:Ge&&g(y.transmissionMap.channel),thicknessMapUv:D&&g(y.thicknessMap.channel),alphaMapUv:j&&g(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(St||O),vertexNormals:!!B.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&($e||j),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||B.attributes.normal===void 0&&St===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:ke,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ne,decodeVideoTexture:$e&&y.map.isVideoTexture===!0&&Ve.getTransfer(y.map.colorSpace)===it,decodeVideoTextureEmissive:mi&&y.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(y.emissiveMap.colorSpace)===it,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===hi,flipSided:y.side===ci,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ne&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&y.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function m(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)T.push(P),T.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(p(T,y),w(T,y),T.push(s.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function p(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function w(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function E(y){let T=f[y.type],P;if(T){let C=ln[T];P=Rn.clone(C.uniforms)}else P=y.uniforms;return P}function v(y,T){let P=h.get(T);return P!==void 0?++P.usedTimes:(P=new jx(s,T,y,n),c.push(P),h.set(T,P)),P}function b(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function M(y){o.remove(y)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:E,acquireProgram:v,releaseProgram:b,releaseShaderCache:M,programs:c,dispose:A}}function iy(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function ny(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Lf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function kf(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,m,p){let w=s[e];return w===void 0?(w={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},s[e]=w):(w.id=d.id,w.object=d,w.geometry=f,w.material=g,w.materialVariant=a(d),w.groupOrder=_,w.renderOrder=d.renderOrder,w.z=m,w.group=p),e++,w}function l(d,f,g,_,m,p,w){w.reversedDepth===!0&&(m=-m);let E=o(d,f,g,_,m,p);g.transmission>0?i.push(E):g.transparent===!0?n.push(E):t.push(E)}function c(d,f,g,_,m,p){let w=o(d,f,g,_,m,p);g.transmission>0?i.unshift(w):g.transparent===!0?n.unshift(w):t.unshift(w)}function h(d,f){t.length>1&&t.sort(d||ny),i.length>1&&i.sort(f||Lf),n.length>1&&n.sort(f||Lf)}function u(){for(let d=e,f=s.length;d<f;d++){let g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function sy(){let s=new WeakMap;function e(i,n){let r=s.get(i),a;return r===void 0?(a=new kf,s.set(i,[a])):n>=r.length?(a=new kf,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function ry(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ee};break;case"SpotLight":t={position:new L,direction:new L,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function ay(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var oy=0;function ly(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function cy(s){let e=new ry,t=ay(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let n=new L,r=new oe,a=new oe;function o(c){let h=0,u=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,w=0,E=0,v=0,b=0,M=0,A=0,y=0,T=0,P=0;c.sort(ly);for(let I=0,U=c.length;I<U;I++){let k=c[I],B=k.color,V=k.intensity,X=k.distance,re=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Jn?re=k.shadow.map.texture:re=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=B.r*V,u+=B.g*V,d+=B.b*V;else if(k.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(k.sh.coefficients[K],V);P++}else if(k.isSunLight){let K=e.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ie=k.shadow,se=t.get(k);se.shadowIntensity=ie.intensity,se.shadowBias=ie.bias,se.shadowNormalBias=ie.normalBias,se.shadowRadius=ie.radius,se.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),i.sunShadow[g]=se,i.sunShadowMap[g]=re;let De=ie.getViewportCount();for(let ke=0;ke<De;ke++)i.sunShadowMatrix[_+ke]=ie.getMatrix(ke),i.sunShadowCascade[_+ke]=ie._cascadeData[ke];_+=De,g++}i.sun[f]=K,f++}else if(k.isDirectionalLight){let K=e.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ie=k.shadow,se=t.get(k);se.shadowIntensity=ie.intensity,se.shadowBias=ie.bias,se.shadowNormalBias=ie.normalBias,se.shadowRadius=ie.radius,se.shadowMapSize=ie.mapSize,i.directionalShadow[m]=se,i.directionalShadowMap[m]=re,i.directionalShadowMatrix[m]=k.shadow.matrix,b++}i.directional[m]=K,m++}else if(k.isSpotLight){let K=e.get(k);K.position.setFromMatrixPosition(k.matrixWorld),K.color.copy(B).multiplyScalar(V),K.distance=X,K.coneCos=Math.cos(k.angle),K.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),K.decay=k.decay,i.spot[w]=K;let ie=k.shadow;if(k.map&&(i.spotLightMap[y]=k.map,y++,ie.updateMatrices(k),k.castShadow&&T++),i.spotLightMatrix[w]=ie.matrix,k.castShadow){let se=t.get(k);se.shadowIntensity=ie.intensity,se.shadowBias=ie.bias,se.shadowNormalBias=ie.normalBias,se.shadowRadius=ie.radius,se.shadowMapSize=ie.mapSize,i.spotShadow[w]=se,i.spotShadowMap[w]=re,A++}w++}else if(k.isRectAreaLight){let K=e.get(k);K.color.copy(B).multiplyScalar(V),K.halfWidth.set(k.width*.5,0,0),K.halfHeight.set(0,k.height*.5,0),i.rectArea[E]=K,E++}else if(k.isPointLight){let K=e.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity),K.distance=k.distance,K.decay=k.decay,k.castShadow){let ie=k.shadow,se=t.get(k);se.shadowIntensity=ie.intensity,se.shadowBias=ie.bias,se.shadowNormalBias=ie.normalBias,se.shadowRadius=ie.radius,se.shadowMapSize=ie.mapSize,se.shadowCameraNear=ie.camera.near,se.shadowCameraFar=ie.camera.far,i.pointShadow[p]=se,i.pointShadowMap[p]=re,i.pointShadowMatrix[p]=k.shadow.matrix,M++}i.point[p]=K,p++}else if(k.isHemisphereLight){let K=e.get(k);K.skyColor.copy(k.color).multiplyScalar(V),K.groundColor.copy(k.groundColor).multiplyScalar(V),i.hemi[v]=K,v++}}E>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==w||C.rectAreaLength!==E||C.hemiLength!==v||C.numSunShadows!==g||C.numDirectionalShadows!==b||C.numPointShadows!==M||C.numSpotShadows!==A||C.numSpotMaps!==y||C.numLightProbes!==P)&&(i.sun.length=f,i.directional.length=m,i.spot.length=w,i.rectArea.length=E,i.point.length=p,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=P,C.sunLength=f,C.directionalLength=m,C.pointLength=p,C.spotLength=w,C.rectAreaLength=E,C.hemiLength=v,C.numSunShadows=g,C.numDirectionalShadows=b,C.numPointShadows=M,C.numSpotShadows=A,C.numSpotMaps=y,C.numLightProbes=P,i.version=oy++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let w=0,E=c.length;w<E;w++){let v=c[w];if(v.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(p),d++}else if(v.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Nf(s){let e=new cy(s),t=[],i=[],n=[];function r(d){u.camera=d,t.length=0,i.length=0,n.length=0}function a(d){t.push(d)}function o(d){i.push(d)}function l(d){n.push(d)}function c(){e.setup(t)}function h(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function hy(s){let e=new WeakMap;function t(n,r=0){let a=e.get(n),o;return a===void 0?(o=new Nf(s),e.set(n,[o])):r>=a.length?(o=new Nf(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fy=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],py=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Df=new oe,Ia=new L,Rh=new L;function my(s,e,t){let i=new lr,n=new Re,r=new Re,a=new ht,o=new Uo,l=new Fo,c={},h=t.maxTextureSize,u={[an]:ci,[ci]:an,[hi]:hi},d=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:uy,fragmentShader:dy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ee(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let p=this.type;this.render=function(M,A,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Cd&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let T=s.getRenderTarget(),P=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Li),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=p!==this.type;U&&A.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(B=>B.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,B=M.length;k<B;k++){let V=M[k],X=V.shadow;if(X===void 0){Ie("WebGLShadowMap:",V,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;n.copy(X.mapSize);let re=X.getFrameExtents();n.multiply(re),r.copy(X.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/re.x),n.x=r.x*re.x,X.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/re.y),n.y=r.y*re.y,X.mapSize.y=r.y));let K=s.state.buffers.depth.getReversed();if(X.camera._reversedDepth=K,X.map===null||U===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===fr){if(V.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Gt(n.x,n.y,{format:Jn,type:Jt,minFilter:Bt,magFilter:Bt,generateMipmaps:!1}),X.map.texture.name=V.name+".shadowMap",X.map.depthTexture=new qn(n.x,n.y,Ei),X.map.depthTexture.name=V.name+".shadowMapDepth",X.map.depthTexture.format=en,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Dt,X.map.depthTexture.magFilter=Dt}else V.isPointLight?(X.map=new zl(n.x),X.map.depthTexture=new Oo(n.x,$i)):(X.map=new Gt(n.x,n.y),X.map.depthTexture=new qn(n.x,n.y,$i)),X.map.depthTexture.name=V.name+".shadowMap",X.map.depthTexture.format=en,this.type===ws?(X.map.depthTexture.compareFunction=K?Ol:Bl,X.map.depthTexture.minFilter=Bt,X.map.depthTexture.magFilter=Bt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Dt,X.map.depthTexture.magFilter=Dt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==n.x||X.map.height!==n.y)&&X.map.setSize(n.x,n.y);let ie=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();V.isPointLight!==!0&&X.updateMatrices(V,y);for(let se=0;se<ie;se++){let De=X.getCamera(se);if(V.isPointLight){let ke=X.camera,mt=X.matrix,Qe=V.distance||ke.far;Qe!==ke.far&&(ke.far=Qe,ke.updateProjectionMatrix()),Ia.setFromMatrixPosition(V.matrixWorld),ke.position.copy(Ia),Rh.copy(ke.position),Rh.add(fy[se]),ke.up.copy(py[se]),ke.lookAt(Rh),ke.updateMatrixWorld(),mt.makeTranslation(-Ia.x,-Ia.y,-Ia.z),Df.multiplyMatrices(ke.projectionMatrix,ke.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Df,ke.coordinateSystem,ke.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)s.setRenderTarget(X.map,se),s.clear();else{se===0&&(s.setRenderTarget(X.map),s.clear());let ke=X.getViewport(se);a.set(r.x*ke.x,r.y*ke.y,r.x*ke.z,r.y*ke.w),I.viewport(a)}i=X.getFrustum(se),v(A,y,De,V,this.type)}X.isPointLightShadow!==!0&&this.type===fr&&w(X,y),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(T,P,C)};function w(M,A){let y=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Gt(n.x,n.y,{format:Jn,type:Jt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(A,null,y,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(A,null,y,f,_,null)}function E(M,A,y,T){let P=null,C=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)P=C;else if(P=y.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let I=P.uuid,U=A.uuid,k=c[I];k===void 0&&(k={},c[I]=k);let B=k[U];B===void 0&&(B=P.clone(),k[U]=B,A.addEventListener("dispose",b)),P=B}if(P.visible=A.visible,P.wireframe=A.wireframe,T===fr?P.side=A.shadowSide!==null?A.shadowSide:A.side:P.side=A.shadowSide!==null?A.shadowSide:u[A.side],P.alphaMap=A.alphaMap,P.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,P.map=A.map,P.clipShadows=A.clipShadows,P.clippingPlanes=A.clippingPlanes,P.clipIntersection=A.clipIntersection,P.displacementMap=A.displacementMap,P.displacementScale=A.displacementScale,P.displacementBias=A.displacementBias,P.wireframeLinewidth=A.wireframeLinewidth,P.linewidth=A.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let I=s.properties.get(P);I.light=y}return P}function v(M,A,y,T,P){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===fr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let U=e.update(M),k=M.material;if(Array.isArray(k)){let B=U.groups;for(let V=0,X=B.length;V<X;V++){let re=B[V],K=k[re.materialIndex];if(K&&K.visible){let ie=E(M,K,T,P);M.onBeforeShadow(s,M,A,y,U,ie,re),s.renderBufferDirect(y,null,U,ie,M,re),M.onAfterShadow(s,M,A,y,U,ie,re)}}}else if(k.visible){let B=E(M,k,T,P);M.onBeforeShadow(s,M,A,y,U,B,null),s.renderBufferDirect(y,null,U,B,M,null),M.onAfterShadow(s,M,A,y,U,B,null)}}let I=M.children;for(let U=0,k=I.length;U<k;U++)v(I[U],A,y,T,P)}function b(M){M.target.removeEventListener("dispose",b);for(let y in c){let T=c[y],P=M.target.uuid;P in T&&(T[P].dispose(),delete T[P])}}}function gy(s,e){function t(){let D=!1,de=new ht,j=null,fe=new ht(0,0,0,0);return{setMask:function(xe){j!==xe&&!D&&(s.colorMask(xe,xe,xe,xe),j=xe)},setLocked:function(xe){D=xe},setClear:function(xe,ne,Ne,Ae,_t){_t===!0&&(xe*=Ae,ne*=Ae,Ne*=Ae),de.set(xe,ne,Ne,Ae),fe.equals(de)===!1&&(s.clearColor(xe,ne,Ne,Ae),fe.copy(de))},reset:function(){D=!1,j=null,fe.set(-1,0,0,0)}}}function i(){let D=!1,de=!1,j=null,fe=null,xe=null;return{setReversed:function(ne){if(de!==ne){let Ne=e.get("EXT_clip_control");ne?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),de=ne;let Ae=xe;xe=null,this.setClear(Ae)}},getReversed:function(){return de},setTest:function(ne){ne?te(s.DEPTH_TEST):Me(s.DEPTH_TEST)},setMask:function(ne){j!==ne&&!D&&(s.depthMask(ne),j=ne)},setFunc:function(ne){if(de&&(ne=uf[ne]),fe!==ne){switch(ne){case To:s.depthFunc(s.NEVER);break;case Eo:s.depthFunc(s.ALWAYS);break;case Ao:s.depthFunc(s.LESS);break;case Js:s.depthFunc(s.LEQUAL);break;case Ro:s.depthFunc(s.EQUAL);break;case Co:s.depthFunc(s.GEQUAL);break;case Io:s.depthFunc(s.GREATER);break;case Po:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}fe=ne}},setLocked:function(ne){D=ne},setClear:function(ne){xe!==ne&&(xe=ne,de&&(ne=1-ne),s.clearDepth(ne))},reset:function(){D=!1,j=null,fe=null,xe=null,de=!1}}}function n(){let D=!1,de=null,j=null,fe=null,xe=null,ne=null,Ne=null,Ae=null,_t=null;return{setTest:function(rt){D||(rt?te(s.STENCIL_TEST):Me(s.STENCIL_TEST))},setMask:function(rt){de!==rt&&!D&&(s.stencilMask(rt),de=rt)},setFunc:function(rt,Di,Zi){(j!==rt||fe!==Di||xe!==Zi)&&(s.stencilFunc(rt,Di,Zi),j=rt,fe=Di,xe=Zi)},setOp:function(rt,Di,Zi){(ne!==rt||Ne!==Di||Ae!==Zi)&&(s.stencilOp(rt,Di,Zi),ne=rt,Ne=Di,Ae=Zi)},setLocked:function(rt){D=rt},setClear:function(rt){_t!==rt&&(s.clearStencil(rt),_t=rt)},reset:function(){D=!1,de=null,j=null,fe=null,xe=null,ne=null,Ne=null,Ae=null,_t=null}}}let r=new t,a=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,w=null,E=null,v=null,b=null,M=null,A=null,y=new Ee(0,0,0),T=0,P=!1,C=null,I=null,U=null,k=null,B=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,re=0,K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(K)[1]),X=re>=1):K.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),X=re>=2);let ie=null,se={},De=s.getParameter(s.SCISSOR_BOX),ke=s.getParameter(s.VIEWPORT),mt=new ht().fromArray(De),Qe=new ht().fromArray(ke);function st(D,de,j,fe){let xe=new Uint8Array(4),ne=s.createTexture();s.bindTexture(D,ne),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ne=0;Ne<j;Ne++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,fe,0,s.RGBA,s.UNSIGNED_BYTE,xe):s.texImage2D(de+Ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xe);return ne}let Y={};Y[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(s.DEPTH_TEST),a.setFunc(Js),je(!1),St(th),te(s.CULL_FACE),tt(Li);function te(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Me(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Fe(D,de){return d[D]!==de?(s.bindFramebuffer(D,de),d[D]=de,D===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=de),D===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=de),!0):!1}function ve(D,de){let j=g,fe=!1;if(D){j=f.get(de),j===void 0&&(j=[],f.set(de,j));let xe=D.textures;if(j.length!==xe.length||j[0]!==s.COLOR_ATTACHMENT0){for(let ne=0,Ne=xe.length;ne<Ne;ne++)j[ne]=s.COLOR_ATTACHMENT0+ne;j.length=xe.length,fe=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,fe=!0);fe&&s.drawBuffers(j)}function $e(D){return _!==D?(s.useProgram(D),_=D,!0):!1}let Wt={[Ts]:s.FUNC_ADD,[Pd]:s.FUNC_SUBTRACT,[Ld]:s.FUNC_REVERSE_SUBTRACT};Wt[kd]=s.MIN,Wt[Nd]=s.MAX;let Ye={[Dd]:s.ZERO,[Bd]:s.ONE,[Od]:s.SRC_COLOR,[sh]:s.SRC_ALPHA,[Vd]:s.SRC_ALPHA_SATURATE,[zd]:s.DST_COLOR,[Fd]:s.DST_ALPHA,[Ud]:s.ONE_MINUS_SRC_COLOR,[rh]:s.ONE_MINUS_SRC_ALPHA,[Gd]:s.ONE_MINUS_DST_COLOR,[Hd]:s.ONE_MINUS_DST_ALPHA,[Wd]:s.CONSTANT_COLOR,[Xd]:s.ONE_MINUS_CONSTANT_COLOR,[$d]:s.CONSTANT_ALPHA,[qd]:s.ONE_MINUS_CONSTANT_ALPHA};function tt(D,de,j,fe,xe,ne,Ne,Ae,_t,rt){if(D===Li){m===!0&&(Me(s.BLEND),m=!1);return}if(m===!1&&(te(s.BLEND),m=!0),D!==Id){if(D!==p||rt!==P){if((w!==Ts||b!==Ts)&&(s.blendEquation(s.FUNC_ADD),w=Ts,b=Ts),rt)switch(D){case pr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pa:s.blendFunc(s.ONE,s.ONE);break;case ih:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Oe("WebGLState: Invalid blending: ",D);break}else switch(D){case pr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ih:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",D);break}E=null,v=null,M=null,A=null,y.set(0,0,0),T=0,p=D,P=rt}return}xe=xe||de,ne=ne||j,Ne=Ne||fe,(de!==w||xe!==b)&&(s.blendEquationSeparate(Wt[de],Wt[xe]),w=de,b=xe),(j!==E||fe!==v||ne!==M||Ne!==A)&&(s.blendFuncSeparate(Ye[j],Ye[fe],Ye[ne],Ye[Ne]),E=j,v=fe,M=ne,A=Ne),(Ae.equals(y)===!1||_t!==T)&&(s.blendColor(Ae.r,Ae.g,Ae.b,_t),y.copy(Ae),T=_t),p=D,P=!1}function gt(D,de){D.side===hi?Me(s.CULL_FACE):te(s.CULL_FACE);let j=D.side===ci;de&&(j=!j),je(j),D.blending===pr&&D.transparent===!1?tt(Li):tt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let fe=D.stencilWrite;o.setTest(fe),fe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),mi(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):Me(s.SAMPLE_ALPHA_TO_COVERAGE)}function je(D){C!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),C=D)}function St(D){D!==Ad?(te(s.CULL_FACE),D!==I&&(D===th?s.cullFace(s.BACK):D===Rd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Me(s.CULL_FACE),I=D}function Kt(D){D!==U&&(X&&s.lineWidth(D),U=D)}function mi(D,de,j){D?(te(s.POLYGON_OFFSET_FILL),(k!==de||B!==j)&&(k=de,B=j,a.getReversed()&&(de=-de),s.polygonOffset(de,j))):Me(s.POLYGON_OFFSET_FILL)}function Rt(D){D?te(s.SCISSOR_TEST):Me(s.SCISSOR_TEST)}function Ft(D){D===void 0&&(D=s.TEXTURE0+V-1),ie!==D&&(s.activeTexture(D),ie=D)}function O(D,de,j){j===void 0&&(ie===null?j=s.TEXTURE0+V-1:j=ie);let fe=se[j];fe===void 0&&(fe={type:void 0,texture:void 0},se[j]=fe),(fe.type!==D||fe.texture!==de)&&(ie!==j&&(s.activeTexture(j),ie=j),s.bindTexture(D,de||Y[D]),fe.type=D,fe.texture=de)}function jt(){let D=se[ie];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function lt(){try{s.compressedTexImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function R(){try{s.compressedTexImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function x(){try{s.texSubImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function F(){try{s.texSubImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function G(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function q(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function ae(){try{s.texStorage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function ce(){try{s.texStorage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Z(){try{s.texImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Q(){try{s.texImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function he(D){return u[D]!==void 0?u[D]:s.getParameter(D)}function Pe(D,de){u[D]!==de&&(s.pixelStorei(D,de),u[D]=de)}function pe(D){mt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),mt.copy(D))}function ue(D){Qe.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Qe.copy(D))}function Le(D,de){let j=c.get(de);j===void 0&&(j=new WeakMap,c.set(de,j));let fe=j.get(D);fe===void 0&&(fe=s.getUniformBlockIndex(de,D.name),j.set(D,fe))}function Be(D,de){let fe=c.get(de).get(D);l.get(de)!==fe&&(s.uniformBlockBinding(de,fe,D.__bindingPointIndex),l.set(de,fe))}function Ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},ie=null,se={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,w=null,E=null,v=null,b=null,M=null,A=null,y=new Ee(0,0,0),T=0,P=!1,C=null,I=null,U=null,k=null,B=null,mt.set(0,0,s.canvas.width,s.canvas.height),Qe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:Me,bindFramebuffer:Fe,drawBuffers:ve,useProgram:$e,setBlending:tt,setMaterial:gt,setFlipSided:je,setCullFace:St,setLineWidth:Kt,setPolygonOffset:mi,setScissorTest:Rt,activeTexture:Ft,bindTexture:O,unbindTexture:jt,compressedTexImage2D:lt,compressedTexImage3D:R,texImage2D:Z,texImage3D:Q,pixelStorei:Pe,getParameter:he,updateUBOMapping:Le,uniformBlockBinding:Be,texStorage2D:ae,texStorage3D:ce,texSubImage2D:x,texSubImage3D:F,compressedTexSubImage2D:G,compressedTexSubImage3D:q,scissor:pe,viewport:ue,reset:Ge}}function _y(s,e,t,i,n,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,u=new Set,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,x){return g?new OffscreenCanvas(R,x):er("canvas")}function m(R,x,F){let G=1,q=lt(R);if((q.width>F||q.height>F)&&(G=F/Math.max(q.width,q.height)),G<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ae=Math.floor(G*q.width),ce=Math.floor(G*q.height);d===void 0&&(d=_(ae,ce));let Z=x?_(ae,ce):d;return Z.width=ae,Z.height=ce,Z.getContext("2d").drawImage(R,0,0,ae,ce),Ie("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+ae+"x"+ce+")."),Z}else return"data"in R&&Ie("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),R;return R}function p(R){return R.generateMipmaps}function w(R){s.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(R,x,F,G,q,ae=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ce;G&&(ce=e.get("EXT_texture_norm16"),ce||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===s.RED&&(F===s.FLOAT&&(Z=s.R32F),F===s.HALF_FLOAT&&(Z=s.R16F),F===s.UNSIGNED_BYTE&&(Z=s.R8),F===s.UNSIGNED_SHORT&&ce&&(Z=ce.R16_EXT),F===s.SHORT&&ce&&(Z=ce.R16_SNORM_EXT)),x===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.R8UI),F===s.UNSIGNED_SHORT&&(Z=s.R16UI),F===s.UNSIGNED_INT&&(Z=s.R32UI),F===s.BYTE&&(Z=s.R8I),F===s.SHORT&&(Z=s.R16I),F===s.INT&&(Z=s.R32I)),x===s.RG&&(F===s.FLOAT&&(Z=s.RG32F),F===s.HALF_FLOAT&&(Z=s.RG16F),F===s.UNSIGNED_BYTE&&(Z=s.RG8),F===s.UNSIGNED_SHORT&&ce&&(Z=ce.RG16_EXT),F===s.SHORT&&ce&&(Z=ce.RG16_SNORM_EXT)),x===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.RG8UI),F===s.UNSIGNED_SHORT&&(Z=s.RG16UI),F===s.UNSIGNED_INT&&(Z=s.RG32UI),F===s.BYTE&&(Z=s.RG8I),F===s.SHORT&&(Z=s.RG16I),F===s.INT&&(Z=s.RG32I)),x===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),F===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),F===s.UNSIGNED_INT&&(Z=s.RGB32UI),F===s.BYTE&&(Z=s.RGB8I),F===s.SHORT&&(Z=s.RGB16I),F===s.INT&&(Z=s.RGB32I)),x===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),F===s.UNSIGNED_INT&&(Z=s.RGBA32UI),F===s.BYTE&&(Z=s.RGBA8I),F===s.SHORT&&(Z=s.RGBA16I),F===s.INT&&(Z=s.RGBA32I)),x===s.RGB&&(F===s.UNSIGNED_SHORT&&ce&&(Z=ce.RGB16_EXT),F===s.SHORT&&ce&&(Z=ce.RGB16_SNORM_EXT),F===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),F===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),x===s.RGBA){let Q=ae?Xr:Ve.getTransfer(q);F===s.FLOAT&&(Z=s.RGBA32F),F===s.HALF_FLOAT&&(Z=s.RGBA16F),F===s.UNSIGNED_BYTE&&(Z=Q===it?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT&&ce&&(Z=ce.RGBA16_EXT),F===s.SHORT&&ce&&(Z=ce.RGBA16_SNORM_EXT),F===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function b(R,x){let F;return R?x===null||x===$i||x===_r?F=s.DEPTH24_STENCIL8:x===Ei?F=s.DEPTH32F_STENCIL8:x===gr&&(F=s.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===$i||x===_r?F=s.DEPTH_COMPONENT24:x===Ei?F=s.DEPTH_COMPONENT32F:x===gr&&(F=s.DEPTH_COMPONENT16),F}function M(R,x){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==Dt&&R.minFilter!==Bt?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function A(R){let x=R.target;x.removeEventListener("dispose",A),T(x),x.isVideoTexture&&h.delete(x),x.isHTMLTexture&&u.delete(x)}function y(R){let x=R.target;x.removeEventListener("dispose",y),C(x)}function T(R){let x=i.get(R);if(x.__webglInit===void 0)return;let F=R.source,G=f.get(F);if(G){let q=G[x.__cacheKey];q.usedTimes--,q.usedTimes===0&&P(R),Object.keys(G).length===0&&f.delete(F)}i.remove(R)}function P(R){let x=i.get(R);s.deleteTexture(x.__webglTexture);let F=R.source,G=f.get(F);delete G[x.__cacheKey],a.memory.textures--}function C(R){let x=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(x.__webglFramebuffer[G]))for(let q=0;q<x.__webglFramebuffer[G].length;q++)s.deleteFramebuffer(x.__webglFramebuffer[G][q]);else s.deleteFramebuffer(x.__webglFramebuffer[G]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[G])}else{if(Array.isArray(x.__webglFramebuffer))for(let G=0;G<x.__webglFramebuffer.length;G++)s.deleteFramebuffer(x.__webglFramebuffer[G]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let G=0;G<x.__webglColorRenderbuffer.length;G++)x.__webglColorRenderbuffer[G]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[G]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let F=R.textures;for(let G=0,q=F.length;G<q;G++){let ae=i.get(F[G]);ae.__webglTexture&&(s.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(F[G])}i.remove(R)}let I=0;function U(){I=0}function k(){return I}function B(R){I=R}function V(){let R=I;return R>=n.maxTextures&&Ie("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),I+=1,R}function X(R){let x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function re(R,x){let F=i.get(R);if(R.isVideoTexture&&O(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&F.__version!==R.version){let G=R.image;if(G===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(F,R,x);return}}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+x)}function K(R,x){let F=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){Me(F,R,x);return}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+x)}function ie(R,x){let F=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){Me(F,R,x);return}t.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+x)}function se(R,x){let F=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&F.__version!==R.version){Fe(F,R,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+x)}let De={[Vi]:s.REPEAT,[Pi]:s.CLAMP_TO_EDGE,[js]:s.MIRRORED_REPEAT},ke={[Dt]:s.NEAREST,[Jo]:s.NEAREST_MIPMAP_NEAREST,[Rs]:s.NEAREST_MIPMAP_LINEAR,[Bt]:s.LINEAR,[mr]:s.LINEAR_MIPMAP_NEAREST,[Xi]:s.LINEAR_MIPMAP_LINEAR},mt={[tf]:s.NEVER,[of]:s.ALWAYS,[nf]:s.LESS,[Bl]:s.LEQUAL,[sf]:s.EQUAL,[Ol]:s.GEQUAL,[rf]:s.GREATER,[af]:s.NOTEQUAL};function Qe(R,x){if(x.type===Ei&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Bt||x.magFilter===mr||x.magFilter===Rs||x.magFilter===Xi||x.minFilter===Bt||x.minFilter===mr||x.minFilter===Rs||x.minFilter===Xi)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,De[x.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,De[x.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,De[x.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ke[x.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ke[x.minFilter]),x.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,mt[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Dt||x.minFilter!==Rs&&x.minFilter!==Xi||x.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,n.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function st(R,x){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",A));let G=x.source,q=f.get(G);q===void 0&&(q={},f.set(G,q));let ae=X(x);if(ae!==R.__cacheKey){q[ae]===void 0&&(q[ae]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),q[ae].usedTimes++;let ce=q[R.__cacheKey];ce!==void 0&&(q[R.__cacheKey].usedTimes--,ce.usedTimes===0&&P(x)),R.__cacheKey=ae,R.__webglTexture=q[ae].texture}return F}function Y(R,x,F){return Math.floor(Math.floor(R/F)/x)}function te(R,x,F,G){let ae=R.updateRanges;if(ae.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,x.width,x.height,F,G,x.data);else{ae.sort((Pe,pe)=>Pe.start-pe.start);let ce=0;for(let Pe=1;Pe<ae.length;Pe++){let pe=ae[ce],ue=ae[Pe],Le=pe.start+pe.count,Be=Y(ue.start,x.width,4),Ge=Y(pe.start,x.width,4);ue.start<=Le+1&&Be===Ge&&Y(ue.start+ue.count-1,x.width,4)===Be?pe.count=Math.max(pe.count,ue.start+ue.count-pe.start):(++ce,ae[ce]=ue)}ae.length=ce+1;let Z=t.getParameter(s.UNPACK_ROW_LENGTH),Q=t.getParameter(s.UNPACK_SKIP_PIXELS),he=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,x.width);for(let Pe=0,pe=ae.length;Pe<pe;Pe++){let ue=ae[Pe],Le=Math.floor(ue.start/4),Be=Math.ceil(ue.count/4),Ge=Le%x.width,D=Math.floor(Le/x.width),de=Be,j=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ge),t.pixelStorei(s.UNPACK_SKIP_ROWS,D),t.texSubImage2D(s.TEXTURE_2D,0,Ge,D,de,j,F,G,x.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Z),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(s.UNPACK_SKIP_ROWS,he)}}function Me(R,x,F){let G=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(G=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(G=s.TEXTURE_3D);let q=st(R,x),ae=x.source;t.bindTexture(G,R.__webglTexture,s.TEXTURE0+F);let ce=i.get(ae);if(ae.version!==ce.__version||q===!0){if(t.activeTexture(s.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let j=Ve.getPrimaries(Ve.workingColorSpace),fe=x.colorSpace===An?null:Ve.getPrimaries(x.colorSpace),xe=x.colorSpace===An||j===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}t.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment);let Q=m(x.image,!1,n.maxTextureSize);Q=jt(x,Q);let he=r.convert(x.format,x.colorSpace),Pe=r.convert(x.type),pe=v(x.internalFormat,he,Pe,x.normalized,x.colorSpace,x.isVideoTexture);Qe(G,x);let ue,Le=x.mipmaps,Be=x.isVideoTexture!==!0,Ge=ce.__version===void 0||q===!0,D=ae.dataReady,de=M(x,Q);if(x.isDepthTexture)pe=b(x.format===Zn,x.type),Ge&&(Be?t.texStorage2D(s.TEXTURE_2D,1,pe,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,pe,Q.width,Q.height,0,he,Pe,null));else if(x.isDataTexture)if(Le.length>0){Be&&Ge&&t.texStorage2D(s.TEXTURE_2D,de,pe,Le[0].width,Le[0].height);for(let j=0,fe=Le.length;j<fe;j++)ue=Le[j],Be?D&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,ue.width,ue.height,he,Pe,ue.data):t.texImage2D(s.TEXTURE_2D,j,pe,ue.width,ue.height,0,he,Pe,ue.data);x.generateMipmaps=!1}else Be?(Ge&&t.texStorage2D(s.TEXTURE_2D,de,pe,Q.width,Q.height),D&&te(x,Q,he,Pe)):t.texImage2D(s.TEXTURE_2D,0,pe,Q.width,Q.height,0,he,Pe,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Be&&Ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,pe,Le[0].width,Le[0].height,Q.depth);for(let j=0,fe=Le.length;j<fe;j++)if(ue=Le[j],x.format!==Ai)if(he!==null)if(Be){if(D)if(x.layerUpdates.size>0){let xe=Sh(ue.width,ue.height,x.format,x.type);for(let ne of x.layerUpdates){let Ne=ue.data.subarray(ne*xe/ue.data.BYTES_PER_ELEMENT,(ne+1)*xe/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,ne,ue.width,ue.height,1,he,Ne)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ue.width,ue.height,Q.depth,he,ue.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,pe,ue.width,ue.height,Q.depth,0,ue.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ue.width,ue.height,Q.depth,he,Pe,ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,j,pe,ue.width,ue.height,Q.depth,0,he,Pe,ue.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Be&&Ge&&t.texStorage2D(s.TEXTURE_2D,de,pe,Le[0].width,Le[0].height);for(let j=0,fe=Le.length;j<fe;j++)ue=Le[j],x.format!==Ai?he!==null?Be?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,ue.width,ue.height,he,ue.data):t.compressedTexImage2D(s.TEXTURE_2D,j,pe,ue.width,ue.height,0,ue.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?D&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,ue.width,ue.height,he,Pe,ue.data):t.texImage2D(s.TEXTURE_2D,j,pe,ue.width,ue.height,0,he,Pe,ue.data)}else if(x.isDataArrayTexture)if(Be){if(Ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,pe,Q.width,Q.height,Q.depth),D)if(x.layerUpdates.size>0){let j=Sh(Q.width,Q.height,x.format,x.type);for(let fe of x.layerUpdates){let xe=Q.data.subarray(fe*j/Q.data.BYTES_PER_ELEMENT,(fe+1)*j/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,fe,Q.width,Q.height,1,he,Pe,xe)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,he,Pe,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,pe,Q.width,Q.height,Q.depth,0,he,Pe,Q.data);else if(x.isData3DTexture)Be?(Ge&&t.texStorage3D(s.TEXTURE_3D,de,pe,Q.width,Q.height,Q.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,he,Pe,Q.data)):t.texImage3D(s.TEXTURE_3D,0,pe,Q.width,Q.height,Q.depth,0,he,Pe,Q.data);else if(x.isFramebufferTexture){if(Ge)if(Be)t.texStorage2D(s.TEXTURE_2D,de,pe,Q.width,Q.height);else{let j=Q.width,fe=Q.height;for(let xe=0;xe<de;xe++)t.texImage2D(s.TEXTURE_2D,xe,pe,j,fe,0,he,Pe,null),j>>=1,fe>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in s){let j=s.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),Q.parentNode!==j){j.appendChild(Q),u.add(x),j.onpaint=fe=>{let xe=fe.changedElements;for(let ne of u)xe.includes(ne.image)&&(ne.needsUpdate=!0)},j.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{let xe=s.RGBA,ne=s.RGBA,Ne=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,xe,ne,Ne,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Be&&Ge){let j=lt(Le[0]);t.texStorage2D(s.TEXTURE_2D,de,pe,j.width,j.height)}for(let j=0,fe=Le.length;j<fe;j++)ue=Le[j],Be?D&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,he,Pe,ue):t.texImage2D(s.TEXTURE_2D,j,pe,he,Pe,ue);x.generateMipmaps=!1}else if(Be){if(Ge){let j=lt(Q);t.texStorage2D(s.TEXTURE_2D,de,pe,j.width,j.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,he,Pe,Q)}else t.texImage2D(s.TEXTURE_2D,0,pe,he,Pe,Q);p(x)&&w(G),ce.__version=ae.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function Fe(R,x,F){if(x.image.length!==6)return;let G=st(R,x),q=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+F);let ae=i.get(q);if(q.version!==ae.__version||G===!0){t.activeTexture(s.TEXTURE0+F);let ce=Ve.getPrimaries(Ve.workingColorSpace),Z=x.colorSpace===An?null:Ve.getPrimaries(x.colorSpace),Q=x.colorSpace===An||ce===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let he=x.isCompressedTexture||x.image[0].isCompressedTexture,Pe=x.image[0]&&x.image[0].isDataTexture,pe=[];for(let ne=0;ne<6;ne++)!he&&!Pe?pe[ne]=m(x.image[ne],!0,n.maxCubemapSize):pe[ne]=Pe?x.image[ne].image:x.image[ne],pe[ne]=jt(x,pe[ne]);let ue=pe[0],Le=r.convert(x.format,x.colorSpace),Be=r.convert(x.type),Ge=v(x.internalFormat,Le,Be,x.normalized,x.colorSpace),D=x.isVideoTexture!==!0,de=ae.__version===void 0||G===!0,j=q.dataReady,fe=M(x,ue);Qe(s.TEXTURE_CUBE_MAP,x);let xe;if(he){D&&de&&t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Ge,ue.width,ue.height);for(let ne=0;ne<6;ne++){xe=pe[ne].mipmaps;for(let Ne=0;Ne<xe.length;Ne++){let Ae=xe[Ne];x.format!==Ai?Le!==null?D?j&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne,0,0,Ae.width,Ae.height,Le,Ae.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne,Ge,Ae.width,Ae.height,0,Ae.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne,0,0,Ae.width,Ae.height,Le,Be,Ae.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne,Ge,Ae.width,Ae.height,0,Le,Be,Ae.data)}}}else{if(xe=x.mipmaps,D&&de){xe.length>0&&fe++;let ne=lt(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Ge,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(Pe){D?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,pe[ne].width,pe[ne].height,Le,Be,pe[ne].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ge,pe[ne].width,pe[ne].height,0,Le,Be,pe[ne].data);for(let Ne=0;Ne<xe.length;Ne++){let _t=xe[Ne].image[ne].image;D?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne+1,0,0,_t.width,_t.height,Le,Be,_t.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne+1,Ge,_t.width,_t.height,0,Le,Be,_t.data)}}else{D?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Le,Be,pe[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ge,Le,Be,pe[ne]);for(let Ne=0;Ne<xe.length;Ne++){let Ae=xe[Ne];D?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne+1,0,0,Le,Be,Ae.image[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne+1,Ge,Le,Be,Ae.image[ne])}}}p(x)&&w(s.TEXTURE_CUBE_MAP),ae.__version=q.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function ve(R,x,F,G,q,ae){let ce=r.convert(F.format,F.colorSpace),Z=r.convert(F.type),Q=v(F.internalFormat,ce,Z,F.normalized,F.colorSpace),he=i.get(x),Pe=i.get(F);if(Pe.__renderTarget=x,!he.__hasExternalTextures){let pe=Math.max(1,x.width>>ae),ue=Math.max(1,x.height>>ae);q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?t.texImage3D(q,ae,Q,pe,ue,x.depth,0,ce,Z,null):t.texImage2D(q,ae,Q,pe,ue,0,ce,Z,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),Ft(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,G,q,Pe.__webglTexture,0,Rt(x)):(q===s.TEXTURE_2D||q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,G,q,Pe.__webglTexture,ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function $e(R,x,F){if(s.bindRenderbuffer(s.RENDERBUFFER,R),x.depthBuffer){let G=x.depthTexture,q=G&&G.isDepthTexture?G.type:null,ae=b(x.stencilBuffer,q),ce=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ft(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt(x),ae,x.width,x.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt(x),ae,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,ae,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,R)}else{let G=x.textures;for(let q=0;q<G.length;q++){let ae=G[q],ce=r.convert(ae.format,ae.colorSpace),Z=r.convert(ae.type),Q=v(ae.internalFormat,ce,Z,ae.normalized,ae.colorSpace);Ft(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt(x),Q,x.width,x.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt(x),Q,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,Q,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Wt(R,x,F){let G=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=i.get(x.depthTexture);if(q.__renderTarget=x,(!q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),G){if(q.__webglInit===void 0&&(q.__webglInit=!0,x.depthTexture.addEventListener("dispose",A)),q.__webglTexture===void 0){q.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Qe(s.TEXTURE_CUBE_MAP,x.depthTexture);let he=r.convert(x.depthTexture.format),Pe=r.convert(x.depthTexture.type),pe;x.depthTexture.format===en?pe=s.DEPTH_COMPONENT24:x.depthTexture.format===Zn&&(pe=s.DEPTH24_STENCIL8);for(let ue=0;ue<6;ue++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,pe,x.width,x.height,0,he,Pe,null)}}else re(x.depthTexture,0);let ae=q.__webglTexture,ce=Rt(x),Z=G?s.TEXTURE_CUBE_MAP_POSITIVE_X+F:s.TEXTURE_2D,Q=x.depthTexture.format===Zn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(x.depthTexture.format===en)Ft(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,Z,ae,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,Q,Z,ae,0);else if(x.depthTexture.format===Zn)Ft(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,Z,ae,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,Q,Z,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(R){let x=i.get(R),F=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){let G=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),G){let q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,G.removeEventListener("dispose",q)};G.addEventListener("dispose",q),x.__depthDisposeCallback=q}x.__boundDepthTexture=G}if(R.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let G=0;G<6;G++)Wt(x.__webglFramebuffer[G],R,G);else{let G=R.texture.mipmaps;G&&G.length>0?Wt(x.__webglFramebuffer[0],R,0):Wt(x.__webglFramebuffer,R,0)}else if(F){x.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[G]),x.__webglDepthbuffer[G]===void 0)x.__webglDepthbuffer[G]=s.createRenderbuffer(),$e(x.__webglDepthbuffer[G],R,!1);else{let q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer[G];s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,ae)}}else{let G=R.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),$e(x.__webglDepthbuffer,R,!1);else{let q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,ae)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function tt(R,x,F){let G=i.get(R);x!==void 0&&ve(G.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Ye(R)}function gt(R){let x=R.texture,F=i.get(R),G=i.get(x);R.addEventListener("dispose",y);let q=R.textures,ae=R.isWebGLCubeRenderTarget===!0,ce=q.length>1;if(ce||(G.__webglTexture===void 0&&(G.__webglTexture=s.createTexture()),G.__version=x.version,a.memory.textures++),ae){F.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[Z]=[];for(let Q=0;Q<x.mipmaps.length;Q++)F.__webglFramebuffer[Z][Q]=s.createFramebuffer()}else F.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)F.__webglFramebuffer[Z]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(ce)for(let Z=0,Q=q.length;Z<Q;Z++){let he=i.get(q[Z]);he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&Ft(R)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Z=0;Z<q.length;Z++){let Q=q[Z];F.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[Z]);let he=r.convert(Q.format,Q.colorSpace),Pe=r.convert(Q.type),pe=v(Q.internalFormat,he,Pe,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),ue=Rt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,pe,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,F.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),$e(F.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ae){t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture),Qe(s.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps&&x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)ve(F.__webglFramebuffer[Z][Q],R,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else ve(F.__webglFramebuffer[Z],R,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);p(x)&&w(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let Z=0,Q=q.length;Z<Q;Z++){let he=q[Z],Pe=i.get(he),pe=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pe=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,Pe.__webglTexture),Qe(pe,he),ve(F.__webglFramebuffer,R,he,s.COLOR_ATTACHMENT0+Z,pe,0),p(he)&&w(pe)}t.unbindTexture()}else{let Z=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Z,G.__webglTexture),Qe(Z,x),x.mipmaps&&x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)ve(F.__webglFramebuffer[Q],R,x,s.COLOR_ATTACHMENT0,Z,Q);else ve(F.__webglFramebuffer,R,x,s.COLOR_ATTACHMENT0,Z,0);p(x)&&w(Z),t.unbindTexture()}R.depthBuffer&&Ye(R)}function je(R){let x=R.textures;for(let F=0,G=x.length;F<G;F++){let q=x[F];if(p(q)){let ae=E(R),ce=i.get(q).__webglTexture;t.bindTexture(ae,ce),w(ae),t.unbindTexture()}}}let St=[],Kt=[];function mi(R){if(R.samples>0){if(Ft(R)===!1){let x=R.textures,F=R.width,G=R.height,q=s.COLOR_BUFFER_BIT,ae=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=i.get(R),Z=x.length>1;if(Z)for(let he=0;he<x.length;he++)t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer);let Q=R.texture.mipmaps;Q&&Q.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let he=0;he<x.length;he++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(q|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ce.__webglColorRenderbuffer[he]);let Pe=i.get(x[he]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Pe,0)}s.blitFramebuffer(0,0,F,G,0,0,F,G,q,s.NEAREST),l===!0&&(St.length=0,Kt.length=0,St.push(s.COLOR_ATTACHMENT0+he),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(St.push(ae),Kt.push(ae),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Kt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let he=0;he<x.length;he++){t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,ce.__webglColorRenderbuffer[he]);let Pe=i.get(x[he]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,Pe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let x=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Rt(R){return Math.min(n.maxSamples,R.samples)}function Ft(R){let x=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function O(R){let x=a.render.frame;h.get(R)!==x&&(h.set(R,x),R.update())}function jt(R,x){let F=R.colorSpace,G=R.format,q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==oi&&F!==An&&(Ve.getTransfer(F)===it?(G!==Ai||q!==yi)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",F)),x}function lt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=U,this.getTextureUnits=k,this.setTextureUnits=B,this.setTexture2D=re,this.setTexture2DArray=K,this.setTexture3D=ie,this.setTextureCube=se,this.rebindTextures=tt,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=mi,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ft,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function xy(s,e){function t(i,n=An){let r,a=Ve.getTransfer(n);if(i===yi)return s.UNSIGNED_BYTE;if(i===Qo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===el)return s.UNSIGNED_SHORT_5_5_5_1;if(i===hh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===uh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===lh)return s.BYTE;if(i===ch)return s.SHORT;if(i===gr)return s.UNSIGNED_SHORT;if(i===jo)return s.INT;if(i===$i)return s.UNSIGNED_INT;if(i===Ei)return s.FLOAT;if(i===Jt)return s.HALF_FLOAT;if(i===dh)return s.ALPHA;if(i===fh)return s.RGB;if(i===Ai)return s.RGBA;if(i===en)return s.DEPTH_COMPONENT;if(i===Zn)return s.DEPTH_STENCIL;if(i===tl)return s.RED;if(i===il)return s.RED_INTEGER;if(i===Jn)return s.RG;if(i===nl)return s.RG_INTEGER;if(i===sl)return s.RGBA_INTEGER;if(i===Sa||i===Ma||i===wa||i===Ta)if(a===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rl||i===al||i===ol||i===ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cl||i===hl||i===ul||i===dl||i===fl||i===Ea||i===pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===cl||i===hl)return a===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ul)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===dl)return r.COMPRESSED_R11_EAC;if(i===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ea)return r.COMPRESSED_RG11_EAC;if(i===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ml||i===gl||i===_l||i===xl||i===yl||i===vl||i===bl||i===Sl||i===Ml||i===wl||i===Tl||i===El||i===Al||i===Rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ml)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_l)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ml)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===El)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Al)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rl)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cl||i===Il||i===Pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Cl)return a===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ll||i===kl||i===Aa||i===Nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(i===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_r?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var yy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vy=`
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

}`,Bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ot({vertexShader:yy,fragmentShader:vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ee(new Ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends tn{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Bh,p={},w=t.getContextAttributes(),E=null,v=null,b=[],M=[],A=new Re,y=null,T=null,P=new Pt;P.viewport=new ht;let C=new Pt;C.viewport=new ht;let I=[P,C],U=new Ko,k=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=b[Y];return te===void 0&&(te=new nr,b[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=b[Y];return te===void 0&&(te=new nr,b[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=b[Y];return te===void 0&&(te=new nr,b[Y]=te),te.getHandSpace()};function V(Y){let te=M.indexOf(Y.inputSource);if(te===-1)return;let Me=b[te];Me!==void 0&&(Me.update(Y.inputSource,Y.frame,c||a),Me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",re);for(let Y=0;Y<b.length;Y++){let te=M[Y];te!==null&&(M[Y]=null,b[Y].disconnect(te))}k=null,B=null,m.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(E),f=null,d=null,u=null,n=null,v=null,st.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(A.width,A.height,!1),T!==null){let Y=T.camera;Y.fov=T.fov,Y.zoom=T.zoom,Y.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(E=e.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",X),n.addEventListener("inputsourceschange",re),w.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Fe=null,ve=null;w.depth&&(ve=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=w.stencil?Zn:en,Fe=w.stencil?_r:$i);let $e={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer($e),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Gt(d.textureWidth,d.textureHeight,{format:Ai,type:yi,depthTexture:new qn(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Me={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,Me),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Gt(f.framebufferWidth,f.framebufferHeight,{format:Ai,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),st.setContext(n),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(Y){for(let te=0;te<Y.removed.length;te++){let Me=Y.removed[te],Fe=M.indexOf(Me);Fe>=0&&(M[Fe]=null,b[Fe].disconnect(Me))}for(let te=0;te<Y.added.length;te++){let Me=Y.added[te],Fe=M.indexOf(Me);if(Fe===-1){for(let $e=0;$e<b.length;$e++)if($e>=M.length){M.push(Me),Fe=$e;break}else if(M[$e]===null){M[$e]=Me,Fe=$e;break}if(Fe===-1)break}let ve=b[Fe];ve&&ve.connect(Me)}}let K=new L,ie=new L;function se(Y,te,Me){K.setFromMatrixPosition(te.matrixWorld),ie.setFromMatrixPosition(Me.matrixWorld);let Fe=K.distanceTo(ie),ve=te.projectionMatrix.elements,$e=Me.projectionMatrix.elements,Wt=ve[14]/(ve[10]-1),Ye=ve[14]/(ve[10]+1),tt=(ve[9]+1)/ve[5],gt=(ve[9]-1)/ve[5],je=(ve[8]-1)/ve[0],St=($e[8]+1)/$e[0],Kt=Wt*je,mi=Wt*St,Rt=Fe/(-je+St),Ft=Rt*-je;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ft),Y.translateZ(Rt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ve[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let O=Wt+Rt,jt=Ye+Rt,lt=Kt-Ft,R=mi+(Fe-Ft),x=tt*Ye/jt*O,F=gt*Ye/jt*O;Y.projectionMatrix.makePerspective(lt,R,x,F,O,jt),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function De(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let te=Y.near,Me=Y.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),U.near=C.near=P.near=te,U.far=C.far=P.far=Me,(k!==U.near||B!==U.far)&&(n.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,B=U.far),U.layers.mask=Y.layers.mask|6,P.layers.mask=U.layers.mask&-5,C.layers.mask=U.layers.mask&-3;let Fe=Y.parent,ve=U.cameras;De(U,Fe);for(let $e=0;$e<ve.length;$e++)De(ve[$e],Fe);ve.length===2?se(U,P,C):U.projectionMatrix.copy(P.projectionMatrix),T===null&&Y.isPerspectiveCamera&&(T={camera:Y,fov:Y.fov,zoom:Y.zoom}),ke(Y,U,Fe)};function ke(Y,te,Me){Me===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(Me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ps*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Y){return p[Y]};let mt=null;function Qe(Y,te){if(h=te.getViewerPose(c||a),g=te,h!==null){let Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Fe=!1;Me.length!==U.cameras.length&&(U.cameras.length=0,Fe=!0);for(let Ye=0;Ye<Me.length;Ye++){let tt=Me[Ye],gt=null;if(f!==null)gt=f.getViewport(tt);else{let St=u.getViewSubImage(d,tt);gt=St.viewport,Ye===0&&(e.setRenderTargetTextures(v,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(v))}let je=I[Ye];je===void 0&&(je=new Pt,je.layers.enable(Ye),je.viewport=new ht,I[Ye]=je),je.matrix.fromArray(tt.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(tt.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(gt.x,gt.y,gt.width,gt.height),Ye===0&&(U.matrix.copy(je.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Fe===!0&&U.cameras.push(je)}let ve=n.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Ye=u.getDepthInformation(Me[0]);Ye&&Ye.isValid&&Ye.texture&&m.init(Ye,n.renderState)}if(ve&&ve.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Ye=0;Ye<Me.length;Ye++){let tt=Me[Ye].camera;if(tt){let gt=p[tt];gt||(gt=new ra,p[tt]=gt);let je=u.getCameraImage(tt);gt.sourceTexture=je}}}}for(let Me=0;Me<b.length;Me++){let Fe=M[Me],ve=b[Me];Fe!==null&&ve!==void 0&&ve.update(Fe,te,c||a)}mt&&mt(Y,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let st=new Bf;st.setAnimationLoop(Qe),this.setAnimationLoop=function(Y){mt=Y},this.dispose=function(){}}},by=new oe,Gf=new Ue;Gf.set(-1,0,0,0,1,0,0,0,1);function Sy(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,yh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,w,E,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ci&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ci&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),E=w.envMap,v=w.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(by.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ci&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function My(s,e,t,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){let M=b.program;i.uniformBlockBinding(v,M)}function c(v,b){let M=n[v.id];M===void 0&&(m(v),M=h(v),n[v.id]=M,v.addEventListener("dispose",w));let A=b.program;i.updateUBOMapping(v,A);let y=e.render.frame;r[v.id]!==y&&(d(v),r[v.id]=y)}function h(v){let b=u();v.__bindingPointIndex=b;let M=s.createBuffer(),A=v.__size,y=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,A,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,M),M}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return Oe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let b=n[v.id],M=v.uniforms,A=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let y=0,T=M.length;y<T;y++){let P=M[y];if(Array.isArray(P))for(let C=0,I=P.length;C<I;C++)f(P[C],y,C,A);else f(P,y,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,b,M,A){if(_(v,b,M,A)===!0){let y=v.__offset,T=v.value;if(Array.isArray(T)){let P=0;for(let C=0;C<T.length;C++){let I=T[C],U=p(I);g(I,v.__data,P),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(P+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,v.__data)}}function g(v,b,M){typeof v=="number"||typeof v=="boolean"?b[0]=v:v.isMatrix3?(b[0]=v.elements[0],b[1]=v.elements[1],b[2]=v.elements[2],b[3]=0,b[4]=v.elements[3],b[5]=v.elements[4],b[6]=v.elements[5],b[7]=0,b[8]=v.elements[6],b[9]=v.elements[7],b[10]=v.elements[8],b[11]=0):ArrayBuffer.isView(v)?b.set(new v.constructor(v.buffer,v.byteOffset,b.length)):v.toArray(b,M)}function _(v,b,M,A){let y=v.value,T=b+"_"+M;if(A[T]===void 0)return typeof y=="number"||typeof y=="boolean"?A[T]=y:ArrayBuffer.isView(y)?A[T]=y.slice():A[T]=y.clone(),!0;{let P=A[T];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return A[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(P.equals(y)===!1)return P.copy(y),!0}}return!1}function m(v){let b=v.uniforms,M=0,A=16;for(let T=0,P=b.length;T<P;T++){let C=Array.isArray(b[T])?b[T]:[b[T]];for(let I=0,U=C.length;I<U;I++){let k=C[I],B=Array.isArray(k.value)?k.value:[k.value];for(let V=0,X=B.length;V<X;V++){let re=B[V],K=p(re),ie=M%A,se=ie%K.boundary,De=ie+se;M+=se,De!==0&&A-De<K.storage&&(M+=A-De),k.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=K.storage}}}let y=M%A;return y>0&&(M+=A-y),v.__size=M,v.__cache={},this}function p(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",v),b}function w(v){let b=v.target;b.removeEventListener("dispose",w);let M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(n[b.id]),delete n[b.id],delete r[b.id]}function E(){for(let v in n)s.deleteBuffer(n[v]);a=[],n={},r={}}return{bind:l,update:c,dispose:E}}var wy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),on=null;function Ty(){return on===null&&(on=new or(wy,16,16,Jn,Jt),on.name="DFG_LUT",on.minFilter=Bt,on.magFilter=Bt,on.wrapS=Pi,on.wrapT=Pi,on.generateMipmaps=!1,on.needsUpdate=!0),on}var La=class{constructor(e={}){let{canvas:t=lf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=yi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,m=new Set([sl,nl,il]),p=new Set([yi,$i,gr,_r,Qo,el]),w=new Uint32Array(4),E=new Int32Array(4),v=new L,b=null,M=null,A=[],y=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,C=!1,I=null,U=null,k=null,B=null;this._outputColorSpace=vt;let V=0,X=0,re=null,K=-1,ie=null,se=new ht,De=new ht,ke=null,mt=new Ee(0),Qe=0,st=t.width,Y=t.height,te=1,Me=null,Fe=null,ve=new ht(0,0,st,Y),$e=new ht(0,0,st,Y),Wt=!1,Ye=new lr,tt=!1,gt=!1,je=new oe,St=new L,Kt=new ht,mi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function Ft(){return re===null?te:1}let O=i;function jt(S,N){return t.getContext(S,N)}let lt,R,x,F,G,q,ae,ce,Z,Q,he,Pe,pe,ue,Le,Be,Ge,D,de,j,fe,xe,ne;try{let S={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",_t,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Di,!1),O===null){let N="webgl2";if(O=jt(N,S),O===null)throw jt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(S){throw t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Di,!1),Oe("WebGLRenderer: "+S.message),S}function Ne(){lt=new L_(O),lt.init(),fe=new xy(O,lt),R=new S_(O,lt,e,fe),x=new gy(O,lt),R.reversedDepthBuffer&&d&&x.buffers.depth.setReversed(!0),U=O.createFramebuffer(),k=O.createFramebuffer(),B=O.createFramebuffer(),F=new D_(O),G=new iy,q=new _y(O,lt,x,G,R,fe,F),ae=new P_(P),ce=new Om(O),xe=new v_(O,ce),Z=new k_(O,ce,F,xe),Q=new O_(O,Z,ce,xe,F),D=new B_(O,R,q),Le=new M_(G),he=new ty(P,ae,lt,R,xe,Le),Pe=new Sy(P,G),pe=new sy,ue=new hy(lt),Ge=new y_(P,ae,x,Q,g,l),Be=new my(P,Q,R),ne=new My(O,F,R,x),de=new b_(O,lt,F),j=new N_(O,lt,F),F.programs=he.programs,P.capabilities=R,P.extensions=lt,P.properties=G,P.renderLists=pe,P.shadowMap=Be,P.state=x,P.info=F}_!==yi&&(T=new F_(_,t.width,t.height,o,n,r));let Ae=new Oh(P,O);this.xr=Ae,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=lt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=lt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(S){S!==void 0&&(te=S,this.setSize(st,Y,!1))},this.getSize=function(S){return S.set(st,Y)},this.setSize=function(S,N,W=!0){if(Ae.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}st=S,Y=N,t.width=Math.floor(S*te),t.height=Math.floor(N*te),W===!0&&(t.style.width=S+"px",t.style.height=N+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(st*te,Y*te).floor()},this.setDrawingBufferSize=function(S,N,W){st=S,Y=N,te=W,t.width=Math.floor(S*W),t.height=Math.floor(N*W),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(_===yi){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(se)},this.getViewport=function(S){return S.copy(ve)},this.setViewport=function(S,N,W,H){S.isVector4?ve.set(S.x,S.y,S.z,S.w):ve.set(S,N,W,H),x.viewport(se.copy(ve).multiplyScalar(te).round())},this.getScissor=function(S){return S.copy($e)},this.setScissor=function(S,N,W,H){S.isVector4?$e.set(S.x,S.y,S.z,S.w):$e.set(S,N,W,H),x.scissor(De.copy($e).multiplyScalar(te).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(S){x.setScissorTest(Wt=S)},this.setOpaqueSort=function(S){Me=S},this.setTransparentSort=function(S){Fe=S},this.getClearColor=function(S){return S.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,W=!0){let H=0;if(S){let z=!1;if(re!==null){let _e=re.texture.format;z=m.has(_e)}if(z){let _e=re.texture.type,be=p.has(_e),ge=Ge.getClearColor(),we=Ge.getClearAlpha(),Ce=ge.r,We=ge.g,Ze=ge.b;be?(w[0]=Ce,w[1]=We,w[2]=Ze,w[3]=we,O.clearBufferuiv(O.COLOR,0,w)):(E[0]=Ce,E[1]=We,E[2]=Ze,E[3]=we,O.clearBufferiv(O.COLOR,0,E))}else H|=O.COLOR_BUFFER_BIT}N&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),I=S},this.dispose=function(){t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Di,!1),Ge.dispose(),pe.dispose(),ue.dispose(),G.dispose(),ae.dispose(),Q.dispose(),xe.dispose(),ne.dispose(),he.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Ru),Ae.removeEventListener("sessionend",Cu),ns.stop()};function _t(S){S.preventDefault(),$r("WebGLRenderer: Context Lost."),C=!0}function rt(){$r("WebGLRenderer: Context Restored."),C=!1;let S=F.autoReset,N=Be.enabled,W=Be.autoUpdate,H=Be.needsUpdate,z=Be.type;Ne(),F.autoReset=S,Be.enabled=N,Be.autoUpdate=W,Be.needsUpdate=H,Be.type=z}function Di(S){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Zi(S){let N=S.target;N.removeEventListener("dispose",Zi),wp(N)}function wp(S){Tp(S),G.remove(S)}function Tp(S){let N=G.get(S).programs;N!==void 0&&(N.forEach(function(W){he.releaseProgram(W)}),S.isShaderMaterial&&he.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,W,H,z,_e){N===null&&(N=mi);let be=z.isMesh&&z.matrixWorld.determinantAffine()<0,ge=Rp(S,N,W,H,z);x.setMaterial(H,be);let we=W.index,Ce=1;if(H.wireframe===!0){if(we=Z.getWireframeAttribute(W),we===void 0)return;Ce=2}let We=W.drawRange,Ze=W.attributes.position,Te=We.start*Ce,at=(We.start+We.count)*Ce;_e!==null&&(Te=Math.max(Te,_e.start*Ce),at=Math.min(at,(_e.start+_e.count)*Ce)),we!==null?(Te=Math.max(Te,0),at=Math.min(at,we.count)):Ze!=null&&(Te=Math.max(Te,0),at=Math.min(at,Ze.count));let Ht=at-Te;if(Ht<0||Ht===1/0)return;xe.setup(z,H,ge,W,we);let yt,dt=de;if(we!==null&&(yt=ce.get(we),dt=j,dt.setIndex(yt)),z.isMesh)H.wireframe===!0?(x.setLineWidth(H.wireframeLinewidth*Ft()),dt.setMode(O.LINES)):dt.setMode(O.TRIANGLES);else if(z.isLine){let Qt=H.linewidth;Qt===void 0&&(Qt=1),x.setLineWidth(Qt*Ft()),z.isLineSegments?dt.setMode(O.LINES):z.isLineLoop?dt.setMode(O.LINE_LOOP):dt.setMode(O.LINE_STRIP)}else z.isPoints?dt.setMode(O.POINTS):z.isSprite&&dt.setMode(O.TRIANGLES);if(z.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))dt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Qt=z._multiDrawStarts,ye=z._multiDrawCounts,ri=z._multiDrawCount,et=we?ce.get(we).bytesPerElement:1,Ci=G.get(H).currentProgram.getUniforms();for(let Ji=0;Ji<ri;Ji++)Ci.setValue(O,"_gl_DrawID",Ji),dt.render(Qt[Ji]/et,ye[Ji])}else if(z.isInstancedMesh)dt.renderInstances(Te,Ht,z.count);else if(W.isInstancedBufferGeometry){let Qt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ye=Math.min(W.instanceCount,Qt);dt.renderInstances(Te,Ht,ye)}else dt.render(Te,Ht)};function Au(S,N,W,H){I!==null&&S.isNodeMaterial&&I.setObject(H,S),tt===!0&&Le.setState(S,W,!1),S.transparent===!0&&S.side===hi&&S.forceSinglePass===!1?(S.side=ci,S.needsUpdate=!0,qa(S,N,H),S.side=an,S.needsUpdate=!0,qa(S,N,H),S.side=hi):qa(S,N,H)}this.compile=function(S,N,W=null){W===null&&(W=S),I!==null&&I.renderStart(S,N,W),M=ue.get(W),M.init(N),y.push(M),W.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(M.pushLight(z),z.castShadow&&M.pushShadow(z))}),S!==W&&S.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(M.pushLight(z),z.castShadow&&M.pushShadow(z))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),gt=this.localClippingEnabled,tt=Le.init(this.clippingPlanes,gt),tt===!0&&Le.setGlobalState(this.clippingPlanes,N),I!==null&&Be.render(M.state.shadowsArray,W,N);let H=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let _e=z.material;if(_e)if(Array.isArray(_e))for(let be=0;be<_e.length;be++){let ge=_e[be];Au(ge,W,N,z),H.add(ge)}else Au(_e,W,N,z),H.add(_e)}),M=y.pop(),I!==null&&I.renderEnd(),H},this.compileAsync=function(S,N,W=null){let H=this.compile(S,N,W);return new Promise(z=>{function _e(){if(H.forEach(function(be){let we=G.get(be).currentProgram;(we===void 0||we.isReady())&&H.delete(be)}),H.size===0){z(S);return}setTimeout(_e,10)}lt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let dc=null;function Ep(S){dc&&dc(S)}function Ru(){ns.stop()}function Cu(){ns.start()}let ns=new Bf;ns.setAnimationLoop(Ep),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(S){dc=S,Ae.setAnimationLoop(S),S===null?ns.stop():ns.start()},Ae.addEventListener("sessionstart",Ru),Ae.addEventListener("sessionend",Cu),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(S,N);let W=Ae.enabled===!0&&Ae.isPresenting===!0,H=T!==null&&(re===null||W)&&T.begin(P,re);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(N),N=Ae.getCamera()),S.isScene===!0&&S.onBeforeRender(P,S,N,re),M=ue.get(S,y.length),M.init(N),M.state.textureUnits=q.getTextureUnits(),y.push(M),je.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Ye.setFromProjectionMatrix(je,zi,N.reversedDepth),gt=this.localClippingEnabled,tt=Le.init(this.clippingPlanes,gt),b=pe.get(S,A.length),b.init(),A.push(b),Ae.enabled===!0&&Ae.isPresenting===!0){let be=P.xr.getDepthSensingMesh();be!==null&&fc(be,N,-1/0,P.sortObjects)}fc(S,N,0,P.sortObjects),b.finish(),I!==null&&I.updateLights(M.state.lightsArray),P.sortObjects===!0&&b.sort(Me,Fe),Rt=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,Rt&&Ge.addToRenderList(b,S),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),tt===!0&&Le.beginShadows();let z=M.state.shadowsArray;if(Be.render(z,S,N),tt===!0&&Le.endShadows(),(H&&T.hasRenderPass())===!1){let be=b.opaque,ge=b.transmissive;if(M.setupLights(),N.isArrayCamera){let we=N.cameras;if(ge.length>0)for(let Ce=0,We=we.length;Ce<We;Ce++){let Ze=we[Ce];Pu(be,ge,S,Ze)}Rt&&Ge.render(S);for(let Ce=0,We=we.length;Ce<We;Ce++){let Ze=we[Ce];Iu(b,S,Ze,Ze.viewport)}}else ge.length>0&&Pu(be,ge,S,N),Rt&&Ge.render(S),Iu(b,S,N)}re!==null&&X===0&&(q.updateMultisampleRenderTarget(re),q.updateRenderTargetMipmap(re)),H&&T.end(P),S.isScene===!0&&S.onAfterRender(P,S,N),xe.resetDefaultState(),K=-1,ie=null,y.pop(),y.length>0?(M=y[y.length-1],q.setTextureUnits(M.state.textureUnits),tt===!0&&Le.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,A.pop(),A.length>0?b=A[A.length-1]:b=null,I!==null&&I.renderEnd()};function fc(S,N,W,H){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLightProbeGrid)M.pushLightProbeGrid(S);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||S.intersectsFrustum(Ye)){H&&Kt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(je);let be=Q.update(S),ge=S.material;ge.visible&&b.push(S,be,ge,W,Kt.z,null,N)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||S.intersectsFrustum(Ye))){let be=Q.update(S),ge=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Kt.copy(S.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Kt.copy(be.boundingSphere.center)),Kt.applyMatrix4(S.matrixWorld).applyMatrix4(je)),Array.isArray(ge)){let we=be.groups;for(let Ce=0,We=we.length;Ce<We;Ce++){let Ze=we[Ce],Te=ge[Ze.materialIndex];Te&&Te.visible&&b.push(S,be,Te,W,Kt.z,Ze,N)}}else ge.visible&&b.push(S,be,ge,W,Kt.z,null,N)}}let _e=S.children;for(let be=0,ge=_e.length;be<ge;be++)fc(_e[be],N,W,H)}function Iu(S,N,W,H){let{opaque:z,transmissive:_e,transparent:be}=S;M.setupLightsView(W),tt===!0&&Le.setGlobalState(P.clippingPlanes,W),H&&x.viewport(se.copy(H)),z.length>0&&$a(z,N,W),_e.length>0&&$a(_e,N,W),be.length>0&&$a(be,N,W),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function Pu(S,N,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let Te=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new Gt(1,1,{generateMipmaps:!0,type:Te?Jt:yi,minFilter:Xi,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ve.workingColorSpace})}let _e=M.state.transmissionRenderTarget[H.id],be=H.viewport||se;_e.setSize(be.z*P.transmissionResolutionScale,be.w*P.transmissionResolutionScale);let ge=P.getRenderTarget(),we=P.getActiveCubeFace(),Ce=P.getActiveMipmapLevel();P.setRenderTarget(_e),P.getClearColor(mt),Qe=P.getClearAlpha(),Qe<1&&P.setClearColor(16777215,.5),P.clear(),Rt&&Ge.render(W);let We=P.toneMapping;P.toneMapping=Wi;let Ze=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),tt===!0&&Le.setGlobalState(P.clippingPlanes,H),$a(S,W,H),q.updateMultisampleRenderTarget(_e),q.updateRenderTargetMipmap(_e),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let at=0,Ht=N.length;at<Ht;at++){let yt=N[at],{object:dt,geometry:Qt,material:ye,group:ri}=yt;if(ye.side===hi&&dt.layers.test(H.layers)){let et=ye.side;ye.side=ci,ye.needsUpdate=!0,Lu(dt,W,H,Qt,ye,ri),ye.side=et,ye.needsUpdate=!0,Te=!0}}Te===!0&&(q.updateMultisampleRenderTarget(_e),q.updateRenderTargetMipmap(_e))}P.setRenderTarget(ge,we,Ce),P.setClearColor(mt,Qe),Ze!==void 0&&(H.viewport=Ze),P.toneMapping=We}function $a(S,N,W){let H=N.isScene===!0?N.overrideMaterial:null;for(let z=0,_e=S.length;z<_e;z++){let be=S[z],{object:ge,geometry:we,group:Ce}=be,We=be.material;We.allowOverride===!0&&H!==null&&(We=H),ge.layers.test(W.layers)&&Lu(ge,N,W,we,We,Ce)}}function Lu(S,N,W,H,z,_e){I!==null&&z.isNodeMaterial&&I.setObject(S,z),S.onBeforeRender(P,N,W,H,z,_e),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(P,N,W,H,S,_e),z.transparent===!0&&z.side===hi&&z.forceSinglePass===!1?(z.side=ci,z.needsUpdate=!0,P.renderBufferDirect(W,N,H,z,S,_e),z.side=an,z.needsUpdate=!0,P.renderBufferDirect(W,N,H,z,S,_e),z.side=hi):P.renderBufferDirect(W,N,H,z,S,_e),S.onAfterRender(P,N,W,H,z,_e)}function qa(S,N,W){N.isScene!==!0&&(N=mi);let H=G.get(S),z=M.state.lights,_e=M.state.shadowsArray,be=z.state.version,ge=he.getParameters(S,z.state,_e,N,W,M.state.lightProbeGridArray),we=he.getProgramCacheKey(ge),Ce=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let We=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=ae.get(S.envMap||H.environment,We),H.envMapRotation=H.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ce===void 0&&(S.addEventListener("dispose",Zi),Ce=new Map,H.programs=Ce);let Ze=Ce.get(we);if(Ze!==void 0){if(H.currentProgram===Ze&&H.lightsStateVersion===be)return Nu(S,ge),Ze}else ge.uniforms=he.getUniforms(S),I!==null&&S.isNodeMaterial&&I.build(S,W,ge),S.onBeforeCompile(ge,P),Ze=he.acquireProgram(ge,we),Ce.set(we,Ze),H.uniforms=ge.uniforms;let Te=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Te.clippingPlanes=Le.uniform),Nu(S,ge),H.needsLights=Ip(S),H.lightsStateVersion=be,H.needsLights&&(Te.ambientLightColor.value=z.state.ambient,Te.lightProbe.value=z.state.probe,Te.sunLights.value=z.state.sun,Te.sunLightShadows.value=z.state.sunShadow,Te.directionalLights.value=z.state.directional,Te.directionalLightShadows.value=z.state.directionalShadow,Te.spotLights.value=z.state.spot,Te.spotLightShadows.value=z.state.spotShadow,Te.rectAreaLights.value=z.state.rectArea,Te.ltc_1.value=z.state.rectAreaLTC1,Te.ltc_2.value=z.state.rectAreaLTC2,Te.pointLights.value=z.state.point,Te.pointLightShadows.value=z.state.pointShadow,Te.hemisphereLights.value=z.state.hemi,Te.sunShadowMatrix.value=z.state.sunShadowMatrix,Te.sunShadowCascade.value=z.state.sunShadowCascade,Te.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Te.spotLightMatrix.value=z.state.spotLightMatrix,Te.spotLightMap.value=z.state.spotLightMap,Te.pointShadowMatrix.value=z.state.pointShadowMatrix),H.lightProbeGrid=M.state.lightProbeGridArray.length>0,H.currentProgram=Ze,H.uniformsList=null,Ze}function ku(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=br.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Nu(S,N){let W=G.get(S);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Ap(S,N){if(S.length===0)return null;if(S.length===1)return S[0].texture!==null?S[0]:null;v.setFromMatrixPosition(N.matrixWorld);for(let W=0,H=S.length;W<H;W++){let z=S[W];if(z.texture!==null&&z.boundingBox.containsPoint(v))return z}return null}function Rp(S,N,W,H,z){N.isScene!==!0&&(N=mi),q.resetTextureUnits();let _e=N.fog,be=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,ge=re===null?P.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ve.workingColorSpace,we=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ce=ae.get(H.envMap||be,we),We=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ze=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Te=!!W.morphAttributes.position,at=!!W.morphAttributes.normal,Ht=!!W.morphAttributes.color,yt=Wi;H.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(yt=P.toneMapping);let dt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Qt=dt!==void 0?dt.length:0,ye=G.get(H),ri=M.state.lights;if(tt===!0&&(gt===!0||S!==ie)){let xt=S===ie&&H.id===K;Le.setState(H,S,xt)}let et=!1;H.version===ye.__version?(ye.needsLights&&ye.lightsStateVersion!==ri.state.version||ye.outputColorSpace!==ge||z.isBatchedMesh&&ye.batching===!1||!z.isBatchedMesh&&ye.batching===!0||z.isBatchedMesh&&ye.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&ye.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&ye.instancing===!1||!z.isInstancedMesh&&ye.instancing===!0||z.isSkinnedMesh&&ye.skinning===!1||!z.isSkinnedMesh&&ye.skinning===!0||z.isInstancedMesh&&ye.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&ye.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&ye.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&ye.instancingMorph===!1&&z.morphTexture!==null||ye.envMap!==Ce||H.fog===!0&&ye.fog!==_e||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==Le.numPlanes||ye.numIntersection!==Le.numIntersection)||ye.vertexAlphas!==We||ye.vertexTangents!==Ze||ye.morphTargets!==Te||ye.morphNormals!==at||ye.morphColors!==Ht||ye.toneMapping!==yt||ye.morphTargetsCount!==Qt||!!ye.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(et=!0):(et=!0,ye.__version=H.version);let Ci=ye.currentProgram;et===!0&&(Ci=qa(H,N,z),I&&H.isNodeMaterial&&I.onUpdateProgram(H,Ci,ye));let Ji=!1,Bn=!1,ks=!1,ut=Ci.getUniforms(),kt=ye.uniforms;if(x.useProgram(Ci.program)&&(Ji=!0,Bn=!0,ks=!0),H.id!==K&&(K=H.id,Bn=!0),ye.needsLights){let xt=Ap(M.state.lightProbeGridArray,z);ye.lightProbeGrid!==xt&&(ye.lightProbeGrid=xt,Bn=!0)}if(Ji||ie!==S){x.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ut.setValue(O,"projectionMatrix",S.projectionMatrix),ut.setValue(O,"viewMatrix",S.matrixWorldInverse);let Un=ut.map.cameraPosition;Un!==void 0&&Un.setValue(O,St.setFromMatrixPosition(S.matrixWorld)),R.logarithmicDepthBuffer&&ut.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ut.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),ie!==S&&(ie=S,Bn=!0,ks=!0)}if(ye.needsLights&&(ri.state.sunShadowMap.length>0&&ut.setValue(O,"sunShadowMap",ri.state.sunShadowMap,q),ri.state.directionalShadowMap.length>0&&ut.setValue(O,"directionalShadowMap",ri.state.directionalShadowMap,q),ri.state.spotShadowMap.length>0&&ut.setValue(O,"spotShadowMap",ri.state.spotShadowMap,q),ri.state.pointShadowMap.length>0&&ut.setValue(O,"pointShadowMap",ri.state.pointShadowMap,q)),z.isSkinnedMesh){ut.setOptional(O,z,"bindMatrix"),ut.setOptional(O,z,"bindMatrixInverse");let xt=z.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),ut.setValue(O,"boneTexture",xt.boneTexture,q))}z.isBatchedMesh&&(ut.setOptional(O,z,"batchingTexture"),ut.setValue(O,"batchingTexture",z._matricesTexture,q),ut.setOptional(O,z,"batchingIdTexture"),ut.setValue(O,"batchingIdTexture",z._indirectTexture,q),ut.setOptional(O,z,"batchingColorTexture"),z._colorsTexture!==null&&ut.setValue(O,"batchingColorTexture",z._colorsTexture,q));let On=W.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&D.update(z,W,Ci),(Bn||ye.receiveShadow!==z.receiveShadow)&&(ye.receiveShadow=z.receiveShadow,ut.setValue(O,"receiveShadow",z.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(kt.envMapIntensity.value=N.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=Ty()),Bn){if(ut.setValue(O,"toneMappingExposure",P.toneMappingExposure),ye.needsLights&&Cp(kt,ks),_e&&H.fog===!0&&Pe.refreshFogUniforms(kt,_e),Pe.refreshMaterialUniforms(kt,H,te,Y,M.state.transmissionRenderTarget[S.id]),ye.needsLights&&ye.lightProbeGrid){let xt=ye.lightProbeGrid;kt.probesSH.value=xt.texture,kt.probesMin.value.copy(xt.boundingBox.min),kt.probesMax.value.copy(xt.boundingBox.max),kt.probesResolution.value.copy(xt.resolution)}br.upload(O,ku(ye),kt,q)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(br.upload(O,ku(ye),kt,q),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ut.setValue(O,"center",z.center),ut.setValue(O,"modelViewMatrix",z.modelViewMatrix),ut.setValue(O,"normalMatrix",z.normalMatrix),ut.setValue(O,"modelMatrix",z.matrixWorld),H.uniformsGroups!==void 0){let xt=H.uniformsGroups;for(let Un=0,Ns=xt.length;Un<Ns;Un++){let Bu=xt[Un];ne.update(Bu,Ci),ne.bind(Bu,Ci)}}return Ci}function Cp(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Ip(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(S,N,W){let H=G.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),G.get(S.texture).__webglTexture=N,G.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let W=G.get(S);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,W=0){re=S,V=N,X=W;let H=null,z=!1,_e=!1;if(S){let ge=G.get(S);if(ge.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(O.FRAMEBUFFER,ge.__webglFramebuffer),se.copy(S.viewport),De.copy(S.scissor),ke=S.scissorTest,x.viewport(se),x.scissor(De),x.setScissorTest(ke),K=-1;return}else if(ge.__webglFramebuffer===void 0)q.setupRenderTarget(S);else if(ge.__hasExternalTextures)q.rebindTextures(S,G.get(S.texture).__webglTexture,G.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let We=S.depthTexture;if(ge.__boundDepthTexture!==We){if(We!==null&&G.has(We)&&(S.width!==We.image.width||S.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(S)}}let we=S.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(_e=!0);let Ce=G.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ce[N])?H=Ce[N][W]:H=Ce[N],z=!0):S.samples>0&&q.useMultisampledRTT(S)===!1?H=G.get(S).__webglMultisampledFramebuffer:Array.isArray(Ce)?H=Ce[W]:H=Ce,se.copy(S.viewport),De.copy(S.scissor),ke=S.scissorTest}else se.copy(ve).multiplyScalar(te).floor(),De.copy($e).multiplyScalar(te).floor(),ke=Wt;if(W!==0&&(H=U),x.bindFramebuffer(O.FRAMEBUFFER,H)&&x.drawBuffers(S,H),x.viewport(se),x.scissor(De),x.setScissorTest(ke),z){let ge=G.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge.__webglTexture,W)}else if(_e){let ge=N;for(let we=0;we<S.textures.length;we++){let Ce=G.get(S.textures[we]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+we,Ce.__webglTexture,W,ge)}}else if(S!==null&&W!==0){let ge=G.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ge.__webglTexture,W)}K=-1};function Du(S){let N=G.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=R.textureFormatReadable(S.format),N.__typeReadable=R.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,W,H,z,_e,be,ge=0){if(!(S&&S.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=G.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&be!==void 0&&(we=we[be]),we){x.bindFramebuffer(O.FRAMEBUFFER,we);try{let Ce=S.textures[ge],We=Ce.format,Ze=Ce.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ge);let Te=Du(Ce);if(Te.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-H&&W>=0&&W<=S.height-z&&O.readPixels(N,W,H,z,fe.convert(We),fe.convert(Ze),_e)}finally{let Ce=re!==null?G.get(re).__webglFramebuffer:null;x.bindFramebuffer(O.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(S,N,W,H,z,_e,be,ge=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=G.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&be!==void 0&&(we=we[be]),we)if(N>=0&&N<=S.width-H&&W>=0&&W<=S.height-z){x.bindFramebuffer(O.FRAMEBUFFER,we);let Ce=S.textures[ge],We=Ce.format,Ze=Ce.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ge);let Te=Du(Ce);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,at),O.bufferData(O.PIXEL_PACK_BUFFER,_e.byteLength,O.STREAM_READ),O.readPixels(N,W,H,z,fe.convert(We),fe.convert(Ze),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ht=re!==null?G.get(re).__webglFramebuffer:null;x.bindFramebuffer(O.FRAMEBUFFER,Ht);let yt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await hf(O,yt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,at),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_e),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(at),O.deleteSync(yt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,W=0){let H=Math.pow(2,-W),z=Math.floor(S.image.width*H),_e=Math.floor(S.image.height*H),be=N!==null?N.x:0,ge=N!==null?N.y:0;q.setTexture2D(S,0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,be,ge,z,_e),x.unbindTexture()},this.copyTextureToTexture=function(S,N,W=null,H=null,z=0,_e=0){let be,ge,we,Ce,We,Ze,Te,at,Ht,yt=S.isCompressedTexture?S.mipmaps[_e]:S.image;if(W!==null)be=W.max.x-W.min.x,ge=W.max.y-W.min.y,we=W.isBox3?W.max.z-W.min.z:1,Ce=W.min.x,We=W.min.y,Ze=W.isBox3?W.min.z:0;else{let kt=Math.pow(2,-z);be=Math.floor(yt.width*kt),ge=Math.floor(yt.height*kt),S.isDataArrayTexture?we=yt.depth:S.isData3DTexture?we=Math.floor(yt.depth*kt):we=1,Ce=0,We=0,Ze=0}H!==null?(Te=H.x,at=H.y,Ht=H.z):(Te=0,at=0,Ht=0);let dt=fe.convert(N.format),Qt=fe.convert(N.type),ye;N.isData3DTexture?(q.setTexture3D(N,0),ye=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(q.setTexture2DArray(N,0),ye=O.TEXTURE_2D_ARRAY):(q.setTexture2D(N,0),ye=O.TEXTURE_2D),x.activeTexture(O.TEXTURE0),x.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),x.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),x.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let ri=x.getParameter(O.UNPACK_ROW_LENGTH),et=x.getParameter(O.UNPACK_IMAGE_HEIGHT),Ci=x.getParameter(O.UNPACK_SKIP_PIXELS),Ji=x.getParameter(O.UNPACK_SKIP_ROWS),Bn=x.getParameter(O.UNPACK_SKIP_IMAGES);x.pixelStorei(O.UNPACK_ROW_LENGTH,yt.width),x.pixelStorei(O.UNPACK_IMAGE_HEIGHT,yt.height),x.pixelStorei(O.UNPACK_SKIP_PIXELS,Ce),x.pixelStorei(O.UNPACK_SKIP_ROWS,We),x.pixelStorei(O.UNPACK_SKIP_IMAGES,Ze);let ks=S.isDataArrayTexture||S.isData3DTexture,ut=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let kt=G.get(S),On=G.get(N),xt=G.get(kt.__renderTarget),Un=G.get(On.__renderTarget);x.bindFramebuffer(O.READ_FRAMEBUFFER,xt.__webglFramebuffer),x.bindFramebuffer(O.DRAW_FRAMEBUFFER,Un.__webglFramebuffer);for(let Ns=0;Ns<we;Ns++)ks&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,G.get(S).__webglTexture,z,Ze+Ns),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,G.get(N).__webglTexture,_e,Ht+Ns)),O.blitFramebuffer(Ce,We,be,ge,Te,at,be,ge,O.DEPTH_BUFFER_BIT,O.NEAREST);x.bindFramebuffer(O.READ_FRAMEBUFFER,null),x.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||G.has(S)){let kt=G.get(S),On=G.get(N);x.bindFramebuffer(O.READ_FRAMEBUFFER,k),x.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let xt=0;xt<we;xt++)ks?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.__webglTexture,z,Ze+xt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,kt.__webglTexture,z),ut?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,On.__webglTexture,_e,Ht+xt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,On.__webglTexture,_e),z!==0?O.blitFramebuffer(Ce,We,be,ge,Te,at,be,ge,O.COLOR_BUFFER_BIT,O.NEAREST):ut?O.copyTexSubImage3D(ye,_e,Te,at,Ht+xt,Ce,We,be,ge):O.copyTexSubImage2D(ye,_e,Te,at,Ce,We,be,ge);x.bindFramebuffer(O.READ_FRAMEBUFFER,null),x.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ut?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(ye,_e,Te,at,Ht,be,ge,we,dt,Qt,yt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(ye,_e,Te,at,Ht,be,ge,we,dt,yt.data):O.texSubImage3D(ye,_e,Te,at,Ht,be,ge,we,dt,Qt,yt):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_e,Te,at,be,ge,dt,Qt,yt.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_e,Te,at,yt.width,yt.height,dt,yt.data):O.texSubImage2D(O.TEXTURE_2D,_e,Te,at,be,ge,dt,Qt,yt);x.pixelStorei(O.UNPACK_ROW_LENGTH,ri),x.pixelStorei(O.UNPACK_IMAGE_HEIGHT,et),x.pixelStorei(O.UNPACK_SKIP_PIXELS,Ci),x.pixelStorei(O.UNPACK_SKIP_ROWS,Ji),x.pixelStorei(O.UNPACK_SKIP_IMAGES,Bn),_e===0&&N.generateMipmaps&&O.generateMipmap(ye),x.unbindTexture()},this.initRenderTarget=function(S){G.get(S).__webglFramebuffer===void 0&&q.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?q.setTextureCube(S,0):S.isData3DTexture?q.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?q.setTexture2DArray(S,0):q.setTexture2D(S,0),x.unbindTexture()},this.resetState=function(){V=0,X=0,re=null,x.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}};var Vf={bell:{file:"assets/audio/bell.wav",volume:.62},order:{file:"assets/audio/order.wav",volume:.65},cook_start:{file:"assets/audio/cook_start.wav",volume:.55},ready:{file:"assets/audio/ready.wav",volume:.68},pickup:{file:"assets/audio/pickup.wav",volume:.62},serve_good:{file:"assets/audio/serve_good.wav",volume:.72},serve_tip:{file:"assets/audio/serve_tip.wav",volume:.78},wrong:{file:"assets/audio/wrong.wav",volume:.65},discard:{file:"assets/audio/discard.wav",volume:.58},angry_leave:{file:"assets/audio/angry_leave.wav",volume:.62},ui_click:{file:"assets/audio/ui_click.wav",volume:.45},night_end:{file:"assets/audio/night_end.wav",volume:.68}},Xl=class{ctx=null;buffers=new Map;loadingBuffers=!1;bgmEl=null;rainEl=null;unlocked=!1;muted=un("hk_cafe_audio_v1")==="muted";platformMuted=!1;setPlatformSilent(e){this.platformMuted=e,this.syncVolumes(),this.ctx&&this.unlocked&&(e?this.ctx.suspend():this.ctx.resume()).catch(()=>{})}paused=!1;rush=!1;setRush(e){this.rush=e,this.syncVolumes()}unlock(){if(this.unlocked)!this.platformMuted&&this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});else{this.unlocked=!0;try{let e=window.AudioContext||window.webkitAudioContext;e&&!this.ctx&&(this.ctx=new e),!this.platformMuted&&this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}try{this.bgmEl||(this.bgmEl=new Audio("assets/audio/bgm_rainy_cafe.mp3"),this.bgmEl.loop=!0),this.rainEl||(this.rainEl=new Audio("assets/audio/rain_loop.mp3"),this.rainEl.loop=!0),this.syncVolumes(),!this.muted&&!this.platformMuted&&(this.bgmEl.play().catch(()=>{}),this.rainEl.play().catch(()=>{}))}catch{}this.loadingBuffers||(this.loadingBuffers=!0,this.preloadSfxBuffers())}}async preloadSfxBuffers(){if(!this.ctx)return;let e=Object.entries(Vf);await Promise.all(e.map(async([t,i])=>{try{let n=await fetch(i.file);if(!n.ok)return;let r=await n.arrayBuffer();if(!this.ctx)return;let a=await this.ctx.decodeAudioData(r);this.buffers.set(t,a)}catch{}}))}isMuted(){return this.muted}setMuted(e){this.muted=e,Ds("hk_cafe_audio_v1",e?"muted":"unmuted"),this.syncVolumes()}toggleMute(){return this.setMuted(!this.muted),this.muted}setPaused(e){this.paused=e,this.syncVolumes()}syncVolumes(){this.bgmEl&&(this.bgmEl.muted=this.muted||this.platformMuted,this.bgmEl.playbackRate=this.rush?1.18:1,this.bgmEl.volume=this.paused?.14:.34,!this.muted&&!this.platformMuted&&this.unlocked&&this.bgmEl.paused&&this.bgmEl.play().catch(()=>{})),this.rainEl&&(this.rainEl.muted=this.muted||this.platformMuted,this.rainEl.volume=this.paused?.12:.24,!this.muted&&!this.platformMuted&&this.unlocked&&this.rainEl.paused&&this.rainEl.play().catch(()=>{}))}playSfx(e){if(!(this.muted||this.platformMuted||!this.unlocked||!this.ctx))try{let t=this.buffers.get(e);if(!t)return;let i=this.ctx.createBufferSource(),n=this.ctx.createGain();n.gain.value=Vf[e].volume,i.buffer=t,i.connect(n),n.connect(this.ctx.destination),i.start(0)}catch{}}};var qe=(s,e,t,i,n,r,a,o)=>[s,e,t,i,n,r,a,o],ka=s=>[qe("disk",s,0,.14,0,.177,.238,.177),qe("disk",13956852,0,.26,0,.184,.015,.184)],Wf=s=>[qe("disk",s,0,.072,0,.326,.104,.326)],Xf=qe("box",14219775,.024,.281,.018,.068,.04,.068),$f=qe("disk",16767318,-.05,.282,-.015,.082,.022,.082),qf=[qe("dot",9775936,-.04,.13,.01,.07,.05,.08),qe("dot",13000038,.035,.156,-.026,.063,.048,.062)],Uh=qe("dot",16775131,-.025,.087,.027,.236,.13,.196),Kf=qe("box",12543298,.055,.129,-.005,.144,.044,.121),Yf=qe("box",13668685,0,.057,0,.21,.066,.172),Zf=[qe("box",14068318,-.02,.133,-.013,.212,.025,.16),qe("box",15779453,.016,.142,.035,.168,.024,.119)],Ey={egg_tart:[qe("disk",12745781,0,.062,0,.237,.079,.237),qe("disk",16764748,0,.112,0,.184,.033,.184),qe("dot",16773036,.017,.134,-.018,.081,.024,.081)],condensed_toast:[Yf,qe("box",16042371,0,.097,0,.18,.018,.142),qe("box",16772776,-.026,.116,.02,.098,.021,.043)],corned_egg:[qe("dot",16765778,0,.075,0,.178,.094,.15),qe("box",11163719,.031,.131,.016,.11,.024,.087)],corned_beef_egg:[Yf,qe("box",14709343,0,.096,0,.177,.028,.159),qe("box",16765786,.01,.126,0,.182,.023,.152),qe("box",15250549,0,.157,0,.214,.04,.173)],flat_noodles:[...Wf(5086339),...Zf],beef_hor_fun:[...Wf(2255709),...Zf,qe("box",9257773,.046,.167,-.046,.11,.025,.06),qe("box",5547844,-.03,.176,.033,.145,.018,.028),qe("box",7649875,.045,.168,.053,.048,.021,.107)],steamed_rice:[Uh],pork_rice_base:[Uh,Kf],tomato_pork_rice:[Uh,Kf,qe("dot",13649456,.057,.16,.035,.078,.05,.066),qe("dot",16737344,.008,.161,-.036,.074,.036,.083),qe("box",6072139,.069,.16,-.053,.034,.02,.072)],cola_base:ka(5780523),salted_lemon_cola:[...ka(6897976),$f],lemon_cola:[...ka(6501161),$f,Xf,qe("disk",9616210,.063,.309,.035,.022,.124,.022)],red_bean_base:[...ka(12879498),...qf],red_bean_ice:[...ka(15049127),...qf,Xf,qe("dot",10302809,-.045,.278,-.032,.068,.046,.072),qe("disk",14402298,.055,.312,.035,.022,.113,.022)],hot_water:[qe("disk",16053471,0,.103,0,.187,.17,.187),qe("disk",11983053,0,.19,0,.148,.014,.148),qe("dot",16053471,.089,.115,0,.064,.068,.029)],hot_lemon_water:[qe("disk",16775133,0,.099,0,.183,.165,.183),qe("disk",16044661,0,.187,0,.152,.02,.152),qe("disk",16771162,-.036,.202,-.021,.078,.015,.077),qe("dot",16775133,.093,.111,0,.061,.079,.03)]};function $l(s){return Ey[s]}var Ay={egg_tart:'<path d="M3 12h18l-3 7H6z" fill="#bd7836"/><ellipse cx="12" cy="11" rx="9" ry="5" fill="#ffc75b"/><path d="M9 10h6" stroke="#fff2ba"/>',condensed_toast:'<path d="M6 9a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v10H6z" fill="#e5a550"/><path d="m9 14 5-4m-3 6 4-3" stroke="#fff0aa"/>',corned_beef_egg:'<path d="m3 17 8-12 10 12z" fill="#f0bc70"/><path d="m6 14 12 0" stroke="#b75243"/><path d="m7 11 9 0" stroke="#ffdd55"/>',beef_hor_fun:'<path d="M3 10h18l-3 8H6z" fill="#227858"/><ellipse cx="12" cy="10" rx="9" ry="3" fill="#bc7539"/><path d="M8 10h3m3-1h3" stroke="#98cd55"/>',tomato_pork_rice:'<ellipse cx="12" cy="15" rx="9" ry="5" fill="#fff7df"/><path d="M9 13c0-6 9-7 10-2 0 4-8 6-10 2z" fill="#e8553d"/><path d="M12 9l4-2" stroke="#4d8a51"/>',lemon_cola:'<path d="m7 7 1 13h8l1-13z" fill="#743d34"/><path d="m14 10 4-6" stroke="#96d769"/><circle cx="8" cy="7" r="3" fill="#ffdb45"/>',red_bean_ice:'<path d="m6 8 2 12h8l2-12z" fill="#f8b6b3"/><path d="M15 9l3-6" stroke="#ad7cc3"/><circle cx="10" cy="14" r="2" fill="#a53857"/><circle cx="14" cy="17" r="1.5" fill="#a53857"/>',hot_lemon_water:'<path d="M16 10h3c3 0 3 5-2 5" fill="none"/><path d="M4 9h13v5c0 3-3 5-6 5s-7-2-7-5z" fill="#fff1b3"/><path d="M9 6V4m4 2V3" stroke="#d4983d"/>'},Ry={corned_egg:"corned_beef_egg",flat_noodles:"beef_hor_fun",steamed_rice:"tomato_pork_rice",pork_rice_base:"tomato_pork_rice",cola_base:"lemon_cola",salted_lemon_cola:"lemon_cola",red_bean_base:"red_bean_ice",hot_water:"hot_lemon_water"};function Jf(s){let e=Ay[Ry[s]??s];return e?`<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true" stroke="#31261e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`:void 0}function Fh(s,e){if(e===ph)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===xr||e===Ra){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let i=t.count-2,n=[];if(e===xr)for(let r=1;r<=i;r++)n.push(t.getX(0)),n.push(t.getX(r)),n.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(n.push(t.getX(r)),n.push(t.getX(r+1)),n.push(t.getX(r+2))):(n.push(t.getX(r+2)),n.push(t.getX(r+1)),n.push(t.getX(r)));return n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function jf(s){let e=new Map,t=new Map,i=s.clone();return Qf(s,i,function(n,r){e.set(r,n),t.set(n,r)}),i.traverse(function(n){if(!n.isSkinnedMesh)return;let r=n,a=e.get(n),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Qf(s,e,t){t(s,e);for(let i=0;i<s.children.length;i++)Qf(s.children[i],e.children[i],t)}var ql=class extends sn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $h(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Kl(t,Ke.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Kl(t,Ke.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ru(t)})}load(e,t,i,n){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=En.extractUrlBase(e);a=En.resolveURL(c,this.path)}else a=En.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){n?n(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ur(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===sp){try{a[Ke.KHR_BINARY_GLTF]=new au(e)}catch(u){n&&n(u);return}r=JSON.parse(a[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new fu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ke.KHR_MATERIALS_UNLIT:a[u]=new Wh;break;case Ke.KHR_DRACO_MESH_COMPRESSION:a[u]=new ou(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:a[u]=new lu;break;case Ke.KHR_MESH_QUANTIZATION:a[u]=new cu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,n)}parseAsync(e,t){let i=this;return new Promise(function(n,r){i.parse(e,t,n,r)})}};function Cy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Ut(s,e,t){let i=s.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Vh=class{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,n=t.cache.get(i);if(n)return n;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ee(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],oi);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ss(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Tn(h),c.distance=u;break;case"spot":c=new da(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),cn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),n=Promise.resolve(c),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},Wh=class{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return li}extendParams(e,t,i){let n=[];e.color=new Ee(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],oi),e.opacity=a[3]}r.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",r.baseColorTexture,vt))}return Promise.all(n)}},Xh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},$h=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(n.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Re(r,r)}return Promise.all(n)}},qh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Kh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(n)}},Yh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],oi)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,vt)),i.sheenRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(n)}},Zh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&n.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(n)}},Jh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(r[0],r[1],r[2],oi),Promise.all(n)}},jh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Qh=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(r[0],r[1],r[2],oi),i.specularColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,vt)),Promise.all(n)}},eu=class{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&n.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(n)}},tu=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let i=Ut(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&n.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(n)}},iu=class{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let r=n.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},nu=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},su=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Kl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let n=i.extensions[this.name],r=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=n.byteOffset||0,c=n.byteLength||0,h=n.count,u=n.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,n.mode,n.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,n.mode,n.filter),f})})}else return null}},ru=class{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let n=t.meshes[i.mesh];for(let c of n.primitives)if(c.mode!==ki.TRIANGLES&&c.mode!==ki.TRIANGLE_STRIP&&c.mode!==ki.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let _=new oe,m=new L,p=new Mi,w=new L(1,1,1),E=new ta(g.geometry,g.material,d);for(let b=0;b<d;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,b),l.SCALE&&w.fromBufferAttribute(l.SCALE,b),E.setMatrixAt(b,_.compose(m,p,w));let v=null;for(let b in l)if(b==="_COLOR_0"){let M=l[b];E.instanceColor=new vn(M.array,M.itemSize,M.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(v===null){let A=E.geometry;v=new Tt,v.name=A.name;for(let y in A.attributes)v.setAttribute(y,A.attributes[y]);for(let y in A.morphAttributes)v.morphAttributes[y]=A.morphAttributes[y];A.index!==null&&v.setIndex(A.index),v.morphTargetsRelative=A.morphTargetsRelative;for(let y of A.groups)v.addGroup(y.start,y.count,y.materialIndex);A.boundingBox!==null&&(v.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(v.boundingSphere=A.boundingSphere.clone()),v.drawRange.start=A.drawRange.start,v.drawRange.count=A.drawRange.count,v.userData=Object.assign({},A.userData),E.geometry=v}let M=l[b];v.setAttribute(b,new vn(M.array,M.itemSize,M.normalized))}wt.prototype.copy.call(E,g),this.parser.assignFinalMaterial(E),f.push(E)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},sp="glTF",Na=12,ep={JSON:1313821514,BIN:5130562},au=class{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Na),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-Na,r=new DataView(e,Na),a=0;for(;a<n;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===ep.JSON){let c=new Uint8Array(e,Na+a,o);this.content=i.decode(c)}else if(l===ep.BIN){let c=Na+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ou=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,n=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=uu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=uu[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[e.attributes[h]],f=Mr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){n.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(f)},o,c,oi,d)})})}},lu=class{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},cu=class{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}},Yl=class extends nn{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n*3+n;for(let a=0;a!==n;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=n-t,u=(i-t)/h,d=u*u,f=d*u,g=e*c,_=g-c,m=-2*f+3*d,p=f-d,w=1-m,E=p-d+u;for(let v=0;v!==o;v++){let b=a[_+v+o],M=a[_+v+l]*h,A=a[g+v+o],y=a[g+v]*h;r[v]=w*b+E*M+m*A+p*y}return r}},Iy=new Mi,hu=class extends Yl{interpolate_(e,t,i,n){let r=super.interpolate_(e,t,i,n);return Iy.fromArray(r).normalize().toArray(r),r}},ki={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Mr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tp={9728:Dt,9729:Bt,9984:Jo,9985:mr,9986:Rs,9987:Xi},ip={33071:Pi,33648:js,10497:Vi},Hh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},uu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},jn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Py={CUBICSPLINE:void 0,LINEAR:fs,STEP:ds},zh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ly(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new le({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:an})),s.DefaultMaterial}function Ps(s,e,t){for(let i in t.extensions)s[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function cn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ky(s,e,t){let i=!1,n=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(r=!0),i&&n&&r)break}if(!i&&!n&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(n){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(s.morphAttributes.position=h),n&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Ny(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)s.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Dy(s){let e,t=s.extensions&&s.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gh(t.attributes):e=s.indices+":"+Gh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let i=0,n=s.targets.length;i<n;i++)e+=":"+Gh(s.targets[i]);return e}function Gh(s){let e="",t=Object.keys(s).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+s[t[i]]+";";return e}function du(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function By(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Oy=new oe,fu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Cy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||r&&a<98?this.textureLoader=new vs(this.options.manager):this.textureLoader=new fa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ur(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,n=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return Ps(r,o,n),cn(o,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let n=0,r=e.length;n<r;n++){let a=e[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let n=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let n=e(t[i]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let n=0;n<t.length;n++){let r=e(t[n]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":n=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(r,a){i.load(En.resolveURL(t.uri,n.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let n=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+n)})}loadAccessor(e){let t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let a=Hh[n.type],o=Mr[n.componentType],l=n.normalized===!0,c=new o(n.count*a);return Promise.resolve(new Nt(c,a,l))}let r=[];return n.bufferView!==void 0?r.push(this.getDependency("bufferView",n.bufferView)):r.push(null),n.sparse!==void 0&&(r.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Hh[n.type],c=Mr[n.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=n.byteOffset||0,f=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,g=n.normalized===!0,_,m;if(f&&f!==u){let p=Math.floor(d/f),w="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+p+":"+n.count,E=t.cache.get(w);E||(_=new c(o,p*f,n.count*f/h),E=new sr(_,f/h),t.cache.add(w,E)),m=new rr(E,l,d%f/h,g)}else o===null?_=new c(n.count*l):_=new c(o,d,n.count*l),m=new Nt(_,l,g);if(n.sparse!==void 0){let p=Hh.SCALAR,w=Mr[n.sparse.indices.componentType],E=n.sparse.indices.byteOffset||0,v=n.sparse.values.byteOffset||0,b=new w(a[1],E,n.sparse.count*p),M=new c(a[2],v,n.sparse.count*l);o!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,y=b.length;A<y;A++){let T=b[A];if(m.setX(T,M[A*l]),l>=2&&m.setY(T,M[A*l+1]),l>=3&&m.setZ(T,M[A*l+2]),l>=4&&m.setW(T,M[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let n=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=tp[d.magFilter]||Bt,h.minFilter=tp[d.minFilter]||Xi,h.wrapS=ip[d.wrapS]||Vi,h.wrapT=ip[d.wrapT]||Vi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Dt&&h.minFilter!==Bt,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,n=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=n.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new Xt(_);m.needsUpdate=!0,d(m)}),t.load(En.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),cn(u,a),u.userData.mimeType=a.mimeType||By(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,n){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return n!==void 0&&(a.colorSpace=n),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,n=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new cr,_i.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new $n,_i.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(n||r||a){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return le}loadMaterial(e){let t=this,i=this.json,n=this.extensions,r=i.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Ke.KHR_MATERIALS_UNLIT]){let u=n[Ke.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ee(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],oi),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,vt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=hi);let h=r.alphaMode||zh.OPAQUE;if(h===zh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===zh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==li&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Re(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==li&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==li){let u=r.emissiveFactor;o.emissive=new Ee().setRGB(u[0],u[1],u[2],oi)}return r.emissiveTexture!==void 0&&a!==li&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,vt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),cn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ps(n,u,r),u})}createUniqueName(e){let t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,n=this.primitiveCache;function r(o){return i[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return np(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Dy(c),u=n[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=np(new Tt,c,t),c.mode===ki.TRIANGLE_STRIP?d=d.then(f=>Fh(f,Ra)):c.mode===ki.TRIANGLE_FAN&&(d=d.then(f=>Fh(f,xr))),n[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,n=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Ly(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],m=a[f],p,w=c[f];if(m.mode===ki.TRIANGLES||m.mode===ki.TRIANGLE_STRIP||m.mode===ki.TRIANGLE_FAN||m.mode===void 0){let E=r.isSkinnedMesh===!0,v=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");E&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=E&&v?new Qr(_,w):new ee(_,w),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===ki.LINES)p=new _s(_,w);else if(m.mode===ki.LINE_STRIP)p=new gs(_,w);else if(m.mode===ki.LINE_LOOP)p=new ia(_,w);else if(m.mode===ki.POINTS)p=new na(_,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ny(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),cn(p,r),m.extensions&&Ps(n,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ps(n,u[0],r),u[0];let d=new Mt;r.extensions&&Ps(n,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Pt(xh.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new rn(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),cn(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let n=0,r=t.joints.length;n<r;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){let r=n.pop(),a=n,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new oe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ea(o,l)})}loadAnimation(e){let t=this.json,i=this,n=t.animations[e],r=n.name?n.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=n.channels.length;u<d;u++){let f=n.channels[u],g=n.samplers[f.sampler],_=f.target,m=_.node,p=n.parameters!==void 0?n.parameters[g.input]:g.input,w=n.parameters!==void 0?n.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",w)),c.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let E=0,v=d.length;E<v;E++){let b=d[E],M=f[E],A=g[E],y=_[E],T=m[E];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let P=i._createAnimationTracks(b,M,A,y,T);if(P)for(let C=0;C<P.length;C++)p.push(P[C])}let w=new ca(r,void 0,p);return cn(w,n),w})}createNodeMesh(e){let t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,n.mesh,r);return n.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=n.weights.length;l<c;l++)o.morphTargetInfluences[l]=n.weights[l]}),a})}loadNode(e){let t=this.json,i=this,n=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=n.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Oy)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new L().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?n.createUniqueName(r.name):"",o=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(n.getDependency("camera",r.camera).then(function(c){return n._getNodeRef(n.cameraCache,r.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new ar:c.length>1?h=new Mt:c.length===1?h=c[0]:h=new wt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),cn(h,r),r.extensions&&Ps(i,h,r),r.matrix!==void 0){let u=new oe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!n.associations.has(h))n.associations.set(h,{});else if(r.mesh!==void 0&&n.meshCache.refs[r.mesh]>1){let u=n.associations.get(h);n.associations.set(h,{...u})}return n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],n=this,r=new Mt;i.name&&(r.name=n.createUniqueName(i.name)),cn(r,i),i.extensions&&Ps(t,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(n.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(jf(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of n.associations)(d instanceof _i||d instanceof Xt)&&u.set(d,f);return h.traverse(d=>{let f=n.associations.get(d);f!=null&&u.set(d,f)}),u};return n.associations=c(r),r})}_createAnimationTracks(e,t,i,n,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}jn[r.path]===jn.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(jn[r.path]){case jn.weights:h=Sn;break;case jn.rotation:h=Mn;break;case jn.translation:case jn.scale:h=Kn;break;default:switch(i.itemSize){case 1:h=Sn;break;case 2:case 3:default:h=Kn;break}break}let u=n.interpolation!==void 0?Py[n.interpolation]:fs,d=this._getArrayFromAccessor(i);for(let f=0,g=l.length;f<g;f++){let _=new h(l[f]+"."+jn[r.path],t.array,d,u);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=du(t.constructor),n=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)n[r]=t[r]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let n=this instanceof Mn?hu:Yl;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Uy(s,e,t){let i=e.attributes,n=new wi;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){let h=du(Mr[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,l=new L;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=du(Mr[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}s.boundingBox=n;let a=new gi;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,s.boundingSphere=a}function np(s,e,t){let i=e.attributes,n=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in i){let o=uu[a]||a.toLowerCase();o in s.attributes||n.push(r(i[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});n.push(a)}return Ve.workingColorSpace!==oi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ve.workingColorSpace}" not supported.`),cn(s,e),Uy(s,e,t),Promise.all(n).then(function(){return e.targets!==void 0?ky(s,e.targets,t):s})}var wr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Fy=new rn(-1,1,1,-1,0,1),pu=class extends Tt{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}},Hy=new pu,Qn=class{constructor(e){this._mesh=new ee(Hy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Fy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Zl=class extends Ri{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ot?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Rn.clone(e.uniforms),this.material=new Ot({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Qn(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Da=class extends Ri{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},Jl=class extends Ri{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var jl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Re);this._width=i.width,this._height=i.height,t=new Gt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zl(wr),this.copyPass.material.blending=Li,this.timer=new Ms}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Da!==void 0&&(a instanceof Da?i=!0:a instanceof Jl&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ql=class extends Ri{constructor(e,t,i=null,n=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ee}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=n}};var rp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ee(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Tr=class s extends Ri{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new Re(e.x,e.y):new Re(256,256),this.clearColor=new Ee(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Gt(r,a,{type:Jt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Gt(r,a,{type:Jt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Gt(r,a,{type:Jt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=rp;this.highPassUniforms=Rn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ot({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Re(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Rn.clone(wr.uniforms),this.blendMaterial=new Ot({uniforms:this.copyUniforms,vertexShader:wr.vertexShader,fragmentShader:wr.fragmentShader,premultipliedAlpha:!0,blending:pa,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ee,this._oldClearAlpha=1,this._basic=new li,this._fsQuad=new Qn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new Re(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let n=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),r.push(c)}return new Ot({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new Re(.5,.5)},direction:{value:new Re(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ot({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Tr.BlurDirectionX=new Re(1,0);Tr.BlurDirectionY=new Re(0,1);var Ba={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ec=class extends Ri{constructor(){super(),this.isOutputPass=!0,this.uniforms=Rn.clone(Ba.uniforms),this.material=new hr({name:Ba.name,uniforms:this.uniforms,vertexShader:Ba.vertexShader,fragmentShader:Ba.fragmentShader}),this._fsQuad=new Qn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ve.getTransfer(this._outputColorSpace)===it&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ma?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ga?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_a?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Es?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ya?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===va?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qi={width:10,depth:8,walkMinX:-4.55,walkMaxX:4.15,walkMinZ:-3.45,walkMaxZ:3.45,initialRawObstacleArea:7.9616,initialExpandedObstacleArea:17.2016},$={minX:-9.6,maxX:9.6,minZ:-7.6,maxZ:7.6,width:19.2,depth:15.2,centerX:0,centerZ:0,wallHeight:3.8},vi={minX:-8.85,maxX:8.85,minZ:-6.9,maxZ:6.9},hn=.32,Oa={x:1.5,z:-.6},Et={x:-8.1,z:6.3},tc=[{id:1,label:"1\u865F\u67B1",requiresUpgrade:!1,pos:{x:-6.4,z:-4.4},halfSize:{x:.68,z:.88},seatPos:{x:-6.4,z:-4.98},seatYaw:0},{id:2,label:"2\u865F\u67B1",requiresUpgrade:!1,pos:{x:-6.4,z:-.4},halfSize:{x:.68,z:.88},seatPos:{x:-6.4,z:-.98},seatYaw:0},{id:3,label:"3\u865F\u67B1",requiresUpgrade:!1,pos:{x:-2.2,z:-4.4},halfSize:{x:.68,z:.88},seatPos:{x:-2.2,z:-4.98},seatYaw:0},{id:4,label:"4\u865F\u67B1",requiresUpgrade:!1,pos:{x:-2.2,z:-.4},halfSize:{x:.68,z:.88},seatPos:{x:-2.2,z:-.98},seatYaw:0},{id:5,label:"5\u865F\u67B1",requiresUpgrade:!0,pos:{x:-6.4,z:3.1},halfSize:{x:.68,z:.88},seatPos:{x:-6.4,z:2.52},seatYaw:0}],ui={id:"group",label:"\u591A\u4EBA\u67B1",pos:{x:-1.5,z:3.3},halfSize:{x:1.15,z:.92},seatPos:{x:-1.5,z:2.7},seatYaw:0},Cn={stove:{id:"stove",label:"\u716E\u9EB5\u7210",pos:{x:1.4,z:-6.2},halfSize:{x:.6,z:.48},facingYaw:0},griddle:{id:"griddle",label:"\u714E\u677F",pos:{x:3.4,z:-6.2},halfSize:{x:.66,z:.48},facingYaw:0},curry:{id:"curry",label:"\u5496\u55B1\u934B",pos:{x:5.4,z:-6.2},halfSize:{x:.6,z:.48},facingYaw:0},bakery:{id:"bakery",label:"\u9EB5\u5305\u6AC3",pos:{x:7.7,z:-5.9},halfSize:{x:.62,z:.56},facingYaw:-Math.PI/2},kettle:{id:"kettle",label:"\u8336\u58FA",pos:{x:8.1,z:-3.5},halfSize:{x:.52,z:.6},facingYaw:-Math.PI/2},espresso:{id:"espresso",label:"\u5496\u5561\u6A5F",pos:{x:8.1,z:-1.4},halfSize:{x:.52,z:.6},facingYaw:-Math.PI/2},cup:{id:"cup",label:"\u676F\u67B6",pos:{x:8.1,z:.7},halfSize:{x:.52,z:.6},facingYaw:-Math.PI/2},ice:{id:"ice",label:"\u51B0\u6AC3",pos:{x:8.1,z:2.7},halfSize:{x:.52,z:.54},facingYaw:-Math.PI/2},prep:{id:"prep",label:"\u5099\u9910\u677F",pos:{x:4.5,z:-2.2},halfSize:{x:.74,z:.58},facingYaw:0}},di=["bakery","kettle","espresso","cup","ice","stove","griddle","curry","prep"],ze={exit_register:{id:"exit_register",label:"\u51FA\u53E3\u6536\u9280",pos:{x:-3.9,z:5.55},halfSize:{x:.74,z:.42},queueSlots:[{x:-3.9,z:6.45},{x:-4.85,z:6.45},{x:-5.8,z:6.45},{x:-6.75,z:6.45}]},packing:{id:"packing",label:"\u6253\u5305\u67B1",pos:{x:4.5,z:1.3},halfSize:{x:.66,z:.56}},cashier:{id:"cashier",label:"\u5916\u8CE3\u843D\u55AE",pos:{x:2.2,z:4.9},halfSize:{x:.92,z:.46},customerSpot:{x:2.2,z:6.18}},pickup:{id:"pickup",label:"\u5916\u8CE3\u53D6\u9910",pos:{x:5.6,z:4.9},halfSize:{x:.92,z:.46},customerSlots:[{x:5.15,z:6.18},{x:6.05,z:6.18}]},discard:{id:"discard",label:"\u68C4\u7F6E\u5340",pos:{x:-.4,z:-6.2},halfSize:{x:.42,z:.42}}},At={fov:33,near:.5,far:140,pos:{x:10.6,y:18.8,z:20.6},lookAt:{x:0,y:.5,z:.2}},In=[{x:-6.4,y:4.5,z:-4.4,intensity:4.4},{x:-6.4,y:4.5,z:-.4,intensity:4.4},{x:-2.2,y:4.5,z:-4.4,intensity:4.2},{x:-2.2,y:4.5,z:-.4,intensity:4.2},{x:-1.5,y:4.5,z:3.3,intensity:4.6},{x:-3.9,y:4.5,z:5.55,intensity:4.4},{x:3.9,y:4.5,z:4.9,intensity:4.4},{x:4.5,y:4.5,z:-2.2,intensity:4.4},{x:7.5,y:4.5,z:-1.4,intensity:4.2}];function mu(s){let e=[];for(let t of tc)(!t.requiresUpgrade||s)&&e.push({id:`table_${t.id}`,pos:t.pos,halfSize:t.halfSize});e.push({id:"group_table",pos:ui.pos,halfSize:ui.halfSize});for(let t of di){let i=Cn[t];e.push({id:`station_${t}`,pos:i.pos,halfSize:i.halfSize})}return e.push({id:"counter_exit_register",pos:ze.exit_register.pos,halfSize:ze.exit_register.halfSize}),e.push({id:"counter_packing",pos:ze.packing.pos,halfSize:ze.packing.halfSize}),e.push({id:"counter_cashier",pos:ze.cashier.pos,halfSize:ze.cashier.halfSize}),e.push({id:"counter_pickup",pos:ze.pickup.pos,halfSize:ze.pickup.halfSize}),e.push({id:"discard",pos:ze.discard.pos,halfSize:ze.discard.halfSize}),e}function ap(s){let e=qi.walkMaxX-qi.walkMinX,t=qi.walkMaxZ-qi.walkMinZ,i=e*t-qi.initialExpandedObstacleArea,n=vi.maxX-vi.minX,r=vi.maxZ-vi.minZ,a=mu(s),o=0;for(let c of a){let h=(c.halfSize.x+hn)*2,u=(c.halfSize.z+hn)*2;o+=h*u}let l=n*r-o;return{originalFloorWidth:qi.width,originalFloorDepth:qi.depth,originalFloorArea:Number((qi.width*qi.depth).toFixed(2)),originalWalkableWidth:Number(e.toFixed(2)),originalWalkableDepth:Number(t.toFixed(2)),originalWalkableNetArea:Number(i.toFixed(2)),newFloorWidth:$.width,newFloorDepth:$.depth,newFloorArea:Number(($.width*$.depth).toFixed(2)),newWalkableWidth:Number(n.toFixed(2)),newWalkableDepth:Number(r.toFixed(2)),newWalkableNetArea:Number(l.toFixed(2)),dimRatioX:Number(($.width/qi.width).toFixed(2)),dimRatioZ:Number(($.depth/qi.depth).toFixed(2)),walkableAreaRatio:Number((l/i).toFixed(2))}}var Pn={egg_tart:{names:["\u86CB\u64BB","Egg Tart"],price:16,category:"bakery",steps:[["take_tart","bakery",0,["\u62CE\u86CB\u64BB","Pick up egg tart"]]]},condensed_toast:{names:["\u5976\u6CB9\u591A\u58EB","Condensed Milk Toast"],price:24,category:"bakery",steps:[["toast_bread","griddle",1.6,["\u70D8\u591A\u58EB","Toast bread"],"toasted_bread"],["spread_condensed","prep",.9,["\u643D\u725B\u6CB9\u7149\u5976","Add butter & condensed milk"]]]},corned_beef_egg:{names:["\u54B8\u725B\u8089\u86CB\u6CBB","Corned Beef & Egg Sandwich"],price:34,category:"hot",steps:[["scramble_corned","griddle",1.8,["\u7092\u54B8\u725B\u8089\u86CB","Scramble corned beef & egg"],"corned_egg",["\u54B8\u725B\u8089\u7092\u86CB","Corned beef scramble"]],["assemble_corned","prep",.9,["\u593E\u4E09\u6587\u6CBB","Assemble sandwich"]]]},beef_hor_fun:{names:["\u4E7E\u7092\u725B\u6CB3","Beef Chow Fun"],price:52,category:"hot",steps:[["soften_flat_noodle","stove",1.6,["\u6D78\u8EDF\u6CB3\u7C89","Soften flat noodles"],"flat_noodles",["\u6CB3\u7C89","Flat noodles"]],["wok_beef","griddle",2.3,["\u731B\u706B\u7092\u725B\u6CB3","Wok-fry beef & noodles"]]]},tomato_pork_rice:{names:["\u756A\u8304\u8C6C\u6252\u98EF","Tomato Pork Chop Rice"],price:54,category:"hot",steps:[["steam_rice","stove",2,["\u84B8\u767D\u98EF","Steam rice"],"steamed_rice",["\u767D\u98EF","Steamed rice"]],["sear_pork","griddle",2.1,["\u714E\u8C6C\u6252","Sear pork chop"],"pork_rice_base",["\u8C6C\u6252\u98EF\u5E95","Pork chop over rice"]],["plate_tomato","prep",.9,["\u6DCB\u756A\u8304\u6C41","Spoon on tomato sauce"]]]},lemon_cola:{names:["\u54B8\u6AB8\u6A02","Salted Lemon Cola"],price:26,category:"drink",variant:"iced",steps:[["pour_cola","cup",.9,["\u5012\u53EF\u6A02","Pour cola"],"cola_base",["\u53EF\u6A02","Cola"]],["muddle_salted_lemon","prep",1,["\u58D3\u54B8\u6AB8\u6AAC","Crush salted lemon"],"salted_lemon_cola",["\u54B8\u6AB8\u53EF\u6A02\u5E95","Salted lemon cola base"]],["ice_cola","ice",.8,["\u52A0\u51B0","Add ice"]]]},red_bean_ice:{names:["\u7D05\u8C46\u51B0","Red Bean Ice"],price:29,category:"drink",variant:"iced",steps:[["scoop_red_bean","prep",1.2,["\u76DB\u7D05\u8C46\u52A0\u5976","Add red beans & milk"],"red_bean_base",["\u7D05\u8C46\u5976\u5E95","Red beans & milk"]],["ice_red_bean","ice",1,["\u52A0\u788E\u51B0","Add crushed ice"]]]},hot_lemon_water:{names:["\u71B1\u6AB8\u6C34","Hot Lemon Water"],price:18,category:"drink",variant:"hot",steps:[["pour_water","kettle",1.1,["\u659F\u71B1\u6C34","Pour hot water"],"hot_water",["\u71B1\u6C34","Hot water"]],["slice_hot_lemon","prep",.9,["\u52A0\u6AB8\u6AAC\u7247","Add lemon slices"]]]}},Ls=Object.keys(Pn);function Er(s){return Object.hasOwn(Pn,s)?Pn[s]:void 0}var Ln=(s,e)=>s[e==="en"?1:0],es=Ls.flatMap(s=>{let e=Pn[s];return e.steps.map(([t,i,n,r,a,o],l)=>({id:t,station:i,duration:n,words:r,item:o,index:l,recipe:s,next:a,input:l?e.steps[l-1][4]??"":"",output:a?{kind:"prep",item:a}:{kind:"dish",recipe:s}}))});function ic(s){return s?s.kind==="prep"?s.item:s.kind==="dish"?s.recipe:"bag":""}var nc=new Map;function op(s,e="\u4E92\u52D5"){try{s?window.pillowfort?.gamepad?.setControls({dpad:"wasd",a:{label:e,key:"E"}}):window.pillowfort?.gamepad?.setControls(null)}catch{}}async function lp(s){try{if(window.pillowfort?.storage?.get)return await Promise.race([window.pillowfort.storage.get(s),new Promise(e=>setTimeout(()=>e(null),300))])}catch{}try{return un(s)??nc.get(s)??null}catch{return nc.get(s)??null}}async function cp(s,e){try{if(window.pillowfort?.storage?.set){await Promise.race([window.pillowfort.storage.set(s,e),new Promise(t=>setTimeout(t,300))]);return}}catch{}try{Ds(s,e),nc.set(s,e)}catch{nc.set(s,e)}}var Ua="hk_cafe_lang",zy={"zh-HK":{"game.title":"\u6E2F\u5F0F\u8336\u8A18","lang.toggleLabel":"\u7E41/EN","lang.switchAria":"\u5207\u63DB\u8A9E\u8A00\uFF1A\u7E41\u9AD4\u4E2D\u6587 / English","lang.switchTitle":"\u5207\u63DB\u8A9E\u8A00 (\u7E41/EN)","touch.interact":"\u4E92\u52D5","title.start":"\u958B\u8216","market.title":"\u7121\u76E1\u591C\u5E02","market.best":"\u6700\u4F73\uFF1A{n} \u55AE","market.tier":"\u591C\u5E02 \xB7 {n}","market.lives":"\u53EF\u8D70\u55AE {n} \u6B21","market.stop":"\u6536\u6A94\u8A08\u5206","market.home":"\u8FD4\u56DE\u4E3B\u9801","market.open":"\u591C\u5E02\u958B\u6A94\uFF01","title.menu":"\u9910\u724C","title.helpAria":"\u73A9\u6CD5\u8AAA\u660E","hud.night":"\u7B2C{n}\u665A","hud.nightAria":"\u71DF\u696D\u665A\u6578","hud.timerAria":"\u6642\u9593","hud.clearing":"\u6E05\u5834","hud.cashAria":"\u73FE\u91D1","hud.ordersAria":"\u8A02\u55AE\u9032\u5EA6","hud.checkoutAria":"\u51FA\u53E3\u6536\u9280\u6392\u968A","hud.queueAria":"\u9580\u5916\u7B49\u4F4D","hud.menu":"\u9910\u724C","hud.menuAria":"\u9910\u724C","hud.helpAria":"\u73A9\u6CD5\u8AAA\u660E","hud.soundOnAria":"\u8072\u6548","hud.soundOffAria":"\u975C\u97F3\u4E2D","hud.pauseAria":"\u66AB\u505C","hud.resumeAria":"\u7E7C\u7E8C","hud.heldAria":"\u624B\u4E0A\u98DF\u7269","hud.emptyHands":"\u7A7A\u624B","menu.title":"\u8336\u8A18\u9910\u724C ({count}\u6B3E)","menu.close":"\u6536\u8D77\u9910\u724C","help.title":"\u9EDE\u73A9\uFF1F","help.ctrlTag":"\u64CD\u63A7","help.ctrlBody":"WASD\u8D70\u52D5 \u30FB <b>E</b> \u4E92\u52D5 \u30FB <b>1/2</b> \u63C0\u51B7\u71B1 \u30FB <b>C</b> \u9910\u724C","help.dineTag":"\u5802\u98DF","help.dineBody":"\u843D\u55AE \u2192 \u4F9D\u6B65\u9A5F\u716E\u9910 \u2192 \u4E0A\u83DC \u2192 <b>\u57F7\u67B1</b>","help.checkoutTag":"\u51FA\u53E3\u6536\u9280","help.checkoutBody":"\u5802\u98DF/\u591A\u4EBA\u98DF\u5B8C\u6392\u968A\uFF0C\u884C\u53BB\u51FA\u53E3\u6309 <b>E \u57CB\u55AE</b>\u5148\u6536\u9322","help.takeawayTag":"\u5916\u8CE3","help.takeawayBody":"\u5916\u8CE3\u843D\u55AE \u2192 \u6253\u5305\u67B1 \u2192 \u53D6\u9910\u4EA4\u9910\u5373\u6536\u9322","help.groupTag":"\u591A\u4EBA","help.groupBody":"2 \u6B3E\u9910\u4E0A\u9F4A \u2192 \u51FA\u53E3\u6536\u9280\u57CB\u55AE\u4E00\u6B21","help.close":"\u660E\u6652","pause.title":"\u66AB\u505C","pause.resume":"\u7E7C\u7E8C","pause.restart":"\u91CD\u73A9","summary.title":"\u7B2C {n} \u665A\u7D50\u7B97","summary.orders":"\u8A02\u55AE","summary.lost":"\u6D41\u5931","summary.tonight":"\u4ECA\u665A","summary.cash":"\u73FE\u91D1","summary.nextNight":"\u7B2C {n} \u665A \u2192","upg.fastPrep.name":"\u5FEB\u624B\u7210\u982D","upg.fastPrep.sub":"\u88FD\u4F5C\u5FEB 38%","upg.extraTable.name":"\u52A0\u958B 5 \u865F\u67B1","upg.extraTable.sub":"\u591A 1 \u5F35\u5361\u4F4D","upg.owned":"\u5DF2\u5347\u7D1A \u2713","gameover.win":"\u5927\u65FA\u5E02\uFF01","gameover.done":"\u71DF\u696D\u5B8C\u7D50","gameover.goal":"\u76EE\u6A19","gameover.revenue":"\u7E3D\u984D","gameover.lost":"\u6D41\u5931","gameover.cash":"\u73FE\u91D1","gameover.replay":"\u518D\u73A9\u4E00\u6B21","table.number":"{n}\u865F\u67B1","table.group":"\u591A\u4EBA\u67B1","badge.discard":"\u68C4\u7F6E","badge.clearTable":"\u57F7\u67B1","badge.order":"\u843D\u55AE","badge.groupOrder":"\u591A\u4EBA\u843D\u55AE","badge.takeawayOrder":"\u5916\u8CE3\u843D\u55AE","badge.eating":"\u{1F60B} \u98DF\u7DCA","badge.queuePos":"\u6392{n}","action.clearTable":"\u57F7\u67B1","action.takeOrder":"\u843D\u55AE","action.serve":"\u4E0A\u83DC","action.checkoutPay":"\u57CB\u55AE ${amount}","action.waitCheckout":"\u7B49\u5BA2\u57CB\u55AE","action.handsFull":"\u96D9\u624B\u5DF2\u6EFF","action.pickupItem":"\u651E{item}","action.takeawayOrder":"\u5916\u8CE3\u843D\u55AE","action.pack":"\u6253\u5305","action.handoff":"\u4EA4\u9910","action.packFirst":"\u8981\u5148\u6253\u5305","action.discard":"\u68C4\u7F6E\u91CD\u6574","next.serveOrPack":"\u4E0A\u83DC/\u6253\u5305","next.deliver":"\u9001\u9910","next.pickupCounter":"\u5916\u8CE3\u53D6\u9910","next.handoff":"\u4EA4\u9910","toast.openShop":"\u958B\u8216\uFF01","toast.openNight":"\u7B2C {n} \u665A \u958B\u8216\uFF01","toast.rush":"\u5C3E\u5E02\u9AD8\u5CF0\uFF01","toast.combo":"\u6E96\u6642\u9023\u55AE \xD7{n}","popup.scorched":"\u904E\u706B\uFF01","toast.clearing":"\u622A\u55AE\u6E05\u5834\uFF01\u6536\u9F4A\u5C3E\u55AE","toast.tutDineIn":"\u5802\u98DF\uFF1A\u843D\u55AE \u2192 \u4E0A\u83DC \u2192 \u51FA\u53E3\u6536\u9280\u57CB\u55AE","toast.tutTakeaway":"\u5916\u8CE3\uFF1A\u843D\u55AE \u2192 \u6253\u5305 \u2192 \u53D6\u9910\u5373\u6536\u9322","toast.tutGroup":"\u591A\u4EBA\uFF1A\u5169\u9053\u4E0A\u9F4A \u2192 \u51FA\u53E3\u6536\u9280\u57CB\u55AE","toast.tutCheckout":"\u5BA2\u4EBA\u53BB\u51FA\u53E3\u6536\u9280\u6392\u968A\uFF0C\u6309 E \u57CB\u55AE\uFF01","toast.tableLeft":"{table} \u7B49\u5514\u5207\uFF01","toast.groupLeft":"\u591A\u4EBA\u67B1 \u7B49\u5514\u5207\uFF01","toast.checkoutLeft":"\u6536\u9280\u6392\u968A\u7B49\u5514\u5207\uFF01","toast.takeawayLeft":"\u5916\u8CE3\u5BA2 \u7B49\u5514\u5207\uFF01","toast.emptyHands":"\u7A7A\u624B\uFF01","toast.bagToPickup":"\u5916\u8CE3\u888B\u8981\u53BB\u53D6\u9910\uFF01","toast.prepNotReady":"{item} \u672A\u6574\u597D\uFF01{hint}","toast.prepNotReadyShort":"{item} \u672A\u6574\u597D\uFF01","toast.wrongTemp":"\u932F\u51B7\u71B1\uFF01\u8981 {recipe}","toast.wrongDish":"\u9001\u932F\u9910\uFF01\u8981 {recipe}","toast.alreadyServed":"\u5DF2\u6709{recipe}\uFF01","toast.wrongGroupDish":"\u9001\u932F\u9910\uFF01\u7747\u6E05\u5957\u9910\u9805\u76EE","toast.noMatchingTakeaway":"\u7121\u5C0D\u61C9\u5916\u8CE3\u55AE\uFF01","toast.packFirst":"\u53BB\u6253\u5305\u67B1\u6253\u5305\u5148\uFF01","toast.customerGone":"\u5BA2\u4EBA\u5DF2\u96E2\u958B\uFF01","toast.handsFull":"\u96D9\u624B\u5DF2\u6EFF\uFF01\u5148\u653E\u4F4E\u6216\u68C4\u7F6E","toast.wrongIngredient":"\u6750\u6599\u5514\u5571\uFF0C\u53BB\u68C4\u7F6E\u5340\u91CD\u6574","popup.ready":"{item} \u6574\u597D\uFF01","popup.dineIn":"\u5802\u98DF\uFF01","popup.takeaway":"\u5916\u8CE3\uFF01","popup.group":"\u591A\u4EBA\u5957\u9910\uFF01","popup.left":"\u8D70\u5497\uFF01","popup.groupLeft":"\u591A\u4EBA\u67B1\u8D70\u5497\uFF01","popup.clearAndPay":"\u57F7\u67B1\uFF0B\u57CB\u55AE\uFF01","popup.goPay":"\u53BB\u51FA\u53E3\u57CB\u55AE\uFF01","popup.walkout":"\u8D70\u55AE\uFF01","popup.takeawayNumLeft":"{code} \u8D70\u5497\uFF01","popup.takeawayLeft":"\u5916\u8CE3\u8D70\u5497\uFF01","popup.cleaned":"\u57F7\u4E7E\u6DE8\uFF01","popup.orderItem":"{item}\uFF01","popup.serveTip":"\u958B\u9910 \u2605+${tip}","popup.serveGood":"\u958B\u9910\uFF01","popup.wrongDish":"\u932F\u9910\uFF01","popup.comboDoneTip":"\u5957\u9910\u9F4A \u2605+${tip}","popup.comboDone":"\u5957\u9910\u9F4A\uFF01","popup.paidTip":"+${amount} \u57CB\u55AE\u2605","popup.paid":"+${amount} \u57CB\u55AE","popup.packed":"{code} \u6253\u5305\u597D\uFF01","popup.takeawayPaidTip":"+${amount} \u5916\u8CE3\u2605","popup.takeawayPaid":"+${amount} \u5916\u8CE3","popup.pickedUp":"\u651E\u8D77 {item}","popup.discarded":"\u5DF2\u68C4\u7F6E\u91CD\u6574","sign.menuTitle":"\u6E2F \u5F0F \u8336 \u8A18","sign.menuLine1":"\u83E0\u863F\u5305$18\u30FB\u83E0\u863F\u6CB9$25\u30FB\u5976\u8336$20\u30FB\u9910\u86CB\u9EB5$38","sign.menuLine2":"\u897F\u591A$32\u30FB\u516C\u53F8\u6CBB$36\u30FB\u9B5A\u86CB$28\u30FB\u5802\u98DF\u51FA\u53E3\u57CB\u55AE","sign.neonTitle":"\u6E2F \u5F0F \u8336 \u8A18","sign.neonSub":"\u5802\u98DF \u30FB \u5916\u8CE3 \u30FB \u5976\u8336"},en:{"game.title":"Hong Kong Caf\xE9","lang.toggleLabel":"\u7E41/EN","lang.switchAria":"Switch Language: Traditional Chinese / English","lang.switchTitle":"Switch Language (\u7E41/EN)","touch.interact":"Act","title.start":"Open Shop","market.title":"Endless Night Market","market.best":"Best: {n} orders","market.tier":"Market \xB7 {n}","market.lives":"{n} misses left","market.stop":"Close & Score","market.home":"Main Menu","market.open":"Night Market is open!","title.menu":"Menu","title.helpAria":"How to Play","hud.night":"Night {n}","hud.nightAria":"Current Night","hud.timerAria":"Shift Timer","hud.clearing":"Closing","hud.cashAria":"Cash","hud.ordersAria":"Order Goal","hud.checkoutAria":"Exit Checkout Queue","hud.queueAria":"Waiting Outside","hud.menu":"Menu","hud.menuAria":"Recipe Menu","hud.helpAria":"How to Play","hud.soundOnAria":"Sound On","hud.soundOffAria":"Muted","hud.pauseAria":"Pause","hud.resumeAria":"Resume","hud.heldAria":"Held Item","hud.emptyHands":"Empty","menu.title":"Caf\xE9 Menu ({count} Items)","menu.close":"Close Menu","help.title":"How to Play","help.ctrlTag":"Controls","help.ctrlBody":"WASD Move \xB7 <b>E</b> Act \xB7 <b>1/2</b> Hot/Iced \xB7 <b>C</b> Menu","help.dineTag":"Dine-In","help.dineBody":"Order \u2192 Cook Steps \u2192 Serve \u2192 <b>Clear Table</b>","help.checkoutTag":"Checkout","help.checkoutBody":"Diners queue at exit register \u2014 press <b>E Pay</b> to collect","help.takeawayTag":"To-Go","help.takeawayBody":"Take Order \u2192 Pack at Bench \u2192 Handoff at Pickup","help.groupTag":"Group","help.groupBody":"Serve both dishes \u2192 Pays once at Exit Checkout","help.close":"Got It","pause.title":"Paused","pause.resume":"Resume","pause.restart":"Restart","summary.title":"Night {n} Summary","summary.orders":"Orders","summary.lost":"Lost","summary.tonight":"Tonight","summary.cash":"Cash","summary.nextNight":"Night {n} \u2192","upg.fastPrep.name":"Turbo Burners","upg.fastPrep.sub":"38% faster prep","upg.extraTable.name":"Unlock Table 5","upg.extraTable.sub":"+1 dining booth","upg.owned":"Owned \u2713","gameover.win":"Full House!","gameover.done":"Shift Complete","gameover.goal":"Goal","gameover.revenue":"Revenue","gameover.lost":"Lost","gameover.cash":"Cash","gameover.replay":"Play Again","table.number":"Table {n}","table.group":"Group","badge.discard":"Trash","badge.clearTable":"Clear","badge.order":"Order","badge.groupOrder":"Group Order","badge.takeawayOrder":"To-Go Order","badge.eating":"\u{1F60B} Eating","badge.queuePos":"Q{n}","action.clearTable":"Clear","action.takeOrder":"Order","action.serve":"Serve","action.checkoutPay":"Pay ${amount}","action.waitCheckout":"Walking to Pay","action.handsFull":"Hands Full","action.pickupItem":"Take {item}","action.takeawayOrder":"To-Go Order","action.pack":"Pack","action.handoff":"Handoff","action.packFirst":"Pack First","action.discard":"Discard","next.serveOrPack":"Serve/Pack","next.deliver":"Deliver","next.pickupCounter":"Pickup","next.handoff":"Handoff","toast.openShop":"Shop Open!","toast.openNight":"Night {n} Open!","toast.rush":"Late Rush!","toast.combo":"On-time combo \xD7{n}","popup.scorched":"Overcooked!","toast.clearing":"Last Orders! Finish Remaining","toast.tutDineIn":"Dine-In: Order \u2192 Serve \u2192 Pay at Exit Register","toast.tutTakeaway":"To-Go: Order \u2192 Pack \u2192 Handoff & Collect","toast.tutGroup":"Group: Serve Both \u2192 Pay at Exit Register","toast.tutCheckout":"Guest queued at Exit Register \u2014 press E to Pay!","toast.tableLeft":"{table} ran out of patience!","toast.groupLeft":"Group table walked out!","toast.checkoutLeft":"Checkout guest left!","toast.takeawayLeft":"To-Go guest left!","toast.emptyHands":"Hands empty!","toast.bagToPickup":"Take bagged orders to Pickup!","toast.prepNotReady":"{item} not done! {hint}","toast.prepNotReadyShort":"{item} not finished!","toast.wrongTemp":"Wrong temp! Wants {recipe}","toast.wrongDish":"Wrong dish! Wants {recipe}","toast.alreadyServed":"Already served {recipe}!","toast.wrongGroupDish":"Wrong dish! Check group combo","toast.noMatchingTakeaway":"No matching To-Go order!","toast.packFirst":"Pack it at Packing Bench first!","toast.customerGone":"Guest already left!","toast.handsFull":"Hands full! Serve or discard","toast.wrongIngredient":"Wrong item \u2014 discard to reset","popup.ready":"{item} Ready!","popup.dineIn":"Dine-In!","popup.takeaway":"To-Go!","popup.group":"Group Combo!","popup.left":"Left!","popup.groupLeft":"Group Left!","popup.clearAndPay":"Clear + Pay!","popup.goPay":"Pay at Exit!","popup.walkout":"Walkout!","popup.takeawayNumLeft":"{code} Left!","popup.takeawayLeft":"To-Go Left!","popup.cleaned":"Cleared!","popup.orderItem":"{item}!","popup.serveTip":"Served \u2605+${tip}","popup.serveGood":"Served!","popup.wrongDish":"Wrong!","popup.comboDoneTip":"Combo \u2605+${tip}","popup.comboDone":"Combo Done!","popup.paidTip":"+${amount} Paid\u2605","popup.paid":"+${amount} Paid","popup.packed":"{code} Packed!","popup.takeawayPaidTip":"+${amount} To-Go\u2605","popup.takeawayPaid":"+${amount} To-Go","popup.pickedUp":"Took {item}","popup.discarded":"Discarded","sign.menuTitle":"HONG KONG CAF\xC9","sign.menuLine1":"Bolo Bun $18 \xB7 Milk Tea $20 \xB7 Noodles $38","sign.menuLine2":"Toast $32 \xB7 Club $36 \xB7 Fishballs $28 \xB7 Pay at Exit","sign.neonTitle":"HK CAF\xC9","sign.neonSub":"DINE-IN \xB7 TO-GO \xB7 MILK TEA"}},sc={"zh-HK":{pineapple_bun:{name:"\u83E0\u863F\u5305",short:"\u83E0\u863F\u5305",stepSummary:"\u9EB5\u5305\u6AC3\u5373\u651E",stepVerbs:["\u5373\u651E"]},pineapple_butter:{name:"\u83E0\u863F\u6CB9",short:"\u83E0\u863F\u6CB9",stepSummary:"\u9EB5\u5305\u6AC3 \u2192 \u5099\u9910\u677F\u593E\u6CB9",stepVerbs:["\u651E\u5305","\u5207\u593E\u725B\u6CB9"]},hot_milk_tea:{name:"\u71B1\u5976\u8336",short:"\u71B1\u5976\u8336",stepSummary:"\u8336\u58FA \u2192 \u676F\u67B6\u71B1\u676F",stepVerbs:["\u7172\u8336","\u71B1\u676F\u6C96\u5976"]},iced_milk_tea:{name:"\u51CD\u5976\u8336",short:"\u51CD\u5976\u8336",stepSummary:"\u8336\u58FA \u2192 \u676F\u67B6\u51CD\u676F \u2192 \u51B0\u6AC3",stepVerbs:["\u7172\u8336","\u51CD\u676F\u6C96\u5976","\u52A0\u51B0"]},iced_lemon_tea:{name:"\u51CD\u6AB8\u8336",short:"\u51CD\u6AB8\u8336",stepSummary:"\u8336\u58FA \u2192 \u5099\u9910\u677F\u7BE4\u6AB8 \u2192 \u51B0\u6AC3",stepVerbs:["\u7172\u8336","\u7BE4\u6AB8\u6AAC","\u52A0\u51B0"]},yuenyeung:{name:"\u9D1B\u9D26",short:"\u9D1B\u9D26",stepSummary:"\u8336\u58FA \u2192 \u5496\u5561\u6A5F \u2192 \u676F\u67B6\u6DF7\u5408",stepVerbs:["\u7172\u8336","\u62C9\u5561","\u6DF7\u5408\u4E0A\u676F"]},luncheon_noodles:{name:"\u9910\u86CB\u9EB5",short:"\u9910\u86CB\u9EB5",stepSummary:"\u716E\u9EB5\u7210 \u2192 \u5099\u9910\u677F\u88DD\u7897 \u2192 \u714E\u677F",stepVerbs:["\u70DA\u9EB5","\u6488\u5165\u7897","\u52A0\u714E\u9910\u86CB"]},french_toast:{name:"\u897F\u591A\u58EB",short:"\u897F\u591A\u58EB",stepSummary:"\u5099\u9910\u677F\u6CBE\u86CB \u2192 \u714E\u677F \u2192 \u6DCB\u7CD6\u6F3F",stepVerbs:["\u6CBE\u86CB\u6F3F","\u714E\u91D1\u9EC3","\u6DCB\u7CD6\u6F3F"]},club_sandwich:{name:"\u516C\u53F8\u4E09\u6587\u6CBB",short:"\u516C\u53F8\u6CBB",stepSummary:"\u714E\u677F\u70D8\u5E95 \u2192 \u5099\u9910\u677F\u593E\u9921 \u2192 \u659C\u5207",stepVerbs:["\u70D8\u591A\u58EB","\u593E\u706B\u817F\u86CB\u83DC","\u659C\u5207\u4E0A\u789F"]},curry_fishballs:{name:"\u5496\u55B1\u9B5A\u86CB",short:"\u9B5A\u86CB",stepSummary:"\u5496\u55B1\u934B \u2192 \u5099\u9910\u677F\u4E32\u8D77",stepVerbs:["\u7086\u9B5A\u86CB","\u4E32\u8D77\u4E0A\u789F"]}},en:{pineapple_bun:{name:"Pineapple Bun",short:"Bolo Bun",stepSummary:"Bakery grab",stepVerbs:["Grab"]},pineapple_butter:{name:"Butter Bolo Bun",short:"Bolo Oil",stepSummary:"Bakery \u2192 Prep butter",stepVerbs:["Grab Bun","Add Butter"]},hot_milk_tea:{name:"Hot Milk Tea",short:"Hot Tea",stepSummary:"Kettle \u2192 Cups (Hot)",stepVerbs:["Brew Tea","Hot Milk"]},iced_milk_tea:{name:"Iced Milk Tea",short:"Iced Tea",stepSummary:"Kettle \u2192 Cups (Cold) \u2192 Ice",stepVerbs:["Brew Tea","Cold Milk","Add Ice"]},iced_lemon_tea:{name:"Iced Lemon Tea",short:"Lemon Tea",stepSummary:"Kettle \u2192 Prep lemon \u2192 Ice",stepVerbs:["Brew Tea","Muddle Lemon","Add Ice"]},yuenyeung:{name:"Yuenyeung",short:"Yuenyeung",stepSummary:"Kettle \u2192 Espresso \u2192 Cups",stepVerbs:["Brew Tea","Pull Shot","Mix Cup"]},luncheon_noodles:{name:"Spam & Egg Noodles",short:"Spam Ndl",stepSummary:"Stove \u2192 Prep bowl \u2192 Griddle",stepVerbs:["Boil Ndl","Bowl It","Add Spam&Egg"]},french_toast:{name:"HK French Toast",short:"Fr. Toast",stepSummary:"Prep egg \u2192 Griddle \u2192 Syrup",stepVerbs:["Dip Egg","Pan-Fry","Add Syrup"]},club_sandwich:{name:"Club Sandwich",short:"Club Sdw",stepSummary:"Griddle \u2192 Prep fill \u2192 Slice",stepVerbs:["Toast","Layer Fill","Slice"]},curry_fishballs:{name:"Curry Fishballs",short:"Fishballs",stepSummary:"Curry Pot \u2192 Prep skewer",stepVerbs:["Simmer","Skewer"]}}},hp={"zh-HK":{brewed_tea:{name:"\u8336\u5E95",short:"\u8336\u5E95",nextHint:"\u676F\u67B6(\u5976) / \u5099\u9910\u677F(\u6AB8) / \u5496\u5561\u6A5F(\u9D1B\u9D26)"},cold_milk_tea_base:{name:"\u51CD\u5976\u8336\u5E95",short:"\u51CD\u5976\u5E95",nextHint:"\u53BB\u51B0\u6AC3\u52A0\u51B0"},lemon_tea_base:{name:"\u6AB8\u8336\u5E95",short:"\u6AB8\u8336\u5E95",nextHint:"\u53BB\u51B0\u6AC3\u52A0\u51B0"},tea_with_coffee:{name:"\u8336\u5561\u5E95",short:"\u8336\u5561\u5E95",nextHint:"\u53BB\u676F\u67B6\u6DF7\u5408"},boiled_noodles:{name:"\u719F\u9EB5",short:"\u719F\u9EB5",nextHint:"\u53BB\u5099\u9910\u677F\u88DD\u7897"},noodle_bowl:{name:"\u6E6F\u9EB5\u7897",short:"\u9EB5\u7897",nextHint:"\u53BB\u714E\u677F\u52A0\u9910\u86CB"},egg_bread:{name:"\u86CB\u6F3F\u5305",short:"\u86CB\u6F3F\u5305",nextHint:"\u53BB\u714E\u677F\u714E\u897F\u591A"},fried_toast:{name:"\u714E\u897F\u591A",short:"\u714E\u897F\u591A",nextHint:"\u53BB\u5099\u9910\u677F\u6DCB\u7CD6\u6F3F"},toasted_bread:{name:"\u70D8\u591A\u58EB",short:"\u70D8\u591A\u58EB",nextHint:"\u53BB\u5099\u9910\u677F\u593E\u9921"},assembled_sandwich:{name:"\u672A\u5207\u4E09\u6587\u6CBB",short:"\u672A\u5207\u6CBB",nextHint:"\u55BA\u5099\u9910\u677F\u659C\u5207"},simmered_fishballs:{name:"\u5496\u55B1\u9B5A\u86CB\u6599",short:"\u934B\u9B5A\u86CB",nextHint:"\u53BB\u5099\u9910\u677F\u4E32\u8D77"}},en:{brewed_tea:{name:"Brewed Tea",short:"Tea Base",nextHint:"Cups (Milk) / Prep (Lemon) / Espresso"},cold_milk_tea_base:{name:"Cold Tea Base",short:"Cold Base",nextHint:"Add ice at Ice Bin"},lemon_tea_base:{name:"Lemon Tea Base",short:"Lemon Base",nextHint:"Add ice at Ice Bin"},tea_with_coffee:{name:"Tea+Coffee",short:"Tea+Esp",nextHint:"Mix at Cups"},boiled_noodles:{name:"Boiled Noodles",short:"Noodles",nextHint:"Bowl at Prep"},noodle_bowl:{name:"Noodle Bowl",short:"Ndl Bowl",nextHint:"Top at Griddle"},egg_bread:{name:"Egg Bread",short:"Egg Bread",nextHint:"Fry at Griddle"},fried_toast:{name:"Fried Toast",short:"Fry Toast",nextHint:"Syrup at Prep"},toasted_bread:{name:"Toasted Bread",short:"Toast",nextHint:"Fill at Prep"},assembled_sandwich:{name:"Uncut Club",short:"Uncut",nextHint:"Slice at Prep"},simmered_fishballs:{name:"Simmered Balls",short:"Pot Balls",nextHint:"Skewer at Prep"}}},Gy={"zh-HK":{bakery:"\u9EB5\u5305\u6AC3",kettle:"\u8336\u58FA",espresso:"\u5496\u5561\u6A5F",cup:"\u676F\u67B6",ice:"\u51B0\u6AC3",stove:"\u716E\u9EB5\u7210",griddle:"\u714E\u677F",curry:"\u5496\u55B1\u934B",prep:"\u5099\u9910\u677F"},en:{bakery:"Bakery",kettle:"Kettle",espresso:"Espresso",cup:"Cups",ice:"Ice Bin",stove:"Stove",griddle:"Griddle",curry:"Curry Pot",prep:"Prep"}},Vy={"zh-HK":{exit_register:"\u51FA\u53E3\u6536\u9280",packing:"\u6253\u5305\u67B1",cashier:"\u5916\u8CE3\u843D\u55AE",pickup:"\u5916\u8CE3\u53D6\u9910",discard:"\u68C4\u7F6E\u5340"},en:{exit_register:"Checkout",packing:"Packing",cashier:"To-Go Order",pickup:"Pickup",discard:"Discard"}},up={"zh-HK":{take_bun:{label:"\u83E0\u863F\u5305",verb:"\u651E\u83E0\u863F\u5305"},brew_tea:{label:"\u8336\u5E95",verb:"\u7172\u8336"},pull_coffee:{label:"\u8336\u5561\u5E95",verb:"\u62C9\u5561"},pour_hot_tea:{label:"\u71B1\u5976\u8336",verb:"\u71B1\u676F\u6C96\u5976"},pour_cold_tea:{label:"\u51CD\u5976\u8336\u5E95",verb:"\u51CD\u676F\u6C96\u5976"},mix_yuenyeung:{label:"\u9D1B\u9D26",verb:"\u6DF7\u5408\u9D1B\u9D26"},ice_milk_tea:{label:"\u51CD\u5976\u8336",verb:"\u52A0\u51B0"},ice_lemon_tea:{label:"\u51CD\u6AB8\u8336",verb:"\u52A0\u51B0"},boil_noodles:{label:"\u719F\u9EB5",verb:"\u70DA\u9EB5"},simmer_fishballs:{label:"\u5496\u55B1\u9B5A\u86CB",verb:"\u7086\u9B5A\u86CB"},toast_bread:{label:"\u70D8\u591A\u58EB",verb:"\u70D8\u591A\u58EB"},fry_luncheon_egg:{label:"\u9910\u86CB\u9EB5",verb:"\u52A0\u714E\u9910\u86CB"},fry_french_toast:{label:"\u714E\u897F\u591A",verb:"\u714E\u897F\u591A"},dip_egg_bread:{label:"\u86CB\u6F3F\u5305",verb:"\u6CBE\u86CB\u6F3F"},butter_bun:{label:"\u83E0\u863F\u6CB9",verb:"\u5207\u593E\u725B\u6CB9"},muddle_lemon:{label:"\u6AB8\u8336\u5E95",verb:"\u7BE4\u6AB8\u6AAC"},scoop_noodles:{label:"\u6E6F\u9EB5\u7897",verb:"\u6488\u5165\u7897"},plate_syrup:{label:"\u897F\u591A\u58EB",verb:"\u6DCB\u7CD6\u6F3F"},assemble_club:{label:"\u593E\u9921\u4E09\u6587\u6CBB",verb:"\u593E\u706B\u817F\u86CB\u83DC"},slice_club:{label:"\u516C\u53F8\u4E09\u6587\u6CBB",verb:"\u659C\u5207\u4E0A\u789F"},skewer_fishballs:{label:"\u5496\u55B1\u9B5A\u86CB",verb:"\u4E32\u8D77\u4E0A\u789F"}},en:{take_bun:{label:"Bolo Bun",verb:"Grab Bun"},brew_tea:{label:"Tea Base",verb:"Brew Tea"},pull_coffee:{label:"Tea+Esp",verb:"Pull Shot"},pour_hot_tea:{label:"Hot Tea",verb:"Hot Milk"},pour_cold_tea:{label:"Cold Tea",verb:"Cold Milk"},mix_yuenyeung:{label:"Yuenyeung",verb:"Mix Cup"},ice_milk_tea:{label:"Iced Tea",verb:"Add Ice"},ice_lemon_tea:{label:"Lemon Tea",verb:"Add Ice"},boil_noodles:{label:"Noodles",verb:"Boil Ndl"},simmer_fishballs:{label:"Fishballs",verb:"Simmer"},toast_bread:{label:"Toast",verb:"Toast"},fry_luncheon_egg:{label:"Spam Ndl",verb:"Add Spam&Egg"},fry_french_toast:{label:"Fry Toast",verb:"Pan-Fry"},dip_egg_bread:{label:"Egg Bread",verb:"Dip Egg"},butter_bun:{label:"Bolo Oil",verb:"Add Butter"},muddle_lemon:{label:"Lemon Base",verb:"Muddle Lemon"},scoop_noodles:{label:"Ndl Bowl",verb:"Bowl It"},plate_syrup:{label:"Fr. Toast",verb:"Add Syrup"},assemble_club:{label:"Uncut Club",verb:"Layer Fill"},slice_club:{label:"Club Sdw",verb:"Slice"},skewer_fishballs:{label:"Fishballs",verb:"Skewer"}}};function gu(s){return s==="en"||s==="zh-HK"?s:null}function Wy(){try{let s=gu(window.localStorage.getItem(Ua));if(s)return s}catch{}return"zh-HK"}var bt=Wy(),_u=new Set;function Ki(){return bt}function Ar(s=bt){try{document.documentElement.lang=s,document.title=J("game.title",void 0,s)}catch{}}function Rr(s,e=!0){if(s===bt){Ar(s);return}if(bt=s,Ar(s),e){try{window.localStorage.setItem(Ua,s)}catch{}cp(Ua,s)}for(let t of _u)t(s)}function xu(){let s=bt==="zh-HK"?"en":"zh-HK";return Rr(s,!0),s}function dp(s){return _u.add(s),()=>_u.delete(s)}async function fp(){let s=!1;try{s=gu(window.localStorage.getItem(Ua))!==null}catch{s=!1}if(s){Ar(bt);return}let e=gu(await lp(Ua));e&&e!==bt?Rr(e,!1):Ar(bt)}function J(s,e,t=bt){let i=zy[t][s];return e?i.replace(/\{(\w+)\}/g,(n,r)=>e[r]!==void 0?String(e[r]):`{${r}}`):i}function Fa(s,e=bt){if(!s)return"";if(s.kind==="key"){let t=s.params?Object.fromEntries(Object.entries(s.params).map(([i,n])=>[i,Xy(n,e)])):void 0;return J(s.key,t,e)}if(s.kind==="group_order_pair"){let t=e==="zh-HK"?"\uFF0B":" + ";return`${fi(s.items[0],e)}${t}${fi(s.items[1],e)}`}return s.kind==="group_partial"?`\u2713 ${fi(s.recipe,e)} (1/2)`:s.kind==="takeaway_ticket"?`${s.code} ${fi(s.recipe,e)}`:s.kind==="intermediate_hint"?ac(s.item,e):""}function Xy(s,e){return typeof s=="string"||typeof s=="number"?s:"recipe"in s?fi(s.recipe,e):"intermediate"in s?rc(s.intermediate,e):"intermediateHint"in s?ac(s.intermediateHint,e):"held"in s?za(s.held,e):"tableId"in s?oc(s.tableId,e):""}function pp(s,e=bt){let t=Er(s);return t?Ln(t.names,e):sc[e][s].name}function fi(s,e=bt){let t=Er(s);return t?Ln(t.names,e):sc[e][s].short}function mp(s,e=bt){let t=Er(s);return t?t.steps.map(i=>Ln(i[3],e)).join(" \u2192 "):sc[e][s].stepSummary}function Zt(s,e,t=bt){let i=Er(s);return i?i.steps[e]?Ln(i.steps[e][3],t):"":sc[t][s].stepVerbs[e]??""}function rc(s,e=bt){let t=es.find(i=>i.next===s&&i.item);return t?.item?Ln(t.item,e):hp[e][s].short}function ac(s,e=bt){let t=es.find(i=>i.next===s&&i.item);return t?.item?Ln(Er(t.recipe).steps[t.index+1][3],e):hp[e][s].nextHint}function Vt(s,e=bt){return Gy[e][s]}function Ha(s,e=bt){return Vy[e][s]}function oc(s,e=bt){return J("table.number",{n:s},e)}function yu(s=bt){return J("table.group",void 0,s)}function gp(s,e=bt){return up[e][s]?.label??Ln(es.find(i=>i.id===s).words,e)}function _p(s,e=bt){return up[e][s]?.verb??Ln(es.find(i=>i.id===s).words,e)}function za(s,e=bt){return s?s.kind==="dish"?fi(s.recipe,e):s.kind==="prep"?rc(s.item,e):`${`#${String(s.orderNumber).padStart(2,"0")}`} ${fi(s.recipe,e)}`:J("hud.emptyHands",void 0,e)}function Cr(s,e=bt){let t=s.getContext("2d");if(!t)return;let i=s.width,n=s.height;t.clearRect(0,0,i,n),t.fillStyle="#153a31",t.fillRect(0,0,i,n),t.strokeStyle="#e5b34b",t.lineWidth=8,t.strokeRect(10,10,i-20,n-20);let r=e==="en"?'"LilitaOne", "VarelaRound", sans-serif':'"PingFang HK", "Noto Sans TC", "Microsoft JhengHei", sans-serif';t.textAlign="center",t.fillStyle="#ffe9b8",t.font=e==="en"?`bold 38px ${r}`:`bold 40px ${r}`,t.fillText(J("sign.menuTitle",void 0,e),i/2,60);let a=e==="en"?'bold 18px "VarelaRound", sans-serif':'bold 21px "PingFang HK", "Noto Sans TC", "Microsoft JhengHei", sans-serif';t.fillStyle="#ffd166",t.font=a,t.fillText(J("sign.menuLine1",void 0,e),i/2,110),t.fillStyle="#a8e6cf",t.fillText(J("sign.menuLine2",void 0,e),i/2,152)}function Ir(s,e=bt){let t=s.getContext("2d");if(!t)return;let i=s.width,n=s.height;t.clearRect(0,0,i,n),t.fillStyle="#120c1a",t.fillRect(0,0,i,n),t.strokeStyle="#ff4b9a",t.lineWidth=10,t.strokeRect(16,16,i-32,n-32),t.strokeStyle="#3ef2e5",t.lineWidth=5,t.strokeRect(28,28,i-56,n-56);let r=e==="en"?'"LilitaOne", "VarelaRound", sans-serif':'"PingFang HK", "Noto Sans TC", "Microsoft JhengHei", sans-serif';t.textAlign="center",t.fillStyle="#ff7ab8",t.font=e==="en"?`bold 66px ${r}`:`bold 62px ${r}`,t.fillText(J("sign.neonTitle",void 0,e),i/2,128),t.fillStyle="#6cf7ec",t.font=e==="en"?'bold 26px "VarelaRound", sans-serif':'bold 34px "PingFang HK", "Noto Sans TC", "Microsoft JhengHei", sans-serif',t.fillText(J("sign.neonSub",void 0,e),i/2,194)}var lc=class{mode="webgl";renderer;scene;camera;composer=null;bloomPass=null;sim;canvas;templates={};playerGroup=new Mt;playerModel;playerArmL;playerArmR;playerLegL;playerLegR;playerTray;currentHeldKey="";currentHeldMesh;tableGroups=new Map;tableDirtyVisuals=new Map;groupDishVisuals=[null,null];groupDishKeys=["",""];customerVisuals=new Map;stationReadyMeshes={};highlightRing;rainLines;rainPositions;windowCanvas;windowCtx;windowTex;raindrops=[];neonLights=[];clockMinuteHand;menuSignCanvas;menuSignTex;neonSignCanvas;neonSignTex;elapsed=0;constructor(e,t){this.canvas=e,this.sim=t;let i;try{i=new La({canvas:e,antialias:!0,powerPreference:"high-performance"})}catch{i=new La({canvas:e,antialias:!1})}if(!i.getContext())throw i.dispose(),new Error("WebGL context unavailable");this.renderer=i,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=vt,this.renderer.toneMapping=Es,this.renderer.toneMappingExposure=1.15,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ws,this.scene=new Zr,this.scene.background=new Ee(726556),this.scene.fog=new Yr(726556,.011),this.camera=new Pt(At.fov,16/9,At.near,At.far),this.camera.position.set(At.pos.x,At.pos.y,At.pos.z),this.camera.lookAt(At.lookAt.x,At.lookAt.y,At.lookAt.z);try{let o=new jl(this.renderer);o.addPass(new Ql(this.scene,this.camera));let l=new Tr(new Re(800,600),.18,.38,.92);o.addPass(l),o.addPass(new ec),this.composer=o,this.bloomPass=l}catch{this.composer=null,this.bloomPass=null}let r=new aa(.76,.94,36);r.rotateX(-Math.PI/2);let a=new li({color:16765530,transparent:!0,opacity:.92,side:hi});this.highlightRing=new ee(r,a),this.highlightRing.position.y=.04,this.highlightRing.visible=!1,this.scene.add(this.highlightRing),this.scene.add(this.playerGroup),this.setupLighting(),this.buildCafeArchitecture(),this.buildServiceFurniture(),this.buildExtraKitchenStations(),this.buildRainAndNeonExterior(),this.resize()}createTakeawayBagMesh(){let e=new Mt,t=new le({color:13211227,roughness:.8}),i=new le({color:12988971,roughness:.5}),n=new le({color:6043164,roughness:.7}),r=new ee(new Se(.24,.28,.16),t);r.position.y=.14,r.castShadow=!0,e.add(r);let a=new ee(new Se(.246,.06,.166),i);a.position.y=.15,e.add(a);let o=new ee(new Se(.24,.04,.12),t);o.position.y=.29,e.add(o);let l=new ee(new oa(.06,.012,6,12,Math.PI),n);return l.position.y=.3,e.add(l),e}createItemMesh(e){if(e==="bag")return this.createTakeawayBagMesh();if((e==="pineapple_butter"||e==="pineapple_bun")&&this.templates.dish_bun){let o=this.templates.dish_bun.clone();return o.scale.setScalar(e==="pineapple_bun"?.96:1.1),o}if(e==="hot_milk_tea"&&this.templates.dish_tea){let o=this.templates.dish_tea.clone();return o.scale.setScalar(1.15),o}let t=new Mt,i=new le({color:16052195,roughness:.35}),n=new ee(new nt(.18,.15,.025,14),i);n.position.y=.015,t.add(n);let r=$l(e);if(r){for(let[o,l,c,h,u,d,f,g]of r){let _=o==="box"?new Se(d,f,g):o==="dot"?new ys(.5,10,8):new nt(d/2,d*.44,f,14),m=new le({color:l,roughness:o==="disk"?.43:.63}),p=new ee(_,m);o==="dot"&&p.scale.set(d,f,g),p.position.set(c,h,u),t.add(p)}return t}if(e==="iced_milk_tea"||e==="cold_milk_tea_base"||e==="iced_lemon_tea"||e==="lemon_tea_base"){let o=e.includes("lemon"),l=e==="iced_milk_tea"||e==="iced_lemon_tea",c=new le({color:o?12077848:13929542,roughness:.25}),h=new ee(new nt(.095,.075,.24,12),c);if(h.position.y=.14,t.add(h),o){let u=new ee(new nt(.065,.065,.02,10),new le({color:16770125,roughness:.4}));u.position.set(.02,.22,0),u.rotation.z=.5,t.add(u)}if(l){let u=new le({color:14087423,roughness:.15}),d=new ee(new Se(.05,.05,.05),u);d.position.set(-.02,.25,.02),t.add(d);let f=new ee(new nt(.01,.01,.16,6),new le({color:o?4040830:2985174}));f.position.set(.03,.3,0),f.rotation.z=-.22,t.add(f)}return t}if(e==="yuenyeung"||e==="tea_with_coffee"||e==="brewed_tea"){let o=new le({color:16249576,roughness:.3}),l=new ee(new nt(.1,.08,.15,12),o);l.position.y=.09,t.add(l);let c=e==="brewed_tea"?9388824:6042653,h=new ee(new nt(.092,.092,.02,12),new le({color:c,roughness:.3}));return h.position.y=.165,t.add(h),t}if(e==="luncheon_noodles"||e==="noodle_bowl"||e==="boiled_noodles"){let o=new ee(new nt(.17,.11,.12,14),new le({color:e==="luncheon_noodles"?14235694:16052195,roughness:.4}));o.position.y=.07,t.add(o);let l=new ee(new nt(.15,.14,.03,12),new le({color:16107596,roughness:.7}));if(l.position.y=.13,t.add(l),e==="luncheon_noodles"){let c=new ee(new Se(.1,.025,.08),new le({color:15231851,roughness:.5}));c.position.set(-.04,.155,0),t.add(c);let h=new ee(new nt(.055,.055,.015,10),new le({color:16777215,roughness:.4}));h.position.set(.05,.155,.02),t.add(h);let u=new ee(new ys(.024,8,6),new le({color:16758531,roughness:.3}));u.position.set(.05,.168,.02),t.add(u)}return t}if(e==="french_toast"||e==="fried_toast"||e==="egg_bread"||e==="toasted_bread"){let o=e==="egg_bread"?16770155:e==="toasted_bread"?13932106:14255138,l=new ee(new Se(.2,.07,.18),new le({color:o,roughness:.65}));if(l.position.y=.065,t.add(l),e==="french_toast"){let c=new ee(new Se(.07,.025,.07),new le({color:16770125,roughness:.35}));c.position.y=.11,t.add(c)}return t}if(e==="club_sandwich"||e==="assembled_sandwich"){let o=new le({color:15450232,roughness:.7}),l=new le({color:5025616,roughness:.7}),c=new le({color:16743805,roughness:.6}),h=new ee(new Se(.2,.03,.16),o);h.position.y=.045,t.add(h);let u=new ee(new Se(.19,.02,.15),l);u.position.y=.07,t.add(u);let d=new ee(new Se(.18,.02,.15),c);d.position.y=.09,t.add(d);let f=new ee(new Se(.2,.03,.16),o);return f.position.y=.115,t.add(f),t}let a=new le({color:15902976,roughness:.4});for(let o of[-.06,0,.06]){let l=new ee(new ys(.042,8,8),a);l.position.set(o,.065,0),t.add(l)}if(e==="curry_fishballs"){let o=new ee(new nt(.008,.008,.28,6),new le({color:9067051}));o.rotation.z=Math.PI/2,o.position.y=.065,t.add(o)}return t}createDirtyDishesMesh(){let e=new Mt,t=new le({color:14933192,roughness:.55}),i=new le({color:8211498,roughness:.7}),n=new le({color:14275264,roughness:.5}),r=new ee(new nt(.18,.15,.03,12),t);r.position.set(.05,.76,-.05),e.add(r);let a=new ee(new nt(.16,.14,.03,12),t);a.position.set(.08,.795,-.03),a.rotation.z=.08,e.add(a);let o=new ee(new nt(.1,.1,.01,10),i);o.position.set(.08,.815,-.03),e.add(o);let l=new ee(new nt(.06,.05,.11,10),n);return l.position.set(-.18,.79,.1),l.rotation.z=1.1,e.add(l),e}async loadAssets(){let e=new vs,t=new ql,i=async(b,M,A,y)=>{try{let T=await e.loadAsync(b);return T.wrapS=Vi,T.wrapT=Vi,T.repeat.set(A,y),M&&(T.colorSpace=vt),T}catch(T){return console.warn("Texture load fallback:",b,T),null}},n=async b=>{try{return(await t.loadAsync(b)).scene}catch(M){return console.warn("GLB load fallback:",b,M),null}},[r,a,o,l,c,h,u,d,f,g,_,m,p,w,E]=await Promise.all([i("assets/textures/cafe_floor.png",!0,10,8),i("assets/textures/cafe_floor_normal.png",!1,10,8),i("assets/textures/cafe_floor_roughness.png",!1,10,8),i("assets/textures/mint_tiles.png",!0,10,2),i("assets/textures/mint_tiles_normal.png",!1,10,2),i("assets/textures/mint_tiles_roughness.png",!1,10,2),n("assets/models/player.glb"),n("assets/models/customer.glb"),n("assets/models/booth_table.glb"),n("assets/models/bun_station.glb"),n("assets/models/tea_station.glb"),n("assets/models/discard_bin.glb"),n("assets/models/dish_bun.glb"),n("assets/models/dish_tea.glb"),n("assets/models/pendant_lamp.glb")]);if(r){let b=this.scene.getObjectByName("CafeFloor");b&&(b.material=new le({map:r,normalMap:a??void 0,roughnessMap:o??void 0,roughness:.72,metalness:.05}))}if(l)for(let b of["BackTileWall","RightBacksplash"]){let M=this.scene.getObjectByName(b);M&&(M.material=new le({map:l,normalMap:c??void 0,roughnessMap:h??void 0,roughness:.42,metalness:.08}))}let v=b=>{b&&b.traverse(M=>{M.isMesh&&(M.castShadow=!0,M.receiveShadow=!0)})};if(v(u),v(d),v(f),v(g),v(_),v(m),v(p),v(w),v(E),d&&(this.templates.customer=d),p&&(this.templates.dish_bun=p),w&&(this.templates.dish_tea=w),u&&(this.playerModel=u,this.playerGroup.add(this.playerModel),this.playerArmL=this.playerModel.getObjectByName("ArmL"),this.playerArmR=this.playerModel.getObjectByName("ArmR"),this.playerLegL=this.playerModel.getObjectByName("LegL"),this.playerLegR=this.playerModel.getObjectByName("LegR"),this.playerTray=this.playerModel.getObjectByName("TrayPivot")),f)for(let b of this.sim.tables){let M=f.clone();M.position.set(b.pos.x,0,b.pos.z),M.visible=b.unlocked,this.scene.add(M),this.tableGroups.set(b.id,M);let A=this.createDirtyDishesMesh();A.position.set(b.pos.x,0,b.pos.z),A.visible=!1,this.scene.add(A),this.tableDirtyVisuals.set(b.id,A)}if(g){let b=Cn.bakery;g.position.set(b.pos.x,0,b.pos.z),g.rotation.y=b.facingYaw,g.scale.set(.95,1,.95),this.scene.add(g)}if(_){let b=Cn.kettle;_.position.set(b.pos.x,0,b.pos.z),_.rotation.y=b.facingYaw,_.scale.set(.92,1,.92),this.scene.add(_)}if(m&&(m.position.set(this.sim.counters.discard.pos.x,0,this.sim.counters.discard.pos.z),this.scene.add(m)),E)for(let b of In){let M=E.clone();M.position.set(b.x,b.y,b.z),this.scene.add(M)}}setupLighting(){let e=new ha(10736844,3876380,1.45);this.scene.add(e);let t=new Ss(16769202,1.65);t.position.set(10,20,12),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.camera.near=3,t.shadow.camera.far=52,t.shadow.camera.left=-14,t.shadow.camera.right=14,t.shadow.camera.top=14,t.shadow.camera.bottom=-14,t.shadow.bias=-5e-4,this.scene.add(t);for(let i of In){let n=new Tn(16760427,i.intensity,12,1.6);n.position.set(i.x,i.y-.65,i.z),this.scene.add(n)}}buildCafeArchitecture(){let e=new Ti($.width,$.depth);e.rotateX(-Math.PI/2);let t=new le({color:14537146,roughness:.75}),i=new ee(e,t);i.name="CafeFloor",i.position.set($.centerX,0,$.centerZ),i.receiveShadow=!0,this.scene.add(i);let n=new le({color:12177348,roughness:.65}),r=new ee(new Ti(8.6,11.2),n);r.rotation.x=-Math.PI/2,r.position.set(5,.008,-1.8),r.receiveShadow=!0,this.scene.add(r);let a=new le({color:14071950,roughness:.7}),o=new ee(new Ti(5.6,2.9),a);o.rotation.x=-Math.PI/2,o.position.set(3.9,.012,5.75),o.receiveShadow=!0,this.scene.add(o);let l=new le({color:10803646,roughness:.65}),c=new ee(new Ti(4.4,2.2),l);c.rotation.x=-Math.PI/2,c.position.set(-5.2,.013,6),c.receiveShadow=!0,this.scene.add(c);let h=new le({color:16765516,roughness:.4});for(let V of ze.exit_register.queueSlots){let X=new ee(new nt(.18,.18,.015,14),h);X.position.set(V.x,.018,V.z),this.scene.add(X)}let u=new le({color:2115389,roughness:.5}),d=new ee(new Se($.width+.2,.16,.2),u);d.position.set($.centerX,.08,$.maxZ),d.receiveShadow=!0,this.scene.add(d);let f=new ee(new Se(1.5,.03,.9),new le({color:9054242,roughness:.9}));f.position.set(Et.x,.015,Et.z+.45),f.receiveShadow=!0,this.scene.add(f);let g=new le({color:1985601,roughness:.55}),_=new ee(new Se($.width+.2,1.2,.24),g);_.position.set($.centerX,.6,$.minZ),_.receiveShadow=!0,this.scene.add(_);let m=new ee(new Se($.width+.25,.1,.28),new le({color:6043170,roughness:.5}));m.position.set($.centerX,1.22,$.minZ+.02),this.scene.add(m);let p=new ee(new Se($.width,2.7,.18),new le({color:10212030,roughness:.45}));p.name="BackTileWall",p.position.set($.centerX,2.58,$.minZ-.02),p.receiveShadow=!0,this.scene.add(p);let w=new ee(new Se(.22,3,$.depth),new le({color:10212030,roughness:.45}));w.name="RightBacksplash",w.position.set($.maxX,1.5,$.centerZ),w.receiveShadow=!0,this.scene.add(w);let E=this.createMenuSignTexture(),v=new ee(new Ti(5.2,1.5),new le({map:E,roughness:.35}));v.position.set(-2.2,2.7,$.minZ+.13),this.scene.add(v);let b=new ee(new Se(5.36,1.66,.08),new le({color:5057818,roughness:.5}));b.position.set(-2.2,2.7,$.minZ+.08),this.scene.add(b);let M=new Mt;M.position.set(3.8,2.8,$.minZ+.12);let A=new ee(new nt(.45,.45,.07,20),new le({color:12752200,roughness:.3,metalness:.7}));A.rotation.x=Math.PI/2,M.add(A);let y=new ee(new nt(.39,.39,.08,20),new le({color:16512228,roughness:.35}));y.rotation.x=Math.PI/2,M.add(y);let T=new Mt;T.position.z=.05;let P=new ee(new Se(.03,.26,.02),new le({color:1907224}));P.position.y=.11,T.add(P),M.add(T),this.clockMinuteHand=T,this.scene.add(M);let C=new le({color:1522739,roughness:.55}),I=new ee(new Se(.28,1,$.depth+.2),C);I.position.set($.minX,.5,$.centerZ),I.receiveShadow=!0,this.scene.add(I);let U=new ee(new Se(.28,.48,$.depth+.2),C);U.position.set($.minX,3.65,$.centerZ),this.scene.add(U);for(let V of[-7.5,-4.5,-1.5,1.5,4.5,7.5]){let X=new ee(new Se(.26,2.55,.18),C);X.position.set($.minX,2.22,V),this.scene.add(X)}this.windowCanvas=document.createElement("canvas"),this.windowCanvas.width=512,this.windowCanvas.height=256,this.windowCtx=this.windowCanvas.getContext("2d"),this.windowTex=new xs(this.windowCanvas),this.windowTex.colorSpace=vt;for(let V=0;V<72;V++)this.raindrops.push({x:Math.random()*512,y:Math.random()*256,len:12+Math.random()*28,speed:140+Math.random()*140});let k=new ni({map:this.windowTex,transparent:!0,opacity:.62,roughness:.12,metalness:.05,side:hi}),B=new ee(new Ti($.depth-.3,2.42),k);B.position.set($.minX+.02,2.22,$.centerZ),B.rotation.y=Math.PI/2,this.scene.add(B)}buildServiceFurniture(){let e=new le({color:12722468,roughness:.48}),t=new le({color:15456696,roughness:.5}),i=new le({color:4335129,roughness:.6}),n=new le({color:15919832,roughness:.3}),r=new le({color:13949666,roughness:.25,metalness:.7}),a=new le({color:1989708,roughness:.5}),o=new le({color:13935682,roughness:.35,metalness:.6}),l=new le({color:10381884,roughness:.55}),c=new le({color:13211227,roughness:.8});{let h=new Mt;h.position.set(ui.pos.x,0,ui.pos.z);let u=new ee(new Se(2.1,.07,.78),n);u.position.y=.74,u.castShadow=!0,u.receiveShadow=!0,h.add(u);let d=new ee(new Se(2.16,.05,.84),o);d.position.y=.72,h.add(d);for(let f of[-.65,.65]){let g=new ee(new nt(.06,.07,.7,10),r);g.position.set(f,.35,0),h.add(g);let _=new ee(new Se(.45,.04,.45),r);_.position.set(f,.02,0),h.add(_)}for(let f of[-1,1]){let g=f*.66,_=new ee(new Se(2.15,.22,.48),i);_.position.set(0,.11,g),_.castShadow=!0,h.add(_);let m=new ee(new Se(2.12,.22,.5),e);m.position.set(0,.32,g-f*.02),m.castShadow=!0,h.add(m);let p=new ee(new Se(2.15,.76,.14),e);p.position.set(0,.62,g+f*.18),p.castShadow=!0,h.add(p);let w=new ee(new Se(2.16,.06,.16),t);w.position.set(0,1,g+f*.18),h.add(w)}this.scene.add(h)}{let h=ze.exit_register,u=new Mt;u.position.set(h.pos.x,0,h.pos.z);let d=new ee(new Se(1.42,.92,.78),i);d.position.y=.46,d.castShadow=!0,d.receiveShadow=!0,u.add(d);let f=new ee(new Se(1.36,.56,.04),a);f.position.set(0,.48,.39),u.add(f);let g=new ee(new Se(1.44,.08,.05),o);g.position.set(0,.8,.39),u.add(g);let _=new ee(new Se(1.5,.07,.86),n);_.position.y=.95,_.castShadow=!0,u.add(_);let m=new ee(new Se(.46,.34,.36),o);m.position.set(0,1.15,0),m.castShadow=!0,u.add(m);let p=new ee(new Se(.32,.14,.04),new le({color:5109160,emissive:2406514,emissiveIntensity:.75}));p.position.set(0,1.36,.04),u.add(p),this.scene.add(u)}{let h=ze.cashier,u=new Mt;u.position.set(h.pos.x,0,h.pos.z);let d=new ee(new Se(1.78,.92,.86),a);d.position.y=.46,d.castShadow=!0,d.receiveShadow=!0,u.add(d);let f=new ee(new Se(1.86,.07,.94),n);f.position.y=.95,f.castShadow=!0,u.add(f);let g=new ee(new Se(1.8,.14,.04),o);g.position.set(0,.74,.44),u.add(g);let _=new ee(new Se(.34,.28,.08),e);_.position.set(.38,1.12,.1),u.add(_),this.scene.add(u)}{let h=ze.packing,u=new Mt;u.position.set(h.pos.x,0,h.pos.z);let d=new ee(new Se(1.26,.88,1.06),a);d.position.y=.44,d.castShadow=!0,d.receiveShadow=!0,u.add(d);let f=new ee(new Se(1.34,.07,1.14),l);f.position.y=.91,f.castShadow=!0,u.add(f);for(let _=0;_<3;_++){let m=new ee(new Se(.26,.04,.32),c);m.position.set(-.3,.96+_*.045,-.15),m.rotation.y=(_-1)*.08,u.add(m)}let g=this.createTakeawayBagMesh();g.position.set(.28,.94,.1),u.add(g),this.scene.add(u)}{let h=ze.pickup,u=new Mt;u.position.set(h.pos.x,0,h.pos.z);let d=new ee(new Se(1.78,.92,.86),e);d.position.y=.46,d.castShadow=!0,d.receiveShadow=!0,u.add(d);let f=new ee(new Se(1.86,.07,.94),n);f.position.y=.95,f.castShadow=!0,u.add(f);let g=new ee(new Se(1.8,.14,.04),t);g.position.set(0,.74,.44),u.add(g);let _=new ee(new Se(.95,.03,.48),o);_.position.set(0,1,.04),u.add(_),this.scene.add(u)}}buildExtraKitchenStations(){let e=new le({color:12772308,roughness:.55}),t=new le({color:13621215,roughness:.3,metalness:.6}),i=new le({color:3883080,roughness:.4,metalness:.5}),n=new le({color:12880722,roughness:.6}),r=new le({color:15108608,roughness:.35,emissive:4858368,emissiveIntensity:.35}),a=new le({color:10216191,roughness:.15,emissive:2521768,emissiveIntensity:.25}),o=new le({color:13935682,roughness:.35,metalness:.6}),l=new le({color:16249576,roughness:.3}),c=(h,u)=>{let d=Cn[h],f=new Mt;f.position.set(d.pos.x,0,d.pos.z);let g=d.halfSize.x*1.92,_=d.halfSize.z*1.92,m=new ee(new Se(g,.86,_),e);m.position.y=.43,m.castShadow=!0,m.receiveShadow=!0,f.add(m);let p=new ee(new Se(g+.06,.06,_+.06),u);return p.position.y=.89,p.castShadow=!0,f.add(p),this.scene.add(f),f};{let h=c("stove",t),u=new ee(new nt(.24,.22,.28,14),t);u.position.set(-.18,1.06,0),u.castShadow=!0,h.add(u);let d=new ee(new nt(.21,.21,.02,12),new le({color:16770206,roughness:.25}));d.position.set(-.18,1.2,0),h.add(d);let f=new ee(new nt(.12,.09,.18,10),o);f.position.set(.24,1.02,0),h.add(f)}{let h=c("griddle",t),u=new ee(new Se(.95,.06,.62),i);u.position.set(0,.95,0),h.add(u);let d=new ee(new Se(.26,.22,.22),t);d.position.set(.36,1.05,-.18),h.add(d)}{let h=c("curry",t),u=new ee(new nt(.28,.26,.24,14),i);u.position.set(0,1.04,0),u.castShadow=!0,h.add(u);let d=new ee(new nt(.24,.24,.02,14),r);d.position.set(0,1.16,0),h.add(d)}{let h=c("espresso",t),u=new ee(new Se(.54,.44,.72),i);u.position.set(.08,1.14,0),u.castShadow=!0,h.add(u);let d=new ee(new Se(.56,.08,.74),o);d.position.set(.08,1.35,0),h.add(d)}{let h=c("cup",t);for(let d of[-.26,0,.26]){let f=new ee(new nt(.08,.065,.14,10),l);f.position.set(.05,.99,d),h.add(f)}let u=new ee(new Se(.24,.34,.85),o);u.position.set(.28,1.1,0),h.add(u)}{let h=c("ice",t),u=new ee(new Se(.68,.18,.76),a);u.position.set(0,.99,0),h.add(u)}{let h=c("prep",n),u=new ee(new Se(.74,.04,.52),new le({color:15122058,roughness:.7}));u.position.set(-.1,.94,0),h.add(u);let d=new ee(new Se(.2,.06,.14),new le({color:16770125,roughness:.4}));d.position.set(.42,.95,-.22),h.add(d);let f=new ee(new nt(.06,.07,.22,8),new le({color:10046208,roughness:.3}));f.position.set(.45,1.03,.22),h.add(f)}}buildRainAndNeonExterior(){let e=new Ti(5.5,$.depth+5);e.rotateX(-Math.PI/2);let t=new le({color:1054752,roughness:.14,metalness:.45}),i=new ee(e,t);i.position.set($.minX-2.8,-.02,$.centerZ),this.scene.add(i);let n=this.createNeonExteriorTexture(),r=new ee(new Se(.22,1.85,3.4),new le({map:n,emissiveMap:n,emissive:new Ee(16777215),emissiveIntensity:1.55,roughness:.3}));r.position.set($.minX-2.9,2.35,-.8),this.scene.add(r);let a=new ee(new nt(.05,.05,4.2,8),new le({color:5109224,emissive:2549464,emissiveIntensity:2.2}));a.rotation.x=Math.PI/2,a.position.set($.minX-2.1,3.1,3),this.scene.add(a);let o=new ee(new nt(.05,.05,3.6,8),new le({color:16736936,emissive:16726931,emissiveIntensity:2.2}));o.rotation.x=Math.PI/2,o.position.set($.minX-2.2,1.45,-4.2),this.scene.add(o);let l=new Tn(3337696,7,14,1.5);l.position.set($.minX-1.2,2.6,2.6),this.scene.add(l);let c=new Tn(16728722,6.8,14,1.5);c.position.set($.minX-1.2,1.9,-3.5),this.scene.add(c),this.neonLights.push(l,c);let h=240;this.rainPositions=new Float32Array(h*6);for(let f=0;f<h;f++){let g=$.minX-.35-Math.random()*4.5,_=Math.random()*5.4,m=$.minZ-1+Math.random()*($.depth+2),p=f*6;this.rainPositions[p]=g,this.rainPositions[p+1]=_,this.rainPositions[p+2]=m,this.rainPositions[p+3]=g-.05,this.rainPositions[p+4]=_-.38,this.rainPositions[p+5]=m+.07}let u=new Tt;u.setAttribute("position",new Nt(this.rainPositions,3));let d=new $n({color:11196646,transparent:!0,opacity:.45});this.rainLines=new _s(u,d),this.scene.add(this.rainLines)}refreshLocalizedSigns(){this.menuSignCanvas&&this.menuSignTex&&(Cr(this.menuSignCanvas),this.menuSignTex.needsUpdate=!0),this.neonSignCanvas&&this.neonSignTex&&(Ir(this.neonSignCanvas),this.neonSignTex.needsUpdate=!0)}createMenuSignTexture(){let e=document.createElement("canvas");e.width=512,e.height=192,Cr(e),this.menuSignCanvas=e;let t=new xs(e);return t.colorSpace=vt,this.menuSignTex=t,t}createNeonExteriorTexture(){let e=document.createElement("canvas");e.width=512,e.height=256,Ir(e),this.neonSignCanvas=e;let t=new xs(e);return t.colorSpace=vt,this.neonSignTex=t,t}getCameraBasisXZ(){let e=new L;this.camera.getWorldDirection(e),e.y=0,e.normalize();let t=new L().crossVectors(e,new L(0,1,0)).normalize();return{right:new Re(t.x,t.z),forward:new Re(e.x,e.z)}}resize(){let e=this.canvas.parentElement,t=e?e.clientWidth:window.innerWidth,i=e?e.clientHeight:window.innerHeight;if(!(t<=0||i<=0)&&(this.camera.aspect=t/i,this.camera.aspect<1.15?this.camera.fov=Math.min(50,At.fov+(1.15-this.camera.aspect)*30):this.camera.fov=At.fov,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,i,!1),this.composer&&this.bloomPass))try{this.composer.setSize(t,i),this.bloomPass.setSize(t,i)}catch{this.composer=null,this.bloomPass=null}}render(e){if(this.elapsed+=e,this.updateWeatherAndNeon(e),this.syncSimulationVisuals(),this.composer)try{this.composer.render()}catch{this.composer=null,this.renderer.render(this.scene,this.camera)}else this.renderer.render(this.scene,this.camera)}updateWeatherAndNeon(e){let t=this.rainPositions;for(let r=0;r<t.length;r+=6)t[r]-=.7*e,t[r+1]-=8.4*e,t[r+2]+=1*e,t[r+3]=t[r]-.05,t[r+4]=t[r+1]-.38,t[r+5]=t[r+2]+.07,t[r+1]<0&&(t[r]=$.minX-.35-Math.random()*4.5,t[r+1]=5+Math.random()*.8,t[r+2]=$.minZ-1+Math.random()*($.depth+2),t[r+3]=t[r]-.05,t[r+4]=t[r+1]-.38,t[r+5]=t[r+2]+.07);this.rainLines.geometry.attributes.position.needsUpdate=!0;let i=this.windowCtx;i.clearRect(0,0,512,256);let n=i.createLinearGradient(0,0,512,256);n.addColorStop(0,"rgba(26, 62, 74, 0.38)"),n.addColorStop(.5,"rgba(72, 34, 70, 0.34)"),n.addColorStop(1,"rgba(22, 74, 78, 0.42)"),i.fillStyle=n,i.fillRect(0,0,512,256),i.fillStyle="rgba(255, 76, 152, 0.16)",i.beginPath(),i.arc(140,120,46,0,Math.PI*2),i.fill(),i.fillStyle="rgba(66, 240, 224, 0.16)",i.beginPath(),i.arc(360,95,52,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(210, 245, 255, 0.58)",i.lineWidth=2;for(let r of this.raindrops)r.y+=r.speed*e,r.x+=12*e,r.y>265&&(r.y=-20,r.x=Math.random()*512),i.beginPath(),i.moveTo(r.x,r.y),i.lineTo(r.x+2,r.y+r.len),i.stroke();this.windowTex.needsUpdate=!0,this.neonLights.length>=2&&(this.neonLights[0].intensity=6.8+Math.sin(this.elapsed*3.1)*.4,this.neonLights[1].intensity=6.5+Math.sin(this.elapsed*4.7+1.2)*.45),this.clockMinuteHand&&(this.clockMinuteHand.rotation.z=-this.elapsed*.12)}getOrCreateCustomerVisual(e,t,i){let n=this.customerVisuals.get(e);if(!n&&this.templates.customer){let r=this.templates.customer.clone();r.traverse(a=>{let o=a;if(o.isMesh&&o.material){let l=o.material.clone();l.name==="ShirtMat"&&l.color.setHex(t),l.name==="HairMat"&&l.color.setHex(i),o.material=l}}),this.scene.add(r),n={group:r,armL:r.getObjectByName("ArmL"),armR:r.getObjectByName("ArmR"),legL:r.getObjectByName("LegL"),legR:r.getObjectByName("LegR"),head:r.getObjectByName("Head")},this.customerVisuals.set(e,n)}return n??null}poseCustomer(e,t,i,n,r,a,o){if(e.group.position.set(t,r?-.18:0,i),e.group.rotation.y=n,r)e.legL&&(e.legL.rotation.x=-Math.PI/2),e.legR&&(e.legR.rotation.x=-Math.PI/2),e.armL&&(e.armL.rotation.x=a?-2.2+Math.sin(this.elapsed*5)*.15:-.4),e.armR&&(e.armR.rotation.x=-.4);else{let l=Math.sin(o)*.55;e.legL&&(e.legL.rotation.x=l),e.legR&&(e.legR.rotation.x=-l),e.armL&&(e.armL.rotation.x=a?-2.1+Math.sin(this.elapsed*5)*.15:-l*.6),e.armR&&(e.armR.rotation.x=l*.6)}}heldVisualKey(e){return e?e.kind==="bag"?"bag":e.kind==="dish"?e.recipe:e.item:""}syncSimulationVisuals(){this.playerGroup.position.set(this.sim.player.x,0,this.sim.player.z),this.playerGroup.rotation.y=this.sim.player.yaw;let e=this.sim.player.isMoving?Math.sin(this.sim.player.walkPhase)*.55:0;this.playerLegL&&(this.playerLegL.rotation.x=e),this.playerLegR&&(this.playerLegR.rotation.x=-e);let t=this.sim.player.heldItem,i=t!==null;if(this.playerArmL&&(this.playerArmL.rotation.x=i?-.82:-e*.6),this.playerArmR&&(this.playerArmR.rotation.x=i?-.82:e*.6),this.playerTray){this.playerTray.visible=i,this.playerTray.position.y=.96;let o=this.heldVisualKey(t);if(o!==this.currentHeldKey&&(this.currentHeldMesh&&(this.playerTray.remove(this.currentHeldMesh),this.currentHeldMesh=void 0),this.currentHeldKey=o,o)){let l=this.createItemMesh(o);l.position.set(0,.02,0),this.playerTray.add(l),this.currentHeldMesh=l}}for(let o of this.sim.tables){let l=this.tableGroups.get(o.id);l&&(l.visible=o.unlocked);let c=this.tableDirtyVisuals.get(o.id);c&&(c.visible=o.unlocked&&o.dirty)}let n=this.sim.groupTable.group;for(let o=0;o<2;o++){let l=n&&(n.status==="ordered"||n.status==="eating")&&n.delivered[o]?n.items[o]:"";if(l!==this.groupDishKeys[o]&&(this.groupDishVisuals[o]&&(this.scene.remove(this.groupDishVisuals[o]),this.groupDishVisuals[o]=null),this.groupDishKeys[o]=l,l)){let c=this.createItemMesh(l);c.position.set(ui.pos.x+(o===0?-.35:.35),.78,ui.pos.z-.05),this.scene.add(c),this.groupDishVisuals[o]=c}}for(let o of di){let l=this.sim.stations[o],c=l.status==="ready"?this.heldVisualKey(l.outputItem):"",h=this.stationReadyMeshes[o];if(!c)h&&(this.scene.remove(h.mesh),delete this.stationReadyMeshes[o]);else if(!h||h.key!==c){h&&this.scene.remove(h.mesh);let u=this.createItemMesh(c);u.position.set(l.pos.x,.96,l.pos.z),this.scene.add(u),this.stationReadyMeshes[o]={key:c,mesh:u}}}let r=this.sim.getNearestInteractable();if(r){this.highlightRing.visible=!0,this.highlightRing.position.set(r.worldX,.04,r.worldZ);let o=1+Math.sin(this.elapsed*6)*.06;this.highlightRing.scale.setScalar(r.ringRadius*o)}else this.highlightRing.visible=!1;let a=new Set;for(let o of this.sim.tables){let l=o.customer;if(!l)continue;let c=`dine_${l.id}`;a.add(c);let h=this.getOrCreateCustomerVisual(c,l.shirtColor,l.hairColor);if(h){let u=l.status==="waiting_order"||l.status==="ordered"||l.status==="eating";if(this.poseCustomer(h,l.pos.x,l.pos.z,l.yaw,u,l.status==="waiting_order",l.walkPhase),l.status==="eating"&&!h.servedDish){let d=this.createItemMesh(l.recipe);d.position.set(o.pos.x+.08,.75,o.pos.z-.12),this.scene.add(d),h.servedDish=d}else l.status!=="eating"&&h.servedDish&&(this.scene.remove(h.servedDish),h.servedDish=void 0)}}if(n){let o=n.status==="waiting_order"||n.status==="ordered"||n.status==="eating";n.members.forEach((l,c)=>{let h=`grp_${n.id}_${c}`;a.add(h);let u=this.getOrCreateCustomerVisual(h,l.shirtColor,l.hairColor);if(u){let d=n.pos.x+l.offsetX,f=n.pos.z+(o?0:c*.35);this.poseCustomer(u,d,f,n.yaw,o,n.status==="waiting_order"&&c===0,n.walkPhase+c*1.2)}})}for(let o of this.sim.checkoutQueue)o.members.forEach((l,c)=>{let h=`chk_${o.id}_${c}`;a.add(h);let u=this.getOrCreateCustomerVisual(h,l.shirtColor,l.hairColor);if(u){let d=o.status==="waiting_checkout",f=o.pos.x+l.offsetX,g=o.pos.z+(c===1?.25:0);this.poseCustomer(u,f,g,o.yaw,!1,o.status==="waiting_checkout"&&o.queueSlot===0&&c===0,d?0:o.walkPhase+c*1.1)}});for(let o of this.sim.takeawayCustomers){let l=`tw_${o.id}`;a.add(l);let c=this.getOrCreateCustomerVisual(l,o.shirtColor,o.hairColor);if(c){let h=o.status==="waiting_order",u=o.status==="waiting_order"||o.status==="waiting_pickup";this.poseCustomer(c,o.pos.x,o.pos.z,o.yaw,!1,h,u?0:o.walkPhase)}}for(let[o,l]of this.customerVisuals.entries())a.has(o)||(this.scene.remove(l.group),l.servedDish&&this.scene.remove(l.servedDish),l.group.traverse(c=>{let h=c;h.isMesh&&!Array.isArray(h.material)&&h.material.dispose()}),this.customerVisuals.delete(o))}};var Ct={...Object.fromEntries(Ls.map((s,e)=>{let t=Pn[s];return[s,{id:s,index:11+e,price:t.price,category:t.category,variant:"variant"in t?t.variant:void 0,steps:t.steps.map(i=>({station:i[1]}))}]})),pineapple_bun:{id:"pineapple_bun",index:1,price:18,category:"bakery",steps:[{station:"bakery"}]},pineapple_butter:{id:"pineapple_butter",index:2,price:25,category:"bakery",steps:[{station:"bakery"},{station:"prep"}]},hot_milk_tea:{id:"hot_milk_tea",index:3,price:20,variant:"hot",category:"drink",steps:[{station:"kettle"},{station:"cup"}]},iced_milk_tea:{id:"iced_milk_tea",index:4,price:23,variant:"iced",category:"drink",steps:[{station:"kettle"},{station:"cup"},{station:"ice"}]},iced_lemon_tea:{id:"iced_lemon_tea",index:5,price:24,variant:"iced",category:"drink",steps:[{station:"kettle"},{station:"prep"},{station:"ice"}]},yuenyeung:{id:"yuenyeung",index:6,price:25,variant:"hot",category:"drink",steps:[{station:"kettle"},{station:"espresso"},{station:"cup"}]},luncheon_noodles:{id:"luncheon_noodles",index:7,price:38,category:"hot",steps:[{station:"stove"},{station:"prep"},{station:"griddle"}]},french_toast:{id:"french_toast",index:8,price:32,category:"hot",steps:[{station:"prep"},{station:"griddle"},{station:"prep"}]},club_sandwich:{id:"club_sandwich",index:9,price:36,category:"hot",steps:[{station:"griddle"},{station:"prep"},{station:"prep"}]},curry_fishballs:{id:"curry_fishballs",index:10,price:28,category:"hot",steps:[{station:"curry"},{station:"prep"}]}},Ga=[Ct.pineapple_bun,Ct.pineapple_butter,Ct.hot_milk_tea,Ct.iced_milk_tea,Ct.iced_lemon_tea,Ct.yuenyeung,Ct.luncheon_noodles,Ct.french_toast,Ct.club_sandwich,Ct.curry_fishballs,...Ls.map(s=>Ct[s])];function Lt(s,e,t,i,n){return{id:s,label:gp(s),verb:_p(s),duration:e,output:t,targetRecipes:i,iconKey:n}}function $y(s,e){return s==="bakery"?e?[]:[Lt("take_bun",0,{kind:"dish",recipe:"pineapple_bun"},["pineapple_bun","pineapple_butter"],"pineapple_bun")]:s==="kettle"?e?[]:[Lt("brew_tea",1.4,{kind:"prep",item:"brewed_tea"},["hot_milk_tea","iced_milk_tea","iced_lemon_tea","yuenyeung"],"brewed_tea")]:s==="espresso"?e?.kind==="prep"&&e.item==="brewed_tea"?[Lt("pull_coffee",1.3,{kind:"prep",item:"tea_with_coffee"},["yuenyeung"],"tea_with_coffee")]:[]:s==="cup"?e?.kind==="prep"&&e.item==="brewed_tea"?[Lt("pour_hot_tea",1.1,{kind:"dish",recipe:"hot_milk_tea"},["hot_milk_tea"],"hot_milk_tea"),Lt("pour_cold_tea",1.1,{kind:"prep",item:"cold_milk_tea_base"},["iced_milk_tea"],"iced_milk_tea")]:e?.kind==="prep"&&e.item==="tea_with_coffee"?[Lt("mix_yuenyeung",1,{kind:"dish",recipe:"yuenyeung"},["yuenyeung"],"yuenyeung")]:[]:s==="ice"?e?.kind==="prep"&&e.item==="cold_milk_tea_base"?[Lt("ice_milk_tea",.9,{kind:"dish",recipe:"iced_milk_tea"},["iced_milk_tea"],"iced_milk_tea")]:e?.kind==="prep"&&e.item==="lemon_tea_base"?[Lt("ice_lemon_tea",.9,{kind:"dish",recipe:"iced_lemon_tea"},["iced_lemon_tea"],"iced_lemon_tea")]:[]:s==="stove"?e?[]:[Lt("boil_noodles",1.6,{kind:"prep",item:"boiled_noodles"},["luncheon_noodles"],"boiled_noodles")]:s==="curry"?e?[]:[Lt("simmer_fishballs",1.5,{kind:"prep",item:"simmered_fishballs"},["curry_fishballs"],"curry_fishballs")]:s==="griddle"?e?e.kind==="prep"&&e.item==="noodle_bowl"?[Lt("fry_luncheon_egg",1.5,{kind:"dish",recipe:"luncheon_noodles"},["luncheon_noodles"],"luncheon_noodles")]:e.kind==="prep"&&e.item==="egg_bread"?[Lt("fry_french_toast",1.4,{kind:"prep",item:"fried_toast"},["french_toast"],"fried_toast")]:[]:[Lt("toast_bread",1.3,{kind:"prep",item:"toasted_bread"},["club_sandwich"],"toasted_bread")]:s==="prep"?e?e.kind==="dish"&&e.recipe==="pineapple_bun"?[Lt("butter_bun",1.1,{kind:"dish",recipe:"pineapple_butter"},["pineapple_butter"],"pineapple_butter")]:e.kind==="prep"&&e.item==="brewed_tea"?[Lt("muddle_lemon",1.1,{kind:"prep",item:"lemon_tea_base"},["iced_lemon_tea"],"lemon_tea_base")]:e.kind==="prep"&&e.item==="boiled_noodles"?[Lt("scoop_noodles",1,{kind:"prep",item:"noodle_bowl"},["luncheon_noodles"],"noodle_bowl")]:e.kind==="prep"&&e.item==="fried_toast"?[Lt("plate_syrup",.9,{kind:"dish",recipe:"french_toast"},["french_toast"],"french_toast")]:e.kind==="prep"&&e.item==="toasted_bread"?[Lt("assemble_club",1.2,{kind:"prep",item:"assembled_sandwich"},["club_sandwich"],"assembled_sandwich")]:e.kind==="prep"&&e.item==="assembled_sandwich"?[Lt("slice_club",.9,{kind:"dish",recipe:"club_sandwich"},["club_sandwich"],"club_sandwich")]:e.kind==="prep"&&e.item==="simmered_fishballs"?[Lt("skewer_fishballs",.9,{kind:"dish",recipe:"curry_fishballs"},["curry_fishballs"],"curry_fishballs")]:[]:[Lt("dip_egg_bread",1.2,{kind:"prep",item:"egg_bread"},["french_toast"],"egg_bread")]:[]}function xp(s,e){let t=$y(s,e),i=ic(e);for(let n of es){if(n.station!==s||n.input!==i)continue;let r=t.find(a=>a.id===n.id);r?r.targetRecipes.push(n.recipe):t.push(Lt(n.id,n.duration,n.output,[n.recipe],ic(n.output)))}return t}function yp(s,e){if(e?.kind==="dish"&&e.recipe===s)return{stationLabel:J("next.serveOrPack"),verb:J("next.deliver"),iconKey:s};if(e?.kind==="bag"&&e.recipe===s)return{stationLabel:J("next.pickupCounter"),verb:J("next.handoff"),iconKey:"bag"};let t=es.filter(n=>n.recipe===s);if(t.length){let n=t.find(r=>r.input===ic(e))??t[0];return{stationLabel:Vt(n.station),verb:Zt(s,n.index),iconKey:s}}if(e?.kind==="prep")switch(e.item){case"brewed_tea":if(s==="hot_milk_tea")return{stationLabel:Vt("cup"),verb:Zt("hot_milk_tea",1),iconKey:"hot_milk_tea"};if(s==="iced_milk_tea")return{stationLabel:Vt("cup"),verb:Zt("iced_milk_tea",1),iconKey:"iced_milk_tea"};if(s==="iced_lemon_tea")return{stationLabel:Vt("prep"),verb:Zt("iced_lemon_tea",1),iconKey:"iced_lemon_tea"};if(s==="yuenyeung")return{stationLabel:Vt("espresso"),verb:Zt("yuenyeung",1),iconKey:"yuenyeung"};break;case"cold_milk_tea_base":return{stationLabel:Vt("ice"),verb:Zt("iced_milk_tea",2),iconKey:"iced_milk_tea"};case"lemon_tea_base":return{stationLabel:Vt("ice"),verb:Zt("iced_lemon_tea",2),iconKey:"iced_lemon_tea"};case"tea_with_coffee":return{stationLabel:Vt("cup"),verb:Zt("yuenyeung",2),iconKey:"yuenyeung"};case"boiled_noodles":return{stationLabel:Vt("prep"),verb:Zt("luncheon_noodles",1),iconKey:"luncheon_noodles"};case"noodle_bowl":return{stationLabel:Vt("griddle"),verb:Zt("luncheon_noodles",2),iconKey:"luncheon_noodles"};case"egg_bread":return{stationLabel:Vt("griddle"),verb:Zt("french_toast",1),iconKey:"french_toast"};case"fried_toast":return{stationLabel:Vt("prep"),verb:Zt("french_toast",2),iconKey:"french_toast"};case"toasted_bread":return{stationLabel:Vt("prep"),verb:Zt("club_sandwich",1),iconKey:"club_sandwich"};case"assembled_sandwich":return{stationLabel:Vt("prep"),verb:Zt("club_sandwich",2),iconKey:"club_sandwich"};case"simmered_fishballs":return{stationLabel:Vt("prep"),verb:Zt("curry_fishballs",1),iconKey:"curry_fishballs"}}if(e?.kind==="dish"&&e.recipe==="pineapple_bun"&&s==="pineapple_butter")return{stationLabel:Vt("prep"),verb:Zt("pineapple_butter",1),iconKey:"pineapple_butter"};let i=Ct[s].steps[0];return{stationLabel:Vt(i.station),verb:Zt(s,0),iconKey:s}}function cc(s){return za(s)}var hc=[{title:["\u8857\u574A\u958B\u6A94","Neighbourhood Opening"],note:["\u7531\u83E0\u863F\u5305\u5B78\u8D77","Learn the counter"],icon:"\u{1F950}",goal:5},{title:["\u7CD6\u6CB9\u4E0B\u5348\u8336","Teatime Rush"],note:["\u897F\u591A\u58EB\u30FB\u51CD\u98F2","Toast & cold drinks"],icon:"\u{1FAD6}",goal:5},{title:["\u96E8\u591C\u7E41\u5FD9\u5834","Rainy Night Rush"],note:["\u5802\u98DF\u5916\u8CE3\u4E00\u9F4A\u569F","Dine-in & takeaway"],icon:"\u2614",goal:6},{title:["\u4E0A\u73ED\u524D\u65E9\u9910","Breakfast Express"],note:["\u5916\u8CE3\u96C6\u4E2D\u51FA\u55AE","Takeaway bursts"],icon:"\u{1F305}",goal:6},{title:["\u5348\u5E02\u944A\u6C23","Wok Lunch"],note:["\u71B1\u98DF\u30FB\u5B56\u4EBA\u67B1","Wok dishes & tables"],icon:"\u{1F373}",goal:7},{title:["\u9177\u71B1\u51CD\u98F2\u5834","Heatwave Coolers"],note:["\u51CD\u98F2\u55AE\u63A5\u4F4F\u569F","Chilled drink waves"],icon:"\u{1F9CA}",goal:8},{title:["\u9713\u8679\u591C\u5BB5","Neon Supper"],note:["\u591A\u4EBA\u5957\u9910\u30FB\u77ED\u55AE\u4EA4\u66FF","Shared sets & quick orders"],icon:"\u{1F303}",goal:8},{title:["\u7BC0\u65E5\u665A\u5E02","Festival Service"],note:["\u5169\u8F2A\u9AD8\u5CF0\u30FB\u5168\u9910\u55AE\u6DF7\u642D","Two peaks & full-menu mix"],icon:"\u{1F3EE}",goal:9}],It=(s,e)=>({time:s,kind:"dine_in",recipe:e}),pt=(s,e)=>({time:s,kind:"takeaway",recipe:e}),Yi=(s,e,t)=>({time:s,kind:"group",groupItems:[e,t]});function Va(s,e,t,i){let[n,r,a,o,l]=i;return{night:s,duration:e,arrivals:t,preOrderPatience:n,orderPatience:r,takeawayPatience:a,groupPatience:o,checkoutPatience:l}}var vp=[Va(4,150,[pt(2,"egg_tart"),pt(10,"hot_lemon_water"),It(20,"condensed_toast"),pt(40,"hot_milk_tea"),pt(47,"corned_beef_egg"),It(66,"pineapple_butter"),Yi(86,"condensed_toast","yuenyeung"),pt(108,"egg_tart"),pt(115,"corned_beef_egg"),It(134,"hot_lemon_water")],[61,89,76,110,60]),Va(5,176,[It(2,"beef_hor_fun"),It(12,"tomato_pork_rice"),pt(26,"hot_lemon_water"),Yi(41,"corned_beef_egg","iced_milk_tea"),It(62,"tomato_pork_rice"),It(78,"luncheon_noodles"),pt(93,"beef_hor_fun"),Yi(113,"curry_fishballs","lemon_cola"),It(132,"tomato_pork_rice"),pt(149,"hot_milk_tea"),It(163,"egg_tart")],[62,102,98,122,58]),Va(6,162,[pt(2,"red_bean_ice"),It(10,"lemon_cola"),pt(18,"iced_lemon_tea"),pt(37,"lemon_cola"),pt(45,"iced_milk_tea"),Yi(62,"egg_tart","red_bean_ice"),It(81,"lemon_cola"),pt(97,"red_bean_ice"),It(109,"iced_lemon_tea"),pt(120,"pineapple_bun"),pt(136,"lemon_cola"),It(145,"red_bean_ice")],[58,87,84,111,56]),Va(7,188,[Yi(2,"beef_hor_fun","yuenyeung"),pt(16,"curry_fishballs"),It(31,"french_toast"),Yi(47,"tomato_pork_rice","hot_lemon_water"),pt(60,"egg_tart"),It(75,"corned_beef_egg"),Yi(93,"condensed_toast","red_bean_ice"),pt(108,"lemon_cola"),It(125,"club_sandwich"),Yi(143,"luncheon_noodles","iced_lemon_tea"),pt(156,"curry_fishballs"),It(172,"yuenyeung")],[58,99,89,119,55]),Va(8,205,[It(2,"corned_beef_egg"),pt(7,"red_bean_ice"),Yi(16,"tomato_pork_rice","lemon_cola"),pt(25,"condensed_toast"),It(44,"club_sandwich"),pt(65,"hot_lemon_water"),It(82,"egg_tart"),Yi(101,"beef_hor_fun","iced_milk_tea"),It(118,"pineapple_butter"),pt(136,"pineapple_bun"),pt(151,"red_bean_ice"),It(160,"luncheon_noodles"),Yi(169,"french_toast","yuenyeung"),pt(182,"curry_fishballs"),It(194,"iced_lemon_tea"),pt(199,"hot_milk_tea")],[56,103,90,128,54])];var vu=["pineapple_bun","pineapple_butter","luncheon_noodles","french_toast","club_sandwich","curry_fishballs",...Ls.filter(s=>Pn[s].category!=="drink")],bu=["hot_milk_tea","iced_milk_tea","iced_lemon_tea","yuenyeung",...Ls.filter(s=>Pn[s].category==="drink")],bp=3,Su="hk_cafe_market_v1";function Mu(s){return Math.min(6,1+Math.floor(s/4))}function wu(s){let e=s>>>0||1831565813,t=()=>(e^=e<<13,e^=e>>>17,e^=e<<5,(e>>>0)/4294967296),i=a=>a[Math.floor(t()*a.length)],n=0,r;return a=>{let o=Mu(a),l=Math.max(11,22-(o-1)*2+t()*4-2),c=n>=3&&n%4===3,h=n<2,u=n===0||!h&&t()<.5;if(n++,c)return{entry:{time:0,kind:"group",groupItems:[i(vu),i(bu)]},nextIn:l};let d=h?[...vu.slice(0,2),...bu.slice(0,2)]:[...vu,...bu],f=i(d.filter(g=>g!==r));return r=f,{entry:{time:0,kind:u?"takeaway":"dine_in",recipe:f},nextIn:l}}}var pi=[{night:1,duration:145,arrivals:[{time:1.5,kind:"dine_in",recipe:"pineapple_bun"},{time:14,kind:"takeaway",recipe:"hot_milk_tea"},{time:28,kind:"takeaway",recipe:"iced_milk_tea"},{time:44,kind:"dine_in",recipe:"luncheon_noodles"},{time:62,kind:"group",groupItems:["pineapple_butter","hot_milk_tea"]},{time:86,kind:"dine_in",recipe:"curry_fishballs"},{time:108,kind:"takeaway",recipe:"pineapple_butter"},{time:126,kind:"dine_in",recipe:"iced_lemon_tea"}],preOrderPatience:65,orderPatience:88,takeawayPatience:95,groupPatience:112,checkoutPatience:60},{night:2,duration:150,arrivals:[{time:2,kind:"dine_in",recipe:"french_toast"},{time:18,kind:"takeaway",recipe:"yuenyeung"},{time:34,kind:"group",groupItems:["club_sandwich","iced_lemon_tea"]},{time:54,kind:"dine_in",recipe:"club_sandwich"},{time:72,kind:"takeaway",recipe:"curry_fishballs"},{time:90,kind:"dine_in",recipe:"yuenyeung"},{time:108,kind:"group",groupItems:["french_toast","iced_milk_tea"]},{time:128,kind:"takeaway",recipe:"pineapple_bun"}],preOrderPatience:58,orderPatience:78,takeawayPatience:86,groupPatience:102,checkoutPatience:55},{night:3,duration:155,arrivals:[{time:2,kind:"takeaway",recipe:"iced_lemon_tea"},{time:16,kind:"dine_in",recipe:"luncheon_noodles"},{time:32,kind:"group",groupItems:["luncheon_noodles","yuenyeung"]},{time:52,kind:"dine_in",recipe:"pineapple_butter"},{time:68,kind:"takeaway",recipe:"club_sandwich"},{time:86,kind:"dine_in",recipe:"french_toast"},{time:102,kind:"group",groupItems:["curry_fishballs","iced_milk_tea"]},{time:122,kind:"takeaway",recipe:"hot_milk_tea"},{time:136,kind:"dine_in",recipe:"pineapple_bun"}],preOrderPatience:54,orderPatience:74,takeawayPatience:82,groupPatience:96,checkoutPatience:52},...vp],qy=4,Tu=6,Nn={fastPrep:65,extraTable:55,doubleTray:45,cashierHelp:75},Wa=15,ts=[3895964,13076788,5212776,9264010,5663618,12081227,4947852,12872523],is=[1775384,3088666,4535597,1447450],Ky=7,kn=4.8,Pr=class s{screen="title";singleShift=!1;night=1;nightTimer=pi[0].duration;nightElapsed=0;clearing=!1;endless=!1;marketUnlocked=!1;marketBest=0;get marketLives(){return Math.max(0,bp-this.nightStats.lost)}get marketTier(){return Mu(this.nightStats.served)}marketNext=2;marketOffer=null;marketDraw=wu(1);cash=0;totalRevenue=0;totalOrders=0;totalLost=0;nightStats={served:0,lost:0,revenue:0,tips:0};upgrades={fastPrep:!1,extraTable:!1};player={x:Oa.x,z:Oa.z,yaw:0,walkPhase:0,isMoving:!1,heldItem:null};tables=[];groupTable;takeawayCustomers=[];checkoutQueue=[];stations;counters;popups=[];feedbackSpec=null;feedbackKind="info";feedbackTimer=0;rushAnnounced=!1;trayItem=null;timelyStreak=0;clerkWait=0;static drinkOptions(e){return e==="iced_milk_tea"||e==="iced_lemon_tea"||e==="lemon_cola"||e==="red_bean_ice"?["noIce","lessSweet"]:e==="hot_milk_tea"||e==="yuenyeung"?["lessSweet","teaSilk"]:[]}orderOption(e){if(this.night<2&&!this.endless)return;let t=s.drinkOptions(e);return t.length?t[(this.night+this.nextCustomerId)%t.length]:void 0}seasonDrink(){let e=this.player.heldItem;if(this.screen!=="playing"||this.night<2&&!this.endless||e?.kind!=="dish")return;let t=s.drinkOptions(e.recipe);if(!t.length)return;let i=e.option?t.indexOf(e.option)+1:0;this.player.heldItem={...e,option:t[i]},this.audio.playSfx("ui_click"),this.onStateChange?.(this)}swapTray(){this.screen!=="playing"||!this.trayItem||([this.player.heldItem,this.trayItem]=[this.trayItem,this.player.heldItem],this.onStateChange?.(this))}hasTraySpace(e){return!this.player.heldItem||!!this.upgrades.doubleTray&&!this.trayItem&&e.kind==="dish"&&this.player.heldItem.kind!=="prep"}stationOptions(e){let t=this.player.heldItem;return xp(e,e==="bakery"&&t&&this.hasTraySpace({kind:"dish",recipe:"pineapple_bun"})?null:t)}burnProgress(e){return!(this.night>=2||this.endless)||e.status!=="ready"||!["griddle","stove"].includes(e.id)||!["luncheon_noodles","boiled_noodles","fried_toast","corned_egg","flat_noodles","beef_hor_fun","steamed_rice","pork_rice_base"].includes(e.activeIconKey)?null:Math.min(1,(e.readyAge??0)/15)}takeDish(e){if(!this.player.heldItem)this.player.heldItem=e;else if(this.upgrades.doubleTray&&!this.trayItem&&e.kind==="dish"&&this.player.heldItem.kind!=="prep")this.trayItem=e;else return!1;return!0}consumeTrayItem(){this.player.heldItem=this.trayItem,this.trayItem=null}tipFor(e,t,i){return this.timelyStreak=e?this.timelyStreak+1:0,this.timelyStreak>=2&&this.showMessageKey("toast.combo","cue",1.7,{n:this.timelyStreak}),(e?t+Math.min(6,(this.timelyStreak-1)*2):0)+i}runClerk(e){if(this.upgrades.cashierHelp&&(this.clerkWait-=e,!(this.clerkWait>0))){if(this.checkoutQueue.some(t=>t.status==="waiting_checkout"&&!t.paid))this.interactExitRegister(),this.clerkWait=2.5;else if(this.takeawayCustomers.some(t=>t.status==="waiting_order")){let t=this.selectedOrderKey;this.interactCashier(),t&&this.getActiveOrderedTickets().some(i=>i.key===t)&&(this.selectedOrderKey=t),this.clerkWait=2.5}}}get feedbackMessage(){return Fa(this.feedbackSpec)}getStationActiveLabel(e){return e.outputItem?za(e.outputItem):e.activeLabel}selectedOrderKey=null;stationChoiceOverride={};seenFlows={dine_in:!1,takeaway:!1,group:!1,checkout:!1};pendingQueue=[];nextArrivalIdx=0;introArrivalPaused=!1;nextCustomerId=1;nextOrderNumber=1;nextPopupId=1;recipePatternIdx=0;audio;onStateChange;constructor(e,t){this.audio=e,this.onStateChange=t;let i={};for(let n of di){let r=Cn[n];i[n]={id:n,label:r.label,status:"idle",progress:0,duration:1.2,outputItem:null,activeLabel:"",activeIconKey:"",pos:{...r.pos},halfSize:{...r.halfSize}}}this.stations=i,this.counters={exit_register:{id:"exit_register",label:ze.exit_register.label,pos:{...ze.exit_register.pos},halfSize:{...ze.exit_register.halfSize}},cashier:{id:"cashier",label:ze.cashier.label,pos:{...ze.cashier.pos},halfSize:{...ze.cashier.halfSize}},packing:{id:"packing",label:ze.packing.label,pos:{...ze.packing.pos},halfSize:{...ze.packing.halfSize}},pickup:{id:"pickup",label:ze.pickup.label,pos:{...ze.pickup.pos},halfSize:{...ze.pickup.halfSize}},discard:{id:"discard",label:ze.discard.label,pos:{...ze.discard.pos},halfSize:{...ze.discard.halfSize}}},this.groupTable={id:"group",label:ui.label,pos:{...ui.pos},halfSize:{...ui.halfSize},seatPos:{...ui.seatPos},seatYaw:ui.seatYaw,group:null},this.resetAll(),this.screen="title"}get queuedArrivals(){return this.pendingQueue.length}getWalkableMetrics(){return ap(this.upgrades.extraTable)}resetAll(){this.endless=!1,this.singleShift=!1,this.night=1,this.cash=0,this.totalRevenue=0,this.totalOrders=0,this.totalLost=0,this.upgrades={fastPrep:!1,extraTable:!1},this.seenFlows={dine_in:!1,takeaway:!1,group:!1,checkout:!1},this.nextOrderNumber=1,this.popups=[],this.selectedOrderKey=null,this.stationChoiceOverride={},this.initTables(),this.setupNight(1),this.screen="title",this.onStateChange?.(this)}initTables(){this.tables=tc.map(e=>({id:e.id,label:e.label,unlocked:!e.requiresUpgrade||this.upgrades.extraTable,dirty:!1,pos:{...e.pos},halfSize:{...e.halfSize},seatPos:{...e.seatPos},seatYaw:e.seatYaw,customer:null}))}startNewGame(){this.resetAll(),this.screen="playing",this.audio.unlock(),this.audio.setPaused(!1),this.audio.playSfx("ui_click"),this.showMessageKey("toast.openShop","info",2),this.onStateChange?.(this)}startShift(e){!Number.isInteger(e)||!pi[e-1]||(this.resetAll(),this.singleShift=!0,e>=4&&(this.upgrades={extraTable:!0,fastPrep:e>=7,doubleTray:e>=6}),this.setupNight(e),this.screen="playing",this.audio.unlock(),this.audio.setPaused(!1),this.audio.playSfx("ui_click"),this.showMessageKey("toast.openNight","info",2.2,{n:e}),this.onStateChange?.(this))}loadNightMarket(){try{let e=JSON.parse(un(Su)??"{}");this.marketUnlocked=e?.unlocked===!0,this.marketBest=Number.isSafeInteger(e?.best)&&e.best>0?e.best:0}catch{}}saveNightMarket(){try{Ds(Su,JSON.stringify({unlocked:this.marketUnlocked,best:this.marketBest}))}catch{}}startNightMarket(e){this.resetAll(),this.endless=!0,this.upgrades={fastPrep:!0,extraTable:!0},this.seenFlows={dine_in:!0,takeaway:!0,group:!0,checkout:!0},this.setupNight(3),this.marketDraw=wu(e??(Date.now()^Math.floor(Math.random()*4294967295))>>>0),this.marketNext=2,this.marketOffer=null,this.screen="playing",this.audio.unlock(),this.audio.setPaused(!1),this.audio.playSfx("ui_click"),this.showMessageKey("market.open","info",2.2),this.onStateChange?.(this)}stopNightMarket(){!this.endless||this.screen!=="playing"&&this.screen!=="paused"||(this.nightStats.served>this.marketBest&&(this.marketBest=this.nightStats.served,this.saveNightMarket()),this.marketOffer=null,this.setupMarketResult(),this.audio.setPaused(!1),this.audio.setRush?.(!1),this.audio.playSfx("night_end"),this.screen="gameover",this.onStateChange?.(this))}setupMarketResult(){this.pendingQueue=[],this.groupTable.group=null,this.takeawayCustomers=[],this.checkoutQueue=[];for(let e of this.tables)e.customer=null}startNextNight(){if(this.singleShift){this.resetAll();return}if(this.night>=3){this.startNewGame();return}let e=this.night+1;this.setupNight(e),this.screen="playing",this.audio.unlock(),this.audio.playSfx("ui_click"),this.showMessageKey("toast.openNight","info",2.2,{n:e}),this.onStateChange?.(this)}setupNight(e){let t=pi[e-1];this.night=e,this.nightTimer=t.duration,this.nightElapsed=0,this.clearing=!1,this.rushAnnounced=!1,this.trayItem=null,this.timelyStreak=0,this.clerkWait=0,this.audio.setPaused(!1),this.audio.setRush?.(!1),this.pendingQueue=[],this.nextArrivalIdx=0,this.introArrivalPaused=e===1,this.nightStats={served:0,lost:0,revenue:0,tips:0},this.selectedOrderKey=null,this.stationChoiceOverride={},this.player.x=Oa.x,this.player.z=Oa.z,this.player.yaw=0,this.player.heldItem=null,this.player.isMoving=!1;for(let i of this.tables){let n=tc.find(r=>r.id===i.id);i.unlocked=!n.requiresUpgrade||this.upgrades.extraTable,i.dirty=!1,i.customer=null}this.groupTable.group=null,this.takeawayCustomers=[],this.checkoutQueue=[];for(let i of di){let n=this.stations[i];n.status="idle",n.progress=0,n.readyAge=0,n.outputItem=null,n.activeLabel="",n.activeIconKey=""}this.popups=[],this.feedbackTimer=0,this.feedbackSpec=null}buyUpgrade(e){if(this.screen!=="night_summary")return!1;if(this.upgrades[e]||this.cash<Nn[e])return this.audio.playSfx("wrong"),!1;if(this.cash-=Nn[e],this.upgrades[e]=!0,e==="extraTable"){let t=this.tables.find(i=>i.id===5);t&&(t.unlocked=!0)}return this.audio.playSfx("serve_tip"),this.onStateChange?.(this),!0}pause(){this.screen==="playing"&&(this.screen="paused",this.audio.setPaused(!0),this.onStateChange?.(this))}resume(){this.screen==="paused"&&(this.screen="playing",this.audio.setPaused(!1),this.onStateChange?.(this))}togglePause(){this.screen==="playing"?this.pause():this.screen==="paused"&&this.resume()}getEffectiveDuration(e){return this.upgrades.fastPrep?e*.62:e}getActiveCustomerCount(){let e=0;for(let t of this.tables)t.customer&&t.customer.status!=="leaving_angry"&&t.customer.status!=="leaving_happy"&&e++;this.groupTable.group&&this.groupTable.group.status!=="leaving_angry"&&this.groupTable.group.status!=="leaving_happy"&&e++;for(let t of this.takeawayCustomers)t.status!=="leaving_angry"&&t.status!=="leaving_happy"&&e++;for(let t of this.checkoutQueue)t.status!=="leaving_angry"&&t.status!=="leaving_happy"&&e++;return e}getDirtyTableCount(){let e=0;for(let t of this.tables)t.unlocked&&t.dirty&&e++;return e}getWaitingCheckoutCount(){let e=0;for(let t of this.checkoutQueue)!t.paid&&(t.status==="waiting_checkout"||t.status==="walking_checkout")&&e++;return e}getActiveOrderedTickets(){let e=[];for(let i of this.tables){let n=i.customer;n&&n.status==="ordered"&&e.push({key:`table_${i.id}`,label:oc(i.id),recipe:n.recipe,urgency:n.patience/Math.max(.01,n.maxPatience)})}let t=this.groupTable.group;if(t&&t.status==="ordered")for(let i=0;i<2;i++)t.delivered[i]||e.push({key:`group_${i}`,label:yu(),recipe:t.items[i],urgency:t.patience/Math.max(.01,t.maxPatience)});for(let i of this.takeawayCustomers)(i.status==="walking_pickup"||i.status==="waiting_pickup")&&e.push({key:`tw_${i.id}`,label:`#${String(i.orderNumber??0).padStart(2,"0")}`,recipe:i.recipe,urgency:i.patience/Math.max(.01,i.maxPatience)});return e.sort((i,n)=>i.urgency-n.urgency),e}selectOrder(e){this.selectedOrderKey=e,this.stationChoiceOverride={},this.onStateChange?.(this)}cycleSelectedOrder(){let e=this.getActiveOrderedTickets();if(e.length===0){this.selectedOrderKey=null;return}let t=e.findIndex(n=>n.key===this.selectedOrderKey),i=e[(t+1)%e.length];this.selectedOrderKey=i.key,this.stationChoiceOverride={},this.audio.playSfx("ui_click"),this.onStateChange?.(this)}getFocusedRecipe(){let e=this.getActiveOrderedTickets();if(e.length===0)return null;if(this.selectedOrderKey){let t=e.find(i=>i.key===this.selectedOrderKey);if(t)return t}return e[0]}getPreferredOptionIndex(e,t){if(t.length<=1)return 0;let i=this.stationChoiceOverride[e];if(i!==void 0&&i>=0&&i<t.length)return i;let n=this.getFocusedRecipe();if(n){let a=t.findIndex(o=>o.targetRecipes.includes(n.recipe));if(a>=0)return a}let r=this.getActiveOrderedTickets();for(let a of r){let o=t.findIndex(l=>l.targetRecipes.includes(a.recipe));if(o>=0)return o}return 0}chooseStationOption(e,t){this.stationChoiceOverride[e]=t;let i=this.getNearestInteractable();i?.kind==="station"&&i.stationId===e?this.interactStation(e,t):this.onStateChange?.(this)}step(e,t){this.updatePopups(e),this.screen==="playing"&&(this.feedbackTimer>0&&(this.feedbackTimer=Math.max(0,this.feedbackTimer-e),this.feedbackTimer===0&&(this.feedbackSpec=null)),this.updatePlayer(e,t),this.updateStations(e),this.updateNightSchedule(e),this.updateDineInCustomers(e),this.updateGroupOrder(e),this.updateCheckoutQueue(e),this.runClerk(e),this.updateTakeawayCustomers(e),this.checkNightCompletion())}updatePlayer(e,t){let i=Math.hypot(t.x,t.z);if(i>.05){let n=t.x/Math.max(1,i),r=t.z/Math.max(1,i),a=Ky*Math.min(1,i),o=this.player.x+n*a*e,l=this.player.z+r*a*e,c=this.resolveCollisions(o,l);this.player.x=c.x,this.player.z=c.z,this.player.yaw=Math.atan2(n,r),this.player.isMoving=!0,this.player.walkPhase+=e*13.5}else this.player.isMoving=!1}resolveCollisions(e,t){let i=Math.max(vi.minX,Math.min(vi.maxX,e)),n=Math.max(vi.minZ,Math.min(vi.maxZ,t)),r=mu(this.upgrades.extraTable);for(let a=0;a<2;a++)for(let o of r){let l=o.pos.x-o.halfSize.x,c=o.pos.x+o.halfSize.x,h=o.pos.z-o.halfSize.z,u=o.pos.z+o.halfSize.z,d=Math.max(l,Math.min(i,c)),f=Math.max(h,Math.min(n,u)),g=i-d,_=n-f,m=g*g+_*_;if(m<hn*hn){let p=Math.sqrt(m);if(p>1e-5){let w=hn-p;i+=g/p*w,n+=_/p*w}else{let w=Math.abs(i-l),E=Math.abs(c-i),v=Math.abs(n-h),b=Math.abs(u-n),M=Math.min(w,E,v,b);M===w?i=l-hn:M===E?i=c+hn:M===v?n=h-hn:n=u+hn}}}return{x:Math.max(vi.minX,Math.min(vi.maxX,i)),z:Math.max(vi.minZ,Math.min(vi.maxZ,n))}}updateStations(e){for(let t of di){let i=this.stations[t];if(this.burnProgress(i)!==null&&i.outputItem)i.readyAge=(i.readyAge??0)+e,i.readyAge>=15&&(i.status="idle",i.progress=0,i.outputItem=null,this.timelyStreak=0,this.addPopupKey("popup.scorched","#ff9468",i.pos.x,2,i.pos.z),this.audio.playSfx("discard"));else if(i.status==="cooking"){let n=Math.max(.15,this.getEffectiveDuration(i.duration));i.progress+=e/n,i.progress>=1&&(i.progress=1,i.status="ready",i.readyAge=0,this.audio.playSfx("ready"),this.addPopupKey("popup.ready","#6ee79c",i.pos.x,1.9,i.pos.z,i.outputItem?{item:{held:i.outputItem}}:{item:i.activeLabel}))}}}releaseIntroArrivals(){this.introArrivalPaused&&(this.introArrivalPaused=!1,this.nightElapsed=Math.max(12,this.nightElapsed))}updateNightMarket(e){if(this.nightElapsed+=e,this.marketNext=Math.max(0,this.marketNext-e),this.marketNext>0||this.getActiveCustomerCount()>=4||this.marketLives===0)return;this.marketOffer??=this.marketDraw(this.nightStats.served);let{entry:t,nextIn:i}=this.marketOffer;!this.trySpawnEntry(t)&&(this.getActiveCustomerCount()!==0||!this.trySpawnEntry({time:0,kind:"takeaway",recipe:t.recipe??"hot_milk_tea"}))||(this.marketOffer=null,this.marketNext=i)}updateNightSchedule(e){if(this.endless){this.updateNightMarket(e);return}let t=pi[this.night-1];if(!(this.introArrivalPaused&&this.nextArrivalIdx>0)){for(this.nightElapsed+=e,this.clearing||(this.nightTimer=Math.max(0,this.nightTimer-e),!this.rushAnnounced&&this.nightTimer<=25&&(this.rushAnnounced=!0,this.audio.setRush?.(!0),this.showMessageKey("toast.rush","warn",2.6)),this.nightTimer<=0&&(this.clearing=!0,this.audio.setRush?.(!1),this.showMessageKey("toast.clearing","info",3)));(!this.introArrivalPaused||this.nextArrivalIdx===0)&&this.nextArrivalIdx<t.arrivals.length&&this.nightElapsed>=t.arrivals[this.nextArrivalIdx].time;)this.pendingQueue.push(t.arrivals[this.nextArrivalIdx]),this.nextArrivalIdx++;if(this.pendingQueue.length>0)for(let i=0;i<this.pendingQueue.length;){let n=this.pendingQueue[i];this.trySpawnEntry(n)?this.pendingQueue.splice(i,1):i++}}}trySpawnEntry(e){if(e.kind==="dine_in"){let t=this.tables.find(i=>i.unlocked&&!i.dirty&&i.customer===null);return t?(this.spawnDineInCustomer(t,e.recipe),!0):!1}if(e.kind==="takeaway"){let t=this.takeawayCustomers.some(n=>n.status==="entering_cashier"||n.status==="waiting_order"),i=this.takeawayCustomers.filter(n=>n.status!=="leaving_happy"&&n.status!=="leaving_angry").length;return t||i>=2?!1:(this.spawnTakeawayCustomer(e.recipe),!0)}return e.kind==="group"?this.groupTable.group!==null?!1:(this.spawnGroupOrder(e.groupItems),!0):!1}nextRecipe(e){if(e)return e;let t=Ga[this.recipePatternIdx%Ga.length].id;return this.recipePatternIdx++,t}spawnDineInCustomer(e,t){let i=pi[this.night-1],n=!this.seenFlows.dine_in;this.seenFlows.dine_in=!0;let r=this.nextRecipe(t),a=n?95:i.preOrderPatience,o=this.nextCustomerId++;e.customer={id:o,tableId:e.id,status:"entering",recipe:r,option:this.orderOption(r),patience:a,maxPatience:a,isTutorial:n,eatingTimer:0,pendingBill:null,pos:{...Et},targetPos:{...e.seatPos},yaw:0,shirtColor:ts[(o-1)%ts.length],hairColor:is[(o-1)%is.length],walkPhase:0},this.audio.playSfx("bell"),this.addPopupKey("popup.dineIn","#ffe69a",Et.x+.5,1.9,Et.z-.3),n&&this.showMessageKey("toast.tutDineIn","cue",4.8)}spawnTakeawayCustomer(e){let t=pi[this.night-1],i=!this.seenFlows.takeaway;this.seenFlows.takeaway=!0;let n=this.nextRecipe(e),r=i?95:t.preOrderPatience,a=this.nextCustomerId++;this.takeawayCustomers.push({id:a,orderNumber:null,status:"entering_cashier",recipe:n,option:this.orderOption(n),patience:r,maxPatience:r,isTutorial:i,pickupSlot:0,pos:{...Et},targetPos:{...ze.cashier.customerSpot},yaw:Math.PI/2,shirtColor:ts[(a-1)%ts.length],hairColor:is[(a-1)%is.length],walkPhase:0}),this.audio.playSfx("bell"),this.addPopupKey("popup.takeaway","#9be2ff",Et.x+.5,1.9,Et.z-.3),i&&this.showMessageKey("toast.tutTakeaway","cue",4.8)}spawnGroupOrder(e){let t=pi[this.night-1],i=!this.seenFlows.group;this.seenFlows.group=!0;let n=e??["pineapple_butter","hot_milk_tea"],r=i?110:t.preOrderPatience+10,a=this.nextCustomerId++;this.groupTable.group={id:a,status:"entering",items:n,delivered:[!1,!1],options:n.map(o=>this.orderOption(o)),customTips:0,patience:r,maxPatience:r,isTutorial:i,eatingTimer:0,pendingBill:null,pos:{...Et},targetPos:{...this.groupTable.seatPos},yaw:0,walkPhase:0,members:[{shirtColor:ts[(a-1)%ts.length],hairColor:is[(a-1)%is.length],offsetX:-.42},{shirtColor:ts[(a+2)%ts.length],hairColor:is[(a+1)%is.length],offsetX:.42}]},this.audio.playSfx("bell"),this.addPopupKey("popup.group","#ffb8ec",Et.x+.5,1.9,Et.z-.3),i&&this.showMessageKey("toast.tutGroup","cue",4.8)}enqueueCheckoutBill(e){let t=pi[this.night-1],n={id:this.nextCustomerId++,sourceKind:e.sourceKind,sourceLabel:e.sourceLabel,status:"walking_checkout",basePrice:e.basePrice,tip:e.tip,totalPay:e.totalPay,paid:!1,patience:t.checkoutPatience,maxPatience:t.checkoutPatience,queueSlot:0,pos:{...e.startPos},targetPos:{...ze.exit_register.queueSlots[0]},yaw:0,walkPhase:0,members:e.members};this.checkoutQueue.push(n),this.reassignCheckoutSlots(),this.seenFlows.checkout||(this.seenFlows.checkout=!0,this.showMessageKey("toast.tutCheckout","cue",4.8))}reassignCheckoutSlots(){let e=ze.exit_register.queueSlots,t=0;for(let i of this.checkoutQueue)if(i.status==="walking_checkout"||i.status==="waiting_checkout"){i.queueSlot=t;let n=Math.min(t,e.length-1),r=t>=e.length?-.7*(t-e.length+1):0;i.targetPos={x:Math.max(vi.minX+.2,e[n].x+r),z:e[n].z},i.status==="waiting_checkout"&&Math.hypot(i.targetPos.x-i.pos.x,i.targetPos.z-i.pos.z)>.12&&(i.status="walking_checkout"),t++}}updateDineInCustomers(e){let t=pi[this.night-1];for(let i of this.tables){let n=i.customer;if(n)if(n.status==="entering")this.moveEntityToward(n,n.targetPos,e,kn)&&(n.status="waiting_order",n.yaw=i.seatYaw,n.maxPatience=n.isTutorial?95:t.preOrderPatience,n.patience=n.maxPatience);else if(n.status==="waiting_order"||n.status==="ordered")n.patience-=e,n.patience<=0&&(n.patience=0,n.status="leaving_angry",n.targetPos={...Et},this.timelyStreak=0,this.nightStats.lost++,this.totalLost++,this.releaseIntroArrivals(),this.audio.playSfx("angry_leave"),this.addPopupKey("popup.left","#ff6b6b",i.pos.x,2,i.pos.z),this.showMessageKey("toast.tableLeft","warn",2.4,{table:{tableId:i.id}}));else if(n.status==="eating"){if(n.eatingTimer-=e,n.eatingTimer<=0){i.dirty=!0;let r=n.pendingBill??{basePrice:Ct[n.recipe].price,tip:0,totalPay:Ct[n.recipe].price};this.enqueueCheckoutBill({sourceKind:"dine_in",sourceLabel:oc(i.id),basePrice:r.basePrice,tip:r.tip,totalPay:r.totalPay,startPos:{...i.seatPos},members:[{shirtColor:n.shirtColor,hairColor:n.hairColor,offsetX:0}]}),i.customer=null,this.addPopupKey("popup.clearAndPay","#ffd166",i.pos.x,1.85,i.pos.z),this.onStateChange?.(this)}}else(n.status==="leaving_happy"||n.status==="leaving_angry")&&this.moveEntityToward(n,n.targetPos,e,kn*1.05)&&(i.customer=null)}}updateGroupOrder(e){let t=this.groupTable.group;if(!t)return;let i=pi[this.night-1];if(t.status==="entering")this.moveEntityToward(t,t.targetPos,e,kn)&&(t.status="waiting_order",t.yaw=this.groupTable.seatYaw,t.maxPatience=t.isTutorial?110:i.preOrderPatience+10,t.patience=t.maxPatience);else if(t.status==="waiting_order"||t.status==="ordered")t.patience-=e,t.patience<=0&&(t.patience=0,t.status="leaving_angry",t.targetPos={...Et},this.timelyStreak=0,this.nightStats.lost++,this.totalLost++,this.audio.playSfx("angry_leave"),this.addPopupKey("popup.groupLeft","#ff6b6b",this.groupTable.pos.x,2,this.groupTable.pos.z),this.showMessageKey("toast.groupLeft","warn",2.4));else if(t.status==="eating"){if(t.eatingTimer-=e,t.eatingTimer<=0){let n=t.pendingBill??{basePrice:Ct[t.items[0]].price+Ct[t.items[1]].price+Tu,tip:0,totalPay:Ct[t.items[0]].price+Ct[t.items[1]].price+Tu};this.enqueueCheckoutBill({sourceKind:"group",sourceLabel:yu(),basePrice:n.basePrice,tip:n.tip,totalPay:n.totalPay,startPos:{...this.groupTable.seatPos},members:t.members.map(r=>({shirtColor:r.shirtColor,hairColor:r.hairColor,offsetX:r.offsetX*.65}))}),this.groupTable.group=null,this.addPopupKey("popup.goPay","#ffd166",this.groupTable.pos.x,1.9,this.groupTable.pos.z),this.onStateChange?.(this)}}else(t.status==="leaving_happy"||t.status==="leaving_angry")&&this.moveEntityToward(t,t.targetPos,e,kn*1.05)&&(this.groupTable.group=null)}updateCheckoutQueue(e){for(let t=this.checkoutQueue.length-1;t>=0;t--){let i=this.checkoutQueue[t];if(i.status==="walking_checkout")this.moveEntityToward(i,i.targetPos,e,kn)&&(i.status="waiting_checkout",i.yaw=Math.PI,this.introArrivalPaused&&(this.audio.playSfx("bell"),this.showMessageKey("toast.tutCheckout","cue",4.8)));else if(i.status==="waiting_checkout"){let n=this.clearing?1.25:1;i.patience-=e*n,i.patience<=0&&!i.paid&&(i.patience=0,i.status="leaving_angry",i.targetPos={...Et},this.timelyStreak=0,this.nightStats.lost++,this.totalLost++,this.releaseIntroArrivals(),this.audio.playSfx("angry_leave"),this.addPopupKey("popup.walkout","#ff6b6b",i.pos.x,2,i.pos.z),this.showMessageKey("toast.checkoutLeft","warn",2.4),this.reassignCheckoutSlots())}else(i.status==="leaving_happy"||i.status==="leaving_angry")&&this.moveEntityToward(i,i.targetPos,e,kn*1.1)&&this.checkoutQueue.splice(t,1)}}updateTakeawayCustomers(e){let t=pi[this.night-1];for(let i=this.takeawayCustomers.length-1;i>=0;i--){let n=this.takeawayCustomers[i];if(n.status==="entering_cashier")this.moveEntityToward(n,n.targetPos,e,kn)&&(n.status="waiting_order",n.yaw=Math.PI,n.maxPatience=n.isTutorial?95:t.preOrderPatience,n.patience=n.maxPatience);else if(n.status==="walking_pickup")this.moveEntityToward(n,n.targetPos,e,kn)&&(n.status="waiting_pickup",n.yaw=Math.PI),n.patience-=e*.4;else if(n.status==="waiting_order"||n.status==="waiting_pickup"){if(n.patience-=e,n.patience<=0){if(n.patience=0,n.status="leaving_angry",n.targetPos={...Et},this.timelyStreak=0,this.nightStats.lost++,this.totalLost++,this.audio.playSfx("angry_leave"),n.orderNumber){let r=`#${String(n.orderNumber).padStart(2,"0")}`;this.addPopupKey("popup.takeawayNumLeft","#ff6b6b",n.pos.x,2,n.pos.z,{code:r})}else this.addPopupKey("popup.takeawayLeft","#ff6b6b",n.pos.x,2,n.pos.z);this.showMessageKey("toast.takeawayLeft","warn",2.4)}}else(n.status==="leaving_happy"||n.status==="leaving_angry")&&this.moveEntityToward(n,n.targetPos,e,kn*1.05)&&this.takeawayCustomers.splice(i,1)}}moveEntityToward(e,t,i,n){let r=t.x-e.pos.x,a=t.z-e.pos.z,o=Math.hypot(r,a);return o<=n*i+.05?(e.pos.x=t.x,e.pos.z=t.z,!0):(e.pos.x+=r/o*n*i,e.pos.z+=a/o*n*i,e.yaw=Math.atan2(r,a),e.walkPhase+=i*11,!1)}checkNightCompletion(){if(this.endless){this.nightStats.served>this.marketBest&&(this.marketBest=this.nightStats.served,this.saveNightMarket()),this.marketLives===0&&this.stopNightMarket();return}if(!this.clearing)return;let e=pi[this.night-1];if(this.nextArrivalIdx<e.arrivals.length||this.pendingQueue.length>0)return;let t=this.tables.some(a=>a.customer!==null),i=this.groupTable.group!==null,n=this.takeawayCustomers.length>0,r=this.checkoutQueue.length>0;t||i||n||r||(this.audio.setRush?.(!1),this.audio.playSfx("night_end"),this.singleShift?this.screen="night_summary":this.night>=3?(this.marketUnlocked=!0,this.saveNightMarket(),this.screen="gameover"):this.screen="night_summary",this.onStateChange?.(this))}getNearestInteractable(){if(this.screen!=="playing")return null;let e=null,t=1.48,i=(a,o,l,c)=>{let h=Math.max(0,Math.abs(this.player.x-a)-l),u=Math.max(0,Math.abs(this.player.z-o)-c);return Math.hypot(h,u)},n=(a,o)=>{a<=t&&(!e||a<e.dist)&&(e={dist:a,target:o})},r=(a,o)=>({hasKeycap:a,actionText:o,actionChip:a?`E ${o}`:o});for(let a of this.tables){if(!a.unlocked)continue;let o=i(a.pos.x,a.pos.z,a.halfSize.x,a.halfSize.z),l=null,c=a.customer;a.dirty&&(!c||c.status==="leaving_happy"||c.status==="leaving_angry")?l=r(!0,J("action.clearTable")):c&&(c.status==="waiting_order"?l=r(!0,J("action.takeOrder")):c.status==="ordered"&&this.player.heldItem&&(l=r(!0,J("action.serve")))),l&&n(o,{kind:"table",id:`table_${a.id}`,tableId:a.id,...l,worldX:a.pos.x,worldY:2.35,worldZ:a.pos.z,ringRadius:1.38})}{let a=this.groupTable,o=i(a.pos.x,a.pos.z,a.halfSize.x,a.halfSize.z),l=a.group,c=null;l&&(l.status==="waiting_order"?c=r(!0,J("action.takeOrder")):l.status==="ordered"&&this.player.heldItem&&(c=r(!0,J("action.serve")))),c&&n(o,{kind:"group",id:"group_table",...c,worldX:a.pos.x,worldY:2.45,worldZ:a.pos.z,ringRadius:1.72})}{let a=this.counters.exit_register,o=i(a.pos.x,a.pos.z,a.halfSize.x,a.halfSize.z),l=this.checkoutQueue.find(h=>!h.paid&&h.status==="waiting_checkout"),c=this.checkoutQueue.some(h=>!h.paid&&h.status==="walking_checkout");l?n(o,{kind:"exit_register",id:"counter_exit_register",...r(!0,J("action.checkoutPay",{amount:l.totalPay})),worldX:a.pos.x,worldY:2.25,worldZ:a.pos.z,ringRadius:1.22}):c&&n(o,{kind:"exit_register",id:"counter_exit_register",...r(!1,J("action.waitCheckout")),worldX:a.pos.x,worldY:2.25,worldZ:a.pos.z,ringRadius:1.22})}for(let a of di){let o=this.stations[a],l=i(o.pos.x,o.pos.z,o.halfSize.x,o.halfSize.z),c=null,h=this.getStationActiveLabel(o);if(o.status==="ready")c=!o.outputItem||!this.hasTraySpace(o.outputItem)?r(!1,J("action.handsFull")):r(!0,J("action.pickupItem",{item:h}));else if(o.status==="cooking")c=r(!1,`${h} ${Math.round(o.progress*100)}%`);else{let u=this.stationOptions(a);if(u.length===1)c=r(!0,u[0].verb);else if(u.length>1){let d=u[this.getPreferredOptionIndex(a,u)];c=r(!0,d.verb)}}c&&n(l,{kind:"station",id:`station_${a}`,stationId:a,...c,worldX:o.pos.x,worldY:2.28,worldZ:o.pos.z,ringRadius:1})}{let a=this.counters.cashier,o=i(a.pos.x,a.pos.z,a.halfSize.x,a.halfSize.z);this.takeawayCustomers.some(c=>c.status==="waiting_order")&&n(o,{kind:"cashier",id:"counter_cashier",...r(!0,J("action.takeawayOrder")),worldX:a.pos.x,worldY:2.25,worldZ:a.pos.z,ringRadius:1.22})}{let a=this.counters.packing,o=i(a.pos.x,a.pos.z,a.halfSize.x,a.halfSize.z);this.player.heldItem?.kind==="dish"&&n(o,{kind:"packing",id:"counter_packing",...r(!0,J("action.pack")),worldX:a.pos.x,worldY:2.25,worldZ:a.pos.z,ringRadius:1.08})}{let a=this.counters.pickup,o=i(a.pos.x,a.pos.z,a.halfSize.x,a.halfSize.z);this.takeawayCustomers.some(c=>c.status==="waiting_pickup"||c.status==="walking_pickup")&&this.player.heldItem&&n(o,{kind:"pickup",id:"counter_pickup",...this.player.heldItem.kind==="bag"?r(!0,J("action.handoff")):r(!1,J("action.packFirst")),worldX:a.pos.x,worldY:2.25,worldZ:a.pos.z,ringRadius:1.22})}{let a=this.counters.discard,o=i(a.pos.x,a.pos.z,a.halfSize.x,a.halfSize.z);this.player.heldItem&&n(o,{kind:"discard",id:"discard",...r(!0,J("action.discard")),worldX:a.pos.x,worldY:1.9,worldZ:a.pos.z,ringRadius:.85})}return e?e.target:null}interact(e){if(this.screen!=="playing")return;let t=this.getNearestInteractable();if(t)switch(t.kind){case"table":t.tableId!==void 0&&this.interactTable(t.tableId);break;case"group":this.interactGroupTable();break;case"exit_register":this.interactExitRegister();break;case"station":t.stationId!==void 0&&this.interactStation(t.stationId,e);break;case"cashier":this.interactCashier();break;case"packing":this.interactPacking();break;case"pickup":this.interactPickup();break;case"discard":this.interactDiscard();break}}interactTable(e){let t=this.tables.find(r=>r.id===e);if(!t)return;let i=t.customer;if(t.dirty&&(!i||i.status==="leaving_happy"||i.status==="leaving_angry")){t.dirty=!1,this.audio.playSfx("pickup"),this.addPopupKey("popup.cleaned","#7df09e",t.pos.x,1.95,t.pos.z),this.onStateChange?.(this);return}if(!i)return;let n=pi[this.night-1];if(i.status==="waiting_order"){i.status="ordered",i.maxPatience=i.isTutorial?105:n.orderPatience,i.patience=i.maxPatience,this.selectedOrderKey=`table_${t.id}`,this.stationChoiceOverride={},this.audio.playSfx("order"),this.addPopupKey("popup.orderItem","#ffe484",t.pos.x,1.95,t.pos.z,{item:{recipe:i.recipe}}),this.onStateChange?.(this);return}if(i.status==="ordered"){let r=this.player.heldItem;if(!r){this.audio.playSfx("wrong"),this.showMessageKey("toast.emptyHands","warn",1.6);return}if(r.kind==="bag"){this.audio.playSfx("wrong"),this.showMessageKey("toast.bagToPickup","warn",2);return}if(r.kind==="prep"){this.audio.playSfx("wrong"),this.showMessageKey("toast.prepNotReady","warn",2.4,{item:{intermediate:r.item},hint:{intermediateHint:r.item}});return}if(r.recipe===i.recipe){let o=Ct[i.recipe].price,l=this.tipFor(i.patience/i.maxPatience>=.38,5,i.option&&r.option===i.option?4:0),c=o+l;i.pendingBill={basePrice:o,tip:l,totalPay:c},this.consumeTrayItem(),i.status="eating",i.eatingTimer=1.6,l>0?(this.audio.playSfx("serve_tip"),this.addPopupKey("popup.serveTip","#8effa4",t.pos.x,2.05,t.pos.z,{tip:l})):(this.audio.playSfx("serve_good"),this.addPopupKey("popup.serveGood","#ffe680",t.pos.x,2.05,t.pos.z)),this.onStateChange?.(this);return}this.audio.playSfx("wrong");let a=r.recipe==="hot_milk_tea"&&i.recipe==="iced_milk_tea"||r.recipe==="iced_milk_tea"&&i.recipe==="hot_milk_tea";this.showMessageKey(a?"toast.wrongTemp":"toast.wrongDish","warn",2.2,{recipe:{recipe:i.recipe}}),this.addPopupKey("popup.wrongDish","#ff8270",t.pos.x,1.95,t.pos.z)}}interactGroupTable(){let e=this.groupTable.group;if(!e)return;let t=pi[this.night-1];if(e.status==="waiting_order"){e.status="ordered",e.maxPatience=e.isTutorial?120:t.groupPatience,e.patience=e.maxPatience,this.selectedOrderKey="group_0",this.stationChoiceOverride={},this.audio.playSfx("order"),this.addPopupSpec({kind:"group_order_pair",items:[e.items[0],e.items[1]]},"#ffb8ec",this.groupTable.pos.x,2.05,this.groupTable.pos.z),this.onStateChange?.(this);return}if(e.status==="ordered"){let i=this.player.heldItem;if(!i){this.audio.playSfx("wrong");return}if(i.kind==="bag"){this.audio.playSfx("wrong"),this.showMessageKey("toast.bagToPickup","warn",2);return}if(i.kind==="prep"){this.audio.playSfx("wrong"),this.showMessageKey("toast.prepNotReadyShort","warn",2,{item:{intermediate:i.item}});return}let n=e.items.findIndex((r,a)=>r===i.recipe&&!e.delivered[a]);if(n===-1){let r=e.items.some((a,o)=>a===i.recipe&&e.delivered[o]);this.audio.playSfx("wrong"),r?this.showMessageKey("toast.alreadyServed","warn",2,{recipe:{recipe:i.recipe}}):this.showMessageKey("toast.wrongGroupDish","warn",2);return}if(e.delivered[n]=!0,e.options?.[n]&&i.option===e.options[n]&&(e.customTips=(e.customTips??0)+4),this.consumeTrayItem(),e.delivered[0]&&e.delivered[1]){let r=Ct[e.items[0]].price+Ct[e.items[1]].price+Tu,a=this.tipFor(e.patience/e.maxPatience>=.36,10,e.customTips??0),o=r+a;e.pendingBill={basePrice:r,tip:a,totalPay:o},e.status="eating",e.eatingTimer=1.8,a>0?(this.audio.playSfx("serve_tip"),this.addPopupKey("popup.comboDoneTip","#8effa4",this.groupTable.pos.x,2.15,this.groupTable.pos.z,{tip:a})):(this.audio.playSfx("serve_good"),this.addPopupKey("popup.comboDone","#ffe680",this.groupTable.pos.x,2.15,this.groupTable.pos.z))}else e.patience=Math.min(e.maxPatience,e.patience+12),this.audio.playSfx("order"),this.addPopupSpec({kind:"group_partial",recipe:i.recipe},"#9be2ff",this.groupTable.pos.x,2.1,this.groupTable.pos.z);this.onStateChange?.(this)}}interactExitRegister(){let e=this.checkoutQueue.find(i=>!i.paid&&i.status==="waiting_checkout");if(!e)return;e.paid=!0,e.status="leaving_happy",e.targetPos={...Et},this.releaseIntroArrivals(),this.cash+=e.totalPay,this.totalRevenue+=e.totalPay,this.totalOrders++,this.nightStats.served++,this.nightStats.revenue+=e.totalPay,this.nightStats.tips+=e.tip,this.reassignCheckoutSlots();let t=this.counters.exit_register;e.tip>0?(this.audio.playSfx("serve_tip"),this.addPopupKey("popup.paidTip","#8effa4",t.pos.x,2.15,t.pos.z,{amount:e.totalPay})):(this.audio.playSfx("serve_good"),this.addPopupKey("popup.paid","#ffe680",t.pos.x,2.15,t.pos.z,{amount:e.totalPay})),this.onStateChange?.(this)}interactCashier(){let e=this.takeawayCustomers.find(a=>a.status==="waiting_order");if(!e)return;let t=pi[this.night-1],i=this.nextOrderNumber++;e.orderNumber=i,e.status="walking_pickup",e.maxPatience=e.isTutorial?105:t.takeawayPatience,e.patience=e.maxPatience,this.selectedOrderKey=`tw_${e.id}`,this.stationChoiceOverride={};let n=this.takeawayCustomers.some(a=>a.id!==e.id&&(a.status==="walking_pickup"||a.status==="waiting_pickup")&&a.pickupSlot===0);e.pickupSlot=n?1:0,e.targetPos={...ze.pickup.customerSlots[e.pickupSlot]},this.audio.playSfx("order");let r=`#${String(i).padStart(2,"0")}`;this.addPopupSpec({kind:"takeaway_ticket",code:r,recipe:e.recipe},"#9be2ff",this.counters.cashier.pos.x,2,this.counters.cashier.pos.z),this.onStateChange?.(this)}interactPacking(){let e=this.player.heldItem;if(!e||e.kind!=="dish")return;let t=this.takeawayCustomers.filter(r=>(r.status==="walking_pickup"||r.status==="waiting_pickup")&&r.recipe===e.recipe&&r.orderNumber!==null),i=t.find(r=>r.option===e.option)??t[0];if(!i||i.orderNumber===null){this.audio.playSfx("wrong"),this.showMessageKey("toast.noMatchingTakeaway","warn",2);return}this.player.heldItem={kind:"bag",recipe:e.recipe,orderNumber:i.orderNumber,option:e.option},this.audio.playSfx("pickup");let n=`#${String(i.orderNumber).padStart(2,"0")}`;this.addPopupKey("popup.packed","#7df09e",this.counters.packing.pos.x,2,this.counters.packing.pos.z,{code:n}),this.onStateChange?.(this)}interactPickup(){let e=this.player.heldItem;if(!e)return;if(e.kind!=="bag"){this.audio.playSfx("wrong"),this.showMessageKey("toast.packFirst","warn",2.2);return}let t=this.takeawayCustomers.find(a=>(a.status==="waiting_pickup"||a.status==="walking_pickup")&&a.orderNumber===e.orderNumber);if(t||(t=this.takeawayCustomers.find(a=>(a.status==="waiting_pickup"||a.status==="walking_pickup")&&a.recipe===e.recipe)),!t){this.audio.playSfx("wrong"),this.showMessageKey("toast.customerGone","warn",2);return}let i=Ct[t.recipe].price+qy,n=this.tipFor(t.patience/t.maxPatience>=.38,5,t.option&&e.option===t.option?4:0),r=i+n;this.consumeTrayItem(),t.status="leaving_happy",t.targetPos={...Et},this.cash+=r,this.totalRevenue+=r,this.totalOrders++,this.nightStats.served++,this.nightStats.revenue+=r,this.nightStats.tips+=n,n>0?(this.audio.playSfx("serve_tip"),this.addPopupKey("popup.takeawayPaidTip","#8effa4",this.counters.pickup.pos.x,2.1,this.counters.pickup.pos.z,{amount:r})):(this.audio.playSfx("serve_good"),this.addPopupKey("popup.takeawayPaid","#ffe680",this.counters.pickup.pos.x,2.1,this.counters.pickup.pos.z,{amount:r})),this.onStateChange?.(this)}interactStation(e,t){let i=this.stations[e];if(i.status==="ready"){let o=i.outputItem;if(!o||!this.takeDish(o)){this.audio.playSfx("wrong"),this.showMessageKey("toast.handsFull","warn",1.8);return}i.status="idle",i.progress=0,i.readyAge=0,i.outputItem=null,i.activeLabel="",i.activeIconKey="",o&&(this.audio.playSfx("pickup"),this.addPopupKey("popup.pickedUp","#ffe794",i.pos.x,1.9,i.pos.z,{item:{held:o}})),this.onStateChange?.(this);return}if(i.status==="cooking")return;let n=this.stationOptions(e);if(n.length===0){this.audio.playSfx("wrong"),this.player.heldItem?.kind==="prep"?this.showMessageSpec({kind:"intermediate_hint",item:this.player.heldItem.item},"warn",2.2):this.showMessageKey("toast.wrongIngredient","warn",2);return}let r=t!==void 0&&t>=0&&t<n.length?t:this.getPreferredOptionIndex(e,n),a=n[r];if(delete this.stationChoiceOverride[e],a.duration<=0){if(!this.takeDish(a.output))return;this.audio.playSfx("pickup"),this.addPopupKey("popup.pickedUp","#ffe794",i.pos.x,1.9,i.pos.z,{item:{held:a.output}}),this.onStateChange?.(this);return}this.player.heldItem=null,i.status="cooking",i.progress=0,i.duration=a.duration,i.outputItem=a.output,i.activeLabel=a.label,i.activeIconKey=a.iconKey,this.audio.playSfx("cook_start"),this.onStateChange?.(this)}interactDiscard(){this.player.heldItem&&(this.consumeTrayItem(),this.audio.playSfx("discard"),this.addPopupKey("popup.discarded","#ffaa88",this.counters.discard.pos.x,1.7,this.counters.discard.pos.z),this.onStateChange?.(this))}getNextStepBanner(){let e=this.player.heldItem,t=this.getFocusedRecipe();if(t){let i=yp(t.recipe,e);return{recipeShort:fi(t.recipe),stationLabel:i.stationLabel,verb:i.verb,iconKey:i.iconKey}}return e?.kind==="prep"?{recipeShort:rc(e.item),stationLabel:ac(e.item),verb:"",iconKey:e.item}:null}showMessageKey(e,t,i,n){this.showMessageSpec({kind:"key",key:e,params:n},t,i)}showMessageSpec(e,t,i){this.feedbackSpec=e,this.feedbackKind=t,this.feedbackTimer=i}addPopupKey(e,t,i,n,r,a){this.addPopupSpec({kind:"key",key:e,params:a},t,i,n,r)}addPopupSpec(e,t,i,n,r){this.popups.push({id:this.nextPopupId++,text:Fa(e),textSpec:e,color:t,worldX:i,worldY:n,worldZ:r,age:0,duration:1.35})}updatePopups(e){for(let t=this.popups.length-1;t>=0;t--){let i=this.popups[t];i.age+=e,i.worldY+=e*.65,i.age>=i.duration&&this.popups.splice(t,1)}}};var Eu=new L(10,20,12).normalize();function Dn(s){return[s>>16&255,s>>8&255,s&255]}function Lr(s){return s<0?0:s>255?255:Math.round(s)}var Xa=class{mode="software2d";camera;canvas;ctx;sim;viewW=1280;viewH=720;dpr=1;elapsed=0;projViewMatrix=new oe;tmpNorm=new L;tmpCent=new L;tmpE1=new L;tmpE2=new L;tmpToCam=new L;faces=[];exteriorRain=[];windowDrops=[];menuSignCanvas;neonSignCanvas;constructor(e,t){this.canvas=e,this.sim=t;let i=e.getContext("2d");if(!i)throw new Error("Canvas 2D context unavailable");this.ctx=i,this.camera=new Pt(At.fov,16/9,At.near,At.far),this.camera.position.set(At.pos.x,At.pos.y,At.pos.z),this.camera.lookAt(At.lookAt.x,At.lookAt.y,At.lookAt.z),this.camera.updateMatrixWorld(!0),this.menuSignCanvas=this.createMenuSignCanvas(),this.neonSignCanvas=this.createNeonSignCanvas();for(let n=0;n<160;n++)this.exteriorRain.push({x:$.minX-.35-Math.random()*4.5,y:Math.random()*5.4,z:$.minZ-1+Math.random()*($.depth+2)});for(let n=0;n<54;n++)this.windowDrops.push({u:Math.random(),v:Math.random(),len:.05+Math.random()*.11,speed:.55+Math.random()*.55});this.resize()}async loadAssets(){return Promise.resolve()}getCameraBasisXZ(){let e=new L;this.camera.getWorldDirection(e),e.y=0,e.normalize();let t=new L().crossVectors(e,new L(0,1,0)).normalize();return{right:new Re(t.x,t.z),forward:new Re(e.x,e.z)}}resize(){let e=this.canvas.parentElement,t=e?e.clientWidth:window.innerWidth,i=e?e.clientHeight:window.innerHeight;t<=0||i<=0||(this.viewW=t,this.viewH=i,this.dpr=Math.min(window.devicePixelRatio||1,2),this.canvas.width=Math.max(1,Math.round(t*this.dpr)),this.canvas.height=Math.max(1,Math.round(i*this.dpr)),this.camera.aspect=t/i,this.camera.aspect<1.15?this.camera.fov=Math.min(50,At.fov+(1.15-this.camera.aspect)*30):this.camera.fov=At.fov,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0))}render(e){this.elapsed+=e,this.updateWeather(e);let t=this.ctx;t.setTransform(this.dpr,0,0,this.dpr,0,0),t.fillStyle="#0b161c",t.fillRect(0,0,this.viewW,this.viewH),this.camera.updateMatrixWorld(!0),this.projViewMatrix.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.drawExteriorScene(t),this.drawFloorAndHighlight(t),this.faces.length=0,this.emitArchitectureFaces(),this.emitWindowGlassAndFrames(),this.emitBoothsAndGroupTable(),this.emitStationsAndCounters(),this.emitCharacters(),this.emitPendantLamps(),this.faces.sort((i,n)=>n.depth-i.depth);for(let i=0;i<this.faces.length;i++){let n=this.faces[i];if(n.tag==="menu_sign"){this.drawTexturedQuad(t,n.pts,this.menuSignCanvas);continue}if(n.tag==="neon_sign"){this.drawTexturedQuad(t,n.pts,this.neonSignCanvas);continue}n.alpha!==void 0&&n.alpha<1&&(t.save(),t.globalAlpha=n.alpha),t.beginPath(),t.moveTo(n.pts[0].sx,n.pts[0].sy);for(let r=1;r<n.pts.length;r++)t.lineTo(n.pts[r].sx,n.pts[r].sy);t.closePath(),t.fillStyle=n.fill,t.fill(),n.stroke&&(t.strokeStyle=n.stroke,t.lineWidth=.7,t.stroke()),n.tag==="clock_face"&&this.drawClockHands(t,n.pts),n.alpha!==void 0&&n.alpha<1&&t.restore()}this.drawLampGlows(t),this.drawCookingSteam(t)}updateWeather(e){for(let t of this.exteriorRain)t.x-=.7*e,t.y-=8.4*e,t.z+=1*e,t.y<0&&(t.x=$.minX-.35-Math.random()*4.5,t.y=5+Math.random()*.8,t.z=$.minZ-1+Math.random()*($.depth+2));for(let t of this.windowDrops)t.v+=t.speed*e,t.u+=.025*e,t.v>1.05&&(t.v=-.08,t.u=Math.random())}project(e,t,i){let n=this.projViewMatrix.elements,r=n[0]*e+n[4]*t+n[8]*i+n[12],a=n[1]*e+n[5]*t+n[9]*i+n[13],o=n[3]*e+n[7]*t+n[11]*i+n[15];if(o<=.05)return null;let l=r/o,c=a/o;return{sx:(l*.5+.5)*this.viewW,sy:(-c*.5+.5)*this.viewH,depth:o}}shadeColor(e,t,i,n,r,a,o,l=!1){if(l)return`rgb(${Lr(e[0])},${Lr(e[1])},${Lr(e[2])})`;let c=Math.max(0,t*Eu.x+i*Eu.y+n*Eu.z),h=.5+.5*i,u=.36+(.76-.36)*h,d=.27+(.88-.27)*h,f=.22+(.85-.22)*h,g=0;for(let b=0;b<In.length;b++){let M=In[b],A=r-M.x,y=a-(M.y-.7),T=o-M.z,P=A*A+y*y+T*T;P<32&&(g+=(1-P/32)*.24)}g=Math.min(.45,g);let _=0,m=0,p=0;if(r<-4.5){let b=Math.max(0,1-(r-$.minX)/5.1);o>-.2?(m+=b*.14,p+=b*.16):(_+=b*.16,p+=b*.11)}let w=u*.74+c*.62+g*1.05+_,E=d*.74+c*.56+g*.8+m,v=f*.74+c*.46+g*.45+p;return`rgb(${Lr(e[0]*w)},${Lr(e[1]*E)},${Lr(e[2]*v)})`}emitPoly(e,t,i){if(e.length<3)return;this.tmpE1.subVectors(e[1],e[0]),this.tmpE2.subVectors(e[2],e[0]),this.tmpNorm.crossVectors(this.tmpE1,this.tmpE2);let n=this.tmpNorm.length();if(n<1e-6)return;this.tmpNorm.divideScalar(n),this.tmpCent.set(0,0,0);for(let l=0;l<e.length;l++)this.tmpCent.add(e[l]);if(this.tmpCent.divideScalar(e.length),!i?.doubleSided&&(this.tmpToCam.subVectors(this.camera.position,this.tmpCent),this.tmpNorm.dot(this.tmpToCam)<=0))return;let r=[],a=0;for(let l=0;l<e.length;l++){let c=this.project(e[l].x,e[l].y,e[l].z);if(!c)return;r.push({sx:c.sx,sy:c.sy}),a+=c.depth}let o=this.shadeColor(t,this.tmpNorm.x,this.tmpNorm.y,this.tmpNorm.z,this.tmpCent.x,this.tmpCent.y,this.tmpCent.z,i?.unlit);this.faces.push({pts:r,depth:a/e.length+(i?.depthBias??0),fill:o,stroke:i?.stroke===!1?void 0:o,alpha:i?.alpha,tag:i?.tag})}emitBox(e,t,i,n,r,a,o,l,c){let h=n*.5,u=r*.5,d=a*.5,f=e-h,g=e+h,_=t-u,m=t+u,p=i-d,w=i+d,E=(I,U,k)=>{let B=new L(I,U,k);return l&&B.applyMatrix4(l),B},v=E(f,_,p),b=E(g,_,p),M=E(g,m,p),A=E(f,m,p),y=E(f,_,w),T=E(g,_,w),P=E(g,m,w),C=E(f,m,w);this.emitPoly([y,T,P,C],o,c),this.emitPoly([b,v,A,M],o,c),this.emitPoly([T,b,M,P],o,c),this.emitPoly([v,y,C,A],o,c),this.emitPoly([C,P,M,A],o,c),this.emitPoly([v,b,T,y],o,c)}emitCylinder(e,t,i,n,r,a,o,l,c,h){let u=t-a*.5,d=t+a*.5,f=[],g=[];for(let _=0;_<o;_++){let m=_/o*Math.PI*2,p=Math.cos(m),w=Math.sin(m),E=new L(e+n*p,u,i-n*w),v=new L(e+r*p,d,i-r*w);c&&(E.applyMatrix4(c),v.applyMatrix4(c)),f.push(E),g.push(v)}for(let _=0;_<o;_++){let m=(_+1)%o;this.emitPoly([f[_],f[m],g[m],g[_]],l,h)}this.emitPoly(g,l,h),this.emitPoly([...f].reverse(),l,h)}emitEllipsoid(e,t,i,n,r,a,o,l,c=8,h=5,u){let d=[];for(let f=0;f<=h;f++){let g=f/h*Math.PI,_=Math.sin(g),m=Math.cos(g),p=[];for(let w=0;w<c;w++){let E=w/c*Math.PI*2,v=new L(e+n*_*Math.cos(E),t+r*m,i-a*_*Math.sin(E));l&&v.applyMatrix4(l),p.push(v)}d.push(p)}for(let f=0;f<h;f++)for(let g=0;g<c;g++){let _=(g+1)%c;f===0?this.emitPoly([d[0][g],d[1][g],d[1][_]],o,u):f===h-1?this.emitPoly([d[f][g],d[f+1][g],d[f][_]],o,u):this.emitPoly([d[f][g],d[f+1][g],d[f+1][_],d[f][_]],o,u)}}drawExteriorScene(e){let t=$.minX-5.5,i=$.minX,n=$.minZ-2,r=$.maxZ+2,a=this.project(t,-.02,n),o=this.project(i,-.02,n),l=this.project(i,-.02,r),c=this.project(t,-.02,r);if(a&&o&&l&&c){e.save(),e.beginPath(),e.moveTo(a.sx,a.sy),e.lineTo(o.sx,o.sy),e.lineTo(l.sx,l.sy),e.lineTo(c.sx,c.sy),e.closePath(),e.fillStyle="#0e161f",e.fill(),e.clip();let g=.22+Math.sin(this.elapsed*3.1)*.05,_=.22+Math.sin(this.elapsed*4.7+1.2)*.05,m=this.project($.minX-2.1,-.01,2.8);if(m){let w=e.createRadialGradient(m.sx,m.sy,6,m.sx,m.sy,110);w.addColorStop(0,`rgba(50, 237, 224, ${g})`),w.addColorStop(1,"rgba(50, 237, 224, 0)"),e.fillStyle=w,e.fillRect(m.sx-120,m.sy-90,240,180)}let p=this.project($.minX-2.2,-.01,-3.5);if(p){let w=e.createRadialGradient(p.sx,p.sy,6,p.sx,p.sy,110);w.addColorStop(0,`rgba(255, 66, 146, ${_})`),w.addColorStop(1,"rgba(255, 66, 146, 0)"),e.fillStyle=w,e.fillRect(p.sx-120,p.sy-90,240,180)}e.restore()}let h=this.project($.minX-2.8,3.28,.9),u=this.project($.minX-2.8,3.28,-2.5),d=this.project($.minX-2.8,1.42,-2.5),f=this.project($.minX-2.8,1.42,.9);h&&u&&d&&f&&this.drawTexturedQuad(e,[h,u,d,f],this.neonSignCanvas),this.drawGlowingSegment(e,$.minX-2.1,3.1,.9,$.minX-2.1,3.1,5.1,"#4df5e8",5),this.drawGlowingSegment(e,$.minX-2.2,1.45,-6,$.minX-2.2,1.45,-2.4,"#ff62a8",5),e.save(),e.strokeStyle="rgba(170, 216, 230, 0.45)",e.lineWidth=1.25,e.beginPath();for(let g=0;g<this.exteriorRain.length;g++){let _=this.exteriorRain[g],m=this.project(_.x,_.y,_.z),p=this.project(_.x-.05,_.y-.38,_.z+.07);m&&p&&(e.moveTo(m.sx,m.sy),e.lineTo(p.sx,p.sy))}e.stroke(),e.restore()}drawGlowingSegment(e,t,i,n,r,a,o,l,c){let h=this.project(t,i,n),u=this.project(r,a,o);!h||!u||(e.save(),e.lineCap="round",e.strokeStyle=l,e.shadowColor=l,e.shadowBlur=14,e.lineWidth=c,e.beginPath(),e.moveTo(h.sx,h.sy),e.lineTo(u.sx,u.sy),e.stroke(),e.strokeStyle="#ffffff",e.shadowBlur=0,e.lineWidth=Math.max(1.5,c*.4),e.stroke(),e.restore())}drawProjectedQuad(e,t,i,n,r,a,o,l){let c=this.project(t,a,i),h=this.project(n,a,i),u=this.project(n,a,r),d=this.project(t,a,r);!c||!h||!u||!d||(e.beginPath(),e.moveTo(c.sx,c.sy),e.lineTo(h.sx,h.sy),e.lineTo(u.sx,u.sy),e.lineTo(d.sx,d.sy),e.closePath(),e.fillStyle=o,e.fill(),l&&(e.strokeStyle=l,e.lineWidth=1.5,e.stroke()))}drawFloorAndHighlight(e){let t=this.project($.minX,0,$.minZ),i=this.project($.maxX,0,$.minZ),n=this.project($.maxX,0,$.maxZ),r=this.project($.minX,0,$.maxZ);if(!t||!i||!n||!r)return;e.save(),e.beginPath(),e.moveTo(t.sx,t.sy),e.lineTo(i.sx,i.sy),e.lineTo(n.sx,n.sy),e.lineTo(r.sx,r.sy),e.closePath(),e.fillStyle="#c9bca2",e.fill(),e.clip(),this.drawProjectedQuad(e,.7,$.minZ+.25,9.3,3.8,.005,"rgba(155, 206, 186, 0.42)"),this.drawProjectedQuad(e,1.1,4.25,6.7,7.25,.008,"rgba(218, 178, 126, 0.36)"),this.drawProjectedQuad(e,-7.4,4.9,-3,7.1,.009,"rgba(142, 224, 190, 0.42)","#3da87e");for(let o of ze.exit_register.queueSlots){let l=this.project(o.x,.02,o.z);l&&(e.fillStyle="#ffd24c",e.strokeStyle="#1e1b18",e.lineWidth=1.5,e.beginPath(),e.arc(l.sx,l.sy,6,0,Math.PI*2),e.fill(),e.stroke())}e.strokeStyle="rgba(130, 114, 92, 0.32)",e.lineWidth=1,e.beginPath();for(let o=$.minX;o<=$.maxX+.05;o+=1.6){let l=this.project(o,0,$.minZ),c=this.project(o,0,$.maxZ);l&&c&&(e.moveTo(l.sx,l.sy),e.lineTo(c.sx,c.sy))}for(let o=$.minZ;o<=$.maxZ+.05;o+=1.6){let l=this.project($.minX,0,o),c=this.project($.maxX,0,o);l&&c&&(e.moveTo(l.sx,l.sy),e.lineTo(c.sx,c.sy))}e.stroke();for(let o of In){let l=this.project(o.x,0,o.z);if(l){let c=e.createRadialGradient(l.sx,l.sy,6,l.sx,l.sy,110);c.addColorStop(0,"rgba(255, 214, 145, 0.25)"),c.addColorStop(1,"rgba(255, 214, 145, 0)"),e.fillStyle=c,e.fillRect(l.sx-120,l.sy-100,240,200)}}this.drawProjectedQuad(e,Et.x-.75,Et.z,Et.x+.75,Et.z+.9,.02,"#8a2822","#5e1a16");let a=this.sim.getNearestInteractable();if(a){let o=1+Math.sin(this.elapsed*6)*.06,l=a.ringRadius*.92*o,c=a.ringRadius*.75*o,h=28;e.beginPath();for(let u=0;u<=h;u++){let d=u/h*Math.PI*2,f=this.project(a.worldX+Math.cos(d)*l,.04,a.worldZ+Math.sin(d)*l);f&&(u===0?e.moveTo(f.sx,f.sy):e.lineTo(f.sx,f.sy))}for(let u=h;u>=0;u--){let d=u/h*Math.PI*2,f=this.project(a.worldX+Math.cos(d)*c,.04,a.worldZ+Math.sin(d)*c);f&&e.lineTo(f.sx,f.sy)}e.closePath(),e.fillStyle="rgba(255, 210, 90, 0.9)",e.fill()}e.restore()}emitArchitectureFaces(){let t=$.width/8;for(let a=0;a<8;a++){let o=$.minX+(a+.5)*t,l=t+.02;this.emitBox(o,.6,$.minZ,l,1.2,.24,[30,76,65]),this.emitBox(o,1.22,$.minZ+.02,l,.1,.28,[92,54,34]),this.emitBox(o,2.58,$.minZ-.02,l,2.7,.18,[155,210,190]);for(let c=1;c<=7;c++){let h=1.26+c*.34;this.emitBox(o,h,$.minZ+.08,t,.016,.01,[118,168,150],void 0,{depthBias:-.015})}}let i=6,n=$.depth/i;for(let a=0;a<i;a++){let o=$.minZ+(a+.5)*n,l=n+.02;this.emitBox($.maxX,1.5,o,.22,3,l,[155,210,190]);for(let c=1;c<=7;c++){let h=.25+c*.36;this.emitBox($.maxX-.12,h,o,.01,.016,n,[118,168,150],void 0,{depthBias:-.015})}}this.emitBox($.centerX,.08,$.maxZ,$.width+.2,.16,.2,[32,71,61]),this.emitBox(-2.2,2.7,$.minZ+.08,5.36,1.66,.08,[77,45,26],void 0,{depthBias:-.65}),this.emitPoly([new L(-4.8,3.45,$.minZ+.14),new L(.4,3.45,$.minZ+.14),new L(.4,1.95,$.minZ+.14),new L(-4.8,1.95,$.minZ+.14)],[255,255,255],{doubleSided:!0,unlit:!0,depthBias:-.75,tag:"menu_sign",stroke:!1});let r=new oe().makeTranslation(3.8,2.8,$.minZ+.12).multiply(new oe().makeRotationX(Math.PI/2));this.emitCylinder(0,0,0,.45,.45,.07,14,[194,149,72],r,{depthBias:-.65}),this.emitPoly(this.makeClockCircleVerts(3.8,2.8,$.minZ+.17,.39,16),[251,244,228],{unlit:!0,depthBias:-.75,tag:"clock_face"})}makeClockCircleVerts(e,t,i,n,r){let a=[];for(let o=0;o<r;o++){let l=o/r*Math.PI*2;a.push(new L(e+Math.cos(l)*n,t+Math.sin(l)*n,i))}return a}drawClockHands(e,t){let i=0,n=0;for(let o of t)i+=o.sx,n+=o.sy;i/=t.length,n/=t.length;let r=Math.hypot(t[0].sx-i,t[0].sy-n),a=-this.elapsed*.12-Math.PI/2;e.save(),e.strokeStyle="#1d1a18",e.lineWidth=2,e.beginPath(),e.moveTo(i,n),e.lineTo(i+Math.cos(a)*r*.72,n+Math.sin(a)*r*.72),e.stroke(),e.beginPath(),e.moveTo(i,n),e.lineTo(i+Math.cos(a*.15)*r*.48,n+Math.sin(a*.15)*r*.48),e.stroke(),e.restore()}emitWindowGlassAndFrames(){this.emitPoly([new L($.minX+.02,1,$.minZ+.15),new L($.minX+.02,1,$.maxZ-.15),new L($.minX+.02,3.42,$.maxZ-.15),new L($.minX+.02,3.42,$.minZ+.15)],[42,86,102],{doubleSided:!0,unlit:!0,alpha:.34,stroke:!1});for(let i of this.windowDrops){let n=$.minZ+.25+i.u*($.depth-.5),r=3.38-i.v*2.3,a=Math.max(1.02,r-i.len*2.2),o=Math.min($.maxZ-.2,n+.05),l=this.project($.minX+.04,r,n),c=this.project($.minX+.04,a,o);l&&c&&this.faces.push({pts:[{sx:l.sx,sy:l.sy},{sx:c.sx,sy:c.sy},{sx:c.sx+1.4,sy:c.sy},{sx:l.sx+1.4,sy:l.sy}],depth:(l.depth+c.depth)*.5-.02,fill:"rgba(210, 245, 255, 0.55)",stroke:void 0})}let e=[23,60,51],t=6;for(let i=0;i<t;i++){let n=$.minZ+(i+.5)*($.depth/t),r=$.depth/t+.02;this.emitBox($.minX,.5,n,.28,1,r,e),this.emitBox($.minX,3.65,n,.28,.48,r,e)}for(let i of[-7.5,-4.5,-1.5,1.5,4.5,7.5])this.emitBox($.minX,2.22,i,.26,2.55,.18,e)}emitBoothsAndGroupTable(){let e=[194,33,36],t=[235,217,184],i=[66,38,25],n=[240,232,214],r=[212,218,226],a=[212,164,66];for(let o of this.sim.tables){if(!o.unlocked)continue;let l=new oe().makeTranslation(o.pos.x,0,o.pos.z);this.emitBox(0,.02,0,.48,.04,.36,r,l),this.emitCylinder(0,.36,0,.06,.06,.66,8,r,l),this.emitBox(0,.715,0,1.2,.055,.68,r,l),this.emitBox(0,.725,0,1.16,.05,.64,n,l,{depthBias:-.005});for(let c of[-1,1]){let h=c*.64;this.emitBox(0,.09,h,1.28,.18,.46,i,l),this.emitBox(0,.29,h-c*.03,1.26,.22,.48,e,l),this.emitBox(0,.56,h+c*.2,1.3,.76,.12,i,l),this.emitBox(0,.64,h+c*.14,1.22,.58,.12,e,l),this.emitBox(0,.95,h+c*.16,1.28,.05,.14,t,l)}if(o.customer&&o.customer.status==="eating"){let c=new oe().makeTranslation(o.pos.x+.08,.76,o.pos.z-.1);this.emitItemVisual(o.customer.recipe,c,-.03)}else o.dirty&&(this.emitCylinder(.06,.77,-.04,.18,.18,.03,8,[227,220,200],l,{depthBias:-.03}),this.emitCylinder(.08,.8,-.02,.15,.15,.025,8,[125,76,42],l,{depthBias:-.04}),this.emitBox(-.18,.79,.08,.12,.08,.09,[215,208,192],l,{depthBias:-.03}))}{let o=ui,l=new oe().makeTranslation(o.pos.x,0,o.pos.z);this.emitBox(0,.72,0,2.16,.05,.84,a,l),this.emitBox(0,.745,0,2.1,.06,.78,n,l,{depthBias:-.005});for(let h of[-.65,.65])this.emitCylinder(h,.35,0,.06,.06,.7,6,r,l);for(let h of[-1,1]){let u=h*.66;this.emitBox(0,.11,u,2.15,.22,.48,i,l),this.emitBox(0,.32,u-h*.02,2.12,.22,.5,e,l),this.emitBox(0,.62,u+h*.18,2.15,.76,.14,e,l),this.emitBox(0,1,u+h*.18,2.16,.06,.16,t,l)}let c=this.sim.groupTable.group;if(c&&(c.status==="ordered"||c.status==="eating")){if(c.delivered[0]){let h=new oe().makeTranslation(o.pos.x-.35,.78,o.pos.z-.05);this.emitItemVisual(c.items[0],h,-.03)}if(c.delivered[1]){let h=new oe().makeTranslation(o.pos.x+.35,.78,o.pos.z-.05);this.emitItemVisual(c.items[1],h,-.03)}}}}heldKey(e){return e?e.kind==="bag"?"bag":e.kind==="dish"?e.recipe:e.item:""}emitStationsAndCounters(){let e=[194,227,212],t=[30,92,76],i=[66,38,25],n=[194,33,36],r=[242,234,216],a=[204,212,220],o=[60,66,76],l=[178,126,74],c=[255,209,115],h=[219,138,46],u=[212,164,66],d=[204,122,61],f=[230,138,0],g=[155,226,255],_=[201,150,91];for(let m of di){let p=Cn[m],w=this.sim.stations[m],E=new oe().makeTranslation(p.pos.x,0,p.pos.z),v=p.halfSize.x*1.92,b=p.halfSize.z*1.92;if(this.emitBox(0,.43,0,v,.86,b,e,E),this.emitBox(0,.89,0,v+.06,.06,b+.06,m==="prep"?l:a,E),m==="bakery"){this.emitBox(0,1.32,0,v*.85,.06,b*.78,u,E),this.emitBox(0,1.28,0,v*.7,.04,.1,c,E,{unlit:!0});for(let M of[-.24,0,.24])this.emitEllipsoid(0,1,M,.11,.07,.11,h,E,6,4)}else if(m==="kettle")this.emitCylinder(0,1.15,-.2,.12,.09,.3,8,d,E,{depthBias:-.01}),this.emitCylinder(0,1.15,.2,.12,.09,.3,8,d,E,{depthBias:-.01});else if(m==="espresso")this.emitBox(.08,1.14,0,.5,.44,.7,o,E),this.emitBox(.08,1.36,0,.52,.07,.72,u,E);else if(m==="cup"){this.emitBox(.24,1.1,0,.22,.34,.82,u,E);for(let M of[-.24,0,.24])this.emitCylinder(-.04,1,M,.07,.08,.14,6,r,E)}else m==="ice"?this.emitBox(0,.99,0,.64,.16,.72,g,E,{unlit:!0,depthBias:-.01}):m==="stove"?(this.emitCylinder(-.16,1.06,0,.22,.24,.26,8,a,E),this.emitCylinder(-.16,1.2,0,.2,.2,.02,8,[255,228,158],E,{unlit:!0})):m==="griddle"?(this.emitBox(0,.95,0,.92,.06,.6,o,E,{depthBias:-.01}),this.emitBox(.36,1.06,-.16,.24,.2,.2,a,E)):m==="curry"?(this.emitCylinder(0,1.04,0,.24,.26,.24,8,o,E),this.emitCylinder(0,1.16,0,.22,.22,.02,8,f,E,{unlit:!0})):m==="prep"&&(this.emitBox(-.1,.94,0,.72,.04,.5,[230,190,138],E,{depthBias:-.01}),this.emitBox(.42,.95,-.22,.18,.06,.14,[255,228,77],E,{depthBias:-.02}));if(w.status==="ready"&&w.outputItem){let M=new oe().makeTranslation(w.pos.x,.97,w.pos.z);this.emitItemVisual(this.heldKey(w.outputItem),M,-.03)}}{let m=ze.exit_register,p=new oe().makeTranslation(m.pos.x,0,m.pos.z);this.emitBox(0,.46,0,1.42,.92,.78,i,p),this.emitBox(0,.48,.39,1.36,.56,.04,t,p),this.emitBox(0,.8,.39,1.44,.08,.05,u,p),this.emitBox(0,.95,0,1.5,.07,.86,r,p),this.emitBox(0,1.15,0,.46,.34,.36,u,p,{depthBias:-.02}),this.emitBox(0,1.36,.04,.32,.14,.04,[77,245,168],p,{unlit:!0,depthBias:-.03})}{let m=ze.packing,p=new oe().makeTranslation(m.pos.x,0,m.pos.z);this.emitBox(0,.44,0,1.26,.88,1.06,t,p),this.emitBox(0,.91,0,1.34,.07,1.14,l,p),this.emitBox(-.28,.99,-.15,.28,.12,.34,_,p,{depthBias:-.02}),this.emitTakeawayBag(new oe().makeTranslation(m.pos.x+.28,.95,m.pos.z+.1),-.02)}{let m=ze.cashier,p=new oe().makeTranslation(m.pos.x,0,m.pos.z);this.emitBox(0,.46,0,1.78,.92,.86,t,p),this.emitBox(0,.95,0,1.86,.07,.94,r,p),this.emitBox(0,.74,.44,1.8,.14,.04,u,p),this.emitBox(.38,1.12,.1,.34,.28,.08,n,p,{depthBias:-.02})}{let m=ze.pickup,p=new oe().makeTranslation(m.pos.x,0,m.pos.z);this.emitBox(0,.46,0,1.78,.92,.86,n,p),this.emitBox(0,.95,0,1.86,.07,.94,r,p),this.emitBox(0,.74,.44,1.8,.14,.04,[235,217,184],p),this.emitBox(0,1,.04,.95,.03,.48,u,p,{depthBias:-.02})}{let m=ze.discard,p=new oe().makeTranslation(m.pos.x,0,m.pos.z);this.emitBox(0,.37,0,.68,.74,.68,a,p),this.emitBox(0,.66,0,.7,.1,.7,[209,56,46],p),this.emitBox(0,.79,0,.72,.12,.72,a,p),this.emitBox(0,.85,0,.46,.06,.46,[31,33,38],p,{depthBias:-.01})}}emitTakeawayBag(e,t=-.03){let i=[201,150,91],n=[198,50,43];this.emitBox(0,.15,0,.26,.3,.18,i,e,{depthBias:t}),this.emitBox(0,.16,0,.27,.07,.19,n,e,{depthBias:t-.01})}emitItemVisual(e,t,i=-.02){if(e==="bag"){this.emitTakeawayBag(t,i);return}let n=[245,242,235];this.emitCylinder(0,.015,0,.2,.2,.024,8,n,t,{depthBias:i});let r=$l(e);if(r){for(let[a,o,l,c,h,u,d,f]of r){let g=Dn(o),_={depthBias:i-.008-c*.02};a==="box"?this.emitBox(l,c,h,u,d,f,g,t,_):a==="dot"?this.emitEllipsoid(l,c,h,u/2,d/2,f/2,g,t,8,5,_):this.emitCylinder(l,c,h,u*.44,u/2,d,11,g,t,_)}return}if(e==="pineapple_bun"||e==="pineapple_butter")this.emitEllipsoid(0,.06,0,.14,.06,.135,[235,189,107],t,6,4,{depthBias:i-.01}),e==="pineapple_butter"&&this.emitBox(0,.105,.03,.17,.045,.13,[252,219,51],t,{depthBias:i-.015}),this.emitEllipsoid(0,.14,-.01,.145,.07,.135,[214,122,36],t,6,4,{depthBias:i-.02});else if(e.includes("iced")||e==="cold_milk_tea_base"||e==="lemon_tea_base"){let a=e.includes("lemon")?[184,75,24]:[212,140,70];this.emitCylinder(0,.13,0,.075,.095,.22,8,a,t,{depthBias:i-.01}),e.includes("iced")&&this.emitBox(0,.25,0,.07,.05,.07,[214,244,255],t,{depthBias:i-.02})}else if(e==="hot_milk_tea"||e==="yuenyeung"||e==="brewed_tea"||e==="tea_with_coffee"){let a=e==="hot_milk_tea"?[184,107,46]:[96,52,28];this.emitCylinder(0,.1,0,.08,.11,.15,8,n,t,{depthBias:i-.01}),this.emitCylinder(0,.17,0,.1,.1,.015,8,a,t,{depthBias:i-.02})}else if(e==="luncheon_noodles"||e==="noodle_bowl"||e==="boiled_noodles"){let a=e==="luncheon_noodles"?[217,56,46]:n;this.emitCylinder(0,.07,0,.11,.17,.11,8,a,t,{depthBias:i-.01}),this.emitCylinder(0,.13,0,.15,.15,.025,8,[245,200,76],t,{depthBias:i-.015}),e==="luncheon_noodles"&&this.emitBox(-.05,.155,0,.09,.025,.07,[232,107,107],t,{depthBias:i-.02})}else if(e==="french_toast"||e==="fried_toast"||e==="egg_bread"||e==="toasted_bread"){let a=e==="egg_bread"?[255,228,107]:[217,132,34];this.emitBox(0,.07,0,.2,.07,.18,a,t,{depthBias:i-.01}),e==="french_toast"&&this.emitBox(0,.115,0,.07,.025,.07,[255,228,77],t,{depthBias:i-.02})}else if(e==="club_sandwich"||e==="assembled_sandwich")this.emitBox(0,.06,0,.2,.04,.16,[235,192,120],t,{depthBias:i-.01}),this.emitBox(0,.09,0,.19,.025,.15,[76,175,80],t,{depthBias:i-.015}),this.emitBox(0,.12,0,.2,.04,.16,[235,192,120],t,{depthBias:i-.02});else for(let a of[-.06,0,.06])this.emitEllipsoid(a,.07,0,.045,.045,.045,[242,169,0],t,6,4,{depthBias:i-.01})}emitCharacters(){this.emitShadowDisc(this.sim.player.x,this.sim.player.z,.36),this.emitWaiterCharacter();for(let t of this.sim.tables){let i=t.customer;if(!i)continue;let n=i.status==="waiting_order"||i.status==="ordered"||i.status==="eating";n||this.emitShadowDisc(i.pos.x,i.pos.z,.34),this.emitCustomerCharacter(i.pos.x,n?-.18:0,i.pos.z,i.yaw,n,i.status==="waiting_order",i.walkPhase,Dn(i.shirtColor),Dn(i.hairColor))}let e=this.sim.groupTable.group;if(e){let t=e.status==="waiting_order"||e.status==="ordered"||e.status==="eating";e.members.forEach((i,n)=>{let r=e.pos.x+i.offsetX,a=e.pos.z+(t?0:n*.35);t||this.emitShadowDisc(r,a,.32),this.emitCustomerCharacter(r,t?-.18:0,a,e.yaw,t,e.status==="waiting_order"&&n===0,e.walkPhase+n*1.2,Dn(i.shirtColor),Dn(i.hairColor))})}for(let t of this.sim.checkoutQueue){let i=t.status==="waiting_checkout";t.members.forEach((n,r)=>{let a=t.pos.x+n.offsetX,o=t.pos.z+(r===1?.25:0);this.emitShadowDisc(a,o,.33),this.emitCustomerCharacter(a,0,o,t.yaw,!1,t.status==="waiting_checkout"&&t.queueSlot===0&&r===0,i?0:t.walkPhase+r*1.1,Dn(n.shirtColor),Dn(n.hairColor))})}for(let t of this.sim.takeawayCustomers){this.emitShadowDisc(t.pos.x,t.pos.z,.34);let i=t.status==="waiting_order"||t.status==="waiting_pickup";this.emitCustomerCharacter(t.pos.x,0,t.pos.z,t.yaw,!1,t.status==="waiting_order",i?0:t.walkPhase,Dn(t.shirtColor),Dn(t.hairColor))}}emitShadowDisc(e,t,i){let n=[];for(let a=0;a<10;a++){let o=a/10*Math.PI*2;n.push(new L(e+Math.cos(o)*i,.015,t-Math.sin(o)*i))}this.emitPoly(n,[20,16,14],{unlit:!0,alpha:.28,depthBias:.25,stroke:!1})}emitWaiterCharacter(){let e=this.sim.player,t=new oe().makeTranslation(e.x,0,e.z).multiply(new oe().makeRotationY(e.yaw)),i=[240,194,158],n=[245,242,232],r=[194,41,41],a=[36,46,66],o=[23,20,20],l=[23,20,26],c=[15,15,20],h=[217,56,46],u=[214,219,227],d=e.isMoving?Math.sin(e.walkPhase)*.55:0,f=e.heldItem!==null;this.emitBox(0,.92,0,.46,.48,.28,n,t),this.emitBox(0,.68,0,.44,.14,.26,a,t),this.emitBox(0,.78,.145,.4,.44,.04,r,t),this.emitBox(0,1.14,.155,.14,.06,.04,h,t),this.emitEllipsoid(0,1.4,0,.22,.22,.21,i,t,7,4),this.emitEllipsoid(0,1.45,-.03,.23,.19,.22,l,t,7,4),this.emitBox(.075,1.41,.19,.04,.04,.03,c,t,{unlit:!0}),this.emitBox(-.075,1.41,.19,.04,.04,.03,c,t,{unlit:!0});let g=t.clone().multiply(new oe().makeTranslation(.11,.62,0)).multiply(new oe().makeRotationX(d));this.emitBox(0,-.26,0,.15,.5,.16,a,g),this.emitBox(0,-.56,.04,.15,.1,.24,o,g);let _=t.clone().multiply(new oe().makeTranslation(-.11,.62,0)).multiply(new oe().makeRotationX(-d));this.emitBox(0,-.26,0,.15,.5,.16,a,_),this.emitBox(0,-.56,.04,.15,.1,.24,o,_);let m=f?-.82:-d*.6,p=f?-.82:d*.6,w=t.clone().multiply(new oe().makeTranslation(.28,1.12,0)).multiply(new oe().makeRotationX(m));this.emitBox(.02,-.18,0,.12,.38,.12,n,w);let E=t.clone().multiply(new oe().makeTranslation(-.28,1.12,0)).multiply(new oe().makeRotationX(p));if(this.emitBox(-.02,-.18,0,.12,.38,.12,n,E),e.heldItem){let v=t.clone().multiply(new oe().makeTranslation(0,.96,.38));this.emitCylinder(0,0,0,.24,.24,.025,8,u,v,{depthBias:-.02});let b=v.clone().multiply(new oe().makeTranslation(0,.02,0));this.emitItemVisual(this.heldKey(e.heldItem),b,-.03)}}emitCustomerCharacter(e,t,i,n,r,a,o,l,c){let h=new oe().makeTranslation(e,t,i).multiply(new oe().makeRotationY(n)),u=[237,196,163],d=[51,56,71],f=[41,31,26],g=[15,15,20];this.emitBox(0,.9,0,.44,.48,.27,l,h),this.emitBox(0,.66,0,.42,.14,.26,d,h),this.emitEllipsoid(0,1.37,0,.205,.21,.195,u,h,7,4),this.emitEllipsoid(0,1.42,-.03,.218,.18,.215,c,h,7,4),this.emitBox(.07,1.38,.185,.036,.036,.025,g,h,{unlit:!0}),this.emitBox(-.07,1.38,.185,.036,.036,.025,g,h,{unlit:!0});let _=r?0:Math.sin(o)*.55,m=r?-Math.PI/2:_,p=r?-Math.PI/2:-_,w=h.clone().multiply(new oe().makeTranslation(.11,.6,0)).multiply(new oe().makeRotationX(m));this.emitBox(0,-.25,0,.15,.48,.15,d,w),this.emitBox(0,-.54,.04,.15,.09,.23,f,w);let E=h.clone().multiply(new oe().makeTranslation(-.11,.6,0)).multiply(new oe().makeRotationX(p));this.emitBox(0,-.25,0,.15,.48,.15,d,E),this.emitBox(0,-.54,.04,.15,.09,.23,f,E);let v=a?-2.2+Math.sin(this.elapsed*5)*.15:r?-.4:-_*.6,b=r?-.4:_*.6,M=h.clone().multiply(new oe().makeTranslation(.27,1.1,0)).multiply(new oe().makeRotationX(v));this.emitBox(.02,-.19,0,.11,.42,.12,l,M);let A=h.clone().multiply(new oe().makeTranslation(-.27,1.1,0)).multiply(new oe().makeRotationX(b));this.emitBox(-.02,-.19,0,.11,.42,.12,l,A)}emitPendantLamps(){let e=[31,107,71],t=[199,158,66],i=[255,232,162];for(let n of In){let r=new oe().makeTranslation(n.x,n.y,n.z);this.emitCylinder(0,.45,0,.015,.015,.9,6,t,r),this.emitCylinder(0,-.07,0,.28,.07,.16,8,e,r),this.emitEllipsoid(0,-.13,0,.065,.065,.065,i,r,6,4,{unlit:!0})}}drawLampGlows(e){e.save();for(let t of In){let i=this.project(t.x,t.y-.15,t.z);if(!i)continue;let n=e.createRadialGradient(i.sx,i.sy,2,i.sx,i.sy,28);n.addColorStop(0,"rgba(255, 224, 140, 0.42)"),n.addColorStop(1,"rgba(255, 224, 140, 0)"),e.fillStyle=n,e.beginPath(),e.arc(i.sx,i.sy,28,0,Math.PI*2),e.fill()}e.restore()}drawCookingSteam(e){e.save();for(let t of di){let i=this.sim.stations[t];if(i.status==="cooking")for(let n=0;n<3;n++){let r=(this.elapsed*1.4+n*.33)%1,a=i.pos.x+Math.sin(this.elapsed*3+n)*.12,o=1.15+r*.72,l=i.pos.z+(n-1)*.14,c=this.project(a,o,l);c&&(e.fillStyle=`rgba(255, 245, 220, ${(1-r)*.42})`,e.beginPath(),e.arc(c.sx,c.sy,4.5+r*7,0,Math.PI*2),e.fill())}}e.restore()}drawTexturedQuad(e,t,i){if(t.length<4)return;let[n,r,a,o]=t,l=i.width,c=i.height,h=(u,d,f,g,_,m,p,w,E,v,b,M)=>{let A=f*(w-M)+p*(M-g)+b*(g-w);if(Math.abs(A)<1e-4)return;let y=(u*(w-M)+_*(M-g)+E*(g-w))/A,T=(d*(w-M)+m*(M-g)+v*(g-w))/A,P=(u*(b-p)+_*(f-b)+E*(p-f))/A,C=(d*(b-p)+m*(f-b)+v*(p-f))/A,I=(u*(p*M-b*w)+_*(b*g-f*M)+E*(f*w-p*g))/A,U=(d*(p*M-b*w)+m*(b*g-f*M)+v*(f*w-p*g))/A;e.save(),e.beginPath(),e.moveTo(u,d),e.lineTo(_,m),e.lineTo(E,v),e.closePath(),e.clip(),e.transform(y,T,P,C,I,U),e.drawImage(i,0,0),e.restore()};h(n.sx,n.sy,0,0,r.sx,r.sy,l,0,a.sx,a.sy,l,c),h(n.sx,n.sy,0,0,a.sx,a.sy,l,c,o.sx,o.sy,0,c)}refreshLocalizedSigns(){Cr(this.menuSignCanvas),Ir(this.neonSignCanvas)}createMenuSignCanvas(){let e=document.createElement("canvas");return e.width=512,e.height=192,Cr(e),e}createNeonSignCanvas(){let e=document.createElement("canvas");return e.width=512,e.height=256,Ir(e),e}};function Sp(s){return s?Ki()==="en"?{noIce:"No ice",lessSweet:"Less sweet",teaSilk:"Condensed milk"}[s]:{noIce:"\u8D70\u51B0",lessSweet:"\u5C11\u751C",teaSilk:"\u8336\u8D70"}[s]:""}function kr(s){return s?`<small class="cafe-custom">${Sp(s)}</small>`:""}var He={clock:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.4"/><path d="M12 7v5l3.5 2" fill="none" stroke="#1e1b18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',coin:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#ffd24c" stroke="#1e1b18" stroke-width="2.4"/><text x="12" y="16" text-anchor="middle" font-size="12" font-weight="900" fill="#1e1b18">$</text></svg>',receipt:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-2.5-2-2.5 2-2.5-2L8 21l-2-2V3z" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.3" stroke-linejoin="round"/><path d="M9 8h6M9 12h6M9 15.5h4" stroke="#1e1b18" stroke-width="2.2" stroke-linecap="round"/></svg>',menu:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3" fill="#ffd24c" stroke="#1e1b18" stroke-width="2.2"/><path d="M8 9h8M8 12.5h8M8 16h5" stroke="#1e1b18" stroke-width="2.2" stroke-linecap="round"/></svg>',tray:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 16h18l-1.5 3.5h-15L3 16z" fill="#d4dae2" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/><path d="M6 16a6 6 0 0 1 12 0" fill="#ffd24c" stroke="#1e1b18" stroke-width="2.2"/></svg>',soundOn:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h4l5-4v13l-5-4H4v-5z" fill="#ffd24c" stroke="#1e1b18" stroke-width="2.3" stroke-linejoin="round"/><path d="M16.5 8.5a4.5 4.5 0 0 1 0 7M19 6a8 8 0 0 1 0 12" fill="none" stroke="#1e1b18" stroke-width="2.3" stroke-linecap="round"/></svg>',soundOff:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h4l5-4v13l-5-4H4v-5z" fill="#d6d0c4" stroke="#1e1b18" stroke-width="2.3" stroke-linejoin="round"/><path d="M16.5 9l4.5 6M21 9l-4.5 6" stroke="#e03e36" stroke-width="2.5" stroke-linecap="round"/></svg>',pause:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.5" height="14" rx="1.5" fill="#1e1b18"/><rect x="13.5" y="5" width="4.5" height="14" rx="1.5" fill="#1e1b18"/></svg>',play:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7V5z" fill="#1e1b18" stroke="#1e1b18" stroke-width="1.5" stroke-linejoin="round"/></svg>',bag:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="7" width="14" height="13.5" rx="2.5" fill="#d49d5e" stroke="#1e1b18" stroke-width="2.2"/><rect x="5" y="12" width="14" height="3.5" fill="#e03e36" stroke="#1e1b18" stroke-width="1.6"/><path d="M9 7a3 3 0 0 1 6 0" fill="none" stroke="#1e1b18" stroke-width="2.2"/></svg>',register:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="10" width="17" height="10" rx="2.2" fill="#3da87e" stroke="#1e1b18" stroke-width="2.2"/><rect x="6" y="4.5" width="10" height="5.5" rx="1.2" fill="#ffd24c" stroke="#1e1b18" stroke-width="2"/><path d="M3.5 15.5h17" stroke="#1e1b18" stroke-width="2"/><circle cx="12" cy="17.8" r="1.2" fill="#fff7e6"/><text x="11" y="9" text-anchor="middle" font-size="5.8" font-weight="900" fill="#1e1b18">$</text></svg>',dine:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.2"/><circle cx="12" cy="12" r="4.5" fill="#ffd24c" stroke="#1e1b18" stroke-width="1.8"/></svg>',group:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="8.5" cy="8.5" r="3.2" fill="#ff9ed2" stroke="#1e1b18" stroke-width="2"/><circle cx="15.5" cy="8.5" r="3.2" fill="#8ad8ff" stroke="#1e1b18" stroke-width="2"/><path d="M3.5 19a5 5 0 0 1 10 0M10.5 19a5 5 0 0 1 10 0" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.2" stroke-linecap="round"/></svg>',broom:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 4l-6 9" stroke="#1e1b18" stroke-width="2.5" stroke-linecap="round"/><path d="M6 13l8 4-3 4-7-3.5L6 13z" fill="#ffd24c" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/></svg>',trash:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12l-1 13H7L6 7z" fill="#e03e36" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/><path d="M4.5 7h15M9.5 4h5" stroke="#1e1b18" stroke-width="2.3" stroke-linecap="round"/></svg>',person:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.2"/><path d="M5.5 19.5a6.5 6.5 0 0 1 13 0" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.2" stroke-linecap="round"/></svg>',pineapple_bun:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="14" rx="9" ry="6.2" fill="#e8a138" stroke="#1e1b18" stroke-width="2.2"/><path d="M6.5 11.5l3.5 2 4-2 3.5 2M8 9.5l4 2 4-2" fill="none" stroke="#8a4b10" stroke-width="1.6" stroke-linecap="round"/></svg>',pineapple_butter:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="14" rx="9" ry="6" fill="#e8a138" stroke="#1e1b18" stroke-width="2.2"/><rect x="4.5" y="12.5" width="15" height="3.6" rx="1" fill="#ffe44d" stroke="#1e1b18" stroke-width="1.8"/><path d="M7 10l3 1.5 3-1.5 3 1.5" fill="none" stroke="#8a4b10" stroke-width="1.5" stroke-linecap="round"/></svg>',hot_milk_tea:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8h10l-1.1 10.5a2 2 0 0 1-2 1.8H8.6a2 2 0 0 1-2-1.8L5.5 8z" fill="#c97936" stroke="#1e1b18" stroke-width="2.2"/><path d="M15.5 10.5h2.4a2 2 0 0 1 0 4H15" fill="none" stroke="#1e1b18" stroke-width="2.1"/><path d="M8.5 5.2c0-1.2 1.2-1.2 1.2-2.4M12 5.2c0-1.2 1.2-1.2 1.2-2.4" fill="none" stroke="#e03e36" stroke-width="1.8" stroke-linecap="round"/></svg>',iced_milk_tea:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6h11l-1.3 14.5H7.8L6.5 6z" fill="#d99552" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/><rect x="8.5" y="8" width="3.5" height="3.5" rx="0.6" fill="#d8f4ff" stroke="#1e1b18" stroke-width="1.4"/><rect x="12.5" y="10.5" width="3.2" height="3.2" rx="0.6" fill="#d8f4ff" stroke="#1e1b18" stroke-width="1.4"/><path d="M14.5 2.5L12.5 8" stroke="#2d8cd6" stroke-width="2.2" stroke-linecap="round"/></svg>',iced_lemon_tea:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6h11l-1.3 14.5H7.8L6.5 6z" fill="#b84b18" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.8" fill="#ffe44d" stroke="#1e1b18" stroke-width="1.6"/><rect x="8.5" y="7.5" width="3.2" height="3.2" rx="0.5" fill="#d8f4ff" stroke="#1e1b18" stroke-width="1.3"/><path d="M14.5 2.5L13 7.5" stroke="#3da87e" stroke-width="2.2" stroke-linecap="round"/></svg>',yuenyeung:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 7.5h10l-1.1 11a2 2 0 0 1-2 1.8H8.6a2 2 0 0 1-2-1.8L5.5 7.5z" fill="#6b3e26" stroke="#1e1b18" stroke-width="2.2"/><path d="M10.5 7.5h5l-1 11a2 2 0 0 1-2 1.8h-2V7.5z" fill="#c97936"/><path d="M15.5 10.5h2.4a2 2 0 0 1 0 4H15" fill="none" stroke="#1e1b18" stroke-width="2.1"/><ellipse cx="10.5" cy="7.5" rx="5" ry="1.8" fill="#fff0d4" stroke="#1e1b18" stroke-width="1.6"/></svg>',luncheon_noodles:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12h17a8.5 8.5 0 0 1-17 0z" fill="#e03e36" stroke="#1e1b18" stroke-width="2.2"/><ellipse cx="12" cy="12" rx="8.5" ry="3.2" fill="#ffe180" stroke="#1e1b18" stroke-width="2"/><rect x="6.5" y="9.2" width="5" height="3.2" rx="0.8" fill="#ff7d7d" stroke="#1e1b18" stroke-width="1.4"/><circle cx="15" cy="11" r="2.6" fill="#ffffff" stroke="#1e1b18" stroke-width="1.3"/><circle cx="15" cy="11" r="1.2" fill="#ffb703"/></svg>',french_toast:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="7" width="16" height="12" rx="2.5" fill="#e69b2e" stroke="#1e1b18" stroke-width="2.2"/><path d="M6 12c2 2 4-1 6 1s4-1 6 1" fill="none" stroke="#994b00" stroke-width="2" stroke-linecap="round"/><rect x="9.5" y="9" width="5" height="4" rx="0.8" fill="#ffe44d" stroke="#1e1b18" stroke-width="1.6"/></svg>',club_sandwich:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><polygon points="4,18 12,5 20,18" fill="#f3c677" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/><path d="M6.5 14.5h11" stroke="#4caf50" stroke-width="2.2"/><path d="M7.5 12.2h9" stroke="#ff7d7d" stroke-width="2"/><circle cx="12" cy="4.5" r="1.4" fill="#e03e36" stroke="#1e1b18" stroke-width="1.2"/></svg>',curry_fishballs:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20L20 4" stroke="#7a4b20" stroke-width="2.4" stroke-linecap="round"/><circle cx="9.5" cy="14.5" r="3" fill="#f2a900" stroke="#1e1b18" stroke-width="1.8"/><circle cx="13.2" cy="10.8" r="3" fill="#e68a00" stroke="#1e1b18" stroke-width="1.8"/><circle cx="16.8" cy="7.2" r="2.8" fill="#f2a900" stroke="#1e1b18" stroke-width="1.8"/></svg>',brewed_tea:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9h10v8a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4V9z" fill="#b86b2e" stroke="#1e1b18" stroke-width="2.1"/><path d="M16 11h3l-1.5 3.5H16" fill="none" stroke="#1e1b18" stroke-width="2"/><path d="M8 6h6v3H8z" fill="#d4dae2" stroke="#1e1b18" stroke-width="1.8"/></svg>',cold_milk_tea_base:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6h11l-1.3 14.5H7.8L6.5 6z" fill="#d99552" stroke="#1e1b18" stroke-width="2.2"/></svg>',lemon_tea_base:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6h11l-1.3 14.5H7.8L6.5 6z" fill="#b84b18" stroke="#1e1b18" stroke-width="2.2"/><circle cx="12" cy="14" r="3.4" fill="#ffe44d" stroke="#1e1b18" stroke-width="1.5"/></svg>',tea_with_coffee:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="6.5" fill="#59321c" stroke="#1e1b18" stroke-width="2.1"/><path d="M12 6.5a6.5 6.5 0 0 1 0 13" fill="#c97936"/></svg>',boiled_noodles:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 10c2-3 5 3 7 0s5 3 7 0M5 14c2-3 5 3 7 0s5 3 7 0M5 18c2-3 5 3 7 0s5 3 7 0" fill="none" stroke="#f5c84c" stroke-width="2.5" stroke-linecap="round"/></svg>',noodle_bowl:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12h17a8.5 8.5 0 0 1-17 0z" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.2"/><ellipse cx="12" cy="12" rx="8.5" ry="3" fill="#ffe180" stroke="#1e1b18" stroke-width="1.8"/></svg>',egg_bread:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="7" width="15" height="11" rx="2.5" fill="#ffe46b" stroke="#1e1b18" stroke-width="2.1"/></svg>',fried_toast:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="7" width="15" height="11" rx="2.5" fill="#d98a26" stroke="#1e1b18" stroke-width="2.1"/></svg>',toasted_bread:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9a4 4 0 0 1 14 0v10H5V9z" fill="#d4964a" stroke="#1e1b18" stroke-width="2.1"/></svg>',assembled_sandwich:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="7" width="16" height="11" rx="2" fill="#f3c677" stroke="#1e1b18" stroke-width="2.1"/><path d="M4 11h16" stroke="#4caf50" stroke-width="2.2"/><path d="M4 14h16" stroke="#ff7d7d" stroke-width="2"/></svg>',simmered_fishballs:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="14" r="3.2" fill="#f2a900" stroke="#1e1b18" stroke-width="1.8"/><circle cx="15" cy="14" r="3.2" fill="#e68a00" stroke="#1e1b18" stroke-width="1.8"/><circle cx="12" cy="9.5" r="3.2" fill="#f2a900" stroke="#1e1b18" stroke-width="1.8"/></svg>',st_bakery:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="14" rx="8.5" ry="5.5" fill="#e8a138" stroke="#1e1b18" stroke-width="2.1"/></svg>',st_kettle:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9h10v8a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4V9z" fill="#c97936" stroke="#1e1b18" stroke-width="2.1"/><path d="M16 11h3l-1.5 3.5H16" fill="none" stroke="#1e1b18" stroke-width="2"/></svg>',st_espresso:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2.5" fill="#4a4e58" stroke="#1e1b18" stroke-width="2.1"/><rect x="7" y="13" width="6" height="5" fill="#6b3e26" stroke="#1e1b18" stroke-width="1.5"/></svg>',st_cup:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h10l-1.2 12H7.2L6 7z" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.1"/><path d="M16 10h2.5a2 2 0 0 1 0 4H15.5" fill="none" stroke="#1e1b18" stroke-width="2"/></svg>',st_ice:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="5" width="15" height="14" rx="2.5" fill="#9be2ff" stroke="#1e1b18" stroke-width="2.1"/><path d="M12 7.5v9M7.5 12h9" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/></svg>',st_stove:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 10h15v6a4 4 0 0 1-4 4h-7a4 4 0 0 1-4-4v-6z" fill="#d4dae2" stroke="#1e1b18" stroke-width="2.1"/><path d="M8 6.5c0-1.5 1.5-1.5 1.5-3M14 6.5c0-1.5 1.5-1.5 1.5-3" fill="none" stroke="#ff6b57" stroke-width="2" stroke-linecap="round"/></svg>',st_griddle:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="9" width="17" height="9" rx="2" fill="#525866" stroke="#1e1b18" stroke-width="2.1"/><circle cx="10" cy="13.5" r="2.2" fill="#ffffff"/><circle cx="10" cy="13.5" r="1" fill="#ffb703"/></svg>',st_curry:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 10h15v6a4 4 0 0 1-4 4h-7a4 4 0 0 1-4-4v-6z" fill="#e68a00" stroke="#1e1b18" stroke-width="2.1"/><circle cx="10" cy="10" r="2" fill="#ffd24c"/><circle cx="14.5" cy="10" r="2" fill="#ffd24c"/></svg>',st_prep:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="7" width="17" height="11" rx="2.5" fill="#d49d5e" stroke="#1e1b18" stroke-width="2.1"/><path d="M7 15l8-6" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/></svg>'};function Ni(s){return He[s]??Jf(s)??He.dine}var uc=class{sim;audio;hudLayer;overlayLayer;worldLayer;badgeLayer=document.createElement("div");choicePanel=document.createElement("div");choiceKey="";helpOpen=!1;menuOpen=!1;lastOverlayKey="";lastMuted=!1;hudNightPill;hudNightEl;hudTimerPill;hudTimerEl;hudCashPill;hudCashEl;hudOrdersPill;hudOrdersEl;hudCheckoutEl;hudCheckoutValEl;hudQueueEl;hudQueueValEl;hudHeldPill;hudHeldEl;hudNextStepEl;hudLangBtn;hudMuteBtn;hudPauseBtn;hudHelpBtn;hudMenuBtn;hudMenuLabelEl;hudCueEl;projVec=new L;constructor(e,t){this.sim=e,this.audio=t,this.hudLayer=document.getElementById("hud-layer"),this.overlayLayer=document.getElementById("overlay-layer"),this.worldLayer=document.getElementById("world-layer"),this.choicePanel.className="station-choices",this.choicePanel.hidden=!0,this.worldLayer.replaceChildren(this.badgeLayer,this.choicePanel),this.buildHudDom(),this.syncHudStaticLabels(),this.bindWorldDelegation()}onLanguageChanged(){this.syncHudStaticLabels(),this.lastOverlayKey="",this.renderOverlayIfChanged()}toggleMenu(){this.audio.unlock(),this.audio.playSfx("ui_click"),this.helpOpen=!1,this.menuOpen=!this.menuOpen,this.menuOpen&&this.sim.screen==="playing"?this.sim.pause():!this.menuOpen&&this.sim.screen==="paused"&&this.sim.resume(),this.renderOverlayIfChanged()}renderLangToggleInner(){let e=Ki();return`<span class="${e==="zh-HK"?"lang-pill-active":"lang-pill-inactive"}">\u7E41</span><span class="${e==="en"?"lang-pill-active":"lang-pill-inactive"}">EN</span>`}renderLangToggleBtn(e){return`<button class="icon-btn lang-btn" id="${e}" type="button" aria-label="${J("lang.switchAria")}" title="${J("lang.switchTitle")}">${this.renderLangToggleInner()}</button>`}bindLangToggle(e){document.getElementById(e)?.addEventListener("click",()=>{this.audio.unlock(),this.audio.playSfx("ui_click"),xu()})}bindWorldDelegation(){this.worldLayer.addEventListener("click",e=>{let t=e.target;if(!t)return;let i=t.closest("[data-station-choice]");if(i){let r=i.dataset.stationId,a=Number(i.dataset.stationChoice);this.audio.unlock(),this.audio.playSfx("ui_click"),this.sim.chooseStationOption(r,a);return}let n=t.closest("[data-select-order]");n&&n.dataset.selectOrder&&(this.audio.unlock(),this.audio.playSfx("ui_click"),this.sim.selectOrder(n.dataset.selectOrder))})}buildHudDom(){this.hudLayer.innerHTML=`
      <div class="hud-top-stack">
        <div class="hud-top">
          <div class="hud-group">
            <div class="hud-pill night-pill" id="hud-night-pill">
              <span id="hud-night"></span>
            </div>
            <div class="hud-pill" id="hud-timer-pill">
              ${He.clock}<span id="hud-timer">02:25</span>
            </div>
            <div class="hud-pill cash-pill" id="hud-cash-pill">
              ${He.coin}<span id="hud-cash">$0</span>
            </div>
            <div class="hud-pill" id="hud-orders-pill">
              ${He.receipt}<span id="hud-orders">0/${Wa}</span>
            </div>
            <div class="hud-pill checkout-pill" id="hud-checkout" style="display:none;">
              ${He.register}<span id="hud-checkout-val">\xD70</span>
            </div>
            <div class="hud-pill queue-pill" id="hud-queue" style="display:none;">
              ${He.person}<span id="hud-queue-val">\xD70</span>
            </div>
          </div>
          <div class="hud-group">
            ${this.renderLangToggleBtn("btn-hud-lang")}
            <button class="icon-btn menu-btn" id="btn-hud-menu" type="button">${He.menu}<span id="hud-menu-label"></span></button>
            <button class="icon-btn" id="btn-hud-help" type="button">?</button>
            <button class="icon-btn" id="btn-mute" type="button">${He.soundOn}</button>
            <button class="icon-btn" id="btn-pause" type="button">${He.pause}</button>
          </div>
        </div>
        <div class="hud-center-cues">
          <div class="cue-chip" id="hud-cue" style="display:none;"></div>
        </div>
      </div>
      <div class="hud-bottom-center">
        <div class="hud-bottom-row">
          <div class="tray-pill" id="hud-held-pill">
            ${He.tray}<span id="hud-held"></span>
          </div>
          <button class="tray-mini" id="cafe-customize" type="button" hidden></button>
          <button class="tray-mini" id="cafe-tray-swap" type="button" hidden></button>
          <div class="next-step-pill" id="hud-next-step"  style="display:none;"></div>
        </div>
      </div>
    `,this.hudNightPill=document.getElementById("hud-night-pill"),this.hudNightEl=document.getElementById("hud-night"),this.hudTimerPill=document.getElementById("hud-timer-pill"),this.hudTimerEl=document.getElementById("hud-timer"),this.hudCashPill=document.getElementById("hud-cash-pill"),this.hudCashEl=document.getElementById("hud-cash"),this.hudOrdersPill=document.getElementById("hud-orders-pill"),this.hudOrdersEl=document.getElementById("hud-orders"),this.hudCheckoutEl=document.getElementById("hud-checkout"),this.hudCheckoutValEl=document.getElementById("hud-checkout-val"),this.hudQueueEl=document.getElementById("hud-queue"),this.hudQueueValEl=document.getElementById("hud-queue-val"),this.hudHeldPill=document.getElementById("hud-held-pill"),document.getElementById("cafe-customize").onclick=()=>this.sim.seasonDrink(),document.getElementById("cafe-tray-swap").onclick=()=>this.sim.swapTray(),this.hudHeldEl=document.getElementById("hud-held"),this.hudNextStepEl=document.getElementById("hud-next-step"),this.hudLangBtn=document.getElementById("btn-hud-lang"),this.hudMuteBtn=document.getElementById("btn-mute"),this.hudPauseBtn=document.getElementById("btn-pause"),this.hudHelpBtn=document.getElementById("btn-hud-help"),this.hudMenuBtn=document.getElementById("btn-hud-menu"),this.hudMenuLabelEl=document.getElementById("hud-menu-label"),this.hudCueEl=document.getElementById("hud-cue"),this.hudLangBtn.addEventListener("click",()=>{this.audio.unlock(),this.audio.playSfx("ui_click"),xu()}),this.hudMuteBtn.addEventListener("click",()=>{this.audio.unlock();let e=this.audio.toggleMute();this.audio.playSfx("ui_click"),this.syncMuteIcon(e)}),this.hudPauseBtn.addEventListener("click",()=>{this.audio.unlock(),this.audio.playSfx("ui_click"),this.helpOpen=!1,this.menuOpen=!1,this.sim.togglePause()}),this.hudHelpBtn.addEventListener("click",()=>{this.audio.unlock(),this.audio.playSfx("ui_click"),this.menuOpen=!1,this.helpOpen=!this.helpOpen,this.helpOpen&&this.sim.screen==="playing"?this.sim.pause():!this.helpOpen&&this.sim.screen==="paused"&&this.sim.resume(),this.renderOverlayIfChanged()}),this.hudMenuBtn.addEventListener("click",()=>{this.toggleMenu()})}syncHudStaticLabels(){this.hudNightPill.setAttribute("aria-label",J("hud.nightAria")),this.hudTimerPill.setAttribute("aria-label",J("hud.timerAria")),this.hudCashPill.setAttribute("aria-label",J("hud.cashAria")),this.hudOrdersPill.setAttribute("aria-label",J("hud.ordersAria")),this.hudCheckoutEl.setAttribute("aria-label",J("hud.checkoutAria")),this.hudQueueEl.setAttribute("aria-label",J("hud.queueAria")),this.hudHeldPill.setAttribute("aria-label",J("hud.heldAria")),this.hudLangBtn.innerHTML=this.renderLangToggleInner(),this.hudLangBtn.setAttribute("aria-label",J("lang.switchAria")),this.hudLangBtn.setAttribute("title",J("lang.switchTitle")),this.hudMenuLabelEl.textContent=J("hud.menu"),this.hudMenuBtn.setAttribute("aria-label",J("hud.menuAria")),this.hudMenuBtn.setAttribute("title",J("hud.menuAria")),this.hudHelpBtn.setAttribute("aria-label",J("hud.helpAria")),this.hudHelpBtn.setAttribute("title",J("hud.helpAria")),this.syncMuteIcon(this.audio.isMuted()),this.hudPauseBtn.setAttribute("aria-label",this.sim.screen==="paused"?J("hud.resumeAria"):J("hud.pauseAria")),this.hudPauseBtn.setAttribute("title",this.sim.screen==="paused"?J("hud.resumeAria"):J("hud.pauseAria"))}syncMuteIcon(e){this.hudMuteBtn.innerHTML=e?He.soundOff:He.soundOn;let t=e?J("hud.soundOffAria"):J("hud.soundOnAria");this.hudMuteBtn.setAttribute("aria-label",t),this.hudMuteBtn.setAttribute("title",t),this.hudMuteBtn.className=e?"icon-btn muted":"icon-btn"}update(e,t,i){let n=this.sim.screen==="playing";if(this.hudLayer.style.display=n?"flex":"none",this.worldLayer.style.display=n?"block":"none",document.getElementById("app")?.classList.toggle("cafe-rush",n&&this.sim.rushAnnounced&&!this.sim.clearing),this.sim.screen!=="title"){let r=hc[this.sim.night-1];if(this.hudNightEl.textContent=this.sim.endless?J("market.tier",{n:this.sim.marketTier}):this.sim.singleShift?r.title[Ki()==="en"?1:0]:J("hud.night",{n:this.sim.night}),this.sim.endless)this.hudTimerEl.textContent="\u2665".repeat(this.sim.marketLives)+"\u2661".repeat(3-this.sim.marketLives),this.hudTimerPill.setAttribute("aria-label",J("market.lives",{n:this.sim.marketLives})),this.hudTimerPill.className=this.sim.marketLives===1?"hud-pill rush-pill":"hud-pill";else if(this.sim.clearing)this.hudTimerEl.textContent=J("hud.clearing"),this.hudTimerPill.className="hud-pill rush-pill";else{let _=Math.ceil(this.sim.nightTimer),m=Math.floor(_/60).toString().padStart(2,"0"),p=(_%60).toString().padStart(2,"0");this.hudTimerEl.textContent=`${m}:${p}`,this.hudTimerPill.className=_<=20?"hud-pill rush-pill":"hud-pill"}this.hudCashEl.textContent=`$${this.sim.cash}`,this.sim.endless||this.hudTimerPill.setAttribute("aria-label",J("hud.timerAria")),this.hudOrdersEl.textContent=this.sim.endless?String(this.sim.totalOrders):`${this.sim.totalOrders}/${this.sim.singleShift?r.goal:Wa}`;let a=this.sim.getWaitingCheckoutCount();a>0&&n?(this.hudCheckoutEl.style.display="inline-flex",this.hudCheckoutValEl.textContent=`\xD7${a}`):this.hudCheckoutEl.style.display="none",this.sim.queuedArrivals>0&&n?(this.hudQueueEl.style.display="inline-flex",this.hudQueueValEl.textContent=`\xD7${this.sim.queuedArrivals}`):this.hudQueueEl.style.display="none";let o=this.sim.player.heldItem,l=document.getElementById("cafe-customize"),c=document.getElementById("cafe-tray-swap"),h=Ki()==="en";l.hidden=!n||!this.sim.endless&&this.sim.night<2||o?.kind!=="dish"||!Pr.drinkOptions(o.recipe).length,l.textContent=(h?"Adjust":"\u6539\u676F")+(o?.kind==="dish"&&o.option?" \xB7 "+Sp(o.option):""),c.hidden=!n||!this.sim.trayItem,c.textContent=this.sim.trayItem?"\u21C4 "+cc(this.sim.trayItem):"",o?(this.hudHeldPill.className="tray-pill holding",o.kind==="bag"?this.hudHeldEl.innerHTML=`${He.bag} ${cc(o)}${kr(o.option)}`:o.kind==="dish"?this.hudHeldEl.innerHTML=`${Ni(o.recipe)} ${fi(o.recipe)}${kr(o.option)}`:this.hudHeldEl.innerHTML=`${Ni(o.item)} ${cc(o)}`):(this.hudHeldPill.className="tray-pill",this.hudHeldEl.textContent=J("hud.emptyHands"));let u=this.sim.getNextStepBanner();if(u&&n){this.hudNextStepEl.style.display="inline-flex";let _=u.verb?` ${u.verb}`:"";this.hudNextStepEl.innerHTML=`${Ni(u.iconKey)}<span>${u.recipeShort} \u2192 ${u.stationLabel}${_}</span>`}else this.hudNextStepEl.style.display="none";let d=this.audio.isMuted();d!==this.lastMuted&&(this.lastMuted=d,this.syncMuteIcon(d)),this.hudPauseBtn.innerHTML=this.sim.screen==="paused"?He.play:He.pause;let f=this.sim.screen==="paused"?J("hud.resumeAria"):J("hud.pauseAria");this.hudPauseBtn.setAttribute("aria-label",f),this.hudPauseBtn.setAttribute("title",f);let g=this.sim.feedbackMessage;g&&this.sim.feedbackTimer>0?(this.hudCueEl.style.display="inline-flex",this.hudCueEl.textContent=g,this.hudCueEl.className=`cue-chip ${this.sim.feedbackKind}`):this.hudCueEl.style.display="none"}this.renderOverlayIfChanged(),n?this.renderWorldBadges(e,t,i):(this.badgeLayer.innerHTML="",this.choicePanel.hidden=!0)}renderOverlayIfChanged(){let e=Ki(),t=`${e}_${this.sim.screen}_${this.helpOpen}_${this.menuOpen}_${this.sim.night}_${this.sim.upgrades.fastPrep}_${this.sim.upgrades.extraTable}_${this.sim.upgrades.doubleTray}_${this.sim.upgrades.cashierHelp}_${this.sim.cash}_${this.sim.endless}_${this.sim.marketUnlocked}_${this.sim.marketBest}_${this.sim.singleShift}`;if(t!==this.lastOverlayKey){if(this.lastOverlayKey=t,this.sim.screen==="playing"&&!this.helpOpen&&!this.menuOpen){this.overlayLayer.className="",this.overlayLayer.innerHTML="";return}if(this.overlayLayer.className="active",this.menuOpen){let i=Ga.map(n=>`
        <div class="menu-row">
          ${Ni(n.id)}
          <div class="menu-row-body">
            <div class="menu-row-head">
              <span>${n.index}. ${pp(n.id)}</span>
              <span class="menu-price">$${n.price}</span>
            </div>
            <div class="menu-steps">${mp(n.id)}</div>
          </div>
        </div>
      `).join("");this.overlayLayer.innerHTML=`
        <div class="sticker-card menu-card">
          <div class="modal-head-row">
            <h2 class="modal-title">${He.menu} ${J("menu.title",{count:Ga.length})}</h2>
            ${this.renderLangToggleBtn("btn-menu-lang")}
          </div>
          <div class="menu-grid">${i}</div>
          <button class="btn-cartoon mint" id="btn-close-menu" type="button">${J("menu.close")}</button>
        </div>
      `,this.bindLangToggle("btn-menu-lang"),document.getElementById("btn-close-menu")?.addEventListener("click",()=>{this.audio.playSfx("ui_click"),this.menuOpen=!1,this.sim.screen==="paused"&&this.sim.resume(),this.renderOverlayIfChanged()});return}if(this.helpOpen){this.overlayLayer.innerHTML=`
        <div class="sticker-card">
          <div class="modal-head-row">
            <h2 class="modal-title">${J("help.title")}</h2>
            ${this.renderLangToggleBtn("btn-help-lang")}
          </div>
          <div class="help-list">
            <div class="help-item">
              <span class="help-tag ctrl">${J("help.ctrlTag")}</span>
              <span>${J("help.ctrlBody")}</span>
            </div>
            <div class="help-item">
              <span class="help-tag dine">${He.dine} ${J("help.dineTag")}</span>
              <span>${J("help.dineBody")}</span>
            </div>
            <div class="help-item">
              <span class="help-tag checkout">${He.register} ${J("help.checkoutTag")}</span>
              <span>${J("help.checkoutBody")}</span>
            </div>
            <div class="help-item">
              <span class="help-tag takeaway">${He.bag} ${J("help.takeawayTag")}</span>
              <span>${J("help.takeawayBody")}</span>
            </div>
            <div class="help-item">
              <span class="help-tag group">${He.group} ${J("help.groupTag")}</span>
              <span>${J("help.groupBody")}</span>
            </div>
          </div>
          <button class="btn-cartoon mint" id="btn-close-help" type="button">${J("help.close")}</button>
        </div>
      `,this.bindLangToggle("btn-help-lang"),document.getElementById("btn-close-help")?.addEventListener("click",()=>{this.audio.playSfx("ui_click"),this.helpOpen=!1,this.sim.screen==="paused"&&this.sim.resume(),this.renderOverlayIfChanged()});return}if(this.sim.screen==="title"){let i=e==="en"?1:0,n=hc.map((r,a)=>`
        <button class="shift-ticket" data-shift="${a+1}" type="button">
          <span class="shift-icon" aria-hidden="true">${r.icon}</span>
          <span><b>${r.title[i]}</b><small>${r.note[i]}</small></span>
          <sup>${String(a+1).padStart(2,"0")}</sup>
        </button>`).join("");this.overlayLayer.innerHTML=`
        <div class="sticker-card title-card shift-card">
          <div class="title-top-row">
            ${this.renderLangToggleBtn("btn-title-lang")}
          </div>
          <div class="title-badge">${J("game.title")}</div>
          <div class="shift-head"><h2>${i?"Choose a shift":"\u63C0\u4E00\u66F4"}</h2><span>${i?"All open":"\u5168\u90E8\u958B\u653E"}</span></div>
          <div class="shift-grid">${n}</div>
          <div class="cta-row">
            <button class="btn-cartoon mint" id="btn-market" type="button">${J("market.title")}${this.sim.marketBest?` \xB7 ${this.sim.marketBest}`:""}</button>
            <button class="btn-cartoon secondary" id="btn-start" type="button">${i?"3-Night Tour":"\u4E09\u665A\u9023\u73A9"}</button>
            <button class="btn-cartoon secondary" id="btn-title-menu" type="button">${J("title.menu")}</button>
            <button class="btn-help-circle" id="btn-title-help" type="button" aria-label="${J("title.helpAria")}" title="${J("title.helpAria")}">?</button>
          </div>
        </div>
      `,this.bindLangToggle("btn-title-lang"),this.overlayLayer.querySelectorAll("[data-shift]").forEach(r=>{r.addEventListener("click",()=>{this.helpOpen=!1,this.menuOpen=!1,this.sim.startShift(Number(r.dataset.shift))})}),document.getElementById("btn-start")?.addEventListener("click",()=>{this.helpOpen=!1,this.menuOpen=!1,this.sim.startNewGame()}),document.getElementById("btn-market")?.addEventListener("click",()=>this.sim.startNightMarket()),document.getElementById("btn-title-menu")?.addEventListener("click",()=>{this.audio.unlock(),this.audio.playSfx("ui_click"),this.menuOpen=!0,this.renderOverlayIfChanged()}),document.getElementById("btn-title-help")?.addEventListener("click",()=>{this.audio.unlock(),this.audio.playSfx("ui_click"),this.helpOpen=!0,this.renderOverlayIfChanged()});return}if(this.sim.screen==="paused"){this.overlayLayer.innerHTML=`
        <div class="sticker-card title-card">
          <div class="modal-head-row">
            <h2 class="modal-title">${J("pause.title")}</h2>
            ${this.renderLangToggleBtn("btn-pause-lang")}
          </div>
          <div class="cta-row">
            <button class="btn-cartoon" id="btn-resume" type="button">${J("pause.resume")}</button>
            <button class="btn-cartoon secondary" id="btn-restart" type="button">${J(this.sim.endless?"market.stop":"pause.restart")}</button>
            ${this.sim.singleShift?`<button class="btn-cartoon secondary" id="btn-pause-shifts" type="button">${J("market.home")}</button>`:""}
          </div>
        </div>
      `,this.bindLangToggle("btn-pause-lang"),document.getElementById("btn-resume")?.addEventListener("click",()=>{this.audio.playSfx("ui_click"),this.sim.resume()}),document.getElementById("btn-restart")?.addEventListener("click",()=>{this.sim.endless?this.sim.stopNightMarket():this.sim.singleShift?this.sim.startShift(this.sim.night):this.sim.startNewGame()}),document.getElementById("btn-pause-shifts")?.addEventListener("click",()=>this.sim.resetAll());return}if(this.sim.screen==="night_summary"&&this.sim.singleShift){let i=hc[this.sim.night-1],{served:n,lost:r,revenue:a}=this.sim.nightStats;this.overlayLayer.innerHTML=`
        <div class="sticker-card">
          <div class="modal-head-row"><h2 class="modal-title">${i.title[e==="en"?1:0]}</h2>${this.renderLangToggleBtn("btn-shift-lang")}</div>
          <div class="stats-grid">
            <div class="stat-sticker"><div class="k">${He.receipt} ${J("summary.orders")}</div><div class="v">${n}/${i.goal}</div></div>
            <div class="stat-sticker"><div class="k">${He.person} ${J("summary.lost")}</div><div class="v">${r}</div></div>
            <div class="stat-sticker"><div class="k">${He.coin} ${J("summary.tonight")}</div><div class="v">$${a}</div></div>
          </div>
          <div class="cta-row">
            <button id="btn-shift-replay" class="btn-cartoon" type="button">${J("gameover.replay")}</button>
            <button id="btn-shift-home" class="btn-cartoon secondary" type="button">${J("market.home")}</button>
          </div>
        </div>`,this.bindLangToggle("btn-shift-lang"),document.getElementById("btn-shift-replay")?.addEventListener("click",()=>{as("night_completed"),this.sim.startShift(this.sim.night)}),document.getElementById("btn-shift-home")?.addEventListener("click",()=>{as("night_completed"),this.sim.resetAll()});return}if(this.sim.screen==="night_summary"){let i=this.sim.upgrades.fastPrep,n=this.sim.upgrades.extraTable,r=!i&&this.sim.cash>=Nn.fastPrep,a=!n&&this.sim.cash>=Nn.extraTable,o=this.sim.night+1;this.overlayLayer.innerHTML=`
        <div class="sticker-card">
          <div class="modal-head-row">
            <h2 class="modal-title">${J("summary.title",{n:this.sim.night})}</h2>
            ${this.renderLangToggleBtn("btn-summary-lang")}
          </div>
          <div class="stats-grid">
            <div class="stat-sticker">
              <div class="k">${He.receipt} ${J("summary.orders")}</div>
              <div class="v">${this.sim.nightStats.served}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${He.person} ${J("summary.lost")}</div>
              <div class="v">${this.sim.nightStats.lost}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${He.coin} ${J("summary.tonight")}</div>
              <div class="v">$${this.sim.nightStats.revenue}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${He.coin} ${J("summary.cash")}</div>
              <div class="v">$${this.sim.cash}</div>
            </div>
          </div>

          <div class="shop-grid">
            <div class="upg-card ${i?"owned":""}">
              <div>
                <div class="upg-name">${J("upg.fastPrep.name")}</div>
                <div class="upg-sub">${J("upg.fastPrep.sub")}</div>
              </div>
              <button class="upg-btn" id="btn-upg-fast" type="button" ${r?"":"disabled"}>
                ${i?J("upg.owned"):`$${Nn.fastPrep}`}
              </button>
            </div>
            <div class="upg-card ${n?"owned":""}">
              <div>
                <div class="upg-name">${J("upg.extraTable.name")}</div>
                <div class="upg-sub">${J("upg.extraTable.sub")}</div>
              </div>
              <button class="upg-btn" id="btn-upg-table" type="button" ${a?"":"disabled"}>
                ${n?J("upg.owned"):`$${Nn.extraTable}`}
              </button>
            </div>
            ${["doubleTray","cashierHelp"].map((l,c)=>{let h=Ki()==="en",u=this.sim.upgrades[l];return`<div class="upg-card ${u?"owned":""}"><div><div class="upg-name">${c===0?h?"Double tray":"\u96D9\u624B\u6258\u76E4":h?"Cashier helper":"\u6536\u9280\u5925\u8A08"}</div><div class="upg-sub">${c===0?h?"Carry two dishes":"\u4E00\u6B21\u62CE\u5169\u4EFD":h?"Takes and settles orders":"\u5E6B\u624B\u63A5\u55AE\u540C\u57CB\u55AE"}</div></div><button class="upg-btn" id="btn-cafe-${l}" type="button" ${u||this.sim.cash<Nn[l]?"disabled":""}>${u?J("upg.owned"):"$"+Nn[l]}</button></div>`}).join("")}
          </div>

          <button class="btn-cartoon mint" id="btn-next-night" type="button">
            ${J("summary.nextNight",{n:o})}
          </button>
        </div>
      `,this.bindLangToggle("btn-summary-lang"),document.getElementById("btn-upg-fast")?.addEventListener("click",()=>{this.sim.buyUpgrade("fastPrep")}),document.getElementById("btn-upg-table")?.addEventListener("click",()=>{this.sim.buyUpgrade("extraTable")}),["doubleTray","cashierHelp"].forEach(l=>{document.getElementById("btn-cafe-"+l)?.addEventListener("click",()=>this.sim.buyUpgrade(l))}),document.getElementById("btn-next-night")?.addEventListener("click",()=>{as("night_completed"),this.sim.startNextNight()});return}if(this.sim.screen==="gameover"&&this.sim.endless){this.overlayLayer.innerHTML=`
        <div class="sticker-card">
          <div class="modal-head-row"><h2 class="modal-title">${J("market.title")}</h2>${this.renderLangToggleBtn("btn-market-lang")}</div>
          <div class="stats-grid">
            <div class="stat-sticker"><div class="k">${He.receipt} ${J("summary.orders")}</div><div class="v">${this.sim.totalOrders}</div></div>
            <div class="stat-sticker"><div class="k">${He.coin} ${J("gameover.revenue")}</div><div class="v">$${this.sim.totalRevenue}</div></div>
          </div>
          <p class="market-best">${J("market.best",{n:this.sim.marketBest})}</p>
          <div class="cta-row">
            <button class="btn-cartoon mint" id="btn-market-again" type="button">${J("gameover.replay")}</button>
            <button class="btn-cartoon secondary" id="btn-market-home" type="button">${J("market.home")}</button>
          </div>
        </div>
      `,this.bindLangToggle("btn-market-lang"),document.getElementById("btn-market-again")?.addEventListener("click",()=>{as("game_over"),this.sim.startNightMarket()}),document.getElementById("btn-market-home")?.addEventListener("click",()=>{as("game_over"),this.sim.resetAll()});return}if(this.sim.screen==="gameover"){let i=this.sim.totalOrders>=Wa;this.overlayLayer.innerHTML=`
        <div class="sticker-card">
          <div class="title-top-row">
            ${this.renderLangToggleBtn("btn-gameover-lang")}
          </div>
          <div class="title-badge" style="font-size:28px;margin-bottom:14px;">
            ${i?J("gameover.win"):J("gameover.done")}
          </div>
          <div class="stats-grid">
            <div class="stat-sticker">
              <div class="k">${He.receipt} ${J("gameover.goal")}</div>
              <div class="v">${this.sim.totalOrders}/${Wa}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${He.coin} ${J("gameover.revenue")}</div>
              <div class="v">$${this.sim.totalRevenue}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${He.person} ${J("gameover.lost")}</div>
              <div class="v">${this.sim.totalLost}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${He.coin} ${J("gameover.cash")}</div>
              <div class="v">$${this.sim.cash}</div>
            </div>
          </div>
          <div class="cta-row">
            <button class="btn-cartoon mint" id="btn-unlock-market" type="button">${J("market.title")}</button>
            <button class="btn-cartoon secondary" id="btn-replay" type="button">${J("gameover.replay")}</button>
          </div>
        </div>
      `,this.bindLangToggle("btn-gameover-lang"),document.getElementById("btn-unlock-market")?.addEventListener("click",()=>this.sim.startNightMarket()),document.getElementById("btn-replay")?.addEventListener("click",()=>{as("game_over"),this.sim.startNewGame()})}}}projectToScreen(e,t,i,n,r,a){return this.projVec.set(e,t,i).project(n),{x:(this.projVec.x*.5+.5)*r,y:(-this.projVec.y*.5+.5)*a}}meterHtml(e,t){return`<div class="meter-bar"><div class="meter-fill" style="width:${Math.max(0,Math.min(100,Math.round(e*100)))}%;background:${t};"></div></div>`}patienceColor(e){return e>.55?"#58db82":e>.28?"#ffd24c":"#ff5e52"}renderWorldBadges(e,t,i){let n=[],r=this.sim.getNearestInteractable(),a=this.sim.getFocusedRecipe();for(let l of di){let c=this.sim.stations[l],h=this.projectToScreen(c.pos.x,1.82,c.pos.z,e,t,i);if(c.status==="idle")n.push(`<div class="sticker-tag station" style="left:${h.x}px;top:${h.y}px;"><div class="sticker-row">${Ni(`st_${l}`)}<span>${Vt(l)}</span></div></div>`);else if(c.status==="cooking"){let u=this.sim.getStationActiveLabel(c);n.push(`<div class="sticker-tag station" style="left:${h.x}px;top:${h.y}px;"><div class="sticker-row">${Ni(c.activeIconKey)}<span>${u}</span><svg class="stove-ring" viewBox="0 0 28 28" aria-label="${Math.round(c.progress*100)}%"><circle cx="14" cy="14" r="10"></circle><circle cx="14" cy="14" r="10" pathLength="100" stroke-dasharray="${c.progress*100} 100"></circle></svg></div></div>`)}else{let u=this.sim.getStationActiveLabel(c),d=this.sim.burnProgress(c);n.push(`<div class="sticker-tag station-ready" style="left:${h.x}px;top:${h.y}px;"><div class="sticker-row">${Ni(c.activeIconKey)}<span>${d!==null&&d>.67?"\u26A0":"\u2713"} ${u}</span></div>${d!==null?this.meterHtml(1-d,d>.67?"#ff6252":"#ffd24c"):""}</div>`)}}if(!this.sim.checkoutQueue.some(c=>(c.status==="waiting_checkout"||c.status==="walking_checkout")&&c.queueSlot===0)){let c=this.sim.counters.exit_register,h=this.projectToScreen(c.pos.x,1.72,c.pos.z,e,t,i);n.push(`<div class="sticker-tag counter-exit" style="left:${h.x}px;top:${h.y}px;"><div class="sticker-row">${He.register}<span>${Ha("exit_register")}</span></div></div>`)}if(!this.sim.takeawayCustomers.some(c=>c.status==="waiting_order")){let c=this.sim.counters.cashier,h=this.projectToScreen(c.pos.x,1.72,c.pos.z,e,t,i);n.push(`<div class="sticker-tag counter-cashier" style="left:${h.x}px;top:${h.y}px;"><div class="sticker-row">${He.bag}<span>${Ha("cashier")}</span></div></div>`)}{let l=this.sim.counters.packing,c=this.projectToScreen(l.pos.x,1.72,l.pos.z,e,t,i);n.push(`<div class="sticker-tag counter-packing" style="left:${c.x}px;top:${c.y}px;"><div class="sticker-row">${He.bag}<span>${Ha("packing")}</span></div></div>`)}if(!this.sim.takeawayCustomers.some(c=>c.status==="waiting_pickup"||c.status==="walking_pickup")){let c=this.sim.counters.pickup,h=this.projectToScreen(c.pos.x,1.72,c.pos.z,e,t,i);n.push(`<div class="sticker-tag counter-pickup" style="left:${h.x}px;top:${h.y}px;"><div class="sticker-row">${He.bag}<span>${Ha("pickup")}</span></div></div>`)}{let l=this.sim.counters.discard,c=this.projectToScreen(l.pos.x,1.35,l.pos.z,e,t,i);n.push(`<div class="sticker-tag discard" style="left:${c.x}px;top:${c.y}px;"><div class="sticker-row">${He.trash}<span>${J("badge.discard")}</span></div></div>`)}for(let l of this.sim.tables){if(!l.unlocked)continue;let c=l.customer;if(l.dirty&&(!c||c.status==="leaving_happy"||c.status==="leaving_angry")){let f=this.projectToScreen(l.pos.x,1.65,l.pos.z,e,t,i);n.push(`<div class="sticker-tag ticket-dirty" style="left:${f.x}px;top:${f.y}px;"><div class="sticker-row">${He.broom}<span>${J("badge.clearTable")}</span></div></div>`);continue}if(!c||c.status==="entering"||c.status==="leaving_happy"||c.status==="leaving_angry")continue;let h=this.projectToScreen(l.seatPos.x,1.9,l.seatPos.z,e,t,i),u=Math.max(0,Math.min(1,c.patience/Math.max(.01,c.maxPatience))),d=this.patienceColor(u);if(c.status==="waiting_order")n.push(`<div class="sticker-tag ticket-dine" style="left:${h.x}px;top:${h.y}px;"><div class="sticker-row">${He.dine}<span>${J("badge.order")}</span></div>${this.meterHtml(u,d)}</div>`);else if(c.status==="ordered"){let f=u>=.38?'<span class="tip-badge">+$5</span>':"",g=a?.key===`table_${l.id}`?" ticket-focused":"";n.push(`<div class="sticker-tag ticket-dine clickable-ticket${g}" data-select-order="table_${l.id}" style="left:${h.x}px;top:${h.y}px;"><div class="sticker-row">${Ni(c.recipe)}<span>${fi(c.recipe)}</span>${kr(c.option)}${f}</div>${this.meterHtml(u,d)}</div>`)}else c.status==="eating"&&n.push(`<div class="sticker-tag station-ready" style="left:${h.x}px;top:${h.y}px;"><span>${J("badge.eating")}</span></div>`)}{let l=this.sim.groupTable,c=l.group;if(c&&c.status!=="entering"&&c.status!=="leaving_happy"&&c.status!=="leaving_angry"){let h=this.projectToScreen(l.pos.x,2,l.seatPos.z,e,t,i),u=Math.max(0,Math.min(1,c.patience/Math.max(.01,c.maxPatience))),d=this.patienceColor(u);if(c.status==="waiting_order")n.push(`<div class="sticker-tag ticket-group" style="left:${h.x}px;top:${h.y}px;"><div class="sticker-row">${He.group}<span>${J("badge.groupOrder")}</span></div>${this.meterHtml(u,d)}</div>`);else if(c.status==="ordered"){let f=c.delivered[0]?"chk-chip done":"chk-chip",g=c.delivered[1]?"chk-chip done":"chk-chip",_=c.delivered[0]?"\u2713":"\u25CB",m=c.delivered[1]?"\u2713":"\u25CB",p=a?.key.startsWith("group_")?" ticket-focused":"";n.push(`<div class="sticker-tag ticket-group clickable-ticket${p}" data-select-order="${c.delivered[0]?"group_1":"group_0"}" style="left:${h.x}px;top:${h.y}px;"><div class="group-checks"><span class="${f}">${_}${Ni(c.items[0])}${fi(c.items[0])}${kr(c.options?.[0])}</span><span class="${g}">${m}${Ni(c.items[1])}${fi(c.items[1])}${kr(c.options?.[1])}</span></div>${this.meterHtml(u,d)}</div>`)}else c.status==="eating"&&n.push(`<div class="sticker-tag station-ready" style="left:${h.x}px;top:${h.y}px;"><span>${J("badge.eating")}</span></div>`)}}for(let l of this.sim.checkoutQueue){if(l.status!=="waiting_checkout"&&l.status!=="walking_checkout")continue;let c=this.projectToScreen(l.pos.x,2.05,l.pos.z,e,t,i),h=Math.max(0,Math.min(1,l.patience/Math.max(.01,l.maxPatience))),u=this.patienceColor(h),d=l.tip>0?'<span class="tip-badge">\u2605</span>':"",f=l.queueSlot+1;n.push(`<div class="sticker-tag ticket-checkout" style="left:${c.x}px;top:${c.y}px;"><div class="sticker-row">${He.register}<span class="ticket-num">${J("badge.queuePos",{n:f})}</span><span>$${l.totalPay}</span>${d}</div>${this.meterHtml(h,u)}</div>`)}for(let l of this.sim.takeawayCustomers){if(l.status==="entering_cashier"||l.status==="leaving_happy"||l.status==="leaving_angry")continue;let c=this.projectToScreen(l.pos.x,2.05,l.pos.z,e,t,i),h=Math.max(0,Math.min(1,l.patience/Math.max(.01,l.maxPatience))),u=this.patienceColor(h);if(l.status==="waiting_order")n.push(`<div class="sticker-tag ticket-takeaway" style="left:${c.x}px;top:${c.y}px;"><div class="sticker-row">${He.bag}<span>${J("badge.takeawayOrder")}</span></div>${this.meterHtml(h,u)}</div>`);else if(l.status==="walking_pickup"||l.status==="waiting_pickup"){let d=`#${String(l.orderNumber??0).padStart(2,"0")}`,f=a?.key===`tw_${l.id}`?" ticket-focused":"";n.push(`<div class="sticker-tag ticket-takeaway clickable-ticket${f}" data-select-order="tw_${l.id}" style="left:${c.x}px;top:${c.y}px;"><div class="sticker-row"><span class="ticket-num">${d}</span>${Ni(l.recipe)}<span>${fi(l.recipe)}</span>${kr(l.option)}</div>${this.meterHtml(h,u)}</div>`)}}let o=!1;if(r?.kind==="station"&&r.stationId){let l=this.sim.stations[r.stationId];if(l.status==="idle"){let c=this.sim.stationOptions(r.stationId);if(c.length>1){o=!0;let h=this.sim.getPreferredOptionIndex(r.stationId,c),u=this.projectToScreen(l.pos.x,2.58,l.pos.z,e,t,i),d=Math.min(t*.46,190);u.x=Math.max(d+2,Math.min(t-d-2,u.x)),u.y=Math.max(c.length>4?166:136,u.y);let f=[r.stationId,Ki(),...c.map(g=>g.id)].join("|");f!==this.choiceKey&&(this.choiceKey=f,this.choicePanel.innerHTML=c.map((g,_)=>`<button class="choice-pill" data-station-id="${r.stationId}" data-station-choice="${_}" type="button"><span class="keycap">${_+1}</span>${Ni(g.iconKey)}<span>${g.label}</span></button>`).join("")),Array.from(this.choicePanel.children).forEach((g,_)=>g.classList.toggle("selected",_===h)),this.choicePanel.style.left=`${u.x}px`,this.choicePanel.style.top=`${u.y}px`}}}if(this.choicePanel.hidden=!o,r&&!o){let l=this.projectToScreen(r.worldX,r.worldY+.22,r.worldZ,e,t,i);r.hasKeycap?n.push(`<div class="action-chip" style="left:${l.x}px;top:${l.y}px;"><span class="keycap">E</span><span>${r.actionText}</span></div>`):n.push(`<div class="action-chip" style="left:${l.x}px;top:${l.y}px;background:#fff7e6;"><span>${r.actionText}</span></div>`)}for(let l of this.sim.popups){let c=Math.max(0,1-l.age/l.duration),h=this.projectToScreen(l.worldX,l.worldY+.55,l.worldZ,e,t,i),u=l.textSpec?Fa(l.textSpec):l.text;n.push(`<div class="float-popup" style="left:${h.x}px;top:${h.y}px;color:${l.color};opacity:${c.toFixed(2)};">${u}</div>`)}this.badgeLayer.innerHTML=n.join("")}};function Yy(s){let e=document.createElement("canvas");return e.id=s.id,e.className=s.className,e.style.cssText=s.style.cssText,s.replaceWith(e),e}function Zy(s,e){let t=s;if(!!window.__FORCE_SOFTWARE_3D__||new URLSearchParams(window.location.search).get("software3d")==="1")return{canvas:t,renderer:new Xa(t,e)};try{return{canvas:t,renderer:new lc(t,e)}}catch(n){return console.warn("WebGL 3D unavailable, falling back to Canvas 2D software 3D:",n),t=Yy(t),{canvas:t,renderer:new Xa(t,e)}}}function Jy(){let s=zu(),e=un("hk_cafe_lang");e==="zh-HK"||e==="en"?Rr(e,!1):s&&Rr(/^zh/i.test(s)?"zh-HK":"en",!1),Ar();let t=document.getElementById("game-canvas"),i=new Xl,n=null,r=()=>{},a=()=>{},o=()=>{},l=new Pr(i,C=>{o(),r(),a()});l.loadNightMarket();let{canvas:c,renderer:h}=Zy(t,l);n=new uc(l,i);let u=()=>{let C=c.parentElement,I=(C?C.clientWidth:window.innerWidth)||1280,U=(C?C.clientHeight:window.innerHeight)||720;return{w:I,h:U}};a=()=>{if(!n)return;let{w:C,h:I}=u();n.update(h.camera,C,I)},dp(()=>{h.refreshLocalizedSigns(),o(),n?.onLanguageChanged(),r(),a(),h.render(0)});let d=new Set,f=!1,g,_=C=>{let I=C.code,U=C.key.toLowerCase();l.screen==="playing"&&!((I==="Space"||I==="Tab")&&C.target?.closest?.("button, a, input"))&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"].includes(I)&&C.preventDefault(),i.unlock(),!C.repeat&&!rs()&&(I==="KeyE"||U==="e"?(f=!0,g=void 0):/^[1-9]$/.test(U)?(f=!0,g=Number(U)-1):I==="Tab"?l.cycleSelectedOrder():I==="KeyC"||U==="c"?n?.toggleMenu():I==="Escape"||I==="KeyP"?l.togglePause():I==="KeyM"&&i.toggleMute()),d.add(I)},m=C=>{d.delete(C.code)},p=document.getElementById("cafe-touch"),w=new Map,E=matchMedia("(any-pointer: coarse)"),v=p.querySelector("[data-cafe-interact]");o=()=>{let C=E.matches,I=l.screen==="playing"&&!rs();p.hidden=!C||!I,v.setAttribute("aria-label",J("touch.interact")),p.querySelectorAll("[data-cafe-key]").forEach((U,k)=>U.setAttribute("aria-label",(Ki()==="en"?["Up","Left","Down","Right"]:["\u4E0A","\u5DE6","\u4E0B","\u53F3"])[k])),I||w.clear(),op(!C&&I,J("touch.interact"))},p.querySelectorAll("[data-cafe-key]").forEach(C=>{C.addEventListener("pointerdown",I=>{I.preventDefault(),C.setPointerCapture(I.pointerId),w.set(I.pointerId,C.dataset.cafeKey)});for(let I of["pointerup","pointercancel","lostpointercapture"])C.addEventListener(I,U=>w.delete(U.pointerId))}),v.addEventListener("click",()=>{i.unlock(),f=!0}),E.addEventListener?.("change",o),Vu(()=>{let C=rs();i.setPlatformSilent(Gu()),document.getElementById("app")?.toggleAttribute("data-pg-blocked",C),C&&(d.clear(),w.clear(),f=!1,g=void 0),o()}),window.addEventListener("blur",()=>{d.clear(),w.clear()});let b=()=>{h.resize(),a()},M=C=>{C.preventDefault()};window.addEventListener("keydown",_),window.addEventListener("keyup",m),window.addEventListener("resize",b),h.mode==="webgl"&&c.addEventListener("webglcontextlost",M);let A=()=>{let C=0,I=0,U=new Set(w.values());(U.has("KeyW")||d.has("KeyW")||d.has("ArrowUp"))&&(I+=1),(U.has("KeyS")||d.has("KeyS")||d.has("ArrowDown"))&&(I-=1),(U.has("KeyA")||d.has("KeyA")||d.has("ArrowLeft"))&&(C-=1),(U.has("KeyD")||d.has("KeyD")||d.has("ArrowRight"))&&(C+=1);try{let B=navigator.getGamepads?navigator.getGamepads():[];for(let V of B)V&&(Math.abs(V.axes[0]??0)>.2&&(C+=V.axes[0]),Math.abs(V.axes[1]??0)>.2&&(I-=V.axes[1]),V.buttons[0]?.pressed&&(f=!0))}catch{}if(Math.abs(C)<.05&&Math.abs(I)<.05)return{x:0,z:0};let k=h.getCameraBasisXZ();return{x:k.right.x*C+k.forward.x*I,z:k.right.y*C+k.forward.y*I}};r=()=>{let C=l.getNearestInteractable(),I=l.player.heldItem,U=I?I.kind==="bag"?`bag_${I.recipe}`:I.kind==="dish"?I.recipe:`prep_${I.item}`:null,k={};for(let B of di){let V=l.stations[B];k[B]={status:V.status,progress:Number(V.progress.toFixed(2)),activeLabel:l.getStationActiveLabel(V)}}window.game={state:{screen:l.screen,language:Ki(),score:l.totalRevenue,lives:l.endless?l.marketLives:l.night,endless:l.endless,marketTier:l.marketTier,night:l.night,timer:Number(l.nightTimer.toFixed(2)),clearing:l.clearing,cash:l.cash,heldDish:U,heldItem:I?{...I}:null,totalOrders:l.totalOrders,nightOrders:l.nightStats.served,nightLost:l.nightStats.lost,upgrades:{...l.upgrades},activeCustomers:l.getActiveCustomerCount(),queuedArrivals:l.queuedArrivals,dirtyTables:l.getDirtyTableCount(),checkoutQueue:l.checkoutQueue.map(B=>({id:B.id,sourceKind:B.sourceKind,sourceLabel:B.sourceLabel,status:B.status,basePrice:B.basePrice,tip:B.tip,totalPay:B.totalPay,paid:B.paid,queueSlot:B.queueSlot})),takeawayOrders:l.takeawayCustomers.map(B=>({id:B.id,orderNumber:B.orderNumber,status:B.status,recipe:B.recipe})),groupOrder:l.groupTable.group?{status:l.groupTable.group.status,items:[...l.groupTable.group.items],delivered:[...l.groupTable.group.delivered]}:null,dineInOrders:l.tables.filter(B=>B.customer!==null).map(B=>({tableId:B.id,status:B.customer.status,recipe:B.customer.recipe})),stations:k,player:{x:Number(l.player.x.toFixed(2)),z:Number(l.player.z.toFixed(2)),yaw:Number(l.player.yaw.toFixed(2))},nearestTarget:C?C.id:null,nearestAction:C?C.actionChip:null,rendererMode:h.mode,walkableMetrics:l.getWalkableMetrics()},sim:B=>{let V=.016666666666666666,X=Math.max(1,Math.round(B/V));for(let re=0;re<X;re++)l.step(V,{x:0,z:0});r(),a()},pause:()=>l.pause(),resume:()=>l.resume(),moveTo:(B,V)=>{let X=l.resolveCollisions(B,V);l.player.x=X.x,l.player.z=X.z,r(),a()},interact:B=>{l.interact(B),r(),a()},toggleMenu:()=>{n?.toggleMenu()},setLanguage:B=>{Rr(B,!0)}}},r(),o(),h.resize(),h.render(0),a(),fp().catch(()=>{});let y=window.setTimeout(xc,4500);h.loadAssets().catch(C=>{console.warn("Asset loading error:",C)}).finally(()=>{window.clearTimeout(y),xc()});let T=new Ms,P=C=>{T.update(C);let I=Math.min(.05,T.getDelta());if(rs()){requestAnimationFrame(P);return}if(f){f=!1;let k=g;g=void 0,l.interact(k)}let U=A();l.step(I,U),h.render(I),a(),r(),requestAnimationFrame(P)};requestAnimationFrame(P)}var Mp=()=>{Hu().then(Jy)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Mp,{once:!0}):Mp();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
