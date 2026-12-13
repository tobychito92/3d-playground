(()=>{var Tf=0,Hh=1,Ef=2;var Ws=1,Af=2,Gr=3,Qi=0,yi=1,_i=2,Vi=0,Ps=1,$a=2,zh=3,Gh=4,Rf=5;var os=100,Cf=101,If=102,Pf=103,kf=104,Lf=200,Nf=201,Df=202,Bf=203,Qo=204,el=205,Of=206,Ff=207,Uf=208,Hf=209,zf=210,Gf=211,Vf=212,Wf=213,Xf=214,tl=0,il=1,nl=2,ks=3,sl=4,rl=5,al=6,ol=7,Vh=0,$f=1,qf=2,nn=0,qa=1,Ka=2,Ya=3,Xs=4,Za=5,ja=6,Ja=7,Ah="attached",Kf="detached",Wh=300,fs=301,$s=302,Al=303,Rl=304,Qa=306,Pi=1e3,Gi=1001,Ar=1002,zt=1003,Cl=1004;var qs=1005;var Gt=1006,Vr=1007;var sn=1008;var Ei=1009,Xh=1010,$h=1011,Wr=1012,Il=1013,rn=1014,Di=1015,di=1016,Pl=1017,kl=1018,Xr=1020,qh=35902,Kh=35899,Yh=1021,Zh=1022,Bi=1023,pn=1026,ps=1027,Ll=1028,Nl=1029,Ks=1030,Dl=1031;var Bl=1033,eo=33776,to=33777,io=33778,no=33779,Ol=35840,Fl=35841,Ul=35842,Hl=35843,zl=36196,Gl=37492,Vl=37496,Wl=37488,Xl=37489,$l=37490,ql=37491,Kl=37808,Yl=37809,Zl=37810,jl=37811,Jl=37812,Ql=37813,ec=37814,tc=37815,ic=37816,nc=37817,sc=37818,rc=37819,ac=37820,oc=37821,lc=36492,cc=36494,hc=36495,uc=36283,dc=36284,fc=36285,pc=36286;var Ls=2300,Ns=2301,Jo=2302,Rh=2303,Ch=2400,Ih=2401,Ph=2402,Yf=2500;var jh=0,so=1,$r=2,Zf=3200;var Jh=0,jf=1,Gn="",pt="srgb",ai="srgb-linear",Sa="linear",lt="srgb";var Is=7680;var kh=519,Jf=512,Qf=513,ep=514,mc=515,tp=516,ip=517,gc=518,np=519,ll=35044;var Qh="300 es",ji=2e3,Rr=2001;function lg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function cg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sp(){let s=Cr("canvas");return s.style.display="block",s}var Hd={},Ir=null;function wa(...s){let e="THREE."+s.shift();Ir?Ir("log",e,...s):console.log(e,...s)}function rp(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ne(...s){s=rp(s);let e="THREE."+s.shift();if(Ir)Ir("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Oe(...s){s=rp(s);let e="THREE."+s.shift();if(Ir)Ir("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ta(...s){let e=s.join(" ");e in Hd||(Hd[e]=!0,Ne(...s))}function ap(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var op={[tl]:il,[nl]:al,[sl]:ol,[ks]:rl,[il]:tl,[al]:nl,[ol]:sl,[rl]:ks},Bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zd=1234567,va=Math.PI/180,Ds=180/Math.PI;function Ji(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ci[s&255]+ci[s>>8&255]+ci[s>>16&255]+ci[s>>24&255]+"-"+ci[e&255]+ci[e>>8&255]+"-"+ci[e>>16&15|64]+ci[e>>24&255]+"-"+ci[t&63|128]+ci[t>>8&255]+"-"+ci[t>>16&255]+ci[t>>24&255]+ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function it(s,e,t){return Math.max(e,Math.min(t,s))}function eu(s,e){return(s%e+e)%e}function hg(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function ug(s,e,t){return s!==e?(t-s)/(e-s):0}function Ma(s,e,t){return(1-t)*s+t*e}function dg(s,e,t,i){return Ma(s,e,1-Math.exp(-t*i))}function fg(s,e=1){return e-Math.abs(eu(s,e*2)-e)}function pg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function mg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function gg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function xg(s,e){return s+Math.random()*(e-s)}function yg(s){return s*(.5-Math.random())}function _g(s){s!==void 0&&(zd=s);let e=zd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bg(s){return s*va}function vg(s){return s*Ds}function Mg(s){return(s&s-1)===0&&s!==0}function Sg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function wg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Tg(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),p=a((i-e)/2);switch(n){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Zi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ft(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var tu={DEG2RAD:va,RAD2DEG:Ds,generateUUID:Ji,clamp:it,euclideanModulo:eu,mapLinear:hg,inverseLerp:ug,lerp:Ma,damp:dg,pingpong:fg,smoothstep:pg,smootherstep:mg,randInt:gg,randFloat:xg,randFloatSpread:yg,seededRandom:_g,degToRad:bg,radToDeg:vg,isPowerOfTwo:Mg,ceilPowerOfTwo:Sg,floorPowerOfTwo:wg,setQuaternionFromProperEuler:Tg,normalize:ft,denormalize:Zi},Se=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ki=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);m=Math.sin(m*y)/b,o=Math.sin(o*y)/b,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,i=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return th.copy(this).projectOnVector(e),this.sub(th)}reflect(e){return this.sub(th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new I,Gd=new ki,Xe=class s{constructor(e,t,i,n,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=n[0],g=n[3],m=n[6],y=n[1],b=n[4],_=n[7],S=n[2],w=n[5],A=n[8];return r[0]=a*x+o*y+l*S,r[3]=a*g+o*b+l*w,r[6]=a*m+o*_+l*A,r[1]=c*x+h*y+u*S,r[4]=c*g+h*b+u*w,r[7]=c*m+h*_+u*A,r[2]=d*x+f*y+p*S,r[5]=d*g+f*b+p*w,r[8]=d*m+f*_+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(n*c-h*i)*x,e[2]=(o*i-n*a)*x,e[3]=d*x,e[4]=(h*t-n*l)*x,e[5]=(n*r-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ih.makeScale(e,t)),this}rotate(e){return this.premultiply(ih.makeRotation(-e)),this}translate(e,t){return this.premultiply(ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ih=new Xe,Vd=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eg(){let s={enabled:!0,workingColorSpace:ai,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(n.r=Dn(n.r),n.g=Dn(n.g),n.b=Dn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(n.r=Er(n.r),n.g=Er(n.g),n.b=Er(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Gn?Sa:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return Ta("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return Ta("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ai]:{primaries:e,whitePoint:i,transfer:Sa,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),s}var Qe=Eg();function Dn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Er(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var dr,cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{dr===void 0&&(dr=Cr("canvas")),dr.width=e.width,dr.height=e.height;let n=dr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=dr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Dn(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Dn(t[i]/255)*255):t[i]=Dn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ag=0,Pr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(nh(n[a].image)):r.push(nh(n[a]))}else r=nh(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function nh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?cl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var Rg=0,sh=new I,Kt=class s extends Bn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=Gi,n=Gi,r=Gt,a=sn,o=Bi,l=Ei,c=s.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Ji(),this.name="",this.source=new Pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pi:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case Ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pi:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case Ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Wh;Kt.DEFAULT_ANISOTROPY=1;var Tt=class s{constructor(e=0,t=0,i=0,n=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(f+1)/2,S=(m+1)/2,w=(h+d)/4,A=(u+x)/4,v=(p+g)/4;return b>_&&b>S?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=w/i,r=A/i):_>S?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=w/n,r=v/n):S<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(S),i=A/r,n=v/r),this.set(i,n,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hl=class extends Bn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let n={width:e,height:t,depth:i.depth},r=new Kt(n),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Pr(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends hl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ea=class extends Kt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=zt,this.minFilter=zt,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends Kt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=zt,this.minFilter=zt,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fe=class s{constructor(e,t,i,n,r,a,o,l,c,h,u,d,f,p,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,h,u,d,f,p,x,g)}set(e,t,i,n,r,a,o,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,i=e.elements,n=1/fr.setFromMatrixColumn(e,0).length(),r=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cg,e,Ig)}lookAt(e,t,i){let n=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),es.crossVectors(i,Ci),es.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),es.crossVectors(i,Ci)),es.normalize(),Eo.crossVectors(Ci,es),n[0]=es.x,n[4]=Eo.x,n[8]=Ci.x,n[1]=es.y,n[5]=Eo.y,n[9]=Ci.y,n[2]=es.z,n[6]=Eo.z,n[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],y=i[3],b=i[7],_=i[11],S=i[15],w=n[0],A=n[4],v=n[8],T=n[12],z=n[1],C=n[5],B=n[9],H=n[13],k=n[2],L=n[6],O=n[10],F=n[14],N=n[3],V=n[7],J=n[11],ae=n[15];return r[0]=a*w+o*z+l*k+c*N,r[4]=a*A+o*C+l*L+c*V,r[8]=a*v+o*B+l*O+c*J,r[12]=a*T+o*H+l*F+c*ae,r[1]=h*w+u*z+d*k+f*N,r[5]=h*A+u*C+d*L+f*V,r[9]=h*v+u*B+d*O+f*J,r[13]=h*T+u*H+d*F+f*ae,r[2]=p*w+x*z+g*k+m*N,r[6]=p*A+x*C+g*L+m*V,r[10]=p*v+x*B+g*O+m*J,r[14]=p*T+x*H+g*F+m*ae,r[3]=y*w+b*z+_*k+S*N,r[7]=y*A+b*C+_*L+S*V,r[11]=y*v+b*B+_*O+S*J,r[15]=y*T+b*H+_*F+S*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],y=l*f-c*d,b=o*f-c*u,_=o*d-l*u,S=a*f-c*h,w=a*d-l*h,A=a*u-o*h;return t*(x*y-g*b+m*_)-i*(p*y-g*S+m*w)+n*(p*b-x*S+m*A)-r*(p*_-x*w+g*A)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],y=t*o-i*a,b=t*l-n*a,_=t*c-r*a,S=i*l-n*o,w=i*c-r*o,A=n*c-r*l,v=h*x-u*p,T=h*g-d*p,z=h*m-f*p,C=u*g-d*x,B=u*m-f*x,H=d*m-f*g,k=y*H-b*B+_*C+S*z-w*T+A*v;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/k;return e[0]=(o*H-l*B+c*C)*L,e[1]=(n*B-i*H-r*C)*L,e[2]=(x*A-g*w+m*S)*L,e[3]=(d*w-u*A-f*S)*L,e[4]=(l*z-a*H-c*T)*L,e[5]=(t*H-n*z+r*T)*L,e[6]=(g*_-p*A-m*b)*L,e[7]=(h*A-d*_+f*b)*L,e[8]=(a*B-o*z+c*v)*L,e[9]=(i*z-t*B-r*v)*L,e[10]=(p*w-x*_+m*y)*L,e[11]=(u*_-h*w-f*y)*L,e[12]=(o*T-a*C-l*v)*L,e[13]=(t*C-i*T+n*v)*L,e[14]=(x*b-p*S-g*y)*L,e[15]=(h*S-u*b+d*y)*L,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,g=a*u,m=o*u,y=l*c,b=l*h,_=l*u,S=i.x,w=i.y,A=i.z;return n[0]=(1-(x+m))*S,n[1]=(f+_)*S,n[2]=(p-b)*S,n[3]=0,n[4]=(f-_)*w,n[5]=(1-(d+m))*w,n[6]=(g+y)*w,n[7]=0,n[8]=(p+b)*A,n[9]=(g-y)*A,n[10]=(1-(d+x))*A,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinant();if(r===0)return i.set(1,1,1),t.identity(),this;let a=fr.set(n[0],n[1],n[2]).length(),o=fr.set(n[4],n[5],n[6]).length(),l=fr.set(n[8],n[9],n[10]).length();r<0&&(a=-a),qi.copy(this);let c=1/a,h=1/o,u=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=u,qi.elements[9]*=u,qi.elements[10]*=u,t.setFromRotationMatrix(qi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,r,a,o=ji,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-n),d=(t+e)/(t-e),f=(i+n)/(i-n),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ji)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Rr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=ji,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),f=-(i+n)/(i-n),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ji)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Rr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},fr=new I,qi=new fe,Cg=new I(0,0,0),Ig=new I(1,1,1),es=new I,Eo=new I,Ci=new I,Xd=new fe,$d=new ki,en=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $d.setFromEuler(this),this.setFromQuaternion($d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pg=0,qd=new I,pr=new ki,Cn=new fe,Ao=new I,pa=new I,kg=new I,Lg=new ki,Kd=new I(1,0,0),Yd=new I(0,1,0),Zd=new I(0,0,1),jd={type:"added"},Ng={type:"removed"},mr={type:"childadded",child:null},rh={type:"childremoved",child:null},bt=class s extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new en,i=new ki,n=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new fe},normalMatrix:{value:new Xe}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Kd,e)}rotateY(e){return this.rotateOnAxis(Yd,e)}rotateZ(e){return this.rotateOnAxis(Zd,e)}translateOnAxis(e,t){return qd.copy(e).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kd,e)}translateY(e){return this.translateOnAxis(Yd,e)}translateZ(e){return this.translateOnAxis(Zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ao.copy(e):Ao.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(pa,Ao,this.up):Cn.lookAt(Ao,pa,this.up),this.quaternion.setFromRotationMatrix(Cn),n&&(Cn.extractRotation(n.matrixWorld),pr.setFromRotationMatrix(Cn),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jd),mr.child=e,this.dispatchEvent(mr),mr.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ng),rh.child=e,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jd),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,e,kg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,Lg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),this.static!==!1&&(n.static=this.static),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};bt.DEFAULT_UP=new I(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ct=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dg={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dg)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function ah(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var we=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Qe.workingColorSpace){if(e=eu(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ah(a,r,e+1/3),this.g=ah(a,r,e),this.b=ah(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,n),this}setStyle(e,t=pt){function i(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let i=lp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return Qe.workingToColorSpace(hi.copy(this),e),Math.round(it(hi.r*255,0,255))*65536+Math.round(it(hi.g*255,0,255))*256+Math.round(it(hi.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(hi.copy(this),t);let i=hi.r,n=hi.g,r=hi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=pt){Qe.workingToColorSpace(hi.copy(this),e);let t=hi.r,i=hi.g,n=hi.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(Ro);let i=Ma(ts.h,Ro.h,t),n=Ma(ts.s,Ro.s,t),r=Ma(ts.l,Ro.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new we;we.NAMES=lp;var Aa=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new we(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ra=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ki=new I,In=new I,oh=new I,Pn=new I,gr=new I,xr=new I,Jd=new I,lh=new I,ch=new I,hh=new I,uh=new Tt,dh=new Tt,fh=new Tt,as=class s{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Ki.subVectors(e,t),n.cross(Ki);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Ki.subVectors(n,t),In.subVectors(i,t),oh.subVectors(e,t);let a=Ki.dot(Ki),o=Ki.dot(In),l=Ki.dot(oh),c=In.dot(In),h=In.dot(oh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(a,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return uh.setScalar(0),dh.setScalar(0),fh.setScalar(0),uh.fromBufferAttribute(e,t),dh.fromBufferAttribute(e,i),fh.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(uh,r.x),a.addScaledVector(dh,r.y),a.addScaledVector(fh,r.z),a}static isFrontFacing(e,t,i,n){return Ki.subVectors(i,t),In.subVectors(e,t),Ki.cross(In).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ki.subVectors(this.c,this.b),In.subVectors(this.a,this.b),Ki.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;gr.subVectors(n,i),xr.subVectors(r,i),lh.subVectors(e,i);let l=gr.dot(lh),c=xr.dot(lh);if(l<=0&&c<=0)return t.copy(i);ch.subVectors(e,n);let h=gr.dot(ch),u=xr.dot(ch);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(gr,a);hh.subVectors(e,r);let f=gr.dot(hh),p=xr.dot(hh);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(xr,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Jd.subVectors(r,n),o=(u-h)/(u-h+(f-p)),t.copy(n).addScaledVector(Jd,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(i).addScaledVector(gr,a).addScaledVector(xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Li=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yi):Yi.fromBufferAttribute(r,a),Yi.applyMatrix4(e.matrixWorld),this.expandByPoint(Yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Co.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Co.copy(i.boundingBox)),Co.applyMatrix4(e.matrixWorld),this.union(Co)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yi),Yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),Io.subVectors(this.max,ma),yr.subVectors(e.a,ma),_r.subVectors(e.b,ma),br.subVectors(e.c,ma),is.subVectors(_r,yr),ns.subVectors(br,_r),Es.subVectors(yr,br);let t=[0,-is.z,is.y,0,-ns.z,ns.y,0,-Es.z,Es.y,is.z,0,-is.x,ns.z,0,-ns.x,Es.z,0,-Es.x,-is.y,is.x,0,-ns.y,ns.x,0,-Es.y,Es.x,0];return!ph(t,yr,_r,br,Io)||(t=[1,0,0,0,1,0,0,0,1],!ph(t,yr,_r,br,Io))?!1:(Po.crossVectors(is,ns),t=[Po.x,Po.y,Po.z],ph(t,yr,_r,br,Io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},kn=[new I,new I,new I,new I,new I,new I,new I,new I],Yi=new I,Co=new Li,yr=new I,_r=new I,br=new I,is=new I,ns=new I,Es=new I,ma=new I,Io=new I,Po=new I,As=new I;function ph(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){As.fromArray(s,r);let o=n.x*Math.abs(As.x)+n.y*Math.abs(As.y)+n.z*Math.abs(As.z),l=e.dot(As),c=t.dot(As),h=i.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $t=new I,ko=new Se,Bg=0,Bt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ll,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ko.fromBufferAttribute(this,t),ko.applyMatrix3(e),this.setXY(t,ko.x,ko.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Zi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),n=ft(n,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ll&&(e.usage=this.usage),e}};var Ca=class extends Bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ia=class extends Bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var at=class extends Bt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Og=new Li,ga=new I,mh=new I,Si=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Og.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);let t=ga.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(ga,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(mh)),this.expandByPoint(ga.copy(e.center).sub(mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fg=0,Hi=new fe,gh=new bt,vr=new I,Ii=new Li,xa=new Li,ti=new I,Ct=class s extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lg(e)?Ia:Ca)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hi.makeRotationFromQuaternion(e),this.applyMatrix4(Hi),this}rotateX(e){return Hi.makeRotationX(e),this.applyMatrix4(Hi),this}rotateY(e){return Hi.makeRotationY(e),this.applyMatrix4(Hi),this}rotateZ(e){return Hi.makeRotationZ(e),this.applyMatrix4(Hi),this}translate(e,t,i){return Hi.makeTranslation(e,t,i),this.applyMatrix4(Hi),this}scale(e,t,i){return Hi.makeScale(e,t,i),this.applyMatrix4(Hi),this}lookAt(e){return gh.lookAt(e),gh.updateMatrix(),this.applyMatrix4(gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(ti.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(ti),ti.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(ti)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(ti.addVectors(Ii.min,xa.min),Ii.expandByPoint(ti),ti.addVectors(Ii.max,xa.max),Ii.expandByPoint(ti)):(Ii.expandByPoint(xa.min),Ii.expandByPoint(xa.max))}Ii.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)ti.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(ti));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ti.fromBufferAttribute(o,c),l&&(vr.fromBufferAttribute(e,c),ti.add(vr)),n=Math.max(n,i.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let v=0;v<i.count;v++)o[v]=new I,l[v]=new I;let c=new I,h=new I,u=new I,d=new Se,f=new Se,p=new Se,x=new I,g=new I;function m(v,T,z){c.fromBufferAttribute(i,v),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,z),d.fromBufferAttribute(r,v),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,z),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(C),o[v].add(x),o[T].add(x),o[z].add(x),l[v].add(g),l[T].add(g),l[z].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let v=0,T=y.length;v<T;++v){let z=y[v],C=z.start,B=z.count;for(let H=C,k=C+B;H<k;H+=3)m(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let b=new I,_=new I,S=new I,w=new I;function A(v){S.fromBufferAttribute(n,v),w.copy(S);let T=o[v];b.copy(T),b.sub(S.multiplyScalar(S.dot(T))).normalize(),_.crossVectors(w,T);let C=_.dot(l[v])<0?-1:1;a.setXYZW(v,b.x,b.y,b.z,C)}for(let v=0,T=y.length;v<T;++v){let z=y[v],C=z.start,B=z.count;for(let H=C,k=C+B;H<k;H+=3)A(e.getX(H+0)),A(e.getX(H+1)),A(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);n.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ti.fromBufferAttribute(e,t),ti.normalize(),e.setXYZ(t,ti.x,ti.y,ti.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Bt(d,h,u)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ll,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xi=new I,Dr=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix4(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyNormalMatrix(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.transformDirection(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Zi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),n=ft(n,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ug=0,wi=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Ps,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=el,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qo&&(i.blendSrc=this.blendSrc),this.blendDst!==el&&(i.blendDst=this.blendDst),this.blendEquation!==os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ln=new I,xh=new I,Lo=new I,ss=new I,yh=new I,No=new I,_h=new I,ls=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ln.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ln.copy(this.origin).addScaledVector(this.direction,t),Ln.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){xh.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(xh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Lo),o=ss.dot(this.direction),l=-ss.dot(Lo),c=ss.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(xh).addScaledVector(Lo,d),f}intersectSphere(e,t){Ln.subVectors(e.center,this.origin);let i=Ln.dot(this.direction),n=Ln.dot(Ln)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ln)!==null}intersectTriangle(e,t,i,n,r){yh.subVectors(t,e),No.subVectors(i,e),_h.crossVectors(yh,No);let a=this.direction.dot(_h),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ss.subVectors(this.origin,e);let l=o*this.direction.dot(No.crossVectors(ss,No));if(l<0)return null;let c=o*this.direction.dot(yh.cross(ss));if(c<0||l+c>a)return null;let h=-o*ss.dot(_h);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class extends wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qd=new fe,Rs=new ls,Do=new Si,ef=new I,Bo=new I,Oo=new I,Fo=new I,bh=new I,Uo=new I,tf=new I,Ho=new I,Z=class extends bt{constructor(e=new Ct,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){Uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(bh.fromBufferAttribute(u,e),a?Uo.addScaledVector(bh,h):Uo.addScaledVector(bh.sub(t),h))}t.add(Uo)}return t}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(r),Rs.copy(e.ray).recast(e.near),!(Do.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Do,ef)===null||Rs.origin.distanceToSquared(ef)>(e.far-e.near)**2))&&(Qd.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(Qd),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,S=b;_<S;_+=3){let w=o.getX(_),A=o.getX(_+1),v=o.getX(_+2);n=zo(this,m,e,i,c,h,u,w,A,v),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=o.getX(g),b=o.getX(g+1),_=o.getX(g+2);n=zo(this,a,e,i,c,h,u,y,b,_),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,S=b;_<S;_+=3){let w=_,A=_+1,v=_+2;n=zo(this,m,e,i,c,h,u,w,A,v),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=g,b=g+1,_=g+2;n=zo(this,a,e,i,c,h,u,y,b,_),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}};function Hg(s,e,t,i,n,r,a,o){let l;if(e.side===yi?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===Qi,o),l===null)return null;Ho.copy(o),Ho.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ho);return c<t.near||c>t.far?null:{distance:c,point:Ho.clone(),object:s}}function zo(s,e,t,i,n,r,a,o,l,c){s.getVertexPosition(o,Bo),s.getVertexPosition(l,Oo),s.getVertexPosition(c,Fo);let h=Hg(s,e,t,i,Bo,Oo,Fo,tf);if(h){let u=new I;as.getBarycoord(tf,Bo,Oo,Fo,u),n&&(h.uv=as.getInterpolatedAttribute(n,o,l,c,u,new Se)),r&&(h.uv1=as.getInterpolatedAttribute(r,o,l,c,u,new Se)),a&&(h.normal=as.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};as.getNormal(Bo,Oo,Fo,d.normal),h.face=d,h.barycoord=u}return h}var nf=new I,sf=new Tt,rf=new Tt,zg=new I,af=new fe,Go=new I,vh=new Si,of=new fe,Mh=new ls,Pa=class extends Z{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new fe,this.bindMatrixInverse=new fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Li),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Go),this.boundingBox.expandByPoint(Go)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Si),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Go),this.boundingSphere.expandByPoint(Go)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vh.copy(this.boundingSphere),vh.applyMatrix4(n),e.ray.intersectsSphere(vh)!==!1&&(of.copy(n).invert(),Mh.copy(e.ray).applyMatrix4(of),!(this.boundingBox!==null&&Mh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tt,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;sf.fromBufferAttribute(n.attributes.skinIndex,e),rf.fromBufferAttribute(n.attributes.skinWeight,e),nf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=rf.getComponent(r);if(a!==0){let o=sf.getComponent(r);af.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(zg.copy(nf).applyMatrix4(af),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Br=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Or=class extends Kt{constructor(e=null,t=1,i=1,n,r,a,o,l,c=zt,h=zt,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lf=new fe,Gg=new fe,ka=class s{constructor(e=[],t=[]){this.uuid=Ji(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new fe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Gg;lf.multiplyMatrices(o,t[r]),lf.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Or(t,e,e,Bi,Di);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ne("Skeleton: No bone found with UUID:",r),a=new Br),this.bones.push(a),this.boneInverses.push(new fe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,r=t.length;n<r;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},cs=class extends Bt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new fe,cf=new fe,Vo=[],hf=new Li,Vg=new fe,ya=new Z,_a=new Si,hs=class extends Z{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(i*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Vg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mr),hf.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(hf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Mr),_a.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(_a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),e.ray.intersectsSphere(_a)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Mr),cf.multiplyMatrices(i,Mr),ya.matrixWorld=cf,ya.raycast(e,Vo);for(let a=0,o=Vo.length;a<o;a++){let l=Vo[a];l.instanceId=r,l.object=this,t.push(l)}Vo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Or(new Float32Array(n*this.count),n,this.count,Ll,Di));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sh=new I,Wg=new I,Xg=new Xe,zi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Sh.subVectors(i,t).cross(Wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Sh),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Xg.getNormalMatrix(e),n=this.coplanarPoint(Sh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new Si,$g=new Se(.5,.5),Wo=new I,Fr=class{constructor(e=new zi,t=new zi,i=new zi,n=new zi,r=new zi,a=new zi){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ji,i=!1){let n=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],b=r[13],_=r[14],S=r[15];if(n[0].setComponents(c-a,f-h,m-p,S-y).normalize(),n[1].setComponents(c+a,f+h,m+p,S+y).normalize(),n[2].setComponents(c+o,f+u,m+x,S+b).normalize(),n[3].setComponents(c-o,f-u,m-x,S-b).normalize(),i)n[4].setComponents(l,d,g,_).normalize(),n[5].setComponents(c-l,f-d,m-g,S-_).normalize();else if(n[4].setComponents(c-l,f-d,m-g,S-_).normalize(),t===ji)n[5].setComponents(c+l,f+d,m+g,S+_).normalize();else if(t===Rr)n[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=$g.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Wo.x=n.normal.x>0?e.max.x:e.min.x,Wo.y=n.normal.y>0?e.max.y:e.min.y,Wo.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var us=class extends wi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},dl=new I,fl=new I,uf=new fe,ba=new ls,Xo=new Si,wh=new I,df=new I,Bs=class extends bt{constructor(e=new Ct,t=new us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)dl.fromBufferAttribute(t,n-1),fl.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=dl.distanceTo(fl);e.setAttribute("lineDistance",new at(i,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(n),Xo.radius+=r,e.ray.intersectsSphere(Xo)===!1)return;uf.copy(n).invert(),ba.copy(e.ray).applyMatrix4(uf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),y=h.getX(x+1),b=$o(this,e,ba,l,m,y,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=$o(this,e,ba,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=$o(this,e,ba,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=$o(this,e,ba,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $o(s,e,t,i,n,r,a){let o=s.geometry.attributes.position;if(dl.fromBufferAttribute(o,n),fl.fromBufferAttribute(o,r),t.distanceSqToSegment(dl,fl,wh,df)>i)return;wh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(wh);if(!(c<e.near||c>e.far))return{distance:c,point:df.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var ff=new I,pf=new I,Os=class extends Bs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)ff.fromBufferAttribute(t,n),pf.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+ff.distanceTo(pf);e.setAttribute("lineDistance",new at(i,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},La=class extends Bs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ur=class extends wi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mf=new fe,Lh=new ls,qo=new Si,Ko=new I,Na=class extends bt{constructor(e=new Ct,t=new Ur){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(n),qo.radius+=r,e.ray.intersectsSphere(qo)===!1)return;mf.copy(n).invert(),Lh.copy(e.ray).applyMatrix4(mf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);Ko.fromBufferAttribute(u,g),gf(Ko,g,l,n,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Ko.fromBufferAttribute(u,p),gf(Ko,p,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gf(s,e,t,i,n,r,a){let o=Lh.distanceSqToPoint(s);if(o<t){let l=new I;Lh.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Da=class extends Kt{constructor(e=[],t=fs,i,n,r,a,o,l,c,h){super(e,t,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tn=class extends Kt{constructor(e,t,i,n,r,a,o,l,c){super(e,t,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ds=class extends Kt{constructor(e,t,i=rn,n,r,a,o=zt,l=zt,c,h=pn,u=1){if(h!==pn&&h!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},pl=class extends ds{constructor(e,t=rn,i=fs,n,r,a=zt,o=zt,l,c=pn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ba=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_e=class s extends Ct{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,n,a,2),p("x","z","y",1,-1,e,i,-t,n,a,3),p("x","y","z",1,-1,e,t,i,n,r,4),p("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function p(x,g,m,y,b,_,S,w,A,v,T){let z=_/A,C=S/v,B=_/2,H=S/2,k=w/2,L=A+1,O=v+1,F=0,N=0,V=new I;for(let J=0;J<O;J++){let ae=J*C-H;for(let ne=0;ne<L;ne++){let ie=ne*z-B;V[x]=ie*y,V[g]=ae*b,V[m]=k,c.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[m]=w>0?1:-1,h.push(V.x,V.y,V.z),u.push(ne/A),u.push(1-J/v),F+=1}}for(let J=0;J<v;J++)for(let ae=0;ae<A;ae++){let ne=d+ae+L*J,ie=d+ae+L*(J+1),$e=d+(ae+1)+L*(J+1),Ke=d+(ae+1)+L*J;l.push(ne,ie,Ke),l.push(ie,$e,Ke),N+=6}o.addGroup(f,N,T),f+=N,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var st=class s extends Ct{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],g=i/2,m=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function y(){let _=new I,S=new I,w=0,A=(t-e)/i;for(let v=0;v<=r;v++){let T=[],z=v/r,C=z*(t-e)+e;for(let B=0;B<=n;B++){let H=B/n,k=H*l+o,L=Math.sin(k),O=Math.cos(k);S.x=C*L,S.y=-z*i+g,S.z=C*O,u.push(S.x,S.y,S.z),_.set(L,A,O).normalize(),d.push(_.x,_.y,_.z),f.push(H,1-z),T.push(p++)}x.push(T)}for(let v=0;v<n;v++)for(let T=0;T<r;T++){let z=x[T][v],C=x[T+1][v],B=x[T+1][v+1],H=x[T][v+1];(e>0||T!==0)&&(h.push(z,C,H),w+=3),(t>0||T!==r-1)&&(h.push(C,B,H),w+=3)}c.addGroup(m,w,0),m+=w}function b(_){let S=p,w=new Se,A=new I,v=0,T=_===!0?e:t,z=_===!0?1:-1;for(let B=1;B<=n;B++)u.push(0,g*z,0),d.push(0,z,0),f.push(.5,.5),p++;let C=p;for(let B=0;B<=n;B++){let k=B/n*l+o,L=Math.cos(k),O=Math.sin(k);A.x=T*O,A.y=g*z,A.z=T*L,u.push(A.x,A.y,A.z),d.push(0,z,0),w.x=L*.5+.5,w.y=O*.5*z+.5,f.push(w.x,w.y),p++}for(let B=0;B<n;B++){let H=S+B,k=C+B;_===!0?h.push(k,k+1,H):h.push(k+1,k,H),v+=3}c.addGroup(m,v,_===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ml=class s extends Ct{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new I,_=new I,S=new I;for(let w=0;w<t.length;w+=3)f(t[w+0],b),f(t[w+1],_),f(t[w+2],S),l(b,_,S,y)}function l(y,b,_,S){let w=S+1,A=[];for(let v=0;v<=w;v++){A[v]=[];let T=y.clone().lerp(_,v/w),z=b.clone().lerp(_,v/w),C=w-v;for(let B=0;B<=C;B++)B===0&&v===w?A[v][B]=T:A[v][B]=T.clone().lerp(z,B/C)}for(let v=0;v<w;v++)for(let T=0;T<2*(w-v)-1;T++){let z=Math.floor(T/2);T%2===0?(d(A[v][z+1]),d(A[v+1][z]),d(A[v][z])):(d(A[v][z+1]),d(A[v+1][z+1]),d(A[v+1][z]))}}function c(y){let b=new I;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let y=new I;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=g(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;a.push(_,1-S)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let b=a[y+0],_=a[y+2],S=a[y+4],w=Math.max(b,_,S),A=Math.min(b,_,S);w>.9&&A<.1&&(b<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,b){let _=y*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function p(){let y=new I,b=new I,_=new I,S=new I,w=new Se,A=new Se,v=new Se;for(let T=0,z=0;T<r.length;T+=9,z+=6){y.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),w.set(a[z+0],a[z+1]),A.set(a[z+2],a[z+3]),v.set(a[z+4],a[z+5]),S.copy(y).add(b).add(_).divideScalar(3);let C=g(S);x(w,z+0,y,C),x(A,z+2,b,C),x(v,z+4,_,C)}}function x(y,b,_,S){S<0&&y.x===1&&(a[b]=y.x-1),_.x===0&&_.z===0&&(a[b]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var Oa=class s extends ml{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Ni=class s extends Ct{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*d-a;for(let b=0;b<c;b++){let _=b*u-r;p.push(_,-y,0),x.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let b=y+c*m,_=y+c*(m+1),S=y+1+c*(m+1),w=y+1+c*m;f.push(b,_,w),f.push(_,S,w)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Fa=class s extends Ct{constructor(e=.5,t=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/n,f=new I,p=new Se;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){let m=r+g/i*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<n;x++){let g=x*(i+1);for(let m=0;m<i;m++){let y=m+g,b=y,_=y+i+1,S=y+i+2,w=y+1;o.push(b,_,w),o.push(_,S,w)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var On=class s extends Ct{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],b=m/i,_=0;m===0&&a===0?_=.5/t:m===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let w=S/t;u.x=-e*Math.cos(n+w*r)*Math.sin(a+b*o),u.y=e*Math.cos(a+b*o),u.z=e*Math.sin(n+w*r)*Math.sin(a+b*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(w+_,1-b),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let b=h[m][y+1],_=h[m][y],S=h[m+1][y],w=h[m+1][y+1];(m!==0||a>0)&&f.push(b,_,w),(m!==i-1||l<Math.PI)&&f.push(_,S,w)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fs=class s extends Ct{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new I,f=new I,p=new I;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=n;m++){let y=m/n*r;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=n;g++){let m=(n+1)*x+g-1,y=(n+1)*(x-1)+g-1,b=(n+1)*(x-1)+g,_=(n+1)*x+g;l.push(m,y,_),l.push(y,b,_)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};function Ys(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function fi(s){let e={};for(let t=0;t<s.length;t++){let i=Ys(s[t]);for(let n in i)e[n]=i[n]}return e}function qg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function iu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Vn={clone:Ys,merge:fi},Kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kg,this.fragmentShader=Yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=qg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Hr=class extends Vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ce=class extends wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jh,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ui=class extends ce{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var gl=class extends wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xl=class extends wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Zg(s){function e(n,r){return s[n]-s[r]}let t=s.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function xf(s,e,t){let i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)n[a++]=s[o+l]}return n}function cp(s,e,t,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=s[n++];while(r!==void 0)}var mn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends mn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ih:r=e,o=2*t-i;break;case Ph:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:a=e,l=2*i-t;break;case Ph:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(n-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-f)*g+(1.5+f)*x+.5*p,_=f*g-f*x;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+y*a[c+S]+b*a[l+S]+_*a[u+S];return r}},_l=class extends mn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},bl=class extends mn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},vl=class extends mn{interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,d=h.outTangents;if(!u||!d){let x=(i-t)/(n-t),g=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*x;return r}let f=o*2,p=e-1;for(let x=0;x!==o;++x){let g=a[c+x],m=a[l+x],y=p*f+x*2,b=d[y],_=d[y+1],S=e*f+x*2,w=u[S],A=u[S+1],v=(i-t)/(n-t),T,z,C,B,H;for(let k=0;k<8;k++){T=v*v,z=T*v,C=1-v,B=C*C,H=B*C;let O=H*t+3*B*v*b+3*C*T*w+z*n-i;if(Math.abs(O)<1e-10)break;let F=3*B*(b-t)+6*C*v*(w-b)+3*T*(n-w);if(Math.abs(F)<1e-10)break;v=v-O/F,v=Math.max(0,Math.min(1,v))}r[x]=H*g+3*B*v*_+3*C*T*A+z*m}return r}},Ti=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yo(t,this.TimeBufferType),this.values=Yo(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Yo(e.times,Array),values:Yo(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ns:t=this.InterpolantFactoryMethodLinear;break;case Jo:t=this.InterpolantFactoryMethodSmooth;break;case Rh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ne("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ns;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Oe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&cg(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Jo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=Ns;var Fn=class extends Ti{constructor(e,t,i){super(e,t,i)}};Fn.prototype.ValueTypeName="bool";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=Ls;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Ti{constructor(e,t,i,n){super(e,t,i,n)}};Ua.prototype.ValueTypeName="color";var gn=class extends Ti{constructor(e,t,i,n){super(e,t,i,n)}};gn.prototype.ValueTypeName="number";var Ml=class extends mn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)ki.slerpFlat(r,0,a,c-o,a,c,l);return r}},xn=class extends Ti{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};xn.prototype.ValueTypeName="quaternion";xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Un=class extends Ti{constructor(e,t,i){super(e,t,i)}};Un.prototype.ValueTypeName="string";Un.prototype.ValueBufferType=Array;Un.prototype.DefaultInterpolation=Ls;Un.prototype.InterpolantFactoryMethodLinear=void 0;Un.prototype.InterpolantFactoryMethodSmooth=void 0;var yn=class extends Ti{constructor(e,t,i,n){super(e,t,i,n)}};yn.prototype.ValueTypeName="vector";var Ha=class{constructor(e="",t=-1,i=[],n=Yf){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=Ji(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Jg(i[a]).scale(n));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(Ti.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Zg(l);l=xf(l,1,h),c=xf(c,1,h),!n&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new gn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=n[u];d||(n[u]=d=[]),d.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}static parseAnimation(e,t){if(Ne("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Oe("AnimationClip: No animation in JSONLoader data."),null;let i=function(u,d,f,p,x){if(f.length!==0){let g=[],m=[];cp(f,g,m,p),g.length!==0&&x.push(new u(d,g,m))}},n=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let x=0;x<d[p].morphTargets.length;x++)f[d[p].morphTargets[x]]=-1;for(let x in f){let g=[],m=[];for(let y=0;y!==d[p].morphTargets.length;++y){let b=d[p];g.push(b.time),m.push(b.morphTarget===x?1:0)}n.push(new gn(".morphTargetInfluence["+x+"]",g,m))}l=f.length*a}else{let f=".bones["+t[u].name+"]";i(yn,f+".position",d,"pos",n),i(xn,f+".quaternion",d,"rot",n),i(yn,f+".scale",d,"scl",n)}}return n.length===0?null:new this(r,l,n,o)}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function jg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gn;case"vector":case"vector2":case"vector3":case"vector4":return yn;case"color":return Ua;case"quaternion":return xn;case"bool":case"boolean":return Fn;case"string":return Un}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Jg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=jg(s.type);if(s.times===void 0){let t=[],i=[];cp(s.keys,t,i,"value"),s.times=t,s.values=i}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var fn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(yf(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!yf(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function yf(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Sl=class{constructor(e,t,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hp=new Sl,_n=class{constructor(e){this.manager=e!==void 0?e:hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};_n.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nn={},Nh=class extends Error{constructor(e,t){super(e),this.response=t}},zr=class extends _n{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=fn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Nn[e]!==void 0){Nn[e].push({onLoad:t,onProgress:i,onError:n});return}Nn[e]=[],Nn[e].push({onLoad:t,onProgress:i,onError:n});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Nn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){y();function y(){u.read().then(({done:b,value:_})=>{if(b)m.close();else{x+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let w=0,A=h.length;w<A;w++){let v=h[w];v.onProgress&&v.onProgress(S)}m.enqueue(_),y()}},b=>{m.error(b)})}}});return new Response(g)}else throw new Nh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{fn.add(`file:${e}`,c);let h=Nn[e];delete Nn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Nn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Nn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Sr=new WeakMap,wl=class extends _n{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=fn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Sr.get(a);u===void 0&&(u=[],Sr.set(a,u)),u.push({onLoad:t,onError:n})}return a}let o=Cr("img");function l(){h(),t&&t(this);let u=Sr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Sr.delete(this),r.manager.itemEnd(e)}function c(u){h(),n&&n(u),fn.remove(`image:${e}`);let d=Sr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),fn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Us=class extends _n{constructor(e){super(e)}load(e,t,i,n){let r=new Kt,a=new wl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,n),r}},Hs=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},zs=class extends Hs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Th=new fe,_f=new I,bf=new I,za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;_f.setFromMatrixPosition(e.matrixWorld),t.position.copy(_f),bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bf),t.updateMatrixWorld(),Th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Th,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Rr||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zo=new I,jo=new ki,dn=new I,Ga=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zo,jo,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,jo,dn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Zo,jo,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,jo,dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new I,vf=new Se,Mf=new Se,Dt=class extends Ga{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,vf,Mf),t.subVectors(Mf,vf)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(va*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dh=class extends za{constructor(){super(new Dt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ds*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||n!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=n,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Va=class extends Hs{constructor(e,t,i=0,n=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Dh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Bh=class extends za{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0}},Hn=class extends Hs{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bn=class extends Ga{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oh=class extends za{constructor(){super(new bn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends Hs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Oh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var zn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Eh=new WeakMap,Wa=class extends _n{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=fn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(Eh.has(a)===!0)n&&n(Eh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return fn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){n&&n(c),Eh.set(l,c),fn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});fn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var wr=-90,Tr=1,Tl=class extends bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Dt(wr,Tr,e,t);n.layers=this.layers,this.add(n);let r=new Dt(wr,Tr,e,t);r.layers=this.layers,this.add(r);let a=new Dt(wr,Tr,e,t);a.layers=this.layers,this.add(a);let o=new Dt(wr,Tr,e,t);o.layers=this.layers,this.add(o);let l=new Dt(wr,Tr,e,t);l.layers=this.layers,this.add(l);let c=new Dt(wr,Tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ji)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},El=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Vs=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Qg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Qg(){this._document.hidden===!1&&this.reset()}var nu="\\[\\]\\.:\\/",e0=new RegExp("["+nu+"]","g"),su="[^"+nu+"]",t0="[^"+nu.replace("\\.","")+"]",i0=/((?:WC+[\/:])*)/.source.replace("WC",su),n0=/(WCOD+)?/.source.replace("WCOD",t0),s0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),r0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),a0=new RegExp("^"+i0+n0+s0+r0+"$"),o0=["material","materials","bones","map"],Fh=class{constructor(e,t,i){let n=i||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_t=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e0,"")}static parseTrackName(e){let t=a0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);o0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Fh;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e1=new Float32Array(1);var Sf=new fe,Xa=class{constructor(e,t,i=0,n=1/0){this.ray=new ls(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Oe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sf),this}intersectObject(e,t=!0,i=[]){return Uh(e,this,i,t),i.sort(wf),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)Uh(e[n],this,i,t);return i.sort(wf),i}};function wf(s,e){return s.distance-e.distance}function Uh(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Uh(r[a],e,t,!0)}}function ru(s,e,t,i){let n=l0(i);switch(t){case Yh:return s*e;case Ll:return s*e/n.components*n.byteLength;case Nl:return s*e/n.components*n.byteLength;case Ks:return s*e*2/n.components*n.byteLength;case Dl:return s*e*2/n.components*n.byteLength;case Zh:return s*e*3/n.components*n.byteLength;case Bi:return s*e*4/n.components*n.byteLength;case Bl:return s*e*4/n.components*n.byteLength;case eo:case to:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case io:case no:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fl:case Hl:return Math.max(s,16)*Math.max(e,8)/4;case Ol:case Ul:return Math.max(s,8)*Math.max(e,8)/2;case zl:case Gl:case Wl:case Xl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Vl:case $l:case ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case jl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ec:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case tc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ic:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case nc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case sc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case rc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ac:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case lc:case cc:case hc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case uc:case dc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case fc:case pc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l0(s){switch(s){case Ei:case Xh:return{byteLength:1,components:1};case Wr:case $h:case di:return{byteLength:2,components:1};case Pl:case kl:return{byteLength:2,components:4};case rn:case Il:case Di:return{byteLength:4,components:1};case qh:case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Lp(){let s=null,e=!1,t=null,i=null;function n(r,a){t(r,a),i=s.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function h0(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var u0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d0=`#ifdef USE_ALPHAHASH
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
#endif`,f0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x0=`#ifdef USE_AOMAP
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
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w0=`#ifdef USE_IRIDESCENCE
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
#endif`,T0=`#ifdef USE_BUMPMAP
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,N0=`#define PI 3.141592653589793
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
} // validated`,D0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",G0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V0=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J0=`#ifdef USE_GRADIENTMAP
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
}`,Q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ix=`uniform bool receiveShadow;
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
#endif`,nx=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ax=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lx=`PhysicalMaterial material;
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
#endif`,cx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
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
}`,hx=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,ux=`#if defined( RE_IndirectDiffuse )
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
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bx=`#if defined( USE_POINTS_UV )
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
#endif`,vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ex=`#ifdef USE_MORPHTARGETS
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
#endif`,Ax=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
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
#endif`,Lx=`#ifdef USE_NORMALMAP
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
#endif`,Nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$x=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yx=`float getShadowMask() {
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
}`,Zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jx=`#ifdef USE_SKINNING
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
#endif`,Jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qx=`#ifdef USE_SKINNING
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
#endif`,ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ty=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ny=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sy=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ry=`#ifdef USE_TRANSMISSION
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uy=`uniform sampler2D t2D;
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,my=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`#include <common>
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
}`,xy=`#if DEPTH_PACKING == 3200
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
}`,yy=`#define DISTANCE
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
}`,_y=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`uniform float scale;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ey=`#define LAMBERT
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
}`,Ay=`#define LAMBERT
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
}`,Ry=`#define MATCAP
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
}`,Cy=`#define MATCAP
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
}`,Iy=`#define NORMAL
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
}`,Py=`#define NORMAL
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
}`,ky=`#define PHONG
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
}`,Ly=`#define PHONG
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
}`,Ny=`#define STANDARD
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
}`,Dy=`#define STANDARD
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
}`,By=`#define TOON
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
}`,Oy=`#define TOON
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
}`,Fy=`uniform float size;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Hy=`#include <common>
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
}`,zy=`uniform vec3 color;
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
}`,Gy=`uniform float rotation;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:u0,alphahash_pars_fragment:d0,alphamap_fragment:f0,alphamap_pars_fragment:p0,alphatest_fragment:m0,alphatest_pars_fragment:g0,aomap_fragment:x0,aomap_pars_fragment:y0,batching_pars_vertex:_0,batching_vertex:b0,begin_vertex:v0,beginnormal_vertex:M0,bsdfs:S0,iridescence_fragment:w0,bumpmap_pars_fragment:T0,clipping_planes_fragment:E0,clipping_planes_pars_fragment:A0,clipping_planes_pars_vertex:R0,clipping_planes_vertex:C0,color_fragment:I0,color_pars_fragment:P0,color_pars_vertex:k0,color_vertex:L0,common:N0,cube_uv_reflection_fragment:D0,defaultnormal_vertex:B0,displacementmap_pars_vertex:O0,displacementmap_vertex:F0,emissivemap_fragment:U0,emissivemap_pars_fragment:H0,colorspace_fragment:z0,colorspace_pars_fragment:G0,envmap_fragment:V0,envmap_common_pars_fragment:W0,envmap_pars_fragment:X0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:nx,envmap_vertex:q0,fog_vertex:K0,fog_pars_vertex:Y0,fog_fragment:Z0,fog_pars_fragment:j0,gradientmap_pars_fragment:J0,lightmap_pars_fragment:Q0,lights_lambert_fragment:ex,lights_lambert_pars_fragment:tx,lights_pars_begin:ix,lights_toon_fragment:sx,lights_toon_pars_fragment:rx,lights_phong_fragment:ax,lights_phong_pars_fragment:ox,lights_physical_fragment:lx,lights_physical_pars_fragment:cx,lights_fragment_begin:hx,lights_fragment_maps:ux,lights_fragment_end:dx,logdepthbuf_fragment:fx,logdepthbuf_pars_fragment:px,logdepthbuf_pars_vertex:mx,logdepthbuf_vertex:gx,map_fragment:xx,map_pars_fragment:yx,map_particle_fragment:_x,map_particle_pars_fragment:bx,metalnessmap_fragment:vx,metalnessmap_pars_fragment:Mx,morphinstance_vertex:Sx,morphcolor_vertex:wx,morphnormal_vertex:Tx,morphtarget_pars_vertex:Ex,morphtarget_vertex:Ax,normal_fragment_begin:Rx,normal_fragment_maps:Cx,normal_pars_fragment:Ix,normal_pars_vertex:Px,normal_vertex:kx,normalmap_pars_fragment:Lx,clearcoat_normal_fragment_begin:Nx,clearcoat_normal_fragment_maps:Dx,clearcoat_pars_fragment:Bx,iridescence_pars_fragment:Ox,opaque_fragment:Fx,packing:Ux,premultiplied_alpha_fragment:Hx,project_vertex:zx,dithering_fragment:Gx,dithering_pars_fragment:Vx,roughnessmap_fragment:Wx,roughnessmap_pars_fragment:Xx,shadowmap_pars_fragment:$x,shadowmap_pars_vertex:qx,shadowmap_vertex:Kx,shadowmask_pars_fragment:Yx,skinbase_vertex:Zx,skinning_pars_vertex:jx,skinning_vertex:Jx,skinnormal_vertex:Qx,specularmap_fragment:ey,specularmap_pars_fragment:ty,tonemapping_fragment:iy,tonemapping_pars_fragment:ny,transmission_fragment:sy,transmission_pars_fragment:ry,uv_pars_fragment:ay,uv_pars_vertex:oy,uv_vertex:ly,worldpos_vertex:cy,background_vert:hy,background_frag:uy,backgroundCube_vert:dy,backgroundCube_frag:fy,cube_vert:py,cube_frag:my,depth_vert:gy,depth_frag:xy,distance_vert:yy,distance_frag:_y,equirect_vert:by,equirect_frag:vy,linedashed_vert:My,linedashed_frag:Sy,meshbasic_vert:wy,meshbasic_frag:Ty,meshlambert_vert:Ey,meshlambert_frag:Ay,meshmatcap_vert:Ry,meshmatcap_frag:Cy,meshnormal_vert:Iy,meshnormal_frag:Py,meshphong_vert:ky,meshphong_frag:Ly,meshphysical_vert:Ny,meshphysical_frag:Dy,meshtoon_vert:By,meshtoon_frag:Oy,points_vert:Fy,points_frag:Uy,shadow_vert:Hy,shadow_frag:zy,sprite_vert:Gy,sprite_frag:Vy},ge={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Mn={basic:{uniforms:fi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:fi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:fi([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:fi([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:fi([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new we(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:fi([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:fi([ge.points,ge.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:fi([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:fi([ge.common,ge.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:fi([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:fi([ge.sprite,ge.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:fi([ge.common,ge.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:fi([ge.lights,ge.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Mn.physical={uniforms:fi([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var xc={r:0,b:0,g:0},Zs=new en,Wy=new fe;function Xy(s,e,t,i,n,r){let a=new we(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let _=y.backgroundBlurriness>0;b=e.get(b,_)}return b}function p(y){let b=!1,_=f(y);_===null?g(a,o):_&&_.isColor&&(g(_,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,b){let _=f(b);_&&(_.isCubeTexture||_.mapping===Qa)?(c===void 0&&(c=new Z(new _e(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:Ys(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Zs.copy(b.backgroundRotation),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wy.makeRotationFromEuler(Zs)),c.material.toneMapped=Qe.getTransfer(_.colorSpace)!==lt,(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Z(new Ni(2,2),new Vt({name:"BackgroundMaterial",uniforms:Ys(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(_.colorSpace)!==lt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,b){y.getRGB(xc,iu(s)),t.buffers.color.setClear(xc.r,xc.g,xc.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:p,addToRenderList:x,dispose:m}}function $y(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(C,B,H,k,L){let O=!1,F=u(C,k,H,B);r!==F&&(r=F,c(r.object)),O=f(C,k,H,L),O&&p(C,k,H,L),L!==null&&e.update(L,s.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,_(C,B,H,k),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function u(C,B,H,k){let L=k.wireframe===!0,O=i[B.id];O===void 0&&(O={},i[B.id]=O);let F=C.isInstancedMesh===!0?C.id:0,N=O[F];N===void 0&&(N={},O[F]=N);let V=N[H.id];V===void 0&&(V={},N[H.id]=V);let J=V[L];return J===void 0&&(J=d(l()),V[L]=J),J}function d(C){let B=[],H=[],k=[];for(let L=0;L<t;L++)B[L]=0,H[L]=0,k[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:H,attributeDivisors:k,object:C,attributes:{},index:null}}function f(C,B,H,k){let L=r.attributes,O=B.attributes,F=0,N=H.getAttributes();for(let V in N)if(N[V].location>=0){let ae=L[V],ne=O[V];if(ne===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(ne=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(ne=C.instanceColor)),ae===void 0||ae.attribute!==ne||ne&&ae.data!==ne.data)return!0;F++}return r.attributesNum!==F||r.index!==k}function p(C,B,H,k){let L={},O=B.attributes,F=0,N=H.getAttributes();for(let V in N)if(N[V].location>=0){let ae=O[V];ae===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(ae=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(ae=C.instanceColor));let ne={};ne.attribute=ae,ae&&ae.data&&(ne.data=ae.data),L[V]=ne,F++}r.attributes=L,r.attributesNum=F,r.index=k}function x(){let C=r.newAttributes;for(let B=0,H=C.length;B<H;B++)C[B]=0}function g(C){m(C,0)}function m(C,B){let H=r.newAttributes,k=r.enabledAttributes,L=r.attributeDivisors;H[C]=1,k[C]===0&&(s.enableVertexAttribArray(C),k[C]=1),L[C]!==B&&(s.vertexAttribDivisor(C,B),L[C]=B)}function y(){let C=r.newAttributes,B=r.enabledAttributes;for(let H=0,k=B.length;H<k;H++)B[H]!==C[H]&&(s.disableVertexAttribArray(H),B[H]=0)}function b(C,B,H,k,L,O,F){F===!0?s.vertexAttribIPointer(C,B,H,L,O):s.vertexAttribPointer(C,B,H,k,L,O)}function _(C,B,H,k){x();let L=k.attributes,O=H.getAttributes(),F=B.defaultAttributeValues;for(let N in O){let V=O[N];if(V.location>=0){let J=L[N];if(J===void 0&&(N==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),N==="instanceColor"&&C.instanceColor&&(J=C.instanceColor)),J!==void 0){let ae=J.normalized,ne=J.itemSize,ie=e.get(J);if(ie===void 0)continue;let $e=ie.buffer,Ke=ie.type,ee=ie.bytesPerElement,he=Ke===s.INT||Ke===s.UNSIGNED_INT||J.gpuType===Il;if(J.isInterleavedBufferAttribute){let pe=J.data,qe=pe.stride,Fe=J.offset;if(pe.isInstancedInterleavedBuffer){for(let ze=0;ze<V.locationSize;ze++)m(V.location+ze,pe.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let ze=0;ze<V.locationSize;ze++)g(V.location+ze);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let ze=0;ze<V.locationSize;ze++)b(V.location+ze,ne/V.locationSize,Ke,ae,qe*ee,(Fe+ne/V.locationSize*ze)*ee,he)}else{if(J.isInstancedBufferAttribute){for(let pe=0;pe<V.locationSize;pe++)m(V.location+pe,J.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let pe=0;pe<V.locationSize;pe++)g(V.location+pe);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let pe=0;pe<V.locationSize;pe++)b(V.location+pe,ne/V.locationSize,Ke,ae,ne*ee,ne/V.locationSize*pe*ee,he)}}else if(F!==void 0){let ae=F[N];if(ae!==void 0)switch(ae.length){case 2:s.vertexAttrib2fv(V.location,ae);break;case 3:s.vertexAttrib3fv(V.location,ae);break;case 4:s.vertexAttrib4fv(V.location,ae);break;default:s.vertexAttrib1fv(V.location,ae)}}}}y()}function S(){T();for(let C in i){let B=i[C];for(let H in B){let k=B[H];for(let L in k){let O=k[L];for(let F in O)h(O[F].object),delete O[F];delete k[L]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let B=i[C.id];for(let H in B){let k=B[H];for(let L in k){let O=k[L];for(let F in O)h(O[F].object),delete O[F];delete k[L]}}delete i[C.id]}function A(C){for(let B in i){let H=i[B];for(let k in H){let L=H[k];if(L[C.id]===void 0)continue;let O=L[C.id];for(let F in O)h(O[F].object),delete O[F];delete L[C.id]}}}function v(C){for(let B in i){let H=i[B],k=C.isInstancedMesh===!0?C.id:0,L=H[k];if(L!==void 0){for(let O in L){let F=L[O];for(let N in F)h(F[N].object),delete F[N];delete L[O]}delete H[k],Object.keys(H).length===0&&delete i[B]}}}function T(){z(),a=!0,r!==n&&(r=n,c(r.object))}function z(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:T,resetDefaultState:z,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function qy(s,e,t){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];t.update(p,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ky(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(A){return!(A!==Bi&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let v=A===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ei&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Di&&!v)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,maxSamples:S,samples:w}}function Yy(s){let e=this,t=null,i=0,n=!1,r=!1,a=new zi,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,b=y*4,_=m.clippingState||null;l.value=_,_=h(p,d,b,f);for(let S=0;S!==b;++S)_[S]=t[S];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,_=f;b!==x;++b,_+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var ms=4,up=[.125,.215,.35,.446,.526,.582],Js=20,Zy=256,ro=new bn,dp=new we,au=null,ou=0,lu=0,cu=!1,jy=new I,_c=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){let{size:a=256,position:o=jy}=r;au=this._renderer.getRenderTarget(),ou=this._renderer.getActiveCubeFace(),lu=this._renderer.getActiveMipmapLevel(),cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,n,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(au,ou,lu),this._renderer.xr.enabled=cu,e.scissorTest=!1,qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),au=this._renderer.getRenderTarget(),ou=this._renderer.getActiveCubeFace(),lu=this._renderer.getActiveMipmapLevel(),cu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:di,format:Bi,colorSpace:ai,depthBuffer:!1},n=fp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fp(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Jy(r)),this._blurMaterial=e_(r,e,t),this._ggxMaterial=Qy(r,e,t)}return n}_compileMaterial(e){let t=new Z(new Ct,e);this._renderer.compile(t,ro)}_sceneToCubeUV(e,t,i,n,r){let l=new Dt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(dp),u.toneMapping=nn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Z(new _e,new qt({name:"PMREM.Background",side:yi,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,m=!1,y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,m=!0):(g.color.copy(dp),m=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let S=this._cubeSize;qr(n,_*S,b>2?S:0,S,S),u.setRenderTarget(n),m&&u.render(x,l),u.render(e,l)}u.toneMapping=f,u.autoClear=d,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===fs||e.mapping===$s;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=mp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pp());let r=n?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;qr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ro)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodMeshes.length;for(let r=1;r<n;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let n=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=0+c*1.25,f=u*d,{_lodMax:p}=this,x=this._sizeLods[i],g=3*x*(i>p-ms?i-p+ms:0),m=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=p-t,qr(r,g,m,3*x,2*x),n.setRenderTarget(r),n.render(o,ro),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-i,qr(e,g,m,3*x,2*x),n.setRenderTarget(e),n.render(o,ro)}_blur(e,t,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",r),this._halfBlur(a,e,i,i,n,"longitudinal",r)}_halfBlur(e,t,i,n,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Oe("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[n];u.material=c;let d=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Js-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Js;g>Js&&Ne(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Js}`);let m=[],y=0;for(let A=0;A<Js;++A){let v=A/x,T=Math.exp(-v*v/2);m.push(T),A===0?y+=T:A<g&&(y+=2*T)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-i;let _=this._sizeLods[n],S=3*_*(n>b-ms?n-b+ms:0),w=4*(this._cubeSize-_);qr(t,S,w,3*_,2*_),l.setRenderTarget(t),l.render(u,ro)}};function Jy(s){let e=[],t=[],i=[],n=s,r=s-ms+1+up.length;for(let a=0;a<r;a++){let o=Math.pow(2,n);e.push(o);let l=1/o;a>s-ms?l=up[a-s+ms-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*f),b=new Float32Array(g*p*f),_=new Float32Array(m*p*f);for(let w=0;w<f;w++){let A=w%3*2/3-1,v=w>2?0:-1,T=[A,v,0,A+2/3,v,0,A+2/3,v+1,0,A,v,0,A+2/3,v+1,0,A,v+1,0];y.set(T,x*p*w),b.set(d,g*p*w);let z=[w,w,w,w,w,w];_.set(z,m*p*w)}let S=new Ct;S.setAttribute("position",new Bt(y,x)),S.setAttribute("uv",new Bt(b,g)),S.setAttribute("faceIndex",new Bt(_,m)),i.push(new Z(S,null)),n>ms&&n--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function fp(s,e,t){let i=new Yt(s,e,t);return i.texture.mapping=Qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qr(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function Qy(s,e,t){return new Vt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Zy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function e_(s,e,t){let i=new Float32Array(Js),n=new I(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function pp(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function mp(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}var bc=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Da(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new _e(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yi,blending:Vi});r.uniforms.tEquirect.value=t;let a=new Z(n,r),o=t.minFilter;return t.minFilter===sn&&(t.minFilter=Gt),new Tl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}};function t_(s){let e=new WeakMap,t=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Al||f===Rl)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new bc(p.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let f=d.mapping,p=f===Al||f===Rl,x=f===fs||f===$s;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new _c(s)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new _c(s)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Al?d.mapping=fs:f===Rl&&(d.mapping=$s),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function i_(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Ta("WebGLRenderer: "+i+" extension not supported."),n}}}function n_(s,e,t,i){let n={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete n[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(p===void 0)return;if(f!==null){let y=f.array;x=f.version;for(let b=0,_=y.length;b<_;b+=3){let S=y[b+0],w=y[b+1],A=y[b+2];d.push(S,w,w,A,A,S)}}else{let y=p.array;x=p.version;for(let b=0,_=y.length/3-1;b<_;b+=3){let S=b+0,w=b+1,A=b+2;d.push(S,w,w,A,A,S)}}let g=new(p.count>=65535?Ia:Ca)(d,1);g.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function s_(s,e,t){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(i,f,r,d*a),t.update(f,i,1)}function c(d,f,p){p!==0&&(s.drawElementsInstanced(i,f,r,d*a,p),t.update(f,i,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,i,1)}function u(d,f,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,p);let m=0;for(let y=0;y<p;y++)m+=f[y]*x[y];t.update(m,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function r_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function a_(s,e,t){let i=new WeakMap,n=new Tt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let T=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let _=o.attributes.position.count*b,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*S*4*u),A=new Ea(w,_,S,u);A.type=Di,A.needsUpdate=!0;let v=b*4;for(let z=0;z<u;z++){let C=g[z],B=m[z],H=y[z],k=_*S*4*z;for(let L=0;L<C.count;L++){let O=L*v;f===!0&&(n.fromBufferAttribute(C,L),w[k+O+0]=n.x,w[k+O+1]=n.y,w[k+O+2]=n.z,w[k+O+3]=0),p===!0&&(n.fromBufferAttribute(B,L),w[k+O+4]=n.x,w[k+O+5]=n.y,w[k+O+6]=n.z,w[k+O+7]=0),x===!0&&(n.fromBufferAttribute(H,L),w[k+O+8]=n.x,w[k+O+9]=n.y,w[k+O+10]=n.z,w[k+O+11]=H.itemSize===4?n.w:1)}}d={count:u,texture:A,size:new Se(_,S)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function o_(s,e,t,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var l_={[qa]:"LINEAR_TONE_MAPPING",[Ka]:"REINHARD_TONE_MAPPING",[Ya]:"CINEON_TONE_MAPPING",[Xs]:"ACES_FILMIC_TONE_MAPPING",[ja]:"AGX_TONE_MAPPING",[Ja]:"NEUTRAL_TONE_MAPPING",[Za]:"CUSTOM_TONE_MAPPING"};function c_(s,e,t,i,n){let r=new Yt(e,t,{type:s,depthBuffer:i,stencilBuffer:n}),a=new Yt(e,t,{type:di,depthBuffer:!1,stencilBuffer:!1}),o=new Ct;o.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new at([0,2,0,0,2,0],2));let l=new Hr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Z(o,l),h=new bn(-1,1,1,-1,0,1),u=null,d=null,f=!1,p,x=null,g=[],m=!1;this.setSize=function(y,b){r.setSize(y,b),a.setSize(y,b);for(let _=0;_<g.length;_++){let S=g[_];S.setSize&&S.setSize(y,b)}},this.setEffects=function(y){g=y,m=g.length>0&&g[0].isRenderPass===!0;let b=r.width,_=r.height;for(let S=0;S<g.length;S++){let w=g[S];w.setSize&&w.setSize(b,_)}},this.begin=function(y,b){if(f||y.toneMapping===nn&&g.length===0)return!1;if(x=b,b!==null){let _=b.width,S=b.height;(r.width!==_||r.height!==S)&&this.setSize(_,S)}return m===!1&&y.setRenderTarget(r),p=y.toneMapping,y.toneMapping=nn,!0},this.hasRenderPass=function(){return m},this.end=function(y,b){y.toneMapping=p,f=!0;let _=r,S=a;for(let w=0;w<g.length;w++){let A=g[w];if(A.enabled!==!1&&(A.render(y,S,_,b),A.needsSwap!==!1)){let v=_;_=S,S=v}}if(u!==y.outputColorSpace||d!==y.toneMapping){u=y.outputColorSpace,d=y.toneMapping,l.defines={},Qe.getTransfer(u)===lt&&(l.defines.SRGB_TRANSFER="");let w=l_[d];w&&(l.defines[w]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=_.texture,y.setRenderTarget(x),y.render(c,h),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Np=new Kt,du=new ds(1,1),Dp=new Ea,Bp=new ul,Op=new Da,gp=[],xp=[],yp=new Float32Array(16),_p=new Float32Array(9),bp=new Float32Array(4);function Yr(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=gp[n];if(r===void 0&&(r=new Float32Array(n),gp[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Zt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function jt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Mc(s,e){let t=xp[e];t===void 0&&(t=new Int32Array(e),xp[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function h_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function u_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2fv(this.addr,e),jt(t,e)}}function d_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;s.uniform3fv(this.addr,e),jt(t,e)}}function f_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4fv(this.addr,e),jt(t,e)}}function p_(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,i))return;bp.set(i),s.uniformMatrix2fv(this.addr,!1,bp),jt(t,i)}}function m_(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,i))return;_p.set(i),s.uniformMatrix3fv(this.addr,!1,_p),jt(t,i)}}function g_(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,i))return;yp.set(i),s.uniformMatrix4fv(this.addr,!1,yp),jt(t,i)}}function x_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function y_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2iv(this.addr,e),jt(t,e)}}function __(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;s.uniform3iv(this.addr,e),jt(t,e)}}function b_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4iv(this.addr,e),jt(t,e)}}function v_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function M_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2uiv(this.addr,e),jt(t,e)}}function S_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;s.uniform3uiv(this.addr,e),jt(t,e)}}function w_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4uiv(this.addr,e),jt(t,e)}}function T_(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(du.compareFunction=t.isReversedDepthBuffer()?gc:mc,r=du):r=Np,t.setTexture2D(e||r,n)}function E_(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Bp,n)}function A_(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Op,n)}function R_(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Dp,n)}function C_(s){switch(s){case 5126:return h_;case 35664:return u_;case 35665:return d_;case 35666:return f_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return y_;case 35668:case 35672:return __;case 35669:case 35673:return b_;case 5125:return v_;case 36294:return M_;case 36295:return S_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return R_}}function I_(s,e){s.uniform1fv(this.addr,e)}function P_(s,e){let t=Yr(e,this.size,2);s.uniform2fv(this.addr,t)}function k_(s,e){let t=Yr(e,this.size,3);s.uniform3fv(this.addr,t)}function L_(s,e){let t=Yr(e,this.size,4);s.uniform4fv(this.addr,t)}function N_(s,e){let t=Yr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function D_(s,e){let t=Yr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function B_(s,e){let t=Yr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function O_(s,e){s.uniform1iv(this.addr,e)}function F_(s,e){s.uniform2iv(this.addr,e)}function U_(s,e){s.uniform3iv(this.addr,e)}function H_(s,e){s.uniform4iv(this.addr,e)}function z_(s,e){s.uniform1uiv(this.addr,e)}function G_(s,e){s.uniform2uiv(this.addr,e)}function V_(s,e){s.uniform3uiv(this.addr,e)}function W_(s,e){s.uniform4uiv(this.addr,e)}function X_(s,e,t){let i=this.cache,n=e.length,r=Mc(t,n);Zt(i,r)||(s.uniform1iv(this.addr,r),jt(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=du:a=Np;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,r[o])}function $_(s,e,t){let i=this.cache,n=e.length,r=Mc(t,n);Zt(i,r)||(s.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Bp,r[a])}function q_(s,e,t){let i=this.cache,n=e.length,r=Mc(t,n);Zt(i,r)||(s.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Op,r[a])}function K_(s,e,t){let i=this.cache,n=e.length,r=Mc(t,n);Zt(i,r)||(s.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Dp,r[a])}function Y_(s){switch(s){case 5126:return I_;case 35664:return P_;case 35665:return k_;case 35666:return L_;case 35674:return N_;case 35675:return D_;case 35676:return B_;case 5124:case 35670:return O_;case 35667:case 35671:return F_;case 35668:case 35672:return U_;case 35669:case 35673:return H_;case 5125:return z_;case 36294:return G_;case 36295:return V_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return K_}}var fu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=C_(t.type)}},pu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Y_(t.type)}},mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},hu=/(\w+)(\])?(\[|\.)?/g;function vp(s,e){s.seq.push(e),s.map[e.id]=e}function Z_(s,e,t){let i=s.name,n=i.length;for(hu.lastIndex=0;;){let r=hu.exec(i),a=hu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){vp(t,c===void 0?new fu(o,s,e):new pu(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new mu(o),vp(t,u)),t=u}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Z_(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Mp(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var j_=37297,J_=0;function Q_(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Sp=new Xe;function eb(s){Qe._getMatrix(Sp,Qe.workingColorSpace,s);let e=`mat3( ${Sp.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(s)){case Sa:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function wp(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Q_(s.getShaderSource(e),o)}else return r}function tb(s,e){let t=eb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var ib={[qa]:"Linear",[Ka]:"Reinhard",[Ya]:"Cineon",[Xs]:"ACESFilmic",[ja]:"AgX",[Ja]:"Neutral",[Za]:"Custom"};function nb(s,e){let t=ib[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yc=new I;function sb(){Qe.getLuminanceCoefficients(yc);let s=yc.x.toFixed(4),e=yc.y.toFixed(4),t=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function ab(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ob(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function oo(s){return s!==""}function Tp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ep(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lb=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(s){return s.replace(lb,hb)}var cb=new Map;function hb(s,e){let t=Ye[e];if(t===void 0){let i=cb.get(e);if(i!==void 0)t=Ye[i],Ne('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return gu(t)}var ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ap(s){return s.replace(ub,db)}function db(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Rp(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var fb={[Ws]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function pb(s){return fb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mb={[fs]:"ENVMAP_TYPE_CUBE",[$s]:"ENVMAP_TYPE_CUBE",[Qa]:"ENVMAP_TYPE_CUBE_UV"};function gb(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":mb[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var xb={[$s]:"ENVMAP_MODE_REFRACTION"};function yb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":xb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _b={[Vh]:"ENVMAP_BLENDING_MULTIPLY",[$f]:"ENVMAP_BLENDING_MIX",[qf]:"ENVMAP_BLENDING_ADD"};function bb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":_b[s.combine]||"ENVMAP_BLENDING_NONE"}function vb(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Mb(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=pb(t),c=gb(t),h=yb(t),u=bb(t),d=vb(t),f=rb(t),p=ab(r),x=n.createProgram(),g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(oo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(oo).join(`
`),m.length>0&&(m+=`
`)):(g=[Rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),m=[Rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==nn?"#define TONE_MAPPING":"",t.toneMapping!==nn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==nn?nb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,tb("linearToOutputTexel",t.outputColorSpace),sb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),a=gu(a),a=Tp(a,t),a=Ep(a,t),o=gu(o),o=Tp(o,t),o=Ep(o,t),a=Ap(a),o=Ap(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=y+g+a,_=y+m+o,S=Mp(n,n.VERTEX_SHADER,b),w=Mp(n,n.FRAGMENT_SHADER,_);n.attachShader(x,S),n.attachShader(x,w),t.index0AttributeName!==void 0?n.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function A(C){if(s.debug.checkShaderErrors){let B=n.getProgramInfoLog(x)||"",H=n.getShaderInfoLog(S)||"",k=n.getShaderInfoLog(w)||"",L=B.trim(),O=H.trim(),F=k.trim(),N=!0,V=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,S,w);else{let J=wp(n,S,"vertex"),ae=wp(n,w,"fragment");Oe("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+J+`
`+ae)}else L!==""?Ne("WebGLProgram: Program Info Log:",L):(O===""||F==="")&&(V=!1);V&&(C.diagnostics={runnable:N,programLog:L,vertexShader:{log:O,prefix:g},fragmentShader:{log:F,prefix:m}})}n.deleteShader(S),n.deleteShader(w),v=new Kr(n,x),T=ob(n,x)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=n.getProgramParameter(x,j_)),z},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var Sb=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yu(e),t.set(e,i)),i}},yu=class{constructor(e){this.id=Sb++,this.code=e,this.usedTimes=0}};function wb(s,e,t,i,n,r){let a=new kr,o=new xu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,T,z,C,B){let H=C.fog,k=B.geometry,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=e.get(v.envMap||L,O),N=F&&F.mapping===Qa?F.image.height:null,V=f[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&Ne("WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let J=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ae=J!==void 0?J.length:0,ne=0;k.morphAttributes.position!==void 0&&(ne=1),k.morphAttributes.normal!==void 0&&(ne=2),k.morphAttributes.color!==void 0&&(ne=3);let ie,$e,Ke,ee;if(V){let dt=Mn[V];ie=dt.vertexShader,$e=dt.fragmentShader}else ie=v.vertexShader,$e=v.fragmentShader,o.update(v),Ke=o.getVertexShaderID(v),ee=o.getFragmentShaderID(v);let he=s.getRenderTarget(),pe=s.state.buffers.depth.getReversed(),qe=B.isInstancedMesh===!0,Fe=B.isBatchedMesh===!0,ze=!!v.map,Qt=!!v.matcap,rt=!!F,ut=!!v.aoMap,xt=!!v.lightMap,Ze=!!v.bumpMap,Ut=!!v.normalMap,P=!!v.displacementMap,Xt=!!v.emissiveMap,ht=!!v.metalnessMap,St=!!v.roughnessMap,Pe=v.anisotropy>0,R=v.clearcoat>0,M=v.dispersion>0,U=v.iridescence>0,Q=v.sheen>0,te=v.transmission>0,j=Pe&&!!v.anisotropyMap,Te=R&&!!v.clearcoatMap,ue=R&&!!v.clearcoatNormalMap,Be=R&&!!v.clearcoatRoughnessMap,Ue=U&&!!v.iridescenceMap,se=U&&!!v.iridescenceThicknessMap,oe=Q&&!!v.sheenColorMap,Ee=Q&&!!v.sheenRoughnessMap,Re=!!v.specularMap,be=!!v.specularColorMap,je=!!v.specularIntensityMap,D=te&&!!v.transmissionMap,de=te&&!!v.thicknessMap,le=!!v.gradientMap,Me=!!v.alphaMap,re=v.alphaTest>0,Y=!!v.alphaHash,Ae=!!v.extensions,Ge=nn;v.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ge=s.toneMapping);let wt={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:ie,fragmentShader:$e,defines:v.defines,customVertexShaderID:Ke,customFragmentShaderID:ee,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Fe,batchingColor:Fe&&B._colorsTexture!==null,instancing:qe,instancingColor:qe&&B.instanceColor!==null,instancingMorph:qe&&B.morphTexture!==null,outputColorSpace:he===null?s.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:ai,alphaToCoverage:!!v.alphaToCoverage,map:ze,matcap:Qt,envMap:rt,envMapMode:rt&&F.mapping,envMapCubeUVHeight:N,aoMap:ut,lightMap:xt,bumpMap:Ze,normalMap:Ut,displacementMap:P,emissiveMap:Xt,normalMapObjectSpace:Ut&&v.normalMapType===jf,normalMapTangentSpace:Ut&&v.normalMapType===Jh,metalnessMap:ht,roughnessMap:St,anisotropy:Pe,anisotropyMap:j,clearcoat:R,clearcoatMap:Te,clearcoatNormalMap:ue,clearcoatRoughnessMap:Be,dispersion:M,iridescence:U,iridescenceMap:Ue,iridescenceThicknessMap:se,sheen:Q,sheenColorMap:oe,sheenRoughnessMap:Ee,specularMap:Re,specularColorMap:be,specularIntensityMap:je,transmission:te,transmissionMap:D,thicknessMap:de,gradientMap:le,opaque:v.transparent===!1&&v.blending===Ps&&v.alphaToCoverage===!1,alphaMap:Me,alphaTest:re,alphaHash:Y,combine:v.combine,mapUv:ze&&p(v.map.channel),aoMapUv:ut&&p(v.aoMap.channel),lightMapUv:xt&&p(v.lightMap.channel),bumpMapUv:Ze&&p(v.bumpMap.channel),normalMapUv:Ut&&p(v.normalMap.channel),displacementMapUv:P&&p(v.displacementMap.channel),emissiveMapUv:Xt&&p(v.emissiveMap.channel),metalnessMapUv:ht&&p(v.metalnessMap.channel),roughnessMapUv:St&&p(v.roughnessMap.channel),anisotropyMapUv:j&&p(v.anisotropyMap.channel),clearcoatMapUv:Te&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:ue&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:se&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(v.sheenRoughnessMap.channel),specularMapUv:Re&&p(v.specularMap.channel),specularColorMapUv:be&&p(v.specularColorMap.channel),specularIntensityMapUv:je&&p(v.specularIntensityMap.channel),transmissionMapUv:D&&p(v.transmissionMap.channel),thicknessMapUv:de&&p(v.thicknessMap.channel),alphaMapUv:Me&&p(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ut||Pe),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(ze||Me),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&Ut===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:B.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ne,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ge,decodeVideoTexture:ze&&v.map.isVideoTexture===!0&&Qe.getTransfer(v.map.colorSpace)===lt,decodeVideoTextureEmissive:Xt&&v.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(v.emissiveMap.colorSpace)===lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_i,flipSided:v.side===yi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ae&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&v.extensions.multiDraw===!0||Fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function g(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let z in v.defines)T.push(z),T.push(v.defines[z]);return v.isRawShaderMaterial===!1&&(m(T,v),y(T,v),T.push(s.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function y(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),v.push(a.mask)}function b(v){let T=f[v.type],z;if(T){let C=Mn[T];z=Vn.clone(C.uniforms)}else z=v.uniforms;return z}function _(v,T){let z=h.get(T);return z!==void 0?++z.usedTimes:(z=new Mb(s,T,v,n),c.push(z),h.set(T,z)),z}function S(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:b,acquireProgram:_,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:A}}function Tb(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function Eb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Cp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ip(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let y=s[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},s[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=g,y.group=m),e++,y}function l(d,f,p,x,g,m){let y=o(d,f,p,x,g,m);p.transmission>0?i.push(y):p.transparent===!0?n.push(y):t.push(y)}function c(d,f,p,x,g,m){let y=o(d,f,p,x,g,m);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||Eb),i.length>1&&i.sort(f||Cp),n.length>1&&n.sort(f||Cp)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function Ab(){let s=new WeakMap;function e(i,n){let r=s.get(i),a;return r===void 0?(a=new Ip,s.set(i,[a])):n>=r.length?(a=new Ip,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Rb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new we};break;case"SpotLight":t={position:new I,direction:new I,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function Cb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Ib=0;function Pb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function kb(s){let e=new Rb,t=Cb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let n=new I,r=new fe,a=new fe;function o(c){let h=0,u=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,b=0,_=0,S=0,w=0,A=0;c.sort(Pb);for(let T=0,z=c.length;T<z;T++){let C=c[T],B=C.color,H=C.intensity,k=C.distance,L=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ks?L=C.shadow.map.texture:L=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=B.r*H,u+=B.g*H,d+=B.b*H;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],H);A++}else if(C.isDirectionalLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let F=C.shadow,N=t.get(C);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,i.directionalShadow[f]=N,i.directionalShadowMap[f]=L,i.directionalShadowMatrix[f]=C.shadow.matrix,y++}i.directional[f]=O,f++}else if(C.isSpotLight){let O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(B).multiplyScalar(H),O.distance=k,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[x]=O;let F=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,F.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[x]=F.matrix,C.castShadow){let N=t.get(C);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=L,_++}x++}else if(C.isRectAreaLight){let O=e.get(C);O.color.copy(B).multiplyScalar(H),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=O,g++}else if(C.isPointLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let F=C.shadow,N=t.get(C);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,N.shadowCameraNear=F.camera.near,N.shadowCameraFar=F.camera.far,i.pointShadow[p]=N,i.pointShadowMap[p]=L,i.pointShadowMatrix[p]=C.shadow.matrix,b++}i.point[p]=O,p++}else if(C.isHemisphereLight){let O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(H),O.groundColor.copy(C.groundColor).multiplyScalar(H),i.hemi[m]=O,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let v=i.hash;(v.directionalLength!==f||v.pointLength!==p||v.spotLength!==x||v.rectAreaLength!==g||v.hemiLength!==m||v.numDirectionalShadows!==y||v.numPointShadows!==b||v.numSpotShadows!==_||v.numSpotMaps!==S||v.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=_+S-w,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,v.directionalLength=f,v.pointLength=p,v.spotLength=x,v.rectAreaLength=g,v.hemiLength=m,v.numDirectionalShadows=y,v.numPointShadows=b,v.numSpotShadows=_,v.numSpotMaps=S,v.numLightProbes=A,i.version=Ib++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let b=c[m];if(b.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),u++}else if(b.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(b.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function Pp(s){let e=new kb(s),t=[],i=[];function n(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Lb(s){let e=new WeakMap;function t(n,r=0){let a=e.get(n),o;return a===void 0?(o=new Pp(s),e.set(n,[o])):r>=a.length?(o=new Pp(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Nb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Db=`uniform sampler2D shadow_pass;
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
}`,Bb=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Ob=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],kp=new fe,ao=new I,uu=new I;function Fb(s,e,t){let i=new Fr,n=new Se,r=new Se,a=new Tt,o=new gl,l=new xl,c={},h=t.maxTextureSize,u={[Qi]:yi,[yi]:Qi,[_i]:_i},d=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Nb,fragmentShader:Db}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ct;p.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Z(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let m=this.type;this.render=function(w,A,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Af&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ws);let T=s.getRenderTarget(),z=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),B=s.state;B.setBlending(Vi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let H=m!==this.type;H&&A.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(L=>L.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,L=w.length;k<L;k++){let O=w[k],F=O.shadow;if(F===void 0){Ne("WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;n.copy(F.mapSize);let N=F.getFrameExtents();n.multiply(N),r.copy(F.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/N.x),n.x=r.x*N.x,F.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/N.y),n.y=r.y*N.y,F.mapSize.y=r.y));let V=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=V,F.map===null||H===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Gr){if(O.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Yt(n.x,n.y,{format:Ks,type:di,minFilter:Gt,magFilter:Gt,generateMipmaps:!1}),F.map.texture.name=O.name+".shadowMap",F.map.depthTexture=new ds(n.x,n.y,Di),F.map.depthTexture.name=O.name+".shadowMapDepth",F.map.depthTexture.format=pn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=zt,F.map.depthTexture.magFilter=zt}else O.isPointLight?(F.map=new bc(n.x),F.map.depthTexture=new pl(n.x,rn)):(F.map=new Yt(n.x,n.y),F.map.depthTexture=new ds(n.x,n.y,rn)),F.map.depthTexture.name=O.name+".shadowMap",F.map.depthTexture.format=pn,this.type===Ws?(F.map.depthTexture.compareFunction=V?gc:mc,F.map.depthTexture.minFilter=Gt,F.map.depthTexture.magFilter=Gt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=zt,F.map.depthTexture.magFilter=zt);F.camera.updateProjectionMatrix()}let J=F.map.isWebGLCubeRenderTarget?6:1;for(let ae=0;ae<J;ae++){if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,ae),s.clear();else{ae===0&&(s.setRenderTarget(F.map),s.clear());let ne=F.getViewport(ae);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),B.viewport(a)}if(O.isPointLight){let ne=F.camera,ie=F.matrix,$e=O.distance||ne.far;$e!==ne.far&&(ne.far=$e,ne.updateProjectionMatrix()),ao.setFromMatrixPosition(O.matrixWorld),ne.position.copy(ao),uu.copy(ne.position),uu.add(Bb[ae]),ne.up.copy(Ob[ae]),ne.lookAt(uu),ne.updateMatrixWorld(),ie.makeTranslation(-ao.x,-ao.y,-ao.z),kp.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),F._frustum.setFromProjectionMatrix(kp,ne.coordinateSystem,ne.reversedDepth)}else F.updateMatrices(O);i=F.getFrustum(),_(A,v,F.camera,O,this.type)}F.isPointLightShadow!==!0&&this.type===Gr&&y(F,v),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(T,z,C)};function y(w,A){let v=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yt(n.x,n.y,{format:Ks,type:di})),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(A,null,v,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(A,null,v,f,x,null)}function b(w,A,v,T){let z=null,C=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)z=C;else if(z=v.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let B=z.uuid,H=A.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let L=k[H];L===void 0&&(L=z.clone(),k[H]=L,A.addEventListener("dispose",S)),z=L}if(z.visible=A.visible,z.wireframe=A.wireframe,T===Gr?z.side=A.shadowSide!==null?A.shadowSide:A.side:z.side=A.shadowSide!==null?A.shadowSide:u[A.side],z.alphaMap=A.alphaMap,z.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,z.map=A.map,z.clipShadows=A.clipShadows,z.clippingPlanes=A.clippingPlanes,z.clipIntersection=A.clipIntersection,z.displacementMap=A.displacementMap,z.displacementScale=A.displacementScale,z.displacementBias=A.displacementBias,z.wireframeLinewidth=A.wireframeLinewidth,z.linewidth=A.linewidth,v.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let B=s.properties.get(z);B.light=v}return z}function _(w,A,v,T,z){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&z===Gr)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let H=e.update(w),k=w.material;if(Array.isArray(k)){let L=H.groups;for(let O=0,F=L.length;O<F;O++){let N=L[O],V=k[N.materialIndex];if(V&&V.visible){let J=b(w,V,T,z);w.onBeforeShadow(s,w,A,v,H,J,N),s.renderBufferDirect(v,null,H,J,w,N),w.onAfterShadow(s,w,A,v,H,J,N)}}}else if(k.visible){let L=b(w,k,T,z);w.onBeforeShadow(s,w,A,v,H,L,null),s.renderBufferDirect(v,null,H,L,w,null),w.onAfterShadow(s,w,A,v,H,L,null)}}let B=w.children;for(let H=0,k=B.length;H<k;H++)_(B[H],A,v,T,z)}function S(w){w.target.removeEventListener("dispose",S);for(let v in c){let T=c[v],z=w.target.uuid;z in T&&(T[z].dispose(),delete T[z])}}}function Ub(s,e){function t(){let D=!1,de=new Tt,le=null,Me=new Tt(0,0,0,0);return{setMask:function(re){le!==re&&!D&&(s.colorMask(re,re,re,re),le=re)},setLocked:function(re){D=re},setClear:function(re,Y,Ae,Ge,wt){wt===!0&&(re*=Ge,Y*=Ge,Ae*=Ge),de.set(re,Y,Ae,Ge),Me.equals(de)===!1&&(s.clearColor(re,Y,Ae,Ge),Me.copy(de))},reset:function(){D=!1,le=null,Me.set(-1,0,0,0)}}}function i(){let D=!1,de=!1,le=null,Me=null,re=null;return{setReversed:function(Y){if(de!==Y){let Ae=e.get("EXT_clip_control");Y?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),de=Y;let Ge=re;re=null,this.setClear(Ge)}},getReversed:function(){return de},setTest:function(Y){Y?he(s.DEPTH_TEST):pe(s.DEPTH_TEST)},setMask:function(Y){le!==Y&&!D&&(s.depthMask(Y),le=Y)},setFunc:function(Y){if(de&&(Y=op[Y]),Me!==Y){switch(Y){case tl:s.depthFunc(s.NEVER);break;case il:s.depthFunc(s.ALWAYS);break;case nl:s.depthFunc(s.LESS);break;case ks:s.depthFunc(s.LEQUAL);break;case sl:s.depthFunc(s.EQUAL);break;case rl:s.depthFunc(s.GEQUAL);break;case al:s.depthFunc(s.GREATER);break;case ol:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Me=Y}},setLocked:function(Y){D=Y},setClear:function(Y){re!==Y&&(re=Y,de&&(Y=1-Y),s.clearDepth(Y))},reset:function(){D=!1,le=null,Me=null,re=null,de=!1}}}function n(){let D=!1,de=null,le=null,Me=null,re=null,Y=null,Ae=null,Ge=null,wt=null;return{setTest:function(dt){D||(dt?he(s.STENCIL_TEST):pe(s.STENCIL_TEST))},setMask:function(dt){de!==dt&&!D&&(s.stencilMask(dt),de=dt)},setFunc:function(dt,An,Rn){(le!==dt||Me!==An||re!==Rn)&&(s.stencilFunc(dt,An,Rn),le=dt,Me=An,re=Rn)},setOp:function(dt,An,Rn){(Y!==dt||Ae!==An||Ge!==Rn)&&(s.stencilOp(dt,An,Rn),Y=dt,Ae=An,Ge=Rn)},setLocked:function(dt){D=dt},setClear:function(dt){wt!==dt&&(s.clearStencil(dt),wt=dt)},reset:function(){D=!1,de=null,le=null,Me=null,re=null,Y=null,Ae=null,Ge=null,wt=null}}}let r=new t,a=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,y=null,b=null,_=null,S=null,w=null,A=new we(0,0,0),v=0,T=!1,z=null,C=null,B=null,H=null,k=null,L=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,F=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=F>=1):N.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=F>=2);let V=null,J={},ae=s.getParameter(s.SCISSOR_BOX),ne=s.getParameter(s.VIEWPORT),ie=new Tt().fromArray(ae),$e=new Tt().fromArray(ne);function Ke(D,de,le,Me){let re=new Uint8Array(4),Y=s.createTexture();s.bindTexture(D,Y),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ae=0;Ae<le;Ae++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,Me,0,s.RGBA,s.UNSIGNED_BYTE,re):s.texImage2D(de+Ae,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,re);return Y}let ee={};ee[s.TEXTURE_2D]=Ke(s.TEXTURE_2D,s.TEXTURE_2D,1),ee[s.TEXTURE_CUBE_MAP]=Ke(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[s.TEXTURE_2D_ARRAY]=Ke(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ee[s.TEXTURE_3D]=Ke(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(s.DEPTH_TEST),a.setFunc(ks),Ze(!1),Ut(Hh),he(s.CULL_FACE),ut(Vi);function he(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function pe(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function qe(D,de){return u[D]!==de?(s.bindFramebuffer(D,de),u[D]=de,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=de),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=de),!0):!1}function Fe(D,de){let le=f,Me=!1;if(D){le=d.get(de),le===void 0&&(le=[],d.set(de,le));let re=D.textures;if(le.length!==re.length||le[0]!==s.COLOR_ATTACHMENT0){for(let Y=0,Ae=re.length;Y<Ae;Y++)le[Y]=s.COLOR_ATTACHMENT0+Y;le.length=re.length,Me=!0}}else le[0]!==s.BACK&&(le[0]=s.BACK,Me=!0);Me&&s.drawBuffers(le)}function ze(D){return p!==D?(s.useProgram(D),p=D,!0):!1}let Qt={[os]:s.FUNC_ADD,[Cf]:s.FUNC_SUBTRACT,[If]:s.FUNC_REVERSE_SUBTRACT};Qt[Pf]=s.MIN,Qt[kf]=s.MAX;let rt={[Lf]:s.ZERO,[Nf]:s.ONE,[Df]:s.SRC_COLOR,[Qo]:s.SRC_ALPHA,[zf]:s.SRC_ALPHA_SATURATE,[Uf]:s.DST_COLOR,[Of]:s.DST_ALPHA,[Bf]:s.ONE_MINUS_SRC_COLOR,[el]:s.ONE_MINUS_SRC_ALPHA,[Hf]:s.ONE_MINUS_DST_COLOR,[Ff]:s.ONE_MINUS_DST_ALPHA,[Gf]:s.CONSTANT_COLOR,[Vf]:s.ONE_MINUS_CONSTANT_COLOR,[Wf]:s.CONSTANT_ALPHA,[Xf]:s.ONE_MINUS_CONSTANT_ALPHA};function ut(D,de,le,Me,re,Y,Ae,Ge,wt,dt){if(D===Vi){x===!0&&(pe(s.BLEND),x=!1);return}if(x===!1&&(he(s.BLEND),x=!0),D!==Rf){if(D!==g||dt!==T){if((m!==os||_!==os)&&(s.blendEquation(s.FUNC_ADD),m=os,_=os),dt)switch(D){case Ps:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $a:s.blendFunc(s.ONE,s.ONE);break;case zh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Gh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Oe("WebGLState: Invalid blending: ",D);break}else switch(D){case Ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $a:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case zh:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gh:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",D);break}y=null,b=null,S=null,w=null,A.set(0,0,0),v=0,g=D,T=dt}return}re=re||de,Y=Y||le,Ae=Ae||Me,(de!==m||re!==_)&&(s.blendEquationSeparate(Qt[de],Qt[re]),m=de,_=re),(le!==y||Me!==b||Y!==S||Ae!==w)&&(s.blendFuncSeparate(rt[le],rt[Me],rt[Y],rt[Ae]),y=le,b=Me,S=Y,w=Ae),(Ge.equals(A)===!1||wt!==v)&&(s.blendColor(Ge.r,Ge.g,Ge.b,wt),A.copy(Ge),v=wt),g=D,T=!1}function xt(D,de){D.side===_i?pe(s.CULL_FACE):he(s.CULL_FACE);let le=D.side===yi;de&&(le=!le),Ze(le),D.blending===Ps&&D.transparent===!1?ut(Vi):ut(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Me=D.stencilWrite;o.setTest(Me),Me&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Xt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(D){z!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),z=D)}function Ut(D){D!==Tf?(he(s.CULL_FACE),D!==C&&(D===Hh?s.cullFace(s.BACK):D===Ef?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pe(s.CULL_FACE),C=D}function P(D){D!==B&&(O&&s.lineWidth(D),B=D)}function Xt(D,de,le){D?(he(s.POLYGON_OFFSET_FILL),(H!==de||k!==le)&&(H=de,k=le,a.getReversed()&&(de=-de),s.polygonOffset(de,le))):pe(s.POLYGON_OFFSET_FILL)}function ht(D){D?he(s.SCISSOR_TEST):pe(s.SCISSOR_TEST)}function St(D){D===void 0&&(D=s.TEXTURE0+L-1),V!==D&&(s.activeTexture(D),V=D)}function Pe(D,de,le){le===void 0&&(V===null?le=s.TEXTURE0+L-1:le=V);let Me=J[le];Me===void 0&&(Me={type:void 0,texture:void 0},J[le]=Me),(Me.type!==D||Me.texture!==de)&&(V!==le&&(s.activeTexture(le),V=le),s.bindTexture(D,de||ee[D]),Me.type=D,Me.texture=de)}function R(){let D=J[V];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function M(){try{s.compressedTexImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function U(){try{s.compressedTexImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Q(){try{s.texSubImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function te(){try{s.texSubImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function j(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Te(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function ue(){try{s.texStorage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Be(){try{s.texStorage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Ue(){try{s.texImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function se(){try{s.texImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function oe(D){ie.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),ie.copy(D))}function Ee(D){$e.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),$e.copy(D))}function Re(D,de){let le=c.get(de);le===void 0&&(le=new WeakMap,c.set(de,le));let Me=le.get(D);Me===void 0&&(Me=s.getUniformBlockIndex(de,D.name),le.set(D,Me))}function be(D,de){let Me=c.get(de).get(D);l.get(de)!==Me&&(s.uniformBlockBinding(de,Me,D.__bindingPointIndex),l.set(de,Me))}function je(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},V=null,J={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,y=null,b=null,_=null,S=null,w=null,A=new we(0,0,0),v=0,T=!1,z=null,C=null,B=null,H=null,k=null,ie.set(0,0,s.canvas.width,s.canvas.height),$e.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:pe,bindFramebuffer:qe,drawBuffers:Fe,useProgram:ze,setBlending:ut,setMaterial:xt,setFlipSided:Ze,setCullFace:Ut,setLineWidth:P,setPolygonOffset:Xt,setScissorTest:ht,activeTexture:St,bindTexture:Pe,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:U,texImage2D:Ue,texImage3D:se,updateUBOMapping:Re,uniformBlockBinding:be,texStorage2D:ue,texStorage3D:Be,texSubImage2D:Q,texSubImage3D:te,compressedTexSubImage2D:j,compressedTexSubImage3D:Te,scissor:oe,viewport:Ee,reset:je}}function Hb(s,e,t,i,n,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,M){return f?new OffscreenCanvas(R,M):Cr("canvas")}function x(R,M,U){let Q=1,te=Pe(R);if((te.width>U||te.height>U)&&(Q=U/Math.max(te.width,te.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let j=Math.floor(Q*te.width),Te=Math.floor(Q*te.height);u===void 0&&(u=p(j,Te));let ue=M?p(j,Te):u;return ue.width=j,ue.height=Te,ue.getContext("2d").drawImage(R,0,0,j,Te),Ne("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+j+"x"+Te+")."),ue}else return"data"in R&&Ne("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){s.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(R,M,U,Q,te=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=M;if(M===s.RED&&(U===s.FLOAT&&(j=s.R32F),U===s.HALF_FLOAT&&(j=s.R16F),U===s.UNSIGNED_BYTE&&(j=s.R8)),M===s.RED_INTEGER&&(U===s.UNSIGNED_BYTE&&(j=s.R8UI),U===s.UNSIGNED_SHORT&&(j=s.R16UI),U===s.UNSIGNED_INT&&(j=s.R32UI),U===s.BYTE&&(j=s.R8I),U===s.SHORT&&(j=s.R16I),U===s.INT&&(j=s.R32I)),M===s.RG&&(U===s.FLOAT&&(j=s.RG32F),U===s.HALF_FLOAT&&(j=s.RG16F),U===s.UNSIGNED_BYTE&&(j=s.RG8)),M===s.RG_INTEGER&&(U===s.UNSIGNED_BYTE&&(j=s.RG8UI),U===s.UNSIGNED_SHORT&&(j=s.RG16UI),U===s.UNSIGNED_INT&&(j=s.RG32UI),U===s.BYTE&&(j=s.RG8I),U===s.SHORT&&(j=s.RG16I),U===s.INT&&(j=s.RG32I)),M===s.RGB_INTEGER&&(U===s.UNSIGNED_BYTE&&(j=s.RGB8UI),U===s.UNSIGNED_SHORT&&(j=s.RGB16UI),U===s.UNSIGNED_INT&&(j=s.RGB32UI),U===s.BYTE&&(j=s.RGB8I),U===s.SHORT&&(j=s.RGB16I),U===s.INT&&(j=s.RGB32I)),M===s.RGBA_INTEGER&&(U===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),U===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),U===s.UNSIGNED_INT&&(j=s.RGBA32UI),U===s.BYTE&&(j=s.RGBA8I),U===s.SHORT&&(j=s.RGBA16I),U===s.INT&&(j=s.RGBA32I)),M===s.RGB&&(U===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),U===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),M===s.RGBA){let Te=te?Sa:Qe.getTransfer(Q);U===s.FLOAT&&(j=s.RGBA32F),U===s.HALF_FLOAT&&(j=s.RGBA16F),U===s.UNSIGNED_BYTE&&(j=Te===lt?s.SRGB8_ALPHA8:s.RGBA8),U===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),U===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(R,M){let U;return R?M===null||M===rn||M===Xr?U=s.DEPTH24_STENCIL8:M===Di?U=s.DEPTH32F_STENCIL8:M===Wr&&(U=s.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===rn||M===Xr?U=s.DEPTH_COMPONENT24:M===Di?U=s.DEPTH_COMPONENT32F:M===Wr&&(U=s.DEPTH_COMPONENT16),U}function S(R,M){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==zt&&R.minFilter!==Gt?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function w(R){let M=R.target;M.removeEventListener("dispose",w),v(M),M.isVideoTexture&&h.delete(M)}function A(R){let M=R.target;M.removeEventListener("dispose",A),z(M)}function v(R){let M=i.get(R);if(M.__webglInit===void 0)return;let U=R.source,Q=d.get(U);if(Q){let te=Q[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&T(R),Object.keys(Q).length===0&&d.delete(U)}i.remove(R)}function T(R){let M=i.get(R);s.deleteTexture(M.__webglTexture);let U=R.source,Q=d.get(U);delete Q[M.__cacheKey],a.memory.textures--}function z(R){let M=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let te=0;te<M.__webglFramebuffer[Q].length;te++)s.deleteFramebuffer(M.__webglFramebuffer[Q][te]);else s.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)s.deleteFramebuffer(M.__webglFramebuffer[Q]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let U=R.textures;for(let Q=0,te=U.length;Q<te;Q++){let j=i.get(U[Q]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(U[Q])}i.remove(R)}let C=0;function B(){C=0}function H(){let R=C;return R>=n.maxTextures&&Ne("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),C+=1,R}function k(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function L(R,M){let U=i.get(R);if(R.isVideoTexture&&ht(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&U.__version!==R.version){let Q=R.image;if(Q===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(U,R,M);return}}else R.isExternalTexture&&(U.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,U.__webglTexture,s.TEXTURE0+M)}function O(R,M){let U=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&U.__version!==R.version){ee(U,R,M);return}else R.isExternalTexture&&(U.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,U.__webglTexture,s.TEXTURE0+M)}function F(R,M){let U=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&U.__version!==R.version){ee(U,R,M);return}t.bindTexture(s.TEXTURE_3D,U.__webglTexture,s.TEXTURE0+M)}function N(R,M){let U=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&U.__version!==R.version){he(U,R,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+M)}let V={[Pi]:s.REPEAT,[Gi]:s.CLAMP_TO_EDGE,[Ar]:s.MIRRORED_REPEAT},J={[zt]:s.NEAREST,[Cl]:s.NEAREST_MIPMAP_NEAREST,[qs]:s.NEAREST_MIPMAP_LINEAR,[Gt]:s.LINEAR,[Vr]:s.LINEAR_MIPMAP_NEAREST,[sn]:s.LINEAR_MIPMAP_LINEAR},ae={[Jf]:s.NEVER,[np]:s.ALWAYS,[Qf]:s.LESS,[mc]:s.LEQUAL,[ep]:s.EQUAL,[gc]:s.GEQUAL,[tp]:s.GREATER,[ip]:s.NOTEQUAL};function ne(R,M){if(M.type===Di&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Gt||M.magFilter===Vr||M.magFilter===qs||M.magFilter===sn||M.minFilter===Gt||M.minFilter===Vr||M.minFilter===qs||M.minFilter===sn)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,V[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,V[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,V[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,J[M.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,J[M.minFilter]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,ae[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===zt||M.minFilter!==qs&&M.minFilter!==sn||M.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ie(R,M){let U=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",w));let Q=M.source,te=d.get(Q);te===void 0&&(te={},d.set(Q,te));let j=k(M);if(j!==R.__cacheKey){te[j]===void 0&&(te[j]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,U=!0),te[j].usedTimes++;let Te=te[R.__cacheKey];Te!==void 0&&(te[R.__cacheKey].usedTimes--,Te.usedTimes===0&&T(M)),R.__cacheKey=j,R.__webglTexture=te[j].texture}return U}function $e(R,M,U){return Math.floor(Math.floor(R/U)/M)}function Ke(R,M,U,Q){let j=R.updateRanges;if(j.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,U,Q,M.data);else{j.sort((se,oe)=>se.start-oe.start);let Te=0;for(let se=1;se<j.length;se++){let oe=j[Te],Ee=j[se],Re=oe.start+oe.count,be=$e(Ee.start,M.width,4),je=$e(oe.start,M.width,4);Ee.start<=Re+1&&be===je&&$e(Ee.start+Ee.count-1,M.width,4)===be?oe.count=Math.max(oe.count,Ee.start+Ee.count-oe.start):(++Te,j[Te]=Ee)}j.length=Te+1;let ue=s.getParameter(s.UNPACK_ROW_LENGTH),Be=s.getParameter(s.UNPACK_SKIP_PIXELS),Ue=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let se=0,oe=j.length;se<oe;se++){let Ee=j[se],Re=Math.floor(Ee.start/4),be=Math.ceil(Ee.count/4),je=Re%M.width,D=Math.floor(Re/M.width),de=be,le=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,je),s.pixelStorei(s.UNPACK_SKIP_ROWS,D),t.texSubImage2D(s.TEXTURE_2D,0,je,D,de,le,U,Q,M.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ue),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Be),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ue)}}function ee(R,M,U){let Q=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=s.TEXTURE_3D);let te=ie(R,M),j=M.source;t.bindTexture(Q,R.__webglTexture,s.TEXTURE0+U);let Te=i.get(j);if(j.version!==Te.__version||te===!0){t.activeTexture(s.TEXTURE0+U);let ue=Qe.getPrimaries(Qe.workingColorSpace),Be=M.colorSpace===Gn?null:Qe.getPrimaries(M.colorSpace),Ue=M.colorSpace===Gn||ue===Be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let se=x(M.image,!1,n.maxTextureSize);se=St(M,se);let oe=r.convert(M.format,M.colorSpace),Ee=r.convert(M.type),Re=b(M.internalFormat,oe,Ee,M.colorSpace,M.isVideoTexture);ne(Q,M);let be,je=M.mipmaps,D=M.isVideoTexture!==!0,de=Te.__version===void 0||te===!0,le=j.dataReady,Me=S(M,se);if(M.isDepthTexture)Re=_(M.format===ps,M.type),de&&(D?t.texStorage2D(s.TEXTURE_2D,1,Re,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,Re,se.width,se.height,0,oe,Ee,null));else if(M.isDataTexture)if(je.length>0){D&&de&&t.texStorage2D(s.TEXTURE_2D,Me,Re,je[0].width,je[0].height);for(let re=0,Y=je.length;re<Y;re++)be=je[re],D?le&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,be.width,be.height,oe,Ee,be.data):t.texImage2D(s.TEXTURE_2D,re,Re,be.width,be.height,0,oe,Ee,be.data);M.generateMipmaps=!1}else D?(de&&t.texStorage2D(s.TEXTURE_2D,Me,Re,se.width,se.height),le&&Ke(M,se,oe,Ee)):t.texImage2D(s.TEXTURE_2D,0,Re,se.width,se.height,0,oe,Ee,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){D&&de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Me,Re,je[0].width,je[0].height,se.depth);for(let re=0,Y=je.length;re<Y;re++)if(be=je[re],M.format!==Bi)if(oe!==null)if(D){if(le)if(M.layerUpdates.size>0){let Ae=ru(be.width,be.height,M.format,M.type);for(let Ge of M.layerUpdates){let wt=be.data.subarray(Ge*Ae/be.data.BYTES_PER_ELEMENT,(Ge+1)*Ae/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,Ge,be.width,be.height,1,oe,wt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,be.width,be.height,se.depth,oe,be.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,re,Re,be.width,be.height,se.depth,0,be.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?le&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,be.width,be.height,se.depth,oe,Ee,be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,re,Re,be.width,be.height,se.depth,0,oe,Ee,be.data)}else{D&&de&&t.texStorage2D(s.TEXTURE_2D,Me,Re,je[0].width,je[0].height);for(let re=0,Y=je.length;re<Y;re++)be=je[re],M.format!==Bi?oe!==null?D?le&&t.compressedTexSubImage2D(s.TEXTURE_2D,re,0,0,be.width,be.height,oe,be.data):t.compressedTexImage2D(s.TEXTURE_2D,re,Re,be.width,be.height,0,be.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?le&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,be.width,be.height,oe,Ee,be.data):t.texImage2D(s.TEXTURE_2D,re,Re,be.width,be.height,0,oe,Ee,be.data)}else if(M.isDataArrayTexture)if(D){if(de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Me,Re,se.width,se.height,se.depth),le)if(M.layerUpdates.size>0){let re=ru(se.width,se.height,M.format,M.type);for(let Y of M.layerUpdates){let Ae=se.data.subarray(Y*re/se.data.BYTES_PER_ELEMENT,(Y+1)*re/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Y,se.width,se.height,1,oe,Ee,Ae)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,oe,Ee,se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Re,se.width,se.height,se.depth,0,oe,Ee,se.data);else if(M.isData3DTexture)D?(de&&t.texStorage3D(s.TEXTURE_3D,Me,Re,se.width,se.height,se.depth),le&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,oe,Ee,se.data)):t.texImage3D(s.TEXTURE_3D,0,Re,se.width,se.height,se.depth,0,oe,Ee,se.data);else if(M.isFramebufferTexture){if(de)if(D)t.texStorage2D(s.TEXTURE_2D,Me,Re,se.width,se.height);else{let re=se.width,Y=se.height;for(let Ae=0;Ae<Me;Ae++)t.texImage2D(s.TEXTURE_2D,Ae,Re,re,Y,0,oe,Ee,null),re>>=1,Y>>=1}}else if(je.length>0){if(D&&de){let re=Pe(je[0]);t.texStorage2D(s.TEXTURE_2D,Me,Re,re.width,re.height)}for(let re=0,Y=je.length;re<Y;re++)be=je[re],D?le&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,oe,Ee,be):t.texImage2D(s.TEXTURE_2D,re,Re,oe,Ee,be);M.generateMipmaps=!1}else if(D){if(de){let re=Pe(se);t.texStorage2D(s.TEXTURE_2D,Me,Re,re.width,re.height)}le&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,oe,Ee,se)}else t.texImage2D(s.TEXTURE_2D,0,Re,oe,Ee,se);g(M)&&m(Q),Te.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function he(R,M,U){if(M.image.length!==6)return;let Q=ie(R,M),te=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+U);let j=i.get(te);if(te.version!==j.__version||Q===!0){t.activeTexture(s.TEXTURE0+U);let Te=Qe.getPrimaries(Qe.workingColorSpace),ue=M.colorSpace===Gn?null:Qe.getPrimaries(M.colorSpace),Be=M.colorSpace===Gn||Te===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Ue=M.isCompressedTexture||M.image[0].isCompressedTexture,se=M.image[0]&&M.image[0].isDataTexture,oe=[];for(let Y=0;Y<6;Y++)!Ue&&!se?oe[Y]=x(M.image[Y],!0,n.maxCubemapSize):oe[Y]=se?M.image[Y].image:M.image[Y],oe[Y]=St(M,oe[Y]);let Ee=oe[0],Re=r.convert(M.format,M.colorSpace),be=r.convert(M.type),je=b(M.internalFormat,Re,be,M.colorSpace),D=M.isVideoTexture!==!0,de=j.__version===void 0||Q===!0,le=te.dataReady,Me=S(M,Ee);ne(s.TEXTURE_CUBE_MAP,M);let re;if(Ue){D&&de&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Me,je,Ee.width,Ee.height);for(let Y=0;Y<6;Y++){re=oe[Y].mipmaps;for(let Ae=0;Ae<re.length;Ae++){let Ge=re[Ae];M.format!==Bi?Re!==null?D?le&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae,0,0,Ge.width,Ge.height,Re,Ge.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae,je,Ge.width,Ge.height,0,Ge.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae,0,0,Ge.width,Ge.height,Re,be,Ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae,je,Ge.width,Ge.height,0,Re,be,Ge.data)}}}else{if(re=M.mipmaps,D&&de){re.length>0&&Me++;let Y=Pe(oe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Me,je,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(se){D?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,oe[Y].width,oe[Y].height,Re,be,oe[Y].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,je,oe[Y].width,oe[Y].height,0,Re,be,oe[Y].data);for(let Ae=0;Ae<re.length;Ae++){let wt=re[Ae].image[Y].image;D?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae+1,0,0,wt.width,wt.height,Re,be,wt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae+1,je,wt.width,wt.height,0,Re,be,wt.data)}}else{D?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Re,be,oe[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,je,Re,be,oe[Y]);for(let Ae=0;Ae<re.length;Ae++){let Ge=re[Ae];D?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae+1,0,0,Re,be,Ge.image[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ae+1,je,Re,be,Ge.image[Y])}}}g(M)&&m(s.TEXTURE_CUBE_MAP),j.__version=te.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function pe(R,M,U,Q,te,j){let Te=r.convert(U.format,U.colorSpace),ue=r.convert(U.type),Be=b(U.internalFormat,Te,ue,U.colorSpace),Ue=i.get(M),se=i.get(U);if(se.__renderTarget=M,!Ue.__hasExternalTextures){let oe=Math.max(1,M.width>>j),Ee=Math.max(1,M.height>>j);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,j,Be,oe,Ee,M.depth,0,Te,ue,null):t.texImage2D(te,j,Be,oe,Ee,0,Te,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),Xt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,te,se.__webglTexture,0,P(M)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,te,se.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function qe(R,M,U){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){let Q=M.depthTexture,te=Q&&Q.isDepthTexture?Q.type:null,j=_(M.stencilBuffer,te),Te=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Xt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,P(M),j,M.width,M.height):U?s.renderbufferStorageMultisample(s.RENDERBUFFER,P(M),j,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,j,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Te,s.RENDERBUFFER,R)}else{let Q=M.textures;for(let te=0;te<Q.length;te++){let j=Q[te],Te=r.convert(j.format,j.colorSpace),ue=r.convert(j.type),Be=b(j.internalFormat,Te,ue,j.colorSpace);Xt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,P(M),Be,M.width,M.height):U?s.renderbufferStorageMultisample(s.RENDERBUFFER,P(M),Be,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Be,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Fe(R,M,U){let Q=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=i.get(M.depthTexture);if(te.__renderTarget=M,(!te.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Q){if(te.__webglInit===void 0&&(te.__webglInit=!0,M.depthTexture.addEventListener("dispose",w)),te.__webglTexture===void 0){te.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture),ne(s.TEXTURE_CUBE_MAP,M.depthTexture);let Ue=r.convert(M.depthTexture.format),se=r.convert(M.depthTexture.type),oe;M.depthTexture.format===pn?oe=s.DEPTH_COMPONENT24:M.depthTexture.format===ps&&(oe=s.DEPTH24_STENCIL8);for(let Ee=0;Ee<6;Ee++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,oe,M.width,M.height,0,Ue,se,null)}}else L(M.depthTexture,0);let j=te.__webglTexture,Te=P(M),ue=Q?s.TEXTURE_CUBE_MAP_POSITIVE_X+U:s.TEXTURE_2D,Be=M.depthTexture.format===ps?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===pn)Xt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Be,ue,j,0,Te):s.framebufferTexture2D(s.FRAMEBUFFER,Be,ue,j,0);else if(M.depthTexture.format===ps)Xt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Be,ue,j,0,Te):s.framebufferTexture2D(s.FRAMEBUFFER,Be,ue,j,0);else throw new Error("Unknown depthTexture format")}function ze(R){let M=i.get(R),U=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let Q=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",te)};Q.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=Q}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(U)for(let Q=0;Q<6;Q++)Fe(M.__webglFramebuffer[Q],R,Q);else{let Q=R.texture.mipmaps;Q&&Q.length>0?Fe(M.__webglFramebuffer[0],R,0):Fe(M.__webglFramebuffer,R,0)}else if(U){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=s.createRenderbuffer(),qe(M.__webglDepthbuffer[Q],R,!1);else{let te=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,j)}}else{let Q=R.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),qe(M.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,j)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qt(R,M,U){let Q=i.get(R);M!==void 0&&pe(Q.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),U!==void 0&&ze(R)}function rt(R){let M=R.texture,U=i.get(R),Q=i.get(M);R.addEventListener("dispose",A);let te=R.textures,j=R.isWebGLCubeRenderTarget===!0,Te=te.length>1;if(Te||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=M.version,a.memory.textures++),j){U.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer[ue]=[];for(let Be=0;Be<M.mipmaps.length;Be++)U.__webglFramebuffer[ue][Be]=s.createFramebuffer()}else U.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)U.__webglFramebuffer[ue]=s.createFramebuffer()}else U.__webglFramebuffer=s.createFramebuffer();if(Te)for(let ue=0,Be=te.length;ue<Be;ue++){let Ue=i.get(te[ue]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&Xt(R)===!1){U.__webglMultisampledFramebuffer=s.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ue=0;ue<te.length;ue++){let Be=te[ue];U.__webglColorRenderbuffer[ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,U.__webglColorRenderbuffer[ue]);let Ue=r.convert(Be.format,Be.colorSpace),se=r.convert(Be.type),oe=b(Be.internalFormat,Ue,se,Be.colorSpace,R.isXRRenderTarget===!0),Ee=P(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee,oe,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,U.__webglColorRenderbuffer[ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(U.__webglDepthRenderbuffer=s.createRenderbuffer(),qe(U.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),ne(s.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0)for(let Be=0;Be<M.mipmaps.length;Be++)pe(U.__webglFramebuffer[ue][Be],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be);else pe(U.__webglFramebuffer[ue],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(M)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ue=0,Be=te.length;ue<Be;ue++){let Ue=te[ue],se=i.get(Ue),oe=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(oe,se.__webglTexture),ne(oe,Ue),pe(U.__webglFramebuffer,R,Ue,s.COLOR_ATTACHMENT0+ue,oe,0),g(Ue)&&m(oe)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ue=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,Q.__webglTexture),ne(ue,M),M.mipmaps&&M.mipmaps.length>0)for(let Be=0;Be<M.mipmaps.length;Be++)pe(U.__webglFramebuffer[Be],R,M,s.COLOR_ATTACHMENT0,ue,Be);else pe(U.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,ue,0);g(M)&&m(ue),t.unbindTexture()}R.depthBuffer&&ze(R)}function ut(R){let M=R.textures;for(let U=0,Q=M.length;U<Q;U++){let te=M[U];if(g(te)){let j=y(R),Te=i.get(te).__webglTexture;t.bindTexture(j,Te),m(j),t.unbindTexture()}}}let xt=[],Ze=[];function Ut(R){if(R.samples>0){if(Xt(R)===!1){let M=R.textures,U=R.width,Q=R.height,te=s.COLOR_BUFFER_BIT,j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=i.get(R),ue=M.length>1;if(ue)for(let Ue=0;Ue<M.length;Ue++)t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Be=R.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ue=0;Ue<M.length;Ue++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Te.__webglColorRenderbuffer[Ue]);let se=i.get(M[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,se,0)}s.blitFramebuffer(0,0,U,Q,0,0,U,Q,te,s.NEAREST),l===!0&&(xt.length=0,Ze.length=0,xt.push(s.COLOR_ATTACHMENT0+Ue),R.depthBuffer&&R.resolveDepthBuffer===!1&&(xt.push(j),Ze.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ze)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ue)for(let Ue=0;Ue<M.length;Ue++){t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,Te.__webglColorRenderbuffer[Ue]);let se=i.get(M[Ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,se,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function P(R){return Math.min(n.maxSamples,R.samples)}function Xt(R){let M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ht(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function St(R,M){let U=R.colorSpace,Q=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||U!==ai&&U!==Gn&&(Qe.getTransfer(U)===lt?(Q!==Bi||te!==Ei)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",U)),M}function Pe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=B,this.setTexture2D=L,this.setTexture2DArray=O,this.setTexture3D=F,this.setTextureCube=N,this.rebindTextures=Qt,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Xt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function zb(s,e){function t(i,n=Gn){let r,a=Qe.getTransfer(n);if(i===Ei)return s.UNSIGNED_BYTE;if(i===Pl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===kl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===qh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xh)return s.BYTE;if(i===$h)return s.SHORT;if(i===Wr)return s.UNSIGNED_SHORT;if(i===Il)return s.INT;if(i===rn)return s.UNSIGNED_INT;if(i===Di)return s.FLOAT;if(i===di)return s.HALF_FLOAT;if(i===Yh)return s.ALPHA;if(i===Zh)return s.RGB;if(i===Bi)return s.RGBA;if(i===pn)return s.DEPTH_COMPONENT;if(i===ps)return s.DEPTH_STENCIL;if(i===Ll)return s.RED;if(i===Nl)return s.RED_INTEGER;if(i===Ks)return s.RG;if(i===Dl)return s.RG_INTEGER;if(i===Bl)return s.RGBA_INTEGER;if(i===eo||i===to||i===io||i===no)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ol||i===Fl||i===Ul||i===Hl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zl||i===Gl||i===Vl||i===Wl||i===Xl||i===$l||i===ql)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zl||i===Gl)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wl)return r.COMPRESSED_R11_EAC;if(i===Xl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$l)return r.COMPRESSED_RG11_EAC;if(i===ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kl||i===Yl||i===Zl||i===jl||i===Jl||i===Ql||i===ec||i===tc||i===ic||i===nc||i===sc||i===rc||i===ac||i===oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ql)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ec)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ic)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ac)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oc)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lc||i===cc||i===hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===lc)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uc||i===dc||i===fc||i===pc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xr?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var Gb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vb=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ba(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Vt({vertexShader:Gb,fragmentShader:Vb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new Ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends Bn{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new _u,m={},y=t.getContextAttributes(),b=null,_=null,S=[],w=[],A=new Se,v=null,T=new Dt;T.viewport=new Tt;let z=new Dt;z.viewport=new Tt;let C=[T,z],B=new El,H=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let he=S[ee];return he===void 0&&(he=new Lr,S[ee]=he),he.getTargetRaySpace()},this.getControllerGrip=function(ee){let he=S[ee];return he===void 0&&(he=new Lr,S[ee]=he),he.getGripSpace()},this.getHand=function(ee){let he=S[ee];return he===void 0&&(he=new Lr,S[ee]=he),he.getHandSpace()};function L(ee){let he=w.indexOf(ee.inputSource);if(he===-1)return;let pe=S[he];pe!==void 0&&(pe.update(ee.inputSource,ee.frame,c||a),pe.dispatchEvent({type:ee.type,data:ee.inputSource}))}function O(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",F);for(let ee=0;ee<S.length;ee++){let he=w[ee];he!==null&&(w[ee]=null,S[ee].disconnect(he))}H=null,k=null,g.reset();for(let ee in m)delete m[ee];e.setRenderTarget(b),f=null,d=null,u=null,n=null,_=null,Ke.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(ee){if(n=ee,n!==null){if(b=e.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",O),n.addEventListener("inputsourceschange",F),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,qe=null,Fe=null;y.depth&&(Fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=y.stencil?ps:pn,qe=y.stencil?Xr:rn);let ze={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ze),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Yt(d.textureWidth,d.textureHeight,{format:Bi,type:Ei,depthTexture:new ds(d.textureWidth,d.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,pe),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Yt(f.framebufferWidth,f.framebufferHeight,{format:Bi,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Ke.setContext(n),Ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(ee){for(let he=0;he<ee.removed.length;he++){let pe=ee.removed[he],qe=w.indexOf(pe);qe>=0&&(w[qe]=null,S[qe].disconnect(pe))}for(let he=0;he<ee.added.length;he++){let pe=ee.added[he],qe=w.indexOf(pe);if(qe===-1){for(let ze=0;ze<S.length;ze++)if(ze>=w.length){w.push(pe),qe=ze;break}else if(w[ze]===null){w[ze]=pe,qe=ze;break}if(qe===-1)break}let Fe=S[qe];Fe&&Fe.connect(pe)}}let N=new I,V=new I;function J(ee,he,pe){N.setFromMatrixPosition(he.matrixWorld),V.setFromMatrixPosition(pe.matrixWorld);let qe=N.distanceTo(V),Fe=he.projectionMatrix.elements,ze=pe.projectionMatrix.elements,Qt=Fe[14]/(Fe[10]-1),rt=Fe[14]/(Fe[10]+1),ut=(Fe[9]+1)/Fe[5],xt=(Fe[9]-1)/Fe[5],Ze=(Fe[8]-1)/Fe[0],Ut=(ze[8]+1)/ze[0],P=Qt*Ze,Xt=Qt*Ut,ht=qe/(-Ze+Ut),St=ht*-Ze;if(he.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(St),ee.translateZ(ht),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Fe[10]===-1)ee.projectionMatrix.copy(he.projectionMatrix),ee.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{let Pe=Qt+ht,R=rt+ht,M=P-St,U=Xt+(qe-St),Q=ut*rt/R*Pe,te=xt*rt/R*Pe;ee.projectionMatrix.makePerspective(M,U,Q,te,Pe,R),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function ae(ee,he){he===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(he.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(n===null)return;let he=ee.near,pe=ee.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),B.near=z.near=T.near=he,B.far=z.far=T.far=pe,(H!==B.near||k!==B.far)&&(n.updateRenderState({depthNear:B.near,depthFar:B.far}),H=B.near,k=B.far),B.layers.mask=ee.layers.mask|6,T.layers.mask=B.layers.mask&-5,z.layers.mask=B.layers.mask&-3;let qe=ee.parent,Fe=B.cameras;ae(B,qe);for(let ze=0;ze<Fe.length;ze++)ae(Fe[ze],qe);Fe.length===2?J(B,T,z):B.projectionMatrix.copy(T.projectionMatrix),ne(ee,B,qe)};function ne(ee,he,pe){pe===null?ee.matrix.copy(he.matrixWorld):(ee.matrix.copy(pe.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(he.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(he.projectionMatrix),ee.projectionMatrixInverse.copy(he.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Ds*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(ee){return m[ee]};let ie=null;function $e(ee,he){if(h=he.getViewerPose(c||a),p=he,h!==null){let pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let qe=!1;pe.length!==B.cameras.length&&(B.cameras.length=0,qe=!0);for(let rt=0;rt<pe.length;rt++){let ut=pe[rt],xt=null;if(f!==null)xt=f.getViewport(ut);else{let Ut=u.getViewSubImage(d,ut);xt=Ut.viewport,rt===0&&(e.setRenderTargetTextures(_,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(_))}let Ze=C[rt];Ze===void 0&&(Ze=new Dt,Ze.layers.enable(rt),Ze.viewport=new Tt,C[rt]=Ze),Ze.matrix.fromArray(ut.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(ut.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(xt.x,xt.y,xt.width,xt.height),rt===0&&(B.matrix.copy(Ze.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),qe===!0&&B.cameras.push(Ze)}let Fe=n.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let rt=u.getDepthInformation(pe[0]);rt&&rt.isValid&&rt.texture&&g.init(rt,n.renderState)}if(Fe&&Fe.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let rt=0;rt<pe.length;rt++){let ut=pe[rt].camera;if(ut){let xt=m[ut];xt||(xt=new Ba,m[ut]=xt);let Ze=u.getCameraImage(ut);xt.sourceTexture=Ze}}}}for(let pe=0;pe<S.length;pe++){let qe=w[pe],Fe=S[pe];qe!==null&&Fe!==void 0&&Fe.update(qe,he,c||a)}ie&&ie(ee,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),p=null}let Ke=new Lp;Ke.setAnimationLoop($e),this.setAnimationLoop=function(ee){ie=ee},this.dispose=function(){}}},js=new en,Wb=new fe;function Xb(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,iu(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,y,b,_){m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===yi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===yi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),b=y.envMap,_=y.envMapRotation;b&&(g.envMap.value=b,js.copy(_),js.x*=-1,js.y*=-1,js.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),g.envMapRotation.value.setFromMatrix4(Wb.makeRotationFromEuler(js)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function $b(s,e,t,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let _=b.program;i.uniformBlockBinding(y,_)}function c(y,b){let _=n[y.id];_===void 0&&(p(y),_=h(y),n[y.id]=_,y.addEventListener("dispose",g));let S=b.program;i.updateUBOMapping(y,S);let w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){let b=u();y.__bindingPointIndex=b;let _=s.createBuffer(),S=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,S,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Oe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=n[y.id],_=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let w=0,A=_.length;w<A;w++){let v=Array.isArray(_[w])?_[w]:[_[w]];for(let T=0,z=v.length;T<z;T++){let C=v[T];if(f(C,w,T,S)===!0){let B=C.__offset,H=Array.isArray(C.value)?C.value:[C.value],k=0;for(let L=0;L<H.length;L++){let O=H[L],F=x(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,B+k,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,k),k+=F.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,b,_,S){let w=y.value,A=b+"_"+_;if(S[A]===void 0)return typeof w=="number"||typeof w=="boolean"?S[A]=w:S[A]=w.clone(),!0;{let v=S[A];if(typeof w=="number"||typeof w=="boolean"){if(v!==w)return S[A]=w,!0}else if(v.equals(w)===!1)return v.copy(w),!0}return!1}function p(y){let b=y.uniforms,_=0,S=16;for(let A=0,v=b.length;A<v;A++){let T=Array.isArray(b[A])?b[A]:[b[A]];for(let z=0,C=T.length;z<C;z++){let B=T[z],H=Array.isArray(B.value)?B.value:[B.value];for(let k=0,L=H.length;k<L;k++){let O=H[k],F=x(O),N=_%S,V=N%F.boundary,J=N+V;_+=V,J!==0&&S-J<F.storage&&(_+=S-J),B.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=F.storage}}}let w=_%S;return w>0&&(_+=S-w),y.__size=_,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ne("WebGLRenderer: Unsupported uniform value type.",y),b}function g(y){let b=y.target;b.removeEventListener("dispose",g);let _=a.indexOf(b.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(n[b.id]),delete n[b.id],delete r[b.id]}function m(){for(let y in n)s.deleteBuffer(n[y]);a=[],n={},r={}}return{bind:l,update:c,dispose:m}}var qb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vn=null;function Kb(){return vn===null&&(vn=new Or(qb,16,16,Ks,di),vn.name="DFG_LUT",vn.minFilter=Gt,vn.magFilter=Gt,vn.wrapS=Gi,vn.wrapT=Gi,vn.generateMipmaps=!1,vn.needsUpdate=!0),vn}var lo=class{constructor(e={}){let{canvas:t=sp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ei}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Bl,Dl,Nl]),m=new Set([Ei,rn,Wr,Xr,Pl,kl]),y=new Uint32Array(4),b=new Int32Array(4),_=null,S=null,w=[],A=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,z=!1;this._outputColorSpace=pt;let C=0,B=0,H=null,k=-1,L=null,O=new Tt,F=new Tt,N=null,V=new we(0),J=0,ae=t.width,ne=t.height,ie=1,$e=null,Ke=null,ee=new Tt(0,0,ae,ne),he=new Tt(0,0,ae,ne),pe=!1,qe=new Fr,Fe=!1,ze=!1,Qt=new fe,rt=new I,ut=new Tt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function Ut(){return H===null?ie:1}let P=i;function Xt(E,G){return t.getContext(E,G)}try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",wt,!1),P===null){let G="webgl2";if(P=Xt(G,E),P===null)throw Xt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw Oe("WebGLRenderer: "+E.message),E}let ht,St,Pe,R,M,U,Q,te,j,Te,ue,Be,Ue,se,oe,Ee,Re,be,je,D,de,le,Me;function re(){ht=new i_(P),ht.init(),de=new zb(P,ht),St=new Ky(P,ht,e,de),Pe=new Ub(P,ht),St.reversedDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),R=new r_(P),M=new Tb,U=new Hb(P,ht,Pe,M,St,de,R),Q=new t_(T),te=new h0(P),le=new $y(P,te),j=new n_(P,te,R,le),Te=new o_(P,j,te,le,R),be=new a_(P,St,U),oe=new Yy(M),ue=new wb(T,Q,ht,St,le,oe),Be=new Xb(T,M),Ue=new Ab,se=new Lb(ht),Re=new Xy(T,Q,Pe,Te,p,l),Ee=new Fb(T,Te,St),Me=new $b(P,R,St,Pe),je=new qy(P,ht,R),D=new s_(P,ht,R),R.programs=ue.programs,T.capabilities=St,T.extensions=ht,T.properties=M,T.renderLists=Ue,T.shadowMap=Ee,T.state=Pe,T.info=R}re(),x!==Ei&&(v=new c_(x,t.width,t.height,n,r));let Y=new bu(T,P);this.xr=Y,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=ht.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ht.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(E){E!==void 0&&(ie=E,this.setSize(ae,ne,!1))},this.getSize=function(E){return E.set(ae,ne)},this.setSize=function(E,G,$=!0){if(Y.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=E,ne=G,t.width=Math.floor(E*ie),t.height=Math.floor(G*ie),$===!0&&(t.style.width=E+"px",t.style.height=G+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(ae*ie,ne*ie).floor()},this.setDrawingBufferSize=function(E,G,$){ae=E,ne=G,ie=$,t.width=Math.floor(E*$),t.height=Math.floor(G*$),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(x===Ei){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(O)},this.getViewport=function(E){return E.copy(ee)},this.setViewport=function(E,G,$,X){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,G,$,X),Pe.viewport(O.copy(ee).multiplyScalar(ie).round())},this.getScissor=function(E){return E.copy(he)},this.setScissor=function(E,G,$,X){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,G,$,X),Pe.scissor(F.copy(he).multiplyScalar(ie).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(E){Pe.setScissorTest(pe=E)},this.setOpaqueSort=function(E){$e=E},this.setTransparentSort=function(E){Ke=E},this.getClearColor=function(E){return E.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,$=!0){let X=0;if(E){let W=!1;if(H!==null){let xe=H.texture.format;W=g.has(xe)}if(W){let xe=H.texture.type,ve=m.has(xe),ye=Re.getClearColor(),Ce=Re.getClearAlpha(),Le=ye.r,We=ye.g,Je=ye.b;ve?(y[0]=Le,y[1]=We,y[2]=Je,y[3]=Ce,P.clearBufferuiv(P.COLOR,0,y)):(b[0]=Le,b[1]=We,b[2]=Je,b[3]=Ce,P.clearBufferiv(P.COLOR,0,b))}else X|=P.COLOR_BUFFER_BIT}G&&(X|=P.DEPTH_BUFFER_BIT),$&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",wt,!1),Re.dispose(),Ue.dispose(),se.dispose(),M.dispose(),Q.dispose(),Te.dispose(),le.dispose(),Me.dispose(),ue.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",kd),Y.removeEventListener("sessionend",Ld),ws.stop()};function Ae(E){E.preventDefault(),wa("WebGLRenderer: Context Lost."),z=!0}function Ge(){wa("WebGLRenderer: Context Restored."),z=!1;let E=R.autoReset,G=Ee.enabled,$=Ee.autoUpdate,X=Ee.needsUpdate,W=Ee.type;re(),R.autoReset=E,Ee.enabled=G,Ee.autoUpdate=$,Ee.needsUpdate=X,Ee.type=W}function wt(E){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function dt(E){let G=E.target;G.removeEventListener("dispose",dt),An(G)}function An(E){Rn(E),M.remove(E)}function Rn(E){let G=M.get(E).programs;G!==void 0&&(G.forEach(function($){ue.releaseProgram($)}),E.isShaderMaterial&&ue.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,$,X,W,xe){G===null&&(G=xt);let ve=W.isMesh&&W.matrixWorld.determinant()<0,ye=ig(E,G,$,X,W);Pe.setMaterial(X,ve);let Ce=$.index,Le=1;if(X.wireframe===!0){if(Ce=j.getWireframeAttribute($),Ce===void 0)return;Le=2}let We=$.drawRange,Je=$.attributes.position,De=We.start*Le,mt=(We.start+We.count)*Le;xe!==null&&(De=Math.max(De,xe.start*Le),mt=Math.min(mt,(xe.start+xe.count)*Le)),Ce!==null?(De=Math.max(De,0),mt=Math.min(mt,Ce.count)):Je!=null&&(De=Math.max(De,0),mt=Math.min(mt,Je.count));let Ht=mt-De;if(Ht<0||Ht===1/0)return;le.setup(W,X,ye,$,Ce);let Nt,gt=je;if(Ce!==null&&(Nt=te.get(Ce),gt=D,gt.setIndex(Nt)),W.isMesh)X.wireframe===!0?(Pe.setLineWidth(X.wireframeLinewidth*Ut()),gt.setMode(P.LINES)):gt.setMode(P.TRIANGLES);else if(W.isLine){let li=X.linewidth;li===void 0&&(li=1),Pe.setLineWidth(li*Ut()),W.isLineSegments?gt.setMode(P.LINES):W.isLineLoop?gt.setMode(P.LINE_LOOP):gt.setMode(P.LINE_STRIP)}else W.isPoints?gt.setMode(P.POINTS):W.isSprite&&gt.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ta("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))gt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let li=W._multiDrawStarts,ke=W._multiDrawCounts,Ri=W._multiDrawCount,ot=Ce?te.get(Ce).bytesPerElement:1,$i=M.get(X).currentProgram.getUniforms();for(let un=0;un<Ri;un++)$i.setValue(P,"_gl_DrawID",un),gt.render(li[un]/ot,ke[un])}else if(W.isInstancedMesh)gt.renderInstances(De,Ht,W.count);else if($.isInstancedBufferGeometry){let li=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ke=Math.min($.instanceCount,li);gt.renderInstances(De,Ht,ke)}else gt.render(De,Ht)};function Pd(E,G,$){E.transparent===!0&&E.side===_i&&E.forceSinglePass===!1?(E.side=yi,E.needsUpdate=!0,To(E,G,$),E.side=Qi,E.needsUpdate=!0,To(E,G,$),E.side=_i):To(E,G,$)}this.compile=function(E,G,$=null){$===null&&($=E),S=se.get($),S.init(G),A.push(S),$.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),E!==$&&E.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights();let X=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let xe=W.material;if(xe)if(Array.isArray(xe))for(let ve=0;ve<xe.length;ve++){let ye=xe[ve];Pd(ye,$,W),X.add(ye)}else Pd(xe,$,W),X.add(xe)}),S=A.pop(),X},this.compileAsync=function(E,G,$=null){let X=this.compile(E,G,$);return new Promise(W=>{function xe(){if(X.forEach(function(ve){M.get(ve).currentProgram.isReady()&&X.delete(ve)}),X.size===0){W(E);return}setTimeout(xe,10)}ht.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Qc=null;function tg(E){Qc&&Qc(E)}function kd(){ws.stop()}function Ld(){ws.start()}let ws=new Lp;ws.setAnimationLoop(tg),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(E){Qc=E,Y.setAnimationLoop(E),E===null?ws.stop():ws.start()},Y.addEventListener("sessionstart",kd),Y.addEventListener("sessionend",Ld),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;let $=Y.enabled===!0&&Y.isPresenting===!0,X=v!==null&&(H===null||$)&&v.begin(T,H);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(G),G=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,G,H),S=se.get(E,A.length),S.init(G),A.push(S),Qt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),qe.setFromProjectionMatrix(Qt,ji,G.reversedDepth),ze=this.localClippingEnabled,Fe=oe.init(this.clippingPlanes,ze),_=Ue.get(E,w.length),_.init(),w.push(_),Y.enabled===!0&&Y.isPresenting===!0){let ve=T.xr.getDepthSensingMesh();ve!==null&&eh(ve,G,-1/0,T.sortObjects)}eh(E,G,0,T.sortObjects),_.finish(),T.sortObjects===!0&&_.sort($e,Ke),Ze=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ze&&Re.addToRenderList(_,E),this.info.render.frame++,Fe===!0&&oe.beginShadows();let W=S.state.shadowsArray;if(Ee.render(W,E,G),Fe===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(X&&v.hasRenderPass())===!1){let ve=_.opaque,ye=_.transmissive;if(S.setupLights(),G.isArrayCamera){let Ce=G.cameras;if(ye.length>0)for(let Le=0,We=Ce.length;Le<We;Le++){let Je=Ce[Le];Dd(ve,ye,E,Je)}Ze&&Re.render(E);for(let Le=0,We=Ce.length;Le<We;Le++){let Je=Ce[Le];Nd(_,E,Je,Je.viewport)}}else ye.length>0&&Dd(ve,ye,E,G),Ze&&Re.render(E),Nd(_,E,G)}H!==null&&B===0&&(U.updateMultisampleRenderTarget(H),U.updateRenderTargetMipmap(H)),X&&v.end(T),E.isScene===!0&&E.onAfterRender(T,E,G),le.resetDefaultState(),k=-1,L=null,A.pop(),A.length>0?(S=A[A.length-1],Fe===!0&&oe.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?_=w[w.length-1]:_=null};function eh(E,G,$,X){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||qe.intersectsSprite(E)){X&&ut.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Qt);let ve=Te.update(E),ye=E.material;ye.visible&&_.push(E,ve,ye,$,ut.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||qe.intersectsObject(E))){let ve=Te.update(E),ye=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ut.copy(E.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),ut.copy(ve.boundingSphere.center)),ut.applyMatrix4(E.matrixWorld).applyMatrix4(Qt)),Array.isArray(ye)){let Ce=ve.groups;for(let Le=0,We=Ce.length;Le<We;Le++){let Je=Ce[Le],De=ye[Je.materialIndex];De&&De.visible&&_.push(E,ve,De,$,ut.z,Je)}}else ye.visible&&_.push(E,ve,ye,$,ut.z,null)}}let xe=E.children;for(let ve=0,ye=xe.length;ve<ye;ve++)eh(xe[ve],G,$,X)}function Nd(E,G,$,X){let{opaque:W,transmissive:xe,transparent:ve}=E;S.setupLightsView($),Fe===!0&&oe.setGlobalState(T.clippingPlanes,$),X&&Pe.viewport(O.copy(X)),W.length>0&&wo(W,G,$),xe.length>0&&wo(xe,G,$),ve.length>0&&wo(ve,G,$),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Dd(E,G,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let De=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new Yt(1,1,{generateMipmaps:!0,type:De?di:Ei,minFilter:sn,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let xe=S.state.transmissionRenderTarget[X.id],ve=X.viewport||O;xe.setSize(ve.z*T.transmissionResolutionScale,ve.w*T.transmissionResolutionScale);let ye=T.getRenderTarget(),Ce=T.getActiveCubeFace(),Le=T.getActiveMipmapLevel();T.setRenderTarget(xe),T.getClearColor(V),J=T.getClearAlpha(),J<1&&T.setClearColor(16777215,.5),T.clear(),Ze&&Re.render($);let We=T.toneMapping;T.toneMapping=nn;let Je=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),Fe===!0&&oe.setGlobalState(T.clippingPlanes,X),wo(E,$,X),U.updateMultisampleRenderTarget(xe),U.updateRenderTargetMipmap(xe),ht.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let mt=0,Ht=G.length;mt<Ht;mt++){let Nt=G[mt],{object:gt,geometry:li,material:ke,group:Ri}=Nt;if(ke.side===_i&&gt.layers.test(X.layers)){let ot=ke.side;ke.side=yi,ke.needsUpdate=!0,Bd(gt,$,X,li,ke,Ri),ke.side=ot,ke.needsUpdate=!0,De=!0}}De===!0&&(U.updateMultisampleRenderTarget(xe),U.updateRenderTargetMipmap(xe))}T.setRenderTarget(ye,Ce,Le),T.setClearColor(V,J),Je!==void 0&&(X.viewport=Je),T.toneMapping=We}function wo(E,G,$){let X=G.isScene===!0?G.overrideMaterial:null;for(let W=0,xe=E.length;W<xe;W++){let ve=E[W],{object:ye,geometry:Ce,group:Le}=ve,We=ve.material;We.allowOverride===!0&&X!==null&&(We=X),ye.layers.test($.layers)&&Bd(ye,G,$,Ce,We,Le)}}function Bd(E,G,$,X,W,xe){E.onBeforeRender(T,G,$,X,W,xe),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(T,G,$,X,E,xe),W.transparent===!0&&W.side===_i&&W.forceSinglePass===!1?(W.side=yi,W.needsUpdate=!0,T.renderBufferDirect($,G,X,W,E,xe),W.side=Qi,W.needsUpdate=!0,T.renderBufferDirect($,G,X,W,E,xe),W.side=_i):T.renderBufferDirect($,G,X,W,E,xe),E.onAfterRender(T,G,$,X,W,xe)}function To(E,G,$){G.isScene!==!0&&(G=xt);let X=M.get(E),W=S.state.lights,xe=S.state.shadowsArray,ve=W.state.version,ye=ue.getParameters(E,W.state,xe,G,$),Ce=ue.getProgramCacheKey(ye),Le=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,X.fog=G.fog;let We=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=Q.get(E.envMap||X.environment,We),X.envMapRotation=X.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Le===void 0&&(E.addEventListener("dispose",dt),Le=new Map,X.programs=Le);let Je=Le.get(Ce);if(Je!==void 0){if(X.currentProgram===Je&&X.lightsStateVersion===ve)return Fd(E,ye),Je}else ye.uniforms=ue.getUniforms(E),E.onBeforeCompile(ye,T),Je=ue.acquireProgram(ye,Ce),Le.set(Ce,Je),X.uniforms=ye.uniforms;let De=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(De.clippingPlanes=oe.uniform),Fd(E,ye),X.needsLights=sg(E),X.lightsStateVersion=ve,X.needsLights&&(De.ambientLightColor.value=W.state.ambient,De.lightProbe.value=W.state.probe,De.directionalLights.value=W.state.directional,De.directionalLightShadows.value=W.state.directionalShadow,De.spotLights.value=W.state.spot,De.spotLightShadows.value=W.state.spotShadow,De.rectAreaLights.value=W.state.rectArea,De.ltc_1.value=W.state.rectAreaLTC1,De.ltc_2.value=W.state.rectAreaLTC2,De.pointLights.value=W.state.point,De.pointLightShadows.value=W.state.pointShadow,De.hemisphereLights.value=W.state.hemi,De.directionalShadowMatrix.value=W.state.directionalShadowMatrix,De.spotLightMatrix.value=W.state.spotLightMatrix,De.spotLightMap.value=W.state.spotLightMap,De.pointShadowMatrix.value=W.state.pointShadowMatrix),X.currentProgram=Je,X.uniformsList=null,Je}function Od(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=Kr.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Fd(E,G){let $=M.get(E);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function ig(E,G,$,X,W){G.isScene!==!0&&(G=xt),U.resetTextureUnits();let xe=G.fog,ve=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?G.environment:null,ye=H===null?T.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ai,Ce=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Le=Q.get(X.envMap||ve,Ce),We=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Je=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),De=!!$.morphAttributes.position,mt=!!$.morphAttributes.normal,Ht=!!$.morphAttributes.color,Nt=nn;X.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Nt=T.toneMapping);let gt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,li=gt!==void 0?gt.length:0,ke=M.get(X),Ri=S.state.lights;if(Fe===!0&&(ze===!0||E!==L)){let ei=E===L&&X.id===k;oe.setState(X,E,ei)}let ot=!1;X.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Ri.state.version||ke.outputColorSpace!==ye||W.isBatchedMesh&&ke.batching===!1||!W.isBatchedMesh&&ke.batching===!0||W.isBatchedMesh&&ke.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ke.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ke.instancing===!1||!W.isInstancedMesh&&ke.instancing===!0||W.isSkinnedMesh&&ke.skinning===!1||!W.isSkinnedMesh&&ke.skinning===!0||W.isInstancedMesh&&ke.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ke.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ke.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ke.instancingMorph===!1&&W.morphTexture!==null||ke.envMap!==Le||X.fog===!0&&ke.fog!==xe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==oe.numPlanes||ke.numIntersection!==oe.numIntersection)||ke.vertexAlphas!==We||ke.vertexTangents!==Je||ke.morphTargets!==De||ke.morphNormals!==mt||ke.morphColors!==Ht||ke.toneMapping!==Nt||ke.morphTargetsCount!==li)&&(ot=!0):(ot=!0,ke.__version=X.version);let $i=ke.currentProgram;ot===!0&&($i=To(X,G,W));let un=!1,Ts=!1,hr=!1,yt=$i.getUniforms(),ri=ke.uniforms;if(Pe.useProgram($i.program)&&(un=!0,Ts=!0,hr=!0),X.id!==k&&(k=X.id,Ts=!0),un||L!==E){Pe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),yt.setValue(P,"projectionMatrix",E.projectionMatrix),yt.setValue(P,"viewMatrix",E.matrixWorldInverse);let Qn=yt.map.cameraPosition;Qn!==void 0&&Qn.setValue(P,rt.setFromMatrixPosition(E.matrixWorld)),St.logarithmicDepthBuffer&&yt.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&yt.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),L!==E&&(L=E,Ts=!0,hr=!0)}if(ke.needsLights&&(Ri.state.directionalShadowMap.length>0&&yt.setValue(P,"directionalShadowMap",Ri.state.directionalShadowMap,U),Ri.state.spotShadowMap.length>0&&yt.setValue(P,"spotShadowMap",Ri.state.spotShadowMap,U),Ri.state.pointShadowMap.length>0&&yt.setValue(P,"pointShadowMap",Ri.state.pointShadowMap,U)),W.isSkinnedMesh){yt.setOptional(P,W,"bindMatrix"),yt.setOptional(P,W,"bindMatrixInverse");let ei=W.skeleton;ei&&(ei.boneTexture===null&&ei.computeBoneTexture(),yt.setValue(P,"boneTexture",ei.boneTexture,U))}W.isBatchedMesh&&(yt.setOptional(P,W,"batchingTexture"),yt.setValue(P,"batchingTexture",W._matricesTexture,U),yt.setOptional(P,W,"batchingIdTexture"),yt.setValue(P,"batchingIdTexture",W._indirectTexture,U),yt.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&yt.setValue(P,"batchingColorTexture",W._colorsTexture,U));let Jn=$.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&be.update(W,$,$i),(Ts||ke.receiveShadow!==W.receiveShadow)&&(ke.receiveShadow=W.receiveShadow,yt.setValue(P,"receiveShadow",W.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&G.environment!==null&&(ri.envMapIntensity.value=G.environmentIntensity),ri.dfgLUT!==void 0&&(ri.dfgLUT.value=Kb()),Ts&&(yt.setValue(P,"toneMappingExposure",T.toneMappingExposure),ke.needsLights&&ng(ri,hr),xe&&X.fog===!0&&Be.refreshFogUniforms(ri,xe),Be.refreshMaterialUniforms(ri,X,ie,ne,S.state.transmissionRenderTarget[E.id]),Kr.upload(P,Od(ke),ri,U)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Kr.upload(P,Od(ke),ri,U),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&yt.setValue(P,"center",W.center),yt.setValue(P,"modelViewMatrix",W.modelViewMatrix),yt.setValue(P,"normalMatrix",W.normalMatrix),yt.setValue(P,"modelMatrix",W.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let ei=X.uniformsGroups;for(let Qn=0,ur=ei.length;Qn<ur;Qn++){let Ud=ei[Qn];Me.update(Ud,$i),Me.bind(Ud,$i)}}return $i}function ng(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function sg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(E,G,$){let X=M.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),M.get(E.texture).__webglTexture=G,M.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let $=M.get(E);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0};let rg=P.createFramebuffer();this.setRenderTarget=function(E,G=0,$=0){H=E,C=G,B=$;let X=null,W=!1,xe=!1;if(E){let ye=M.get(E);if(ye.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(P.FRAMEBUFFER,ye.__webglFramebuffer),O.copy(E.viewport),F.copy(E.scissor),N=E.scissorTest,Pe.viewport(O),Pe.scissor(F),Pe.setScissorTest(N),k=-1;return}else if(ye.__webglFramebuffer===void 0)U.setupRenderTarget(E);else if(ye.__hasExternalTextures)U.rebindTextures(E,M.get(E.texture).__webglTexture,M.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let We=E.depthTexture;if(ye.__boundDepthTexture!==We){if(We!==null&&M.has(We)&&(E.width!==We.image.width||E.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(E)}}let Ce=E.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(xe=!0);let Le=M.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Le[G])?X=Le[G][$]:X=Le[G],W=!0):E.samples>0&&U.useMultisampledRTT(E)===!1?X=M.get(E).__webglMultisampledFramebuffer:Array.isArray(Le)?X=Le[$]:X=Le,O.copy(E.viewport),F.copy(E.scissor),N=E.scissorTest}else O.copy(ee).multiplyScalar(ie).floor(),F.copy(he).multiplyScalar(ie).floor(),N=pe;if($!==0&&(X=rg),Pe.bindFramebuffer(P.FRAMEBUFFER,X)&&Pe.drawBuffers(E,X),Pe.viewport(O),Pe.scissor(F),Pe.setScissorTest(N),W){let ye=M.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,ye.__webglTexture,$)}else if(xe){let ye=G;for(let Ce=0;Ce<E.textures.length;Ce++){let Le=M.get(E.textures[Ce]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ce,Le.__webglTexture,$,ye)}}else if(E!==null&&$!==0){let ye=M.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ye.__webglTexture,$)}k=-1},this.readRenderTargetPixels=function(E,G,$,X,W,xe,ve,ye=0){if(!(E&&E.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=M.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Ce=Ce[ve]),Ce){Pe.bindFramebuffer(P.FRAMEBUFFER,Ce);try{let Le=E.textures[ye],We=Le.format,Je=Le.type;if(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ye),!St.textureFormatReadable(We)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Je)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-X&&$>=0&&$<=E.height-W&&P.readPixels(G,$,X,W,de.convert(We),de.convert(Je),xe)}finally{let Le=H!==null?M.get(H).__webglFramebuffer:null;Pe.bindFramebuffer(P.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(E,G,$,X,W,xe,ve,ye=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=M.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Ce=Ce[ve]),Ce)if(G>=0&&G<=E.width-X&&$>=0&&$<=E.height-W){Pe.bindFramebuffer(P.FRAMEBUFFER,Ce);let Le=E.textures[ye],We=Le.format,Je=Le.type;if(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ye),!St.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,De),P.bufferData(P.PIXEL_PACK_BUFFER,xe.byteLength,P.STREAM_READ),P.readPixels(G,$,X,W,de.convert(We),de.convert(Je),0);let mt=H!==null?M.get(H).__webglFramebuffer:null;Pe.bindFramebuffer(P.FRAMEBUFFER,mt);let Ht=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ap(P,Ht,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,De),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,xe),P.deleteBuffer(De),P.deleteSync(Ht),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,$=0){let X=Math.pow(2,-$),W=Math.floor(E.image.width*X),xe=Math.floor(E.image.height*X),ve=G!==null?G.x:0,ye=G!==null?G.y:0;U.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,$,0,0,ve,ye,W,xe),Pe.unbindTexture()};let ag=P.createFramebuffer(),og=P.createFramebuffer();this.copyTextureToTexture=function(E,G,$=null,X=null,W=0,xe=0){let ve,ye,Ce,Le,We,Je,De,mt,Ht,Nt=E.isCompressedTexture?E.mipmaps[xe]:E.image;if($!==null)ve=$.max.x-$.min.x,ye=$.max.y-$.min.y,Ce=$.isBox3?$.max.z-$.min.z:1,Le=$.min.x,We=$.min.y,Je=$.isBox3?$.min.z:0;else{let ri=Math.pow(2,-W);ve=Math.floor(Nt.width*ri),ye=Math.floor(Nt.height*ri),E.isDataArrayTexture?Ce=Nt.depth:E.isData3DTexture?Ce=Math.floor(Nt.depth*ri):Ce=1,Le=0,We=0,Je=0}X!==null?(De=X.x,mt=X.y,Ht=X.z):(De=0,mt=0,Ht=0);let gt=de.convert(G.format),li=de.convert(G.type),ke;G.isData3DTexture?(U.setTexture3D(G,0),ke=P.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(U.setTexture2DArray(G,0),ke=P.TEXTURE_2D_ARRAY):(U.setTexture2D(G,0),ke=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);let Ri=P.getParameter(P.UNPACK_ROW_LENGTH),ot=P.getParameter(P.UNPACK_IMAGE_HEIGHT),$i=P.getParameter(P.UNPACK_SKIP_PIXELS),un=P.getParameter(P.UNPACK_SKIP_ROWS),Ts=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Nt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Nt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Le),P.pixelStorei(P.UNPACK_SKIP_ROWS,We),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Je);let hr=E.isDataArrayTexture||E.isData3DTexture,yt=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let ri=M.get(E),Jn=M.get(G),ei=M.get(ri.__renderTarget),Qn=M.get(Jn.__renderTarget);Pe.bindFramebuffer(P.READ_FRAMEBUFFER,ei.__webglFramebuffer),Pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let ur=0;ur<Ce;ur++)hr&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,M.get(E).__webglTexture,W,Je+ur),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,M.get(G).__webglTexture,xe,Ht+ur)),P.blitFramebuffer(Le,We,ve,ye,De,mt,ve,ye,P.DEPTH_BUFFER_BIT,P.NEAREST);Pe.bindFramebuffer(P.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||M.has(E)){let ri=M.get(E),Jn=M.get(G);Pe.bindFramebuffer(P.READ_FRAMEBUFFER,ag),Pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,og);for(let ei=0;ei<Ce;ei++)hr?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ri.__webglTexture,W,Je+ei):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ri.__webglTexture,W),yt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Jn.__webglTexture,xe,Ht+ei):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Jn.__webglTexture,xe),W!==0?P.blitFramebuffer(Le,We,ve,ye,De,mt,ve,ye,P.COLOR_BUFFER_BIT,P.NEAREST):yt?P.copyTexSubImage3D(ke,xe,De,mt,Ht+ei,Le,We,ve,ye):P.copyTexSubImage2D(ke,xe,De,mt,Le,We,ve,ye);Pe.bindFramebuffer(P.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else yt?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(ke,xe,De,mt,Ht,ve,ye,Ce,gt,li,Nt.data):G.isCompressedArrayTexture?P.compressedTexSubImage3D(ke,xe,De,mt,Ht,ve,ye,Ce,gt,Nt.data):P.texSubImage3D(ke,xe,De,mt,Ht,ve,ye,Ce,gt,li,Nt):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,xe,De,mt,ve,ye,gt,li,Nt.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,xe,De,mt,Nt.width,Nt.height,gt,Nt.data):P.texSubImage2D(P.TEXTURE_2D,xe,De,mt,ve,ye,gt,li,Nt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ri),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ot),P.pixelStorei(P.UNPACK_SKIP_PIXELS,$i),P.pixelStorei(P.UNPACK_SKIP_ROWS,un),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ts),xe===0&&G.generateMipmaps&&P.generateMipmap(ke),Pe.unbindTexture()},this.initRenderTarget=function(E){M.get(E).__webglFramebuffer===void 0&&U.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?U.setTextureCube(E,0):E.isData3DTexture?U.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?U.setTexture2DArray(E,0):U.setTexture2D(E,0),Pe.unbindTexture()},this.resetState=function(){C=0,B=0,H=null,Pe.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var an={width:10,depth:8,walkMinX:-4.55,walkMaxX:4.15,walkMinZ:-3.45,walkMaxZ:3.45,initialRawObstacleArea:7.9616,initialExpandedObstacleArea:17.2016},q={minX:-9.6,maxX:9.6,minZ:-7.6,maxZ:7.6,width:19.2,depth:15.2,centerX:0,centerZ:0,wallHeight:3.8},Jt={minX:-8.85,maxX:8.85,minZ:-6.9,maxZ:6.9},Oi=.32,co={x:1.5,z:-.6},It={x:-8.1,z:6.3},Qs=[{id:1,label:"1\u865F\u67B1",requiresUpgrade:!1,pos:{x:-6.4,z:-4.4},halfSize:{x:.68,z:.88},seatPos:{x:-6.4,z:-4.98},seatYaw:0},{id:2,label:"2\u865F\u67B1",requiresUpgrade:!1,pos:{x:-6.4,z:-.4},halfSize:{x:.68,z:.88},seatPos:{x:-6.4,z:-.98},seatYaw:0},{id:3,label:"3\u865F\u67B1",requiresUpgrade:!1,pos:{x:-2.2,z:-4.4},halfSize:{x:.68,z:.88},seatPos:{x:-2.2,z:-4.98},seatYaw:0},{id:4,label:"4\u865F\u67B1",requiresUpgrade:!1,pos:{x:-2.2,z:-.4},halfSize:{x:.68,z:.88},seatPos:{x:-2.2,z:-.98},seatYaw:0},{id:5,label:"5\u865F\u67B1",requiresUpgrade:!0,pos:{x:-6.4,z:3.1},halfSize:{x:.68,z:.88},seatPos:{x:-6.4,z:2.52},seatYaw:0}],bi={id:"group",label:"\u591A\u4EBA\u67B1",pos:{x:-1.5,z:3.3},halfSize:{x:1.15,z:.92},seatPos:{x:-1.5,z:2.7},seatYaw:0},Fi={stove:{id:"stove",label:"\u716E\u9EB5\u7210",pos:{x:1.4,z:-6.2},halfSize:{x:.6,z:.48},facingYaw:0},griddle:{id:"griddle",label:"\u714E\u677F",pos:{x:3.4,z:-6.2},halfSize:{x:.66,z:.48},facingYaw:0},curry:{id:"curry",label:"\u5496\u55B1\u934B",pos:{x:5.4,z:-6.2},halfSize:{x:.6,z:.48},facingYaw:0},bakery:{id:"bakery",label:"\u9EB5\u5305\u6AC3",pos:{x:7.7,z:-5.9},halfSize:{x:.62,z:.56},facingYaw:-Math.PI/2},kettle:{id:"kettle",label:"\u8336\u58FA",pos:{x:8.1,z:-3.5},halfSize:{x:.52,z:.6},facingYaw:-Math.PI/2},espresso:{id:"espresso",label:"\u5496\u5561\u6A5F",pos:{x:8.1,z:-1.4},halfSize:{x:.52,z:.6},facingYaw:-Math.PI/2},cup:{id:"cup",label:"\u676F\u67B6",pos:{x:8.1,z:.7},halfSize:{x:.52,z:.6},facingYaw:-Math.PI/2},ice:{id:"ice",label:"\u51B0\u6AC3",pos:{x:8.1,z:2.7},halfSize:{x:.52,z:.54},facingYaw:-Math.PI/2},prep:{id:"prep",label:"\u5099\u9910\u677F",pos:{x:4.5,z:-2.2},halfSize:{x:.74,z:.58},facingYaw:0}},Pt=["bakery","kettle","espresso","cup","ice","stove","griddle","curry","prep"],Ve={exit_register:{id:"exit_register",label:"\u51FA\u53E3\u6536\u9280",pos:{x:-3.9,z:5.55},halfSize:{x:.74,z:.42},queueSlots:[{x:-3.9,z:6.45},{x:-4.85,z:6.45},{x:-5.8,z:6.45},{x:-6.75,z:6.45}]},packing:{id:"packing",label:"\u6253\u5305\u67B1",pos:{x:4.5,z:1.3},halfSize:{x:.66,z:.56}},cashier:{id:"cashier",label:"\u5916\u8CE3\u843D\u55AE",pos:{x:2.2,z:4.9},halfSize:{x:.92,z:.46},customerSpot:{x:2.2,z:6.18}},pickup:{id:"pickup",label:"\u5916\u8CE3\u53D6\u9910",pos:{x:5.6,z:4.9},halfSize:{x:.92,z:.46},customerSlots:[{x:5.15,z:6.18},{x:6.05,z:6.18}]},discard:{id:"discard",label:"\u68C4\u7F6E\u5340",pos:{x:-.4,z:-6.2},halfSize:{x:.42,z:.42}}},Et={fov:33,near:.5,far:140,pos:{x:10.6,y:18.8,z:20.6},lookAt:{x:0,y:.5,z:.2}},Wn=[{x:-6.4,y:4.5,z:-4.4,intensity:4.4},{x:-6.4,y:4.5,z:-.4,intensity:4.4},{x:-2.2,y:4.5,z:-4.4,intensity:4.2},{x:-2.2,y:4.5,z:-.4,intensity:4.2},{x:-1.5,y:4.5,z:3.3,intensity:4.6},{x:-3.9,y:4.5,z:5.55,intensity:4.4},{x:3.9,y:4.5,z:4.9,intensity:4.4},{x:4.5,y:4.5,z:-2.2,intensity:4.4},{x:7.5,y:4.5,z:-1.4,intensity:4.2}];function ho(s){let e=[];for(let t of Qs)(!t.requiresUpgrade||s)&&e.push({id:`table_${t.id}`,pos:t.pos,halfSize:t.halfSize});e.push({id:"group_table",pos:bi.pos,halfSize:bi.halfSize});for(let t of Pt){let i=Fi[t];e.push({id:`station_${t}`,pos:i.pos,halfSize:i.halfSize})}return e.push({id:"counter_exit_register",pos:Ve.exit_register.pos,halfSize:Ve.exit_register.halfSize}),e.push({id:"counter_packing",pos:Ve.packing.pos,halfSize:Ve.packing.halfSize}),e.push({id:"counter_cashier",pos:Ve.cashier.pos,halfSize:Ve.cashier.halfSize}),e.push({id:"counter_pickup",pos:Ve.pickup.pos,halfSize:Ve.pickup.halfSize}),e.push({id:"discard",pos:Ve.discard.pos,halfSize:Ve.discard.halfSize}),e}function Fp(s){let e=an.walkMaxX-an.walkMinX,t=an.walkMaxZ-an.walkMinZ,i=e*t-an.initialExpandedObstacleArea,n=Jt.maxX-Jt.minX,r=Jt.maxZ-Jt.minZ,a=ho(s),o=0;for(let c of a){let h=(c.halfSize.x+Oi)*2,u=(c.halfSize.z+Oi)*2;o+=h*u}let l=n*r-o;return{originalFloorWidth:an.width,originalFloorDepth:an.depth,originalFloorArea:Number((an.width*an.depth).toFixed(2)),originalWalkableWidth:Number(e.toFixed(2)),originalWalkableDepth:Number(t.toFixed(2)),originalWalkableNetArea:Number(i.toFixed(2)),newFloorWidth:q.width,newFloorDepth:q.depth,newFloorArea:Number((q.width*q.depth).toFixed(2)),newWalkableWidth:Number(n.toFixed(2)),newWalkableDepth:Number(r.toFixed(2)),newWalkableNetArea:Number(l.toFixed(2)),dimRatioX:Number((q.width/an.width).toFixed(2)),dimRatioZ:Number((q.depth/an.depth).toFixed(2)),walkableAreaRatio:Number((l/i).toFixed(2))}}var Yb={red:["scoop_red_bean","prep",1.2,["\u76DB\u7D05\u8C46\u52A0\u5976","Add red beans & milk"],"red_bean_base",["\u7D05\u8C46\u5976\u5E95","Red beans & milk"]],cola:["pour_cola","cup",.9,["\u5012\u53EF\u6A02","Pour cola"],"cola_base",["\u53EF\u6A02","Cola"]],macaroni:["cook_mac","stove",1.6,["\u716E\u901A\u7C89","Boil macaroni"],"macaroni",["\u901A\u7C89","Macaroni"]],noodles:["boil_noodles","stove",1.6,["\u70DA\u9EB5","Boil noodles"],"boiled_noodles"],vermicelli:["soak_rice_vermicelli","stove",1.5,["\u6D78\u7C73\u7C89","Soak rice noodles"],"vermicelli",["\u7C73\u7C89","Rice noodles"]],rice:["steam_rice","stove",2,["\u84B8\u767D\u98EF","Steam rice"],"steamed_rice",["\u767D\u98EF","Steamed rice"]],flat:["soften_flat_noodle","stove",1.6,["\u6D78\u8EDF\u6CB3\u7C89","Soften flat noodles"],"flat_noodles",["\u6CB3\u7C89","Flat noodles"]],wings:["marinate","prep",1.2,["\u9183\u96DE\u7FFC","Marinate wings"],"wings",["\u9183\u96DE\u7FFC","Marinated wings"]],fry:["coat","prep",1,["\u4E0A\u70B8\u7C89","Coat with batter"],"battered",["\u70B8\u7269\u62FC\u76E4","Battered snacks"]],toast:["toast_bread","griddle",1.3,["\u70D8\u591A\u58EB","Toast bread"],"toasted_bread"],eggSalad:["mix_egg","prep",1.1,["\u62CC\u86CB\u6C99\u5F8B","Mix egg salad"],"egg_salad",["\u86CB\u6C99\u5F8B","Egg salad"]],water:["pour_water","kettle",1.1,["\u659F\u71B1\u6C34","Pour hot water"],"hot_water",["\u71B1\u6C34","Hot water"]],coffee:["brew_black","espresso",1.4,["\u6C96\u5496\u5561","Brew coffee"],"black_coffee",["\u5496\u5561\u5E95","Coffee base"]],fruit:["cut_fruit","prep",1,["\u5207\u751F\u679C","Chop fruit"],"fruit",["\u9BAE\u679C","Fresh fruit"]],soda:["soda_water","cup",.8,["\u659F\u68B3\u6253","Pour soda"],"soda",["\u68B3\u6253\u5E95","Soda"]],tea:["brew_tea","kettle",1.4,["\u7172\u8336","Brew tea"],"brewed_tea"],sweet:["dip_egg_bread","prep",1.2,["\u6CBE\u86CB\u6F3F","Dip in egg"],"egg_bread"]},jr={ham_mac:[["\u706B\u817F\u901A\u7C89","Ham Macaroni"],32,"noodles",15306642,"macaroni","prep",["\u52A0\u706B\u817F\u4E0A\u6E6F","Add ham & broth"]],satay_beef:[["\u6C99\u55F2\u725B\u9EB5","Satay Beef Noodles"],39,"noodles",10310440,"noodles","curry",["\u6DCB\u6C99\u55F2\u725B\u8089","Add satay beef"]],mustard_pork:[["\u96EA\u83DC\u8089\u7D72\u7C73","Pickled Greens & Pork"],38,"noodles",8296517,"vermicelli","griddle",["\u7092\u96EA\u83DC\u8089\u7D72","Fry pork & greens"]],diced_pork:[["\u4E94\u9999\u8089\u4E01\u9EB5","Spiced Pork Noodles"],38,"noodles",13061933,"noodles","prep",["\u52A0\u4E94\u9999\u8089\u4E01","Top with spiced pork"]],chicken_noodles:[["\u96DE\u6252\u516C\u4ED4\u9EB5","Chicken Steak Ramen"],44,"noodles",14320939,"noodles","griddle",["\u714E\u96DE\u6252","Sear chicken"]],fish_vermicelli:[["\u9B5A\u86CB\u7C73\u7C89","Fish Ball Vermicelli"],35,"noodles",16772294,"vermicelli","curry",["\u716E\u9B5A\u86CB\u6E6F","Ladle fish ball soup"]],wonton:[["\u9BAE\u8766\u96F2\u541E\u9EB5","Shrimp Wonton Noodles"],42,"noodles",16758136,"noodles","stove",["\u707C\u96F2\u541E","Poach wontons"]],bbq_rice:[["\u53C9\u71D2\u714E\u86CB\u98EF","BBQ Pork & Egg Rice"],48,"rice",13319466,"rice","griddle",["\u53C9\u71D2\u714E\u86CB","Fry egg & BBQ pork"]],corn_rice:[["\u7C9F\u7C73\u8089\u7C92\u98EF","Sweetcorn Pork Rice"],45,"rice",16764469,"rice","curry",["\u716E\u7C9F\u7C73\u8089\u7C92","Simmer pork & corn"]],brisket:[["\u5496\u55B1\u725B\u8169\u98EF","Brisket Curry Rice"],58,"rice",9720607,"rice","curry",["\u6DCB\u5496\u55B1\u725B\u8169","Spoon on brisket curry"]],prawn_rice:[["\u6ED1\u86CB\u8766\u4EC1\u98EF","Shrimp & Egg Rice"],55,"rice",16756070,"rice","griddle",["\u7092\u6ED1\u86CB\u8766\u4EC1","Scramble eggs & shrimp"]],baked_pork:[["\u7117\u8C6C\u6252\u98EF","Baked Pork Chop Rice"],62,"rice",14906406,"rice","griddle",["\u7117\u829D\u58EB\u8C6C\u6252","Bake cheesy pork chop"]],baked_seafood:[["\u7117\u6D77\u9BAE\u98EF","Baked Seafood Rice"],68,"rice",16772244,"rice","griddle",["\u7117\u767D\u6C41\u6D77\u9BAE","Bake creamy seafood"]],baked_chicken:[["\u7117\u96DE\u7687\u98EF","Chicken \xE0 la King"],59,"rice",16764017,"rice","griddle",["\u7117\u96DE\u7687\u6C41","Bake in chicken sauce"]],chicken_rice:[["\u6D77\u5357\u96DE\u98EF","Hainan Chicken Rice"],58,"rice",16176791,"rice","prep",["\u65AC\u96DE\u914D\u8591\u84C9","Carve chicken & add ginger"]],roast_duck:[["\u71D2\u9D28\u98EF","Roast Duck Rice"],52,"rice",10237224,"rice","prep",["\u65AC\u71D2\u9D28","Carve roast duck"]],singapore:[["\u661F\u6D32\u7092\u7C73","Singapore Noodles"],51,"noodles",14986279,"vermicelli","griddle",["\u5496\u55B1\u7092\u7C73","Fry with curry"]],rib_noodles:[["\u8C49\u6912\u6392\u9AA8\u7092\u9EB5","Black Bean Rib Noodles"],54,"noodles",7487533,"noodles","griddle",["\u7092\u8C49\u6912\u6392\u9AA8","Fry black bean ribs"]],fukien:[["\u798F\u5EFA\u7092\u98EF","Fukien Fried Rice"],58,"rice",10639395,"rice","griddle",["\u7092\u98EF\u52FE\u82A1","Fry rice & thicken sauce"]],yangzhou:[["\u63DA\u5DDE\u7092\u98EF","Yangzhou Fried Rice"],49,"rice",16093561,"rice","griddle",["\u8766\u4EC1\u53C9\u71D2\u7092\u98EF","Fry shrimp & BBQ pork"]],wet_beef:[["\u6FD5\u7092\u725B\u6CB3","Beef Ho Fun in Gravy"],54,"noodles",7551013,"flat","griddle",["\u725B\u8089\u6253\u82A1","Wok-fry with beef gravy"]],soy_noodles:[["\u8C49\u6CB9\u7687\u7092\u9EB5","Soy Sauce Noodles"],36,"noodles",9262383,"noodles","griddle",["\u8C49\u6CB9\u7687\u7092\u9EB5","Toss in soy sauce"]],salty_fish:[["\u9E79\u9B5A\u96DE\u7C92\u7092\u98EF","Salted Fish Fried Rice"],53,"rice",12889220,"rice","griddle",["\u7206\u9999\u9E79\u9B5A\u96DE\u7C92","Fry salted fish & chicken"]],swiss_wings:[["\u745E\u58EB\u96DE\u7FFC","Sweet Soy Wings"],36,"snacks",9060644,"wings","curry",["\u745E\u58EB\u6C41\u7086\u96DE\u7FFC","Braise in sweet soy"]],fried_leg:[["\u70B8\u96DE\u9AC0","Fried Chicken Leg"],32,"snacks",12084520,"fry","griddle",["\u70B8\u8106\u96DE\u9AC0","Fry chicken leg"]],fries:[["\u70B8\u85AF\u689D","Chips"],24,"snacks",16764504,"fry","griddle",["\u70B8\u85AF\u689D","Fry chips"]],spicy_wings:[["\u6912\u9E7D\u96DE\u7FFC","Pepper Wings"],39,"snacks",12946498,"wings","griddle",["\u6912\u9E7D\u714E\u96DE\u7FFC","Pepper-fry wings"]],squid:[["\u70B8\u9B77\u9B5A\u9B1A","Crispy Squid"],38,"snacks",16036457,"fry","griddle",["\u70B8\u9B77\u9B5A\u9B1A","Fry squid"]],double_egg:[["\u96D9\u86CB\u591A\u58EB","Double Egg Toast"],28,"bakery",16768069,"toast","griddle",["\u714E\u96D9\u86CB","Fry two eggs"]],peanut_toast:[["\u5976\u91AC\u591A","Peanut Milk Toast"],24,"bakery",11823410,"toast","prep",["\u643D\u82B1\u751F\u91AC\u7149\u5976","Spread peanut butter & milk"]],coconut_bun:[["\u96DE\u5C3E\u5305","Coconut Bun"],16,"bakery",16772548,null,"bakery",["\u62CE\u96DE\u5C3E\u5305","Take coconut bun"]],mexican_bun:[["\u58A8\u897F\u54E5\u5305","Mexican Bun"],17,"bakery",12417347,null,"bakery",["\u62CE\u58A8\u897F\u54E5\u5305","Take Mexican bun"]],sausage_bun:[["\u8178\u4ED4\u5305","Sausage Bun"],19,"bakery",12075575,null,"bakery",["\u62CE\u8178\u4ED4\u5305","Take sausage bun"]],egg_bun:[["\u86CB\u6C99\u5F8B\u5305","Egg Salad Roll"],25,"bakery",16768158,"eggSalad","prep",["\u593E\u86CB\u6C99\u5F8B\u5305","Fill roll with egg salad"]],horlicks:[["\u597D\u7ACB\u514B","Malted Milk"],22,"hot",15054971,"water","cup",["\u6C96\u597D\u7ACB\u514B","Stir in malt"]],ovaltine:[["\u963F\u83EF\u7530","Chocolate Malt"],22,"hot",8604456,"water","cup",["\u6C96\u963F\u83EF\u7530","Stir in chocolate malt"]],lemon_coffee:[["\u6AB8\u5561","Lemon Coffee"],26,"hot",5386277,"coffee","prep",["\u52A0\u6AB8\u6AAC\u7247","Add lemon"]],ribena:[["\u5229\u8CD3\u7D0D","Blackcurrant Soda"],25,"iced",9381721,"soda","ice",["\u52A0\u9ED1\u52A0\u4F96\u5B50\u51B0","Add blackcurrant ice"]],almond:[["\u674F\u971C","Almond Milk"],24,"hot",16773069,"water","cup",["\u62CC\u674F\u4EC1\u7C89","Mix almond powder"]],fresh_bean:[["\u9BAE\u5976\u7D05\u8C46\u51B0","Fresh Milk Bean Ice"],31,"iced",16107471,"red","ice",["\u52A0\u9BAE\u5976\u788E\u51B0","Add milk & crushed ice"]],pineapple_ice:[["\u83E0\u863F\u51B0","Pineapple Ice"],29,"iced",16368442,"fruit","ice",["\u83E0\u863F\u52A0\u51B0","Ice pineapple"]],fruit_ice:[["\u96DC\u679C\u51B0","Fruit Punch"],30,"iced",15631969,"fruit","ice",["\u96DC\u679C\u52A0\u51B0","Ice fruit punch"]],black_cow:[["\u9ED1\u725B","Cola Float"],32,"iced",5977133,"cola","ice",["\u52A0\u6731\u53E4\u529B\u96EA\u7CD5","Add chocolate ice cream"]],royal_tea:[["\u7279\u6FC3\u8336\u8D70","Royal Milk Tea"],36,"hot",11560258,"tea","cup",["\u7279\u6FC3\u8336\u52A0\u7149\u5976","Blend strong tea & condensed milk"]],giant_toast:[["\u5DE8\u578B\u897F\u591A","Giant French Toast"],55,"bakery",16757573,"sweet","griddle",["\u714E\u539A\u897F\u591A\u6DCB\u871C\u7CD6","Fry thick toast & drizzle honey"]],boss_set:[["\u8001\u95C6\u7279\u9910","Boss Special"],88,"rice",11088178,"rice","griddle",["\u714E\u725B\u6252\u96D9\u86CB","Sear steak & two eggs"]]};function Zb(s){let[e,t,i,,n,r,a]=jr[s],o=i==="hot"||i==="iced"?i:void 0,l=o?"drink":i==="bakery"?"bakery":"hot",c=["finish_"+s,r,n?r==="griddle"?2.1:1.1:0,a];return{names:e,price:t,variant:o,category:l,steps:n?[Yb[n],c]:[c]}}var jb={egg_tart:{names:["\u86CB\u64BB","Egg Tart"],price:16,category:"bakery",steps:[["take_tart","bakery",0,["\u62CE\u86CB\u64BB","Pick up egg tart"]]]},condensed_toast:{names:["\u5976\u6CB9\u591A\u58EB","Condensed Milk Toast"],price:24,category:"bakery",steps:[["toast_bread","griddle",1.6,["\u70D8\u591A\u58EB","Toast bread"],"toasted_bread"],["spread_condensed","prep",.9,["\u643D\u725B\u6CB9\u7149\u5976","Add butter & condensed milk"]]]},corned_beef_egg:{names:["\u54B8\u725B\u8089\u86CB\u6CBB","Corned Beef & Egg Sandwich"],price:34,category:"hot",steps:[["scramble_corned","griddle",1.8,["\u7092\u54B8\u725B\u8089\u86CB","Scramble corned beef & egg"],"corned_egg",["\u54B8\u725B\u8089\u7092\u86CB","Corned beef scramble"]],["assemble_corned","prep",.9,["\u593E\u4E09\u6587\u6CBB","Assemble sandwich"]]]},beef_hor_fun:{names:["\u4E7E\u7092\u725B\u6CB3","Beef Chow Fun"],price:52,category:"hot",steps:[["soften_flat_noodle","stove",1.6,["\u6D78\u8EDF\u6CB3\u7C89","Soften flat noodles"],"flat_noodles",["\u6CB3\u7C89","Flat noodles"]],["wok_beef","griddle",2.3,["\u731B\u706B\u7092\u725B\u6CB3","Wok-fry beef & noodles"]]]},tomato_pork_rice:{names:["\u756A\u8304\u8C6C\u6252\u98EF","Tomato Pork Chop Rice"],price:54,category:"hot",steps:[["steam_rice","stove",2,["\u84B8\u767D\u98EF","Steam rice"],"steamed_rice",["\u767D\u98EF","Steamed rice"]],["sear_pork","griddle",2.1,["\u714E\u8C6C\u6252","Sear pork chop"],"pork_rice_base",["\u8C6C\u6252\u98EF\u5E95","Pork chop over rice"]],["plate_tomato","prep",.9,["\u6DCB\u756A\u8304\u6C41","Spoon on tomato sauce"]]]},lemon_cola:{names:["\u54B8\u6AB8\u6A02","Salted Lemon Cola"],price:26,category:"drink",variant:"iced",steps:[["pour_cola","cup",.9,["\u5012\u53EF\u6A02","Pour cola"],"cola_base",["\u53EF\u6A02","Cola"]],["muddle_salted_lemon","prep",1,["\u58D3\u54B8\u6AB8\u6AAC","Crush salted lemon"],"salted_lemon_cola",["\u54B8\u6AB8\u53EF\u6A02\u5E95","Salted lemon cola base"]],["ice_cola","ice",.8,["\u52A0\u51B0","Add ice"]]]},red_bean_ice:{names:["\u7D05\u8C46\u51B0","Red Bean Ice"],price:29,category:"drink",variant:"iced",steps:[["scoop_red_bean","prep",1.2,["\u76DB\u7D05\u8C46\u52A0\u5976","Add red beans & milk"],"red_bean_base",["\u7D05\u8C46\u5976\u5E95","Red beans & milk"]],["ice_red_bean","ice",1,["\u52A0\u788E\u51B0","Add crushed ice"]]]},hot_lemon_water:{names:["\u71B1\u6AB8\u6C34","Hot Lemon Water"],price:18,category:"drink",variant:"hot",steps:[["pour_water","kettle",1.1,["\u659F\u71B1\u6C34","Pour hot water"],"hot_water",["\u71B1\u6C34","Hot water"]],["slice_hot_lemon","prep",.9,["\u52A0\u6AB8\u6AAC\u7247","Add lemon slices"]]]}},Xn={...jb,...Object.fromEntries(Object.keys(jr).map(s=>[s,Zb(s)]))},gs=Object.keys(Xn);function Jr(s){return Object.hasOwn(Xn,s)?Xn[s]:void 0}var Sn=(s,e)=>s[e==="en"?1:0],Qr=gs.flatMap(s=>{let e=Xn[s];return e.steps.map(([t,i,n,r,a,o],l)=>({id:t,station:i,duration:n,words:r,item:o,index:l,recipe:s,next:a,input:l?e.steps[l-1][4]??"":"",output:a?{kind:"prep",item:a}:{kind:"dish",recipe:s}}))});function Sc(s){return s?s.kind==="prep"?s.item:s.kind==="dish"?s.recipe:"bag":""}var Up=new Map(gs.map(s=>[s,Qr.filter(e=>e.recipe===s)])),uo=new Map,wc=new Map;for(let s of Qr)uo.has(s.station)||uo.set(s.station,[]),uo.get(s.station).push(s),wc.set(s.id,s.words);var fo=new Map,Jb=["hk_cafe_lang","hk_cafe_market_v1","hk_cafe_audio_v1"],pi,vu=!1,Mu=!1,Ec=!1,Su=!1,wu=0,Hp=-1/0,Gp,er=()=>Gp?.(),zp=async(s,e,t)=>{let i;try{return await Promise.race([s,new Promise(n=>{i=setTimeout(()=>n(e),t)})])}catch{return e}finally{clearTimeout(i)}};async function Vp(){let s=window.bridge;if(!s)return;document.addEventListener("visibilitychange",er);let e=!1;try{e=await zp(Promise.resolve(s.initialize()).then(()=>!0),!1,4200)}catch{}if(e){pi=s;try{vu=pi.platform.isPaused===!0,Mu=pi.platform.isAudioEnabled===!1;let t=pi.EVENT_NAME;pi.platform.on(t.PAUSE_STATE_CHANGED,i=>{vu=i===!0,er()}),pi.platform.on(t.AUDIO_STATE_CHANGED,i=>{Mu=i===!1,er()}),pi.advertisement.on(t.INTERSTITIAL_STATE_CHANGED,i=>{i==="opened"&&(window.clearTimeout(wu),Ec=!0,er()),(i==="closed"||i==="failed")&&Tc()}),pi.setGameLoadingProgress(30),await Promise.all(Jb.map(async i=>{try{let n=await zp(pi.storage.get(i),null,1150);typeof n=="string"?fo.set(i,n):n!==null&&typeof n=="object"&&fo.set(i,JSON.stringify(n))}catch{}}))}catch{}}}function Wp(){return pi?.platform.language}var $n=()=>document.hidden||vu||Ec,Xp=()=>$n()||Mu;function $p(s){Gp=s,er()}function Wi(s){if(fo.has(s))return fo.get(s);try{return window.localStorage.getItem(s)}catch{return null}}function qn(s,e){if(Wi(s)!==e){fo.set(s,e);try{window.localStorage.setItem(s,e)}catch{}try{pi&&Promise.resolve(pi.storage.set(s,e)).catch(()=>{})}catch{}}}function Tu(){if(!Su){Su=!0;try{pi?.setGameLoadingProgress(100),pi?.platform.sendMessage("game_ready")}catch{}}}function Tc(){window.clearTimeout(wu),Ec=!1,er()}function tr(s){if(!(!Su||$n()||performance.now()-Hp<9e4))try{if(!pi?.advertisement.isInterstitialSupported)return;Ec=!0,Hp=performance.now(),er(),wu=window.setTimeout(Tc,4200),Promise.resolve(pi.advertisement.showInterstitial(s)).catch(Tc)}catch{Tc()}}var Ac=new Map;function qp(s,e="\u4E92\u52D5"){try{s?window.pillowfort?.gamepad?.setControls({dpad:"wasd",a:{label:e,key:"E"}}):window.pillowfort?.gamepad?.setControls(null)}catch{}}async function Kp(s){try{if(window.pillowfort?.storage?.get)return await Promise.race([window.pillowfort.storage.get(s),new Promise(e=>setTimeout(()=>e(null),300))])}catch{}try{return Wi(s)??Ac.get(s)??null}catch{return Ac.get(s)??null}}async function Yp(s,e){try{if(window.pillowfort?.storage?.set){await Promise.race([window.pillowfort.storage.set(s,e),new Promise(t=>setTimeout(t,300))]);return}}catch{}try{qn(s,e),Ac.set(s,e)}catch{Ac.set(s,e)}}var po="hk_cafe_lang",Qb={"zh-HK":{"game.title":"\u6E2F\u5F0F\u8336\u8A18","lang.toggleLabel":"\u7E41/EN","lang.switchAria":"\u5207\u63DB\u8A9E\u8A00\uFF1A\u7E41\u9AD4\u4E2D\u6587 / English","lang.switchTitle":"\u5207\u63DB\u8A9E\u8A00 (\u7E41/EN)","touch.interact":"\u4E92\u52D5","title.start":"\u958B\u8216","market.title":"\u7121\u76E1\u591C\u5E02","market.best":"\u6700\u4F73\uFF1A{n} \u55AE","market.tier":"\u591C\u5E02 \xB7 {n}","market.lives":"\u53EF\u8D70\u55AE {n} \u6B21","market.stop":"\u6536\u6A94\u8A08\u5206","market.home":"\u8FD4\u56DE\u4E3B\u9801","market.open":"\u591C\u5E02\u958B\u6A94\uFF01","title.menu":"\u9910\u724C","title.helpAria":"\u73A9\u6CD5\u8AAA\u660E","hud.night":"\u7B2C{n}\u665A","hud.nightAria":"\u71DF\u696D\u665A\u6578","hud.timerAria":"\u6642\u9593","hud.clearing":"\u6E05\u5834","hud.cashAria":"\u73FE\u91D1","hud.ordersAria":"\u8A02\u55AE\u9032\u5EA6","hud.checkoutAria":"\u51FA\u53E3\u6536\u9280\u6392\u968A","hud.queueAria":"\u9580\u5916\u7B49\u4F4D","hud.menu":"\u9910\u724C","hud.menuAria":"\u9910\u724C","hud.helpAria":"\u73A9\u6CD5\u8AAA\u660E","hud.soundOnAria":"\u8072\u6548","hud.soundOffAria":"\u975C\u97F3\u4E2D","hud.pauseAria":"\u66AB\u505C","hud.resumeAria":"\u7E7C\u7E8C","hud.heldAria":"\u624B\u4E0A\u98DF\u7269","hud.emptyHands":"\u7A7A\u624B","menu.title":"\u8336\u8A18\u9910\u724C ({count}\u6B3E)","menu.close":"\u6536\u8D77\u9910\u724C","help.title":"\u9EDE\u73A9\uFF1F","help.ctrlTag":"\u64CD\u63A7","help.ctrlBody":"WASD\u8D70\u52D5 \u30FB <b>E</b> \u4E92\u52D5 \u30FB <b>1/2</b> \u63C0\u51B7\u71B1 \u30FB <b>C</b> \u9910\u724C","help.dineTag":"\u5802\u98DF","help.dineBody":"\u843D\u55AE \u2192 \u4F9D\u6B65\u9A5F\u716E\u9910 \u2192 \u4E0A\u83DC \u2192 <b>\u57F7\u67B1</b>","help.checkoutTag":"\u51FA\u53E3\u6536\u9280","help.checkoutBody":"\u5802\u98DF/\u591A\u4EBA\u98DF\u5B8C\u6392\u968A\uFF0C\u884C\u53BB\u51FA\u53E3\u6309 <b>E \u57CB\u55AE</b>\u5148\u6536\u9322","help.takeawayTag":"\u5916\u8CE3","help.takeawayBody":"\u5916\u8CE3\u843D\u55AE \u2192 \u6253\u5305\u67B1 \u2192 \u53D6\u9910\u4EA4\u9910\u5373\u6536\u9322","help.groupTag":"\u591A\u4EBA","help.groupBody":"2 \u6B3E\u9910\u4E0A\u9F4A \u2192 \u51FA\u53E3\u6536\u9280\u57CB\u55AE\u4E00\u6B21","help.close":"\u660E\u6652","pause.title":"\u66AB\u505C","pause.resume":"\u7E7C\u7E8C","pause.restart":"\u91CD\u73A9","summary.title":"\u7B2C {n} \u665A\u7D50\u7B97","summary.orders":"\u8A02\u55AE","summary.lost":"\u6D41\u5931","summary.tonight":"\u4ECA\u665A","summary.cash":"\u73FE\u91D1","summary.nextNight":"\u7B2C {n} \u665A \u2192","upg.fastPrep.name":"\u5FEB\u624B\u7210\u982D","upg.fastPrep.sub":"\u88FD\u4F5C\u5FEB 38%","upg.extraTable.name":"\u52A0\u958B 5 \u865F\u67B1","upg.extraTable.sub":"\u591A 1 \u5F35\u5361\u4F4D","upg.owned":"\u5DF2\u5347\u7D1A \u2713","gameover.win":"\u5927\u65FA\u5E02\uFF01","gameover.done":"\u71DF\u696D\u5B8C\u7D50","gameover.goal":"\u76EE\u6A19","gameover.revenue":"\u7E3D\u984D","gameover.lost":"\u6D41\u5931","gameover.cash":"\u73FE\u91D1","gameover.replay":"\u518D\u73A9\u4E00\u6B21","table.number":"{n}\u865F\u67B1","table.group":"\u591A\u4EBA\u67B1","ledger.priority":"\u512A\u5148","ledger.trackPriority":"\u8FFD\u8E64\u6700\u6025\u8A02\u55AE\uFF1A{table}\uFF0C{dish}","ledger.expand":"\u5C55\u958B\u8A02\u55AE","ledger.collapse":"\u6536\u8D77\u8A02\u55AE","badge.discard":"\u68C4\u7F6E","badge.clearTable":"\u57F7\u67B1","badge.order":"\u843D\u55AE","badge.groupOrder":"\u591A\u4EBA\u843D\u55AE","badge.takeawayOrder":"\u5916\u8CE3\u843D\u55AE","badge.eating":"\u{1F60B} \u98DF\u7DCA","badge.queuePos":"\u6392{n}","action.clearTable":"\u57F7\u67B1","action.takeOrder":"\u843D\u55AE","action.serve":"\u4E0A\u83DC","action.checkoutPay":"\u57CB\u55AE ${amount}","action.waitCheckout":"\u7B49\u5BA2\u57CB\u55AE","action.handsFull":"\u96D9\u624B\u5DF2\u6EFF","action.pickupItem":"\u651E{item}","action.takeawayOrder":"\u5916\u8CE3\u843D\u55AE","action.pack":"\u6253\u5305","action.handoff":"\u4EA4\u9910","action.packFirst":"\u8981\u5148\u6253\u5305","action.discard":"\u68C4\u7F6E\u91CD\u6574","next.serveOrPack":"\u4E0A\u83DC/\u6253\u5305","next.deliver":"\u9001\u9910","next.pickupCounter":"\u5916\u8CE3\u53D6\u9910","next.handoff":"\u4EA4\u9910","toast.openShop":"\u958B\u8216\uFF01","toast.openNight":"\u7B2C {n} \u665A \u958B\u8216\uFF01","toast.rush":"\u5C3E\u5E02\u9AD8\u5CF0\uFF01","toast.combo":"\u6E96\u6642\u9023\u55AE \xD7{n}","popup.scorched":"\u904E\u706B\uFF01","toast.clearing":"\u622A\u55AE\u6E05\u5834\uFF01\u6536\u9F4A\u5C3E\u55AE","toast.tutDineIn":"\u5802\u98DF\uFF1A\u843D\u55AE \u2192 \u4E0A\u83DC \u2192 \u51FA\u53E3\u6536\u9280\u57CB\u55AE","toast.tutTakeaway":"\u5916\u8CE3\uFF1A\u843D\u55AE \u2192 \u6253\u5305 \u2192 \u53D6\u9910\u5373\u6536\u9322","toast.tutGroup":"\u591A\u4EBA\uFF1A\u5169\u9053\u4E0A\u9F4A \u2192 \u51FA\u53E3\u6536\u9280\u57CB\u55AE","toast.tutCheckout":"\u5BA2\u4EBA\u53BB\u51FA\u53E3\u6536\u9280\u6392\u968A\uFF0C\u6309 E \u57CB\u55AE\uFF01","toast.tableLeft":"{table} \u7B49\u5514\u5207\uFF01","toast.groupLeft":"\u591A\u4EBA\u67B1 \u7B49\u5514\u5207\uFF01","toast.checkoutLeft":"\u6536\u9280\u6392\u968A\u7B49\u5514\u5207\uFF01","toast.takeawayLeft":"\u5916\u8CE3\u5BA2 \u7B49\u5514\u5207\uFF01","toast.emptyHands":"\u7A7A\u624B\uFF01","toast.bagToPickup":"\u5916\u8CE3\u888B\u8981\u53BB\u53D6\u9910\uFF01","toast.prepNotReady":"{item} \u672A\u6574\u597D\uFF01{hint}","toast.prepNotReadyShort":"{item} \u672A\u6574\u597D\uFF01","toast.wrongTableTemp":"{table}\u8981{recipe}\uFF08\u51B7\u71B1\u5514\u5571\uFF09","toast.wrongTableDish":"{table}\u8981{recipe}\uFF0C\u5514\u4FC2{held}","toast.alreadyServed":"\u5DF2\u6709{recipe}\uFF01","toast.wrongGroupPair":"\u591A\u4EBA\u67B1\u8981{first}\uFF0B{second}","toast.wrongGroupSingle":"\u591A\u4EBA\u67B1\u4EF2\u6B20{recipe}","toast.noMatchingTakeaway":"\u7121\u5C0D\u61C9\u5916\u8CE3\u55AE\uFF01","toast.packFirst":"\u53BB\u6253\u5305\u67B1\u6253\u5305\u5148\uFF01","toast.customerGone":"\u5BA2\u4EBA\u5DF2\u96E2\u958B\uFF01","toast.handsFull":"\u96D9\u624B\u5DF2\u6EFF\uFF01\u5148\u653E\u4F4E\u6216\u68C4\u7F6E","toast.wrongIngredient":"\u6750\u6599\u5514\u5571\uFF0C\u53BB\u68C4\u7F6E\u5340\u91CD\u6574","popup.ready":"{item} \u6574\u597D\uFF01","popup.dineIn":"\u5802\u98DF\uFF01","popup.takeaway":"\u5916\u8CE3\uFF01","popup.group":"\u591A\u4EBA\u5957\u9910\uFF01","popup.left":"\u8D70\u5497\uFF01","popup.groupLeft":"\u591A\u4EBA\u67B1\u8D70\u5497\uFF01","popup.clearAndPay":"\u57F7\u67B1\uFF0B\u57CB\u55AE\uFF01","popup.goPay":"\u53BB\u51FA\u53E3\u57CB\u55AE\uFF01","popup.walkout":"\u8D70\u55AE\uFF01","popup.takeawayNumLeft":"{code} \u8D70\u5497\uFF01","popup.takeawayLeft":"\u5916\u8CE3\u8D70\u5497\uFF01","popup.cleaned":"\u57F7\u4E7E\u6DE8\uFF01","popup.orderItem":"{item}\uFF01","popup.serveTip":"\u958B\u9910 \u2605+${tip}","popup.serveGood":"\u958B\u9910\uFF01","popup.wrongDish":"\u932F\u9910\uFF01","popup.comboDoneTip":"\u5957\u9910\u9F4A \u2605+${tip}","popup.comboDone":"\u5957\u9910\u9F4A\uFF01","popup.paidTip":"+${amount} \u57CB\u55AE\u2605","popup.paid":"+${amount} \u57CB\u55AE","popup.packed":"{code} \u6253\u5305\u597D\uFF01","popup.takeawayPaidTip":"+${amount} \u5916\u8CE3\u2605","popup.takeawayPaid":"+${amount} \u5916\u8CE3","popup.pickedUp":"\u651E\u8D77 {item}","popup.discarded":"\u5DF2\u68C4\u7F6E\u91CD\u6574","sign.menuTitle":"\u6E2F \u5F0F \u8336 \u8A18","sign.menuLine1":"\u83E0\u863F\u5305$18\u30FB\u83E0\u863F\u6CB9$25\u30FB\u5976\u8336$20\u30FB\u9910\u86CB\u9EB5$38","sign.menuLine2":"\u897F\u591A$32\u30FB\u516C\u53F8\u6CBB$36\u30FB\u9B5A\u86CB$28\u30FB\u5802\u98DF\u51FA\u53E3\u57CB\u55AE","sign.neonTitle":"\u6E2F \u5F0F \u8336 \u8A18","sign.neonSub":"\u5802\u98DF \u30FB \u5916\u8CE3 \u30FB \u5976\u8336"},en:{"game.title":"Hong Kong Caf\xE9","lang.toggleLabel":"\u7E41/EN","lang.switchAria":"Switch Language: Traditional Chinese / English","lang.switchTitle":"Switch Language (\u7E41/EN)","touch.interact":"Act","title.start":"Open Shop","market.title":"Endless Night Market","market.best":"Best: {n} orders","market.tier":"Market \xB7 {n}","market.lives":"{n} misses left","market.stop":"Close & Score","market.home":"Main Menu","market.open":"Night Market is open!","title.menu":"Menu","title.helpAria":"How to Play","hud.night":"Night {n}","hud.nightAria":"Current Night","hud.timerAria":"Shift Timer","hud.clearing":"Closing","hud.cashAria":"Cash","hud.ordersAria":"Order Goal","hud.checkoutAria":"Exit Checkout Queue","hud.queueAria":"Waiting Outside","hud.menu":"Menu","hud.menuAria":"Recipe Menu","hud.helpAria":"How to Play","hud.soundOnAria":"Sound On","hud.soundOffAria":"Muted","hud.pauseAria":"Pause","hud.resumeAria":"Resume","hud.heldAria":"Held Item","hud.emptyHands":"Empty","menu.title":"Caf\xE9 Menu ({count} Items)","menu.close":"Close Menu","help.title":"How to Play","help.ctrlTag":"Controls","help.ctrlBody":"WASD Move \xB7 <b>E</b> Act \xB7 <b>1/2</b> Hot/Iced \xB7 <b>C</b> Menu","help.dineTag":"Dine-In","help.dineBody":"Order \u2192 Cook Steps \u2192 Serve \u2192 <b>Clear Table</b>","help.checkoutTag":"Checkout","help.checkoutBody":"Diners queue at exit register \u2014 press <b>E Pay</b> to collect","help.takeawayTag":"To-Go","help.takeawayBody":"Take Order \u2192 Pack at Bench \u2192 Handoff at Pickup","help.groupTag":"Group","help.groupBody":"Serve both dishes \u2192 Pays once at Exit Checkout","help.close":"Got It","pause.title":"Paused","pause.resume":"Resume","pause.restart":"Restart","summary.title":"Night {n} Summary","summary.orders":"Orders","summary.lost":"Lost","summary.tonight":"Tonight","summary.cash":"Cash","summary.nextNight":"Night {n} \u2192","upg.fastPrep.name":"Turbo Burners","upg.fastPrep.sub":"38% faster prep","upg.extraTable.name":"Unlock Table 5","upg.extraTable.sub":"+1 dining booth","upg.owned":"Owned \u2713","gameover.win":"Full House!","gameover.done":"Shift Complete","gameover.goal":"Goal","gameover.revenue":"Revenue","gameover.lost":"Lost","gameover.cash":"Cash","gameover.replay":"Play Again","table.number":"Table {n}","table.group":"Group","ledger.priority":"Next up","ledger.trackPriority":"Track most urgent: {table}, {dish}","ledger.expand":"Expand orders","ledger.collapse":"Collapse orders","badge.discard":"Trash","badge.clearTable":"Clear","badge.order":"Order","badge.groupOrder":"Group Order","badge.takeawayOrder":"To-Go Order","badge.eating":"\u{1F60B} Eating","badge.queuePos":"Q{n}","action.clearTable":"Clear","action.takeOrder":"Order","action.serve":"Serve","action.checkoutPay":"Pay ${amount}","action.waitCheckout":"Walking to Pay","action.handsFull":"Hands Full","action.pickupItem":"Take {item}","action.takeawayOrder":"To-Go Order","action.pack":"Pack","action.handoff":"Handoff","action.packFirst":"Pack First","action.discard":"Discard","next.serveOrPack":"Serve/Pack","next.deliver":"Deliver","next.pickupCounter":"Pickup","next.handoff":"Handoff","toast.openShop":"Shop Open!","toast.openNight":"Night {n} Open!","toast.rush":"Late Rush!","toast.combo":"On-time combo \xD7{n}","popup.scorched":"Overcooked!","toast.clearing":"Last Orders! Finish Remaining","toast.tutDineIn":"Dine-In: Order \u2192 Serve \u2192 Pay at Exit Register","toast.tutTakeaway":"To-Go: Order \u2192 Pack \u2192 Handoff & Collect","toast.tutGroup":"Group: Serve Both \u2192 Pay at Exit Register","toast.tutCheckout":"Guest queued at Exit Register \u2014 press E to Pay!","toast.tableLeft":"{table} ran out of patience!","toast.groupLeft":"Group table walked out!","toast.checkoutLeft":"Checkout guest left!","toast.takeawayLeft":"To-Go guest left!","toast.emptyHands":"Hands empty!","toast.bagToPickup":"Take bagged orders to Pickup!","toast.prepNotReady":"{item} not done! {hint}","toast.prepNotReadyShort":"{item} not finished!","toast.wrongTableTemp":"{table} needs {recipe} (wrong temperature)","toast.wrongTableDish":"{table} needs {recipe}, not {held}","toast.alreadyServed":"Already served {recipe}!","toast.wrongGroupPair":"Group needs {first} + {second}","toast.wrongGroupSingle":"Group still needs {recipe}","toast.noMatchingTakeaway":"No matching To-Go order!","toast.packFirst":"Pack it at Packing Bench first!","toast.customerGone":"Guest already left!","toast.handsFull":"Hands full! Serve or discard","toast.wrongIngredient":"Wrong item \u2014 discard to reset","popup.ready":"{item} Ready!","popup.dineIn":"Dine-In!","popup.takeaway":"To-Go!","popup.group":"Group Combo!","popup.left":"Left!","popup.groupLeft":"Group Left!","popup.clearAndPay":"Clear + Pay!","popup.goPay":"Pay at Exit!","popup.walkout":"Walkout!","popup.takeawayNumLeft":"{code} Left!","popup.takeawayLeft":"To-Go Left!","popup.cleaned":"Cleared!","popup.orderItem":"{item}!","popup.serveTip":"Served \u2605+${tip}","popup.serveGood":"Served!","popup.wrongDish":"Wrong!","popup.comboDoneTip":"Combo \u2605+${tip}","popup.comboDone":"Combo Done!","popup.paidTip":"+${amount} Paid\u2605","popup.paid":"+${amount} Paid","popup.packed":"{code} Packed!","popup.takeawayPaidTip":"+${amount} To-Go\u2605","popup.takeawayPaid":"+${amount} To-Go","popup.pickedUp":"Took {item}","popup.discarded":"Discarded","sign.menuTitle":"HONG KONG CAF\xC9","sign.menuLine1":"Bolo Bun $18 \xB7 Milk Tea $20 \xB7 Noodles $38","sign.menuLine2":"Toast $32 \xB7 Club $36 \xB7 Fishballs $28 \xB7 Pay at Exit","sign.neonTitle":"HK CAF\xC9","sign.neonSub":"DINE-IN \xB7 TO-GO \xB7 MILK TEA"}},Rc={"zh-HK":{pineapple_bun:{name:"\u83E0\u863F\u5305",short:"\u83E0\u863F\u5305",stepSummary:"\u9EB5\u5305\u6AC3\u5373\u651E",stepVerbs:["\u5373\u651E"]},pineapple_butter:{name:"\u83E0\u863F\u6CB9",short:"\u83E0\u863F\u6CB9",stepSummary:"\u9EB5\u5305\u6AC3 \u2192 \u5099\u9910\u677F\u593E\u6CB9",stepVerbs:["\u651E\u5305","\u5207\u593E\u725B\u6CB9"]},hot_milk_tea:{name:"\u71B1\u5976\u8336",short:"\u71B1\u5976\u8336",stepSummary:"\u8336\u58FA \u2192 \u676F\u67B6\u71B1\u676F",stepVerbs:["\u7172\u8336","\u71B1\u676F\u6C96\u5976"]},iced_milk_tea:{name:"\u51CD\u5976\u8336",short:"\u51CD\u5976\u8336",stepSummary:"\u8336\u58FA \u2192 \u676F\u67B6\u51CD\u676F \u2192 \u51B0\u6AC3",stepVerbs:["\u7172\u8336","\u51CD\u676F\u6C96\u5976","\u52A0\u51B0"]},iced_lemon_tea:{name:"\u51CD\u6AB8\u8336",short:"\u51CD\u6AB8\u8336",stepSummary:"\u8336\u58FA \u2192 \u5099\u9910\u677F\u7BE4\u6AB8 \u2192 \u51B0\u6AC3",stepVerbs:["\u7172\u8336","\u7BE4\u6AB8\u6AAC","\u52A0\u51B0"]},yuenyeung:{name:"\u9D1B\u9D26",short:"\u9D1B\u9D26",stepSummary:"\u8336\u58FA \u2192 \u5496\u5561\u6A5F \u2192 \u676F\u67B6\u6DF7\u5408",stepVerbs:["\u7172\u8336","\u62C9\u5561","\u6DF7\u5408\u4E0A\u676F"]},luncheon_noodles:{name:"\u9910\u86CB\u9EB5",short:"\u9910\u86CB\u9EB5",stepSummary:"\u716E\u9EB5\u7210 \u2192 \u5099\u9910\u677F\u88DD\u7897 \u2192 \u714E\u677F",stepVerbs:["\u70DA\u9EB5","\u6488\u5165\u7897","\u52A0\u714E\u9910\u86CB"]},french_toast:{name:"\u897F\u591A\u58EB",short:"\u897F\u591A\u58EB",stepSummary:"\u5099\u9910\u677F\u6CBE\u86CB \u2192 \u714E\u677F \u2192 \u6DCB\u7CD6\u6F3F",stepVerbs:["\u6CBE\u86CB\u6F3F","\u714E\u91D1\u9EC3","\u6DCB\u7CD6\u6F3F"]},club_sandwich:{name:"\u516C\u53F8\u4E09\u6587\u6CBB",short:"\u516C\u53F8\u6CBB",stepSummary:"\u714E\u677F\u70D8\u5E95 \u2192 \u5099\u9910\u677F\u593E\u9921 \u2192 \u659C\u5207",stepVerbs:["\u70D8\u591A\u58EB","\u593E\u706B\u817F\u86CB\u83DC","\u659C\u5207\u4E0A\u789F"]},curry_fishballs:{name:"\u5496\u55B1\u9B5A\u86CB",short:"\u9B5A\u86CB",stepSummary:"\u5496\u55B1\u934B \u2192 \u5099\u9910\u677F\u4E32\u8D77",stepVerbs:["\u7086\u9B5A\u86CB","\u4E32\u8D77\u4E0A\u789F"]}},en:{pineapple_bun:{name:"Pineapple Bun",short:"Bolo Bun",stepSummary:"Bakery grab",stepVerbs:["Grab"]},pineapple_butter:{name:"Butter Bolo Bun",short:"Bolo Oil",stepSummary:"Bakery \u2192 Prep butter",stepVerbs:["Grab Bun","Add Butter"]},hot_milk_tea:{name:"Hot Milk Tea",short:"Hot Tea",stepSummary:"Kettle \u2192 Cups (Hot)",stepVerbs:["Brew Tea","Hot Milk"]},iced_milk_tea:{name:"Iced Milk Tea",short:"Iced Tea",stepSummary:"Kettle \u2192 Cups (Cold) \u2192 Ice",stepVerbs:["Brew Tea","Cold Milk","Add Ice"]},iced_lemon_tea:{name:"Iced Lemon Tea",short:"Lemon Tea",stepSummary:"Kettle \u2192 Prep lemon \u2192 Ice",stepVerbs:["Brew Tea","Muddle Lemon","Add Ice"]},yuenyeung:{name:"Yuenyeung",short:"Yuenyeung",stepSummary:"Kettle \u2192 Espresso \u2192 Cups",stepVerbs:["Brew Tea","Pull Shot","Mix Cup"]},luncheon_noodles:{name:"Spam & Egg Noodles",short:"Spam Ndl",stepSummary:"Stove \u2192 Prep bowl \u2192 Griddle",stepVerbs:["Boil Ndl","Bowl It","Add Spam&Egg"]},french_toast:{name:"HK French Toast",short:"Fr. Toast",stepSummary:"Prep egg \u2192 Griddle \u2192 Syrup",stepVerbs:["Dip Egg","Pan-Fry","Add Syrup"]},club_sandwich:{name:"Club Sandwich",short:"Club Sdw",stepSummary:"Griddle \u2192 Prep fill \u2192 Slice",stepVerbs:["Toast","Layer Fill","Slice"]},curry_fishballs:{name:"Curry Fishballs",short:"Fishballs",stepSummary:"Curry Pot \u2192 Prep skewer",stepVerbs:["Simmer","Skewer"]}}},Zp={"zh-HK":{brewed_tea:{name:"\u8336\u5E95",short:"\u8336\u5E95",nextHint:"\u676F\u67B6(\u5976) / \u5099\u9910\u677F(\u6AB8) / \u5496\u5561\u6A5F(\u9D1B\u9D26)"},cold_milk_tea_base:{name:"\u51CD\u5976\u8336\u5E95",short:"\u51CD\u5976\u5E95",nextHint:"\u53BB\u51B0\u6AC3\u52A0\u51B0"},lemon_tea_base:{name:"\u6AB8\u8336\u5E95",short:"\u6AB8\u8336\u5E95",nextHint:"\u53BB\u51B0\u6AC3\u52A0\u51B0"},tea_with_coffee:{name:"\u8336\u5561\u5E95",short:"\u8336\u5561\u5E95",nextHint:"\u53BB\u676F\u67B6\u6DF7\u5408"},boiled_noodles:{name:"\u719F\u9EB5",short:"\u719F\u9EB5",nextHint:"\u53BB\u5099\u9910\u677F\u88DD\u7897"},noodle_bowl:{name:"\u6E6F\u9EB5\u7897",short:"\u9EB5\u7897",nextHint:"\u53BB\u714E\u677F\u52A0\u9910\u86CB"},egg_bread:{name:"\u86CB\u6F3F\u5305",short:"\u86CB\u6F3F\u5305",nextHint:"\u53BB\u714E\u677F\u714E\u897F\u591A"},fried_toast:{name:"\u714E\u897F\u591A",short:"\u714E\u897F\u591A",nextHint:"\u53BB\u5099\u9910\u677F\u6DCB\u7CD6\u6F3F"},toasted_bread:{name:"\u70D8\u591A\u58EB",short:"\u70D8\u591A\u58EB",nextHint:"\u53BB\u5099\u9910\u677F\u593E\u9921"},assembled_sandwich:{name:"\u672A\u5207\u4E09\u6587\u6CBB",short:"\u672A\u5207\u6CBB",nextHint:"\u55BA\u5099\u9910\u677F\u659C\u5207"},simmered_fishballs:{name:"\u5496\u55B1\u9B5A\u86CB\u6599",short:"\u934B\u9B5A\u86CB",nextHint:"\u53BB\u5099\u9910\u677F\u4E32\u8D77"}},en:{brewed_tea:{name:"Brewed Tea",short:"Tea Base",nextHint:"Cups (Milk) / Prep (Lemon) / Espresso"},cold_milk_tea_base:{name:"Cold Tea Base",short:"Cold Base",nextHint:"Add ice at Ice Bin"},lemon_tea_base:{name:"Lemon Tea Base",short:"Lemon Base",nextHint:"Add ice at Ice Bin"},tea_with_coffee:{name:"Tea+Coffee",short:"Tea+Esp",nextHint:"Mix at Cups"},boiled_noodles:{name:"Boiled Noodles",short:"Noodles",nextHint:"Bowl at Prep"},noodle_bowl:{name:"Noodle Bowl",short:"Ndl Bowl",nextHint:"Top at Griddle"},egg_bread:{name:"Egg Bread",short:"Egg Bread",nextHint:"Fry at Griddle"},fried_toast:{name:"Fried Toast",short:"Fry Toast",nextHint:"Syrup at Prep"},toasted_bread:{name:"Toasted Bread",short:"Toast",nextHint:"Fill at Prep"},assembled_sandwich:{name:"Uncut Club",short:"Uncut",nextHint:"Slice at Prep"},simmered_fishballs:{name:"Simmered Balls",short:"Pot Balls",nextHint:"Skewer at Prep"}}},ev={"zh-HK":{bakery:"\u9EB5\u5305\u6AC3",kettle:"\u8336\u58FA",espresso:"\u5496\u5561\u6A5F",cup:"\u676F\u67B6",ice:"\u51B0\u6AC3",stove:"\u716E\u9EB5\u7210",griddle:"\u714E\u677F",curry:"\u5496\u55B1\u934B",prep:"\u5099\u9910\u677F"},en:{bakery:"Bakery",kettle:"Kettle",espresso:"Espresso",cup:"Cups",ice:"Ice Bin",stove:"Stove",griddle:"Griddle",curry:"Curry Pot",prep:"Prep"}},tv={"zh-HK":{exit_register:"\u51FA\u53E3\u6536\u9280",packing:"\u6253\u5305\u67B1",cashier:"\u5916\u8CE3\u843D\u55AE",pickup:"\u5916\u8CE3\u53D6\u9910",discard:"\u68C4\u7F6E\u5340"},en:{exit_register:"Checkout",packing:"Packing",cashier:"To-Go Order",pickup:"Pickup",discard:"Discard"}},jp={"zh-HK":{take_bun:{label:"\u83E0\u863F\u5305",verb:"\u651E\u83E0\u863F\u5305"},brew_tea:{label:"\u8336\u5E95",verb:"\u7172\u8336"},pull_coffee:{label:"\u8336\u5561\u5E95",verb:"\u62C9\u5561"},pour_hot_tea:{label:"\u71B1\u5976\u8336",verb:"\u71B1\u676F\u6C96\u5976"},pour_cold_tea:{label:"\u51CD\u5976\u8336\u5E95",verb:"\u51CD\u676F\u6C96\u5976"},mix_yuenyeung:{label:"\u9D1B\u9D26",verb:"\u6DF7\u5408\u9D1B\u9D26"},ice_milk_tea:{label:"\u51CD\u5976\u8336",verb:"\u52A0\u51B0"},ice_lemon_tea:{label:"\u51CD\u6AB8\u8336",verb:"\u52A0\u51B0"},boil_noodles:{label:"\u719F\u9EB5",verb:"\u70DA\u9EB5"},simmer_fishballs:{label:"\u5496\u55B1\u9B5A\u86CB",verb:"\u7086\u9B5A\u86CB"},toast_bread:{label:"\u70D8\u591A\u58EB",verb:"\u70D8\u591A\u58EB"},fry_luncheon_egg:{label:"\u9910\u86CB\u9EB5",verb:"\u52A0\u714E\u9910\u86CB"},fry_french_toast:{label:"\u714E\u897F\u591A",verb:"\u714E\u897F\u591A"},dip_egg_bread:{label:"\u86CB\u6F3F\u5305",verb:"\u6CBE\u86CB\u6F3F"},butter_bun:{label:"\u83E0\u863F\u6CB9",verb:"\u5207\u593E\u725B\u6CB9"},muddle_lemon:{label:"\u6AB8\u8336\u5E95",verb:"\u7BE4\u6AB8\u6AAC"},scoop_noodles:{label:"\u6E6F\u9EB5\u7897",verb:"\u6488\u5165\u7897"},plate_syrup:{label:"\u897F\u591A\u58EB",verb:"\u6DCB\u7CD6\u6F3F"},assemble_club:{label:"\u593E\u9921\u4E09\u6587\u6CBB",verb:"\u593E\u706B\u817F\u86CB\u83DC"},slice_club:{label:"\u516C\u53F8\u4E09\u6587\u6CBB",verb:"\u659C\u5207\u4E0A\u789F"},skewer_fishballs:{label:"\u5496\u55B1\u9B5A\u86CB",verb:"\u4E32\u8D77\u4E0A\u789F"}},en:{take_bun:{label:"Bolo Bun",verb:"Grab Bun"},brew_tea:{label:"Tea Base",verb:"Brew Tea"},pull_coffee:{label:"Tea+Esp",verb:"Pull Shot"},pour_hot_tea:{label:"Hot Tea",verb:"Hot Milk"},pour_cold_tea:{label:"Cold Tea",verb:"Cold Milk"},mix_yuenyeung:{label:"Yuenyeung",verb:"Mix Cup"},ice_milk_tea:{label:"Iced Tea",verb:"Add Ice"},ice_lemon_tea:{label:"Lemon Tea",verb:"Add Ice"},boil_noodles:{label:"Noodles",verb:"Boil Ndl"},simmer_fishballs:{label:"Fishballs",verb:"Simmer"},toast_bread:{label:"Toast",verb:"Toast"},fry_luncheon_egg:{label:"Spam Ndl",verb:"Add Spam&Egg"},fry_french_toast:{label:"Fry Toast",verb:"Pan-Fry"},dip_egg_bread:{label:"Egg Bread",verb:"Dip Egg"},butter_bun:{label:"Bolo Oil",verb:"Add Butter"},muddle_lemon:{label:"Lemon Base",verb:"Muddle Lemon"},scoop_noodles:{label:"Ndl Bowl",verb:"Bowl It"},plate_syrup:{label:"Fr. Toast",verb:"Add Syrup"},assemble_club:{label:"Uncut Club",verb:"Layer Fill"},slice_club:{label:"Club Sdw",verb:"Slice"},skewer_fishballs:{label:"Fishballs",verb:"Skewer"}}};function Eu(s){return s==="en"||s==="zh-HK"?s:null}function iv(){try{let s=Eu(window.localStorage.getItem(po));if(s)return s}catch{}return"zh-HK"}var At=iv(),Au=new Set;function Rt(){return At}function ea(s=At){try{document.documentElement.lang=s,document.title=K("game.title",void 0,s)}catch{}}function ta(s,e=!0){if(s===At){ea(s);return}if(At=s,ea(s),e){try{window.localStorage.setItem(po,s)}catch{}Yp(po,s)}for(let t of Au)t(s)}function Ru(){let s=At==="zh-HK"?"en":"zh-HK";return ta(s,!0),s}function Jp(s){return Au.add(s),()=>Au.delete(s)}async function Qp(){let s=!1;try{s=Eu(window.localStorage.getItem(po))!==null}catch{s=!1}if(s){ea(At);return}let e=Eu(await Kp(po));e&&e!==At?ta(e,!1):ea(At)}function K(s,e,t=At){let i=Qb[t][s];return e?i.replace(/\{(\w+)\}/g,(n,r)=>e[r]!==void 0?String(e[r]):`{${r}}`):i}function ia(s,e=At){if(!s)return"";if(s.kind==="key"){let t=s.params?Object.fromEntries(Object.entries(s.params).map(([i,n])=>[i,nv(n,e)])):void 0;return K(s.key,t,e)}if(s.kind==="group_order_pair"){let t=e==="zh-HK"?"\uFF0B":" + ";return`${oi(s.items[0],e)}${t}${oi(s.items[1],e)}`}return s.kind==="group_partial"?`\u2713 ${oi(s.recipe,e)} (1/2)`:s.kind==="takeaway_ticket"?`${s.code} ${oi(s.recipe,e)}`:s.kind==="intermediate_hint"?Ic(s.item,e):""}function nv(s,e){return typeof s=="string"||typeof s=="number"?s:"recipe"in s?oi(s.recipe,e):"intermediate"in s?Cc(s.intermediate,e):"intermediateHint"in s?Ic(s.intermediateHint,e):"held"in s?ir(s.held,e):"tableId"in s?xs(s.tableId,e):""}function Ai(s,e=At){let t=Jr(s);return t?Sn(t.names,e):Rc[e][s].name}function oi(s,e=At){let t=Jr(s);return t?Sn(t.names,e):Rc[e][s].short}function em(s,e=At){let t=Jr(s);return t?t.steps.map(i=>Sn(i[3],e)).join(" \u2192 "):Rc[e][s].stepSummary}function ii(s,e,t=At){let i=Jr(s);return i?i.steps[e]?Sn(i.steps[e][3],t):"":Rc[t][s].stepVerbs[e]??""}function Cc(s,e=At){let t=Qr.find(i=>i.next===s&&i.item);return t?.item?Sn(t.item,e):Zp[e][s].short}function Ic(s,e=At){let t=Qr.filter(n=>n.input===s);if(t.length>1)return[...new Set(t.map(r=>vt(r.station,e)))].join(" / ");let i=Qr.find(n=>n.next===s&&n.item);return i?.item?Sn(Jr(i.recipe).steps[i.index+1][3],e):Zp[e][s].nextHint}function vt(s,e=At){return ev[e][s]}function Kn(s,e=At){return tv[e][s]}function xs(s,e=At){return K("table.number",{n:s},e)}function Cu(s=At){return K("table.group",void 0,s)}function tm(s,e=At){return jp[e][s]?.label??Sn(wc.get(s),e)}function im(s,e=At){return jp[e][s]?.verb??Sn(wc.get(s),e)}function ir(s,e=At){return s?s.kind==="dish"?oi(s.recipe,e):s.kind==="prep"?Cc(s.item,e):`${`#${String(s.orderNumber).padStart(2,"0")}`} ${oi(s.recipe,e)}`:K("hud.emptyHands",void 0,e)}function na(s,e=At){let t=s.getContext("2d");if(!t)return;let i=s.width,n=s.height;t.clearRect(0,0,i,n),t.fillStyle="#153a31",t.fillRect(0,0,i,n),t.strokeStyle="#e5b34b",t.lineWidth=8,t.strokeRect(10,10,i-20,n-20);let r=e==="en"?'"LilitaOne", "VarelaRound", sans-serif':'"PingFang HK", "Noto Sans TC", "Microsoft JhengHei", sans-serif';t.textAlign="center",t.fillStyle="#ffe9b8",t.font=e==="en"?`bold 38px ${r}`:`bold 40px ${r}`,t.fillText(K("sign.menuTitle",void 0,e),i/2,60);let a=e==="en"?'bold 18px "VarelaRound", sans-serif':'bold 21px "PingFang HK", "Noto Sans TC", "Microsoft JhengHei", sans-serif';t.fillStyle="#ffd166",t.font=a,t.fillText(K("sign.menuLine1",void 0,e),i/2,110),t.fillStyle="#a8e6cf",t.fillText(K("sign.menuLine2",void 0,e),i/2,152)}function sa(s,e=At){let t=s.getContext("2d");if(!t)return;let i=s.width,n=s.height;t.clearRect(0,0,i,n),t.fillStyle="#120c1a",t.fillRect(0,0,i,n),t.strokeStyle="#ff4b9a",t.lineWidth=10,t.strokeRect(16,16,i-32,n-32),t.strokeStyle="#3ef2e5",t.lineWidth=5,t.strokeRect(28,28,i-56,n-56);let r=e==="en"?'"LilitaOne", "VarelaRound", sans-serif':'"PingFang HK", "Noto Sans TC", "Microsoft JhengHei", sans-serif';t.textAlign="center",t.fillStyle="#ff7ab8",t.font=e==="en"?`bold 66px ${r}`:`bold 62px ${r}`,t.fillText(K("sign.neonTitle",void 0,e),i/2,128),t.fillStyle="#6cf7ec",t.font=e==="en"?'bold 26px "VarelaRound", sans-serif':'bold 34px "PingFang HK", "Noto Sans TC", "Microsoft JhengHei", sans-serif',t.fillText(K("sign.neonSub",void 0,e),i/2,194)}var sv={lightIced:["\u5C11\u751C \xB7 \u8D70\u51B0","Less sweet \xB7 No ice"],eggLarge:["\u52A0\u5E95 \xB7 \u52A0\u86CB","Large \xB7 Egg"],toastTrim:["\u70D8\u5E95 \xB7 \u98DB\u908A","Toasted \xB7 No crust"],lean:["\u8D70\u9752 \xB7 \u5C11\u6CB9","No scallions \xB7 Less oil"],noIce:["\u8D70\u51B0","No ice"],lessSweet:["\u5C11\u751C","Less sweet"],teaSilk:["\u8336\u8D70","Condensed milk"],plain:["\u8D70\u751C","Unsweetened"],extra:["\u52A0\u5E95","Extra portion"],swap:["\u8F49\u5E95","Swap base"],noCrust:["\u98DB\u908A","No crust"],toast:["\u70D8\u5E95","Toasted"],noGreen:["\u8D70\u9752","No scallions"],lightOil:["\u5C11\u6CB9","Less oil"],addEgg:["\u52A0\u86CB","Add egg"],separate:["\u5206\u958B\u4E0A","Separate"],later:["\u98F2\u54C1\u5F8C\u4E0A","Serve later"]};function nm(s,e=At){return Sn(sv[s],e)}function Pc(s,e,t){let n=ho(t),r=(u,d)=>u*128+d,a=[{...s,parent:-1}],o=new Set,l=0,c=1/0;for(let u=0;u<a.length;u++){let d=a[u],f=Math.hypot(e.x-d.x,e.z-d.z);if(f<c&&(c=f,l=u),f<.17)break;for(let[p,x]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=d.x+p*.25,m=d.z+x*.25;if(g<Jt.minX||g>Jt.maxX||m<Jt.minZ||m>Jt.maxZ)continue;let y=r(Math.round(g/.25),Math.round(m/.25));o.has(y)||(o.add(y),!n.some(b=>Math.abs(g-b.pos.x)<b.halfSize.x+Oi+.05&&Math.abs(m-b.pos.z)<b.halfSize.z+Oi+.05)&&a.push({x:g,z:m,parent:u}))}}let h=[];for(let u=l;u>0;u=a[u].parent){let{x:d,z:f}=a[u],p=a[a[u].parent],x=h.at(-1);x&&(x.x===d&&d===p.x||x.z===f&&f===p.z)||h.push({x:d,z:f})}return h.reverse()}var sm=[0,2,4,7],rv=["\u666E\u901A","\u597D\u5473","\u62DB\u724C\u51FA\u54C1","\u91D1\u724C\u8336\u8A18"],av=["Standard","Tasty","Signature","Gold"],rm=()=>Rt()==="en",Iu=s=>s?.chefGrade??0,Pu=class{active;panel;text;track;resultTime=0;on=Wi("hk_cafe_skill")!=="off";get enabled(){return this.on}set enabled(e){this.on=e,qn("hk_cafe_skill",e?"on":"off"),e||this.clear()}tip(e){return sm[Iu(e)]??0}clear(){this.active=void 0,this.resultTime=0,this.panel&&(this.panel.hidden=!0)}mount(){let e=document.createElement("button");e.id="chef-skill",e.type="button",e.innerHTML='<span aria-live="polite"></span><i aria-hidden="true"><b></b><u></u><em></em></i>',this.panel=e,this.text=e.querySelector("span"),this.track=e.querySelector("i"),e.onpointerdown=t=>{!t.isPrimary||t.button!==0||(t.preventDefault(),e.setPointerCapture(t.pointerId),this.hit(!1))},e.onpointerup=t=>{t.isPrimary&&this.hit(!0)},e.onpointercancel=()=>{this.active&&(this.active.pressedAt=void 0)},window.addEventListener("keydown",t=>{t.code==="Space"&&this.active&&!e.hidden&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&(t.preventDefault(),t.repeat||this.hit(!1))}),window.addEventListener("keyup",t=>{t.code==="Space"&&this.hit(!0)}),document.body.appendChild(e)}start(e,t,i){if(!e.outputItem)return;let n={...e.outputItem},r=Iu(t);if(r&&(n.chefGrade=r),e.outputItem=n,i.kitchen?.(e.id,e.duration),!this.enabled||typeof document>"u"||!document.body)return;this.panel||this.mount();let a=["kettle","espresso","cup"].includes(e.id)?"pour":["ice","prep"].includes(e.id)&&e.duration>=1.15?"chop":"flip",o=a==="pour"?.48+Math.random()*.22:.56+Math.random()*.2;this.active={item:n,station:e,audio:i,game:a,target:o};let l=rm(),c=a==="pour"?l?"Hold & release in gold":"\u9577\u6309\u81F3\u91D1\u683C\u653E\u624B":a==="chop"?l?"Tap both marks":"\u5169\u683C\u5404\u64B3\u4E00\u6B21":l?"Tap in gold":"\u5230\u91D1\u683C\u64B3\u4E00\u4E0B";this.text.textContent=e.activeLabel+" \xB7 "+c+(l?"  Space":"  \u7A7A\u767D\u9375"),this.panel.hidden=!1,this.panel.dataset.game=a,this.track.style.setProperty("--aim",o*100+"%"),this.track.style.setProperty("--mark","0%")}value(e){return e.game!=="pour"?e.station.progress:e.pressedAt===void 0?0:Math.min(1,(e.station.progress-e.pressedAt)*2.2)}hit(e){let t=this.active;if(!t||this.panel?.hidden||$n()||t.station.status!=="cooking"||t.station.outputItem!==t.item)return;if(t.game==="pour"){if(!e){t.pressedAt=t.station.progress;return}if(t.pressedAt===void 0)return}else if(e)return;let i=this.value(t);if(t.game==="chop"&&t.firstHit===void 0){t.firstHit=Math.abs(i-.31),this.panel.dataset.game="second",t.audio.playSfx("ui_click");return}let n=Math.max(t.firstHit??0,Math.abs(i-t.target)),r=n<=.075?3:n<=.14?2:n<=.22?1:0,a=Math.max(Iu(t.item),r);t.item.chefGrade=a,this.text.textContent="\u2605".repeat(a+1)+"  "+(rm()?av:rv)[a]+(a?"  +$"+sm[a]:""),this.panel.dataset.game="result",t.audio.playSfx(r===3?"serve_tip":"ui_click"),this.active=void 0,this.resultTime=.82}tick(e,t,i){if(!this.panel)return;if(!e){this.panel.hidden=!0;return}let n=this.active;if(!n){this.resultTime>0&&(this.resultTime-=i)<=0&&this.clear();return}if(t[n.station.id]!==n.station||n.station.outputItem!==n.item||n.station.status!=="cooking"){this.clear();return}this.panel.hidden=!1,this.track.style.setProperty("--mark",this.value(n)*100+"%")}},Yn=new Pu;var kc=Pt.map(s=>({...Fi[s].pos})),ov=Qs.map(s=>({...s.pos})),et={tables:[0,1,2,3,4],pace:1,large:!1,contrast:!1,low:!1,fps:60,stick:!0,tap:!0,layout:[...Pt],zoom:1,yaw:0},am="hk_cafe_controls_v1";function om(){try{let s=JSON.parse(localStorage.getItem(am)||"{}");for(let e of["large","contrast","low","stick","tap"])typeof s[e]=="boolean"&&(et[e]=s[e]);[.75,1,1.25].includes(s.pace)&&(et.pace=s.pace),s.fps===30&&(et.fps=30),s.zoom>=.8&&s.zoom<=1.45&&(et.zoom=Number(s.zoom)),Math.abs(s.yaw)<=25&&(et.yaw=Number(s.yaw)),Array.isArray(s.tables)&&s.tables.length===5&&new Set(s.tables).size===5&&s.tables.every(e=>Number.isInteger(e)&&e>=0&&e<6)&&(et.tables=s.tables),Array.isArray(s.layout)&&s.layout.length===kc.length&&Pt.every(e=>s.layout.includes(e))&&(et.layout=s.layout)}catch{}et.layout.forEach((s,e)=>Object.assign(Fi[s].pos,kc[e])),document.body.dataset.low=et.low?"1":"0"}function lm(s,e,t,i){let n=document.createElement("div");n.id="analog-pad",n.innerHTML="<span></span>",document.querySelector("#cafe-touch").append(n);let r={x:0,y:0},a=-1,o=[];function l(){a=-1,r.x=r.y=0,n.firstElementChild.removeAttribute("style"),o=[]}function c(d){if(d.pointerId!==a)return;let f=n.getBoundingClientRect(),p=d.clientX-f.left-f.width/2,x=d.clientY-f.top-f.height/2,g=Math.max(Math.hypot(p,x),32);r.x=p/g,r.y=-x/g,n.firstElementChild.style.transform="translate("+r.x*32+"px,"+-r.y*32+"px)"}n.onpointerdown=d=>{a=d.pointerId,n.setPointerCapture(a),c(d)},n.onpointermove=c,n.onlostpointercapture=l,window.addEventListener("blur",l),t.addEventListener("pointerdown",d=>{if(!et.tap||s.screen!=="playing"||d.button!==0)return;let f=t.getBoundingClientRect(),p=new Xa;p.setFromCamera(new Se((d.clientX-f.left)*2/f.width-1,1-(d.clientY-f.top)*2/f.height),e.camera);let x=p.ray.intersectPlane(new zi(new I(0,1,0),0),new I);x&&(o=Pc(s.player,x,s.upgrades.extraTable))});function h(){s.pace=et.pace;for(let d of["stick","contrast","large","low","zoom","yaw"])document.body.dataset[d]=typeof et[d]=="boolean"?et[d]?"1":"0":String(et[d]);et.layout.forEach((d,f)=>{Object.assign(Fi[d].pos,kc[f]),Object.assign(s.stations[d].pos,kc[f])}),et.tables.forEach((d,f)=>{let p=ov[d]??{x:-4.3,z:1.65};for(let x of[Qs[f],s.tables[f]])Object.assign(x.pos,p),Object.assign(x.seatPos,p,{z:p.z-.58})});try{localStorage.setItem(am,JSON.stringify(et))}catch{}}h();let u=document.createElement("dialog");return u.id="cafe-controls",document.body.append(u),window.addEventListener("cafe-settings",()=>{l();let d=Rt()==="en",f=(b,_)=>d?_:b,p=(b,_,S)=>'<label><input type="checkbox" name="'+b+'" '+(S?"checked":"")+">"+_+"</label>";u.innerHTML=`<form method="dialog"><header><strong>${f("\u8336\u8A18\u8A2D\u5B9A","Caf\xE9 settings")}</strong><button>\u2713 ${f("\u5B8C\u6210","Done")}</button></header>
      <section><label>${f("\u7BC0\u594F\uFF08\u7121\u76E1\u9664\u5916\uFF09","Pace (except endless)")}<select name="pace"><option value=".75">${f("\u4F11\u9592","Relaxed")}</option><option value="1">${f("\u6A19\u6E96","Normal")}</option><option value="1.25">${f("\u6311\u6230","Expert")}</option></select></label>
      <label>${f("\u756B\u9762","Display")}<select name="fps"><option>60</option><option>30</option></select> FPS</label>
      ${p("stick",f("\u865B\u64EC\u6416\u687F","Touch joystick"),et.stick)}
      ${p("tap",f("\u9EDE\u5730\u884C\u8DEF","Tap to walk"),et.tap)}
      ${p("low",f("\u7701\u96FB\u756B\u8CEA","Low graphics"),et.low)}
      ${p("large",f("\u653E\u5927\u6A19\u7C64","Large labels"),et.large)}
      ${p("contrast",f("\u9AD8\u5C0D\u6BD4\u5716\u6848","Contrast patterns"),et.contrast)}
      ${p("skill",f("\u716E\u98DF\u6311\u6230","Cooking challenges"),Yn.enabled)}
      ${p("voice",f("\u5EE3\u6771\u8A71\uFF08\u88DD\u7F6E\u8A9E\u97F3\uFF09","Cantonese (device voice)"),i.voice)}
      <label>${f("\u7E2E\u653E","Zoom")}<input type="range" name="zoom" min=".8" max="1.45" step=".05" value="${et.zoom}"></label>
      <label>${f("\u89D2\u5EA6","Angle")}<input type="range" name="yaw" min="-25" max="25" value="${et.yaw}"></label></section>
      <fieldset ${s.screen==="title"?"":"disabled"}><legend>${f("\u5EDA\u623F\u914D\u7F6E \xB7 \u9EDE\u5169\u500B\u4F4D\u7F6E\u5C0D\u8ABF","Kitchen \xB7 choose two spots to swap")}</legend>
      <div id="floor-plan"></div>
      ${f("\u5361\u4F4D \xB7 5 \u865F\u67B1\u8981\u5347\u7D1A\u5148\u958B\u653E","Booths \xB7 #5 requires upgrade")}
      <div id="booth-plan"></div><button type="button" id="default-plan">${f("\u9084\u539F","Reset")}</button></fieldset>
      ${s.screen!=="title"?f("\u8FD4\u56DE\u4E3B\u9801\u5148\u53EF\u4EE5\u6539\u5EDA\u623F\u914D\u7F6E\u3002","Change the layout from the home screen."):""}</form>`;let x=u.querySelector("form");x.querySelector("[name=pace]").selectedIndex=[.75,1,1.25].indexOf(et.pace),x.querySelector("[name=fps]").value=String(et.fps),x.oninput=b=>{let _=b.target;switch(_.name){case"skill":Yn.enabled=_.checked;break;case"voice":i.voice=_.checked;break;case"stick":case"contrast":case"large":case"low":case"tap":et[_.name]=_.checked;break;case"zoom":case"yaw":case"pace":case"fps":et[_.name]=Number(_.value);break}h()};let g=-1,m=-1;function y(){let b=u.querySelector("#booth-plan");b.replaceChildren();for(let S of[0,2,1,3,4,5]){let w=et.tables.indexOf(S),A=document.createElement("button");A.type="button",A.textContent=w<0?f("\u7559\u7A7A","Empty"):"#"+(w+1),A.setAttribute("aria-pressed",String(m===S)),A.onclick=()=>{m<0?m=S:(et.tables=et.tables.map(v=>v===m?S:v===S?m:v),m=-1,h()),y()},b.append(A)}let _=u.querySelector("#floor-plan");_.replaceChildren(),et.layout.forEach((S,w)=>{let A=document.createElement("button");A.type="button",A.textContent=vt(S),A.style.gridArea=["1/4","2/4","3/4","4/4","5/4","1/1","1/2","1/3","3/2"][w],A.setAttribute("aria-pressed",String(g===w)),A.onclick=()=>{g<0?g=w:([et.layout[g],et.layout[w]]=[S,et.layout[g]],g=-1,h()),y()},_.append(A)})}u.querySelector("#default-plan").onclick=()=>{et.tables=[0,1,2,3,4],m=-1,et.layout=[...Pt],g=-1,h(),y()},y(),u.showModal()}),{prefs:et,stick:r,reset:l,move(d,f){if(s.screen!=="playing")return l(),d;for((d.x||d.z)&&(o=[]);o.length;){let p=o[0].x-s.player.x,x=o[0].z-s.player.z,g=Math.hypot(p,x);if(g<.035){o.shift();continue}let m=Math.min(1,Math.sqrt(g/Math.max(f*7,.001)))/g;return{x:p*m,z:x*m}}return d}}}var lv="wss://lnggjsuvvsrfmyysysrk.supabase.co/realtime/v1/websocket?apikey=sb_publishable_WFJ7l2kHPGd9KfPIssXc9A_JN3JbFTg&vsn=1.0.0",cm=s=>Array.from(crypto.getRandomValues(new Uint8Array(s)),e=>e.toString(16).padStart(2,"0")).join("").toUpperCase(),Lc=class{constructor(e,t){this.host=e;this.code=t;e&&(this.code=cm(5));let i="realtime:hk-cafe-v1-"+this.code;this.ws.onopen=()=>this.frame(i,"phx_join",{config:{broadcast:{self:!1,ack:!1},presence:{enabled:!1},postgres_changes:[],private:!1}}),this.ws.onclose=()=>this.finish(4002),this.ws.onmessage=n=>{if(!(this.closed||typeof n.data!="string"||n.data.length>1e5))try{let r=JSON.parse(n.data);if(r.topic!==i)return;if(r.event==="phx_reply"&&r.ref==="1"){if(r.payload.status!=="ok")return this.close(4002);this.joined=!0,e?this.emit({type:"welcome",id:1,code:this.code}):this.broadcast("join")}else r.event==="broadcast"&&r.payload.event==="crew"?this.receive(r.payload.payload):["phx_error","phx_close"].includes(r.event)&&this.close(4002)}catch{this.close(4002)}},this.timer=window.setInterval(()=>{if(!this.joined)return;let n=Date.now();if(this.frame("phoenix","heartbeat",{}),e){for(let[r,a]of this.members)n-a.last>16e3&&this.drop(r);this.members.size&&n-this.lastState>2500&&this.broadcast("ping")}else this.leader?n-this.last>16e3?this.close(4002):this.broadcast("ping"):this.broadcast("join")},4e3),window.addEventListener("pagehide",this.unload)}host;code;ws=new WebSocket(lv);uid=cm(12);members=new Map;leader="";joined=!1;closed=!1;last=Date.now();ref=0;timer;previous=new Map;snapshot={};lastFull=0;lastState=0;onopen;onclose;onmessage;get readyState(){return this.ws.readyState}get bufferedAmount(){return this.ws.bufferedAmount}unload=()=>this.close();frame(e,t,i){this.readyState===1&&this.ws.send(JSON.stringify({topic:e,event:t,payload:i,ref:String(++this.ref)}))}broadcast(e,t,i){this.frame("realtime:hk-cafe-v1-"+this.code,"broadcast",{type:"broadcast",event:"crew",payload:{from:this.uid,kind:e,data:t,to:i}})}emit(e){this.onmessage?.({data:JSON.stringify(e)})}drop(e){let t=this.members.get(e);t&&(this.members.delete(e),this.emit({type:"leave",id:t.id}))}receive(e){if(!e||!/^([A-F0-9]{24})$/.test(e.from)||e.from===this.uid||e.to&&e.to!==this.uid)return;let{from:t,kind:i,data:n}=e;if(this.host){let r=this.members.get(t);if(i==="join"){if(!r){let a=[2,3,4].find(o=>![...this.members.values()].some(l=>l.id===o));if(!a)return this.broadcast("full",null,t);r={id:a,last:Date.now()},this.members.set(t,r),this.emit({type:"join",id:a})}this.broadcast("seat",r.id,t),this.previous.clear()}if(!r)return;r.last=Date.now(),i==="leave"&&this.drop(t),i==="input"&&JSON.stringify(n??null).length<512&&this.emit({type:"input",id:r.id,data:n})}else{if(!this.leader&&e.to===this.uid){if(i==="full")return this.close(4001);i==="seat"&&[2,3,4].includes(n)&&(this.leader=t,this.emit({type:"welcome",id:n,code:this.code}))}if(t!==this.leader)return;if(this.last=Date.now(),i==="leave")return this.close(4002);if(i==="state"){if(n.full&&(this.snapshot={}),!n.full&&!this.snapshot.screen)return;this.snapshot={...this.snapshot,...n.state},this.emit({type:"state",data:{state:this.snapshot,team:n.team}})}}}send(e){let{type:t,data:i}=JSON.parse(e);if(!this.host&&t==="input"&&this.broadcast("input",i,this.leader),this.host&&t==="state"&&this.members.size){let n=Date.now(),r=!this.previous.size||n-this.lastFull>4e3;if(!r&&n-this.lastState<90)return;r&&(this.lastFull=n),this.lastState=n;for(let[a,o]of Object.entries(i.state)){let l=JSON.stringify(o);!r&&this.previous.get(a)===l&&delete i.state[a],this.previous.set(a,l)}this.broadcast("state",{...i,full:r})}}finish(e){this.closed||(this.closed=!0,clearInterval(this.timer),window.removeEventListener("pagehide",this.unload),this.onclose?.({code:e}))}close(e=1e3,t){this.closed||(this.joined&&this.broadcast("leave"),this.ws.close(),this.finish(e))}};var nr=[{title:["\u8857\u574A\u958B\u6A94","Neighbourhood Opening"],note:["\u7531\u83E0\u863F\u5305\u5B78\u8D77","Learn the counter"],icon:"\u{1F950}",goal:5},{title:["\u7CD6\u6CB9\u4E0B\u5348\u8336","Teatime Rush"],note:["\u897F\u591A\u58EB\u30FB\u51CD\u98F2","Toast & cold drinks"],icon:"\u{1FAD6}",goal:5},{title:["\u96E8\u591C\u7E41\u5FD9\u5834","Rainy Night Rush"],note:["\u5802\u98DF\u5916\u8CE3\u4E00\u9F4A\u569F","Dine-in & takeaway"],icon:"\u2614",goal:6},{title:["\u4E0A\u73ED\u524D\u65E9\u9910","Breakfast Express"],note:["\u5916\u8CE3\u96C6\u4E2D\u51FA\u55AE","Takeaway bursts"],icon:"\u{1F305}",goal:6},{title:["\u5348\u5E02\u944A\u6C23","Wok Lunch"],note:["\u71B1\u98DF\u30FB\u5B56\u4EBA\u67B1","Wok dishes & tables"],icon:"\u{1F373}",goal:7},{title:["\u9177\u71B1\u51CD\u98F2\u5834","Heatwave Coolers"],note:["\u51CD\u98F2\u55AE\u63A5\u4F4F\u569F","Chilled drink waves"],icon:"\u{1F9CA}",goal:8},{title:["\u9713\u8679\u591C\u5BB5","Neon Supper"],note:["\u591A\u4EBA\u5957\u9910\u30FB\u77ED\u55AE\u4EA4\u66FF","Shared sets & quick orders"],icon:"\u{1F303}",goal:8},{title:["\u7BC0\u65E5\u665A\u5E02","Festival Service"],note:["\u5169\u8F2A\u9AD8\u5CF0\u30FB\u5168\u9910\u55AE\u6DF7\u642D","Two peaks & full-menu mix"],icon:"\u{1F3EE}",goal:9}],kt=(s,e)=>({time:s,kind:"dine_in",recipe:e}),Mt=(s,e)=>({time:s,kind:"takeaway",recipe:e}),on=(s,e,t)=>({time:s,kind:"group",groupItems:[e,t]});function mo(s,e,t,i){let[n,r,a,o,l]=i;return{night:s,duration:e,arrivals:t,preOrderPatience:n,orderPatience:r,takeawayPatience:a,groupPatience:o,checkoutPatience:l}}var hm=[mo(4,150,[Mt(2,"egg_tart"),Mt(10,"hot_lemon_water"),kt(20,"condensed_toast"),Mt(40,"ham_mac"),Mt(47,"corned_beef_egg"),kt(66,"double_egg"),on(86,"condensed_toast","yuenyeung"),Mt(108,"sausage_bun"),Mt(115,"satay_beef"),kt(134,"horlicks")],[61,89,76,110,60]),mo(5,176,[kt(2,"beef_hor_fun"),kt(12,"tomato_pork_rice"),Mt(26,"yangzhou"),on(41,"corned_beef_egg","iced_milk_tea"),kt(62,"brisket"),kt(78,"prawn_rice"),Mt(93,"singapore"),on(113,"curry_fishballs","lemon_cola"),kt(132,"baked_pork"),Mt(149,"hot_milk_tea"),kt(163,"egg_tart")],[62,102,98,122,58]),mo(6,162,[Mt(2,"red_bean_ice"),kt(10,"lemon_cola"),Mt(18,"iced_lemon_tea"),Mt(37,"ribena"),Mt(45,"iced_milk_tea"),on(62,"egg_tart","red_bean_ice"),kt(81,"lemon_cola"),Mt(97,"fresh_bean"),kt(109,"pineapple_ice"),Mt(120,"pineapple_bun"),Mt(136,"fruit_ice"),kt(145,"black_cow")],[58,87,84,111,56]),mo(7,188,[on(2,"beef_hor_fun","yuenyeung"),Mt(16,"swiss_wings"),kt(31,"french_toast"),on(47,"fried_leg","lemon_coffee"),Mt(60,"coconut_bun"),kt(75,"fries"),on(93,"condensed_toast","red_bean_ice"),Mt(108,"lemon_cola"),kt(125,"club_sandwich"),on(143,"wonton","almond"),Mt(156,"spicy_wings"),kt(172,"yuenyeung")],[58,99,89,119,55]),mo(8,205,[kt(2,"corned_beef_egg"),Mt(7,"ovaltine"),on(16,"roast_duck","lemon_cola"),Mt(25,"condensed_toast"),kt(44,"fukien"),Mt(65,"egg_bun"),kt(82,"egg_tart"),on(101,"baked_seafood","iced_milk_tea"),kt(118,"pineapple_butter"),Mt(136,"pineapple_bun"),Mt(151,"red_bean_ice"),kt(160,"mustard_pork"),on(169,"french_toast","yuenyeung"),Mt(182,"squid"),kt(194,"iced_lemon_tea"),Mt(199,"hot_milk_tea")],[56,103,90,128,54])];var um=[[],["KeyW","KeyA","KeyS","KeyD","KeyE","KeyQ","KeyX","KeyZ","Tab","KeyN"],["ArrowUp","ArrowLeft","ArrowDown","ArrowRight","Enter","ShiftRight","Slash","Period","Comma","Semicolon"],["KeyI","KeyJ","KeyK","KeyL","KeyU","KeyO","KeyY","BracketRight","Digit0","BracketLeft"],["KeyT","KeyF","KeyG","KeyH","KeyR","KeyV","KeyB","Minus","Backquote","Backslash"]],cv=["","#ffd880","#8de7fc","#a7edab","#ffb2dc"],Lt=(s,e)=>Rt()==="en"?e:s,ku=["use","pass","adjust","swap","cycle","call"],dm=["screen","singleShift","night","nightTimer","nightElapsed","clearing","endless","cash","totalRevenue","totalOrders","totalLost","nightStats","upgrades","tables","groupTable","takeawayCustomers","checkoutQueue","stations","counters","popups","feedbackSpec","feedbackKind","feedbackTimer","rushAnnounced","timelyStreak"];function ra(s){let{player:e,trayItem:t,selectedOrderKey:i,stationChoiceOverride:n}=s;return{player:e,trayItem:t,selectedOrderKey:i,stationChoiceOverride:n}}function Nc(s,e,t){let i=ra(s);Object.assign(s,ra(e));try{t()}finally{Object.assign(e,ra(s)),Object.assign(s,i)}}function hv(s,e){let t=s,i=new Map,n=[],r=1;if(t.emitWaiterCharacter){let a=t.emitWaiterCharacter.bind(t);t.emitWaiterCharacter=()=>{a();for(let o of n)o.id!==r&&Nc(e,o,a)}}return(a,o)=>{n=a,r=o;for(let[l,c]of i)a.some(h=>h.id===l)||(c.label.remove(),c.model?.removeFromParent(),i.delete(l));for(let{id:l,player:c,hint:h,call:u}of a){if(!i.has(l)){let _=document.createElement("span");_.className="crew-tag",_.style.background=cv[l],document.body.append(_),i.set(l,{label:_})}let d=i.get(l),f=new I(c.x,2.02,c.z).project(s.camera);d.label.style.left=(f.x+1)*50+"%",d.label.style.top=(1-f.y)*50+"%";let p=c.heldItem?" \xB7 "+ir(c.heldItem):"",x=u>0?Lt(" \u2022 \u642D\u628A\u624B\uFF01"," \u2022 Help!"):l!==o&&h?" \xB7 "+h:"",g="P"+l+p+x;if(g!==d.label.textContent&&(d.label.textContent=g),l===o||!t.playerModel||!t.scene)continue;if(!d.model){d.model=t.playerModel.clone();let _=d.model.getObjectByName("TrayPivot");if(_)for(let S of[..._.children])S instanceof ct&&_.remove(S);t.scene.add(d.model)}let m=d.model;m.position.set(c.x,0,c.z),m.rotation.y=c.yaw;let y=c.isMoving?Math.sin(c.walkPhase)*.55:0;for(let[_,S]of Object.entries({LegL:y,LegR:-y,ArmL:c.heldItem?-.82:-y*.6,ArmR:c.heldItem?-.82:y*.6})){let w=m.getObjectByName(_);w&&(w.rotation.x=S)}let b=m.getObjectByName("TrayPivot");if(b){b.visible=!!c.heldItem,b.position.y=.96;let _=c.heldItem,S=_?_.kind==="bag"?"bag":_.kind==="dish"?_.recipe:_.item:"";d.key!==S&&(d.food?.removeFromParent(),d.key=S,S&&t.createItemMesh&&(d.food=t.createItemMesh(S),d.food.position.set(0,.02,0),b.add(d.food)))}}}}function uv(){let s=document.createElement("style");s.textContent=`
  #crew {padding:clamp(14px,3vw,26px);max-width:min(94vw,510px);max-height:92dvh;margin:auto;
    overflow:auto;border:3px solid #282223;border-radius:23px;color:#282223;background:#fff5dc;
    box-shadow:0 6px #282223;font:700 14px/1.5 system-ui,sans-serif}
  body[data-crew="guest"] :is(#btn-hud-help,#btn-hud-menu,#btn-pause,#overlay-layer button){display:none}
  #crew::backdrop{background:#0e2027b8}
  #crew h2{font-size:24px;line-height:1.3;margin:0 0 12px;color:#a63425}
  #crew p{margin:10px 0;font-size:13px}
  #crew input,#crew button,#crew select,#crew-bar button{padding:8px 10px;font:inherit;
    color:#21242c;border:2px solid #302525;background:white;border-radius:12px;max-width:100%;min-width:0}
  #crew input{width:100%;user-select:text}
  #crew button,#crew-bar button{cursor:pointer;background:#ffdc87;box-shadow:0 2px #302525}
  #crew button:disabled{opacity:.5}
  #crew button.primary{background:#94e8c3}
  #crew .line{display:flex;align-items:center;gap:7px;margin:10px 0;flex-wrap:wrap}
  #crew .line>*{flex:auto}
  #crew output{display:block;color:#8a2f13;font-size:15px;user-select:text}
  #crew-bar{position:fixed;top:17%;right:6px;text-align:right;z-index:31;
    font:bold 12px system-ui;color:#fff;pointer-events:none;display:grid;justify-items:end;gap:5px}
  #crew-bar[hidden],#crew-bar button[hidden]{display:none}
  #crew-bar button{pointer-events:auto;padding:6px;min-height:30px;background:#fff3ce}
  #crew-bar span{padding:4px 6px;border-radius:8px;background:#261e25dd}
  .crew-tag{position:fixed;transform:translate(-50%,-108%);padding:2px 5px;
    z-index:6;font:800 clamp(10px,1.15vw,13px)/1.25 system-ui;color:#18232d;
    white-space:nowrap;border-radius:6px;border:1px solid #19232c;pointer-events:none}
  `;let e=document.createElement("dialog");e.id="crew";let t=document.createElement("div");return t.id="crew-bar",t.hidden=!0,document.head.append(s),document.body.append(e,t),{dialog:e,bar:t}}function fm(s,e,t=()=>{}){let{dialog:i,bar:n}=uv(),r=hv(e,s),a=new Map,o=new Map,l=new Set,c="off",h=1,u="",d,f=0,p="",x=0,g={x:0,z:0},m=N=>i.querySelector(N),y=N=>{m("output").textContent=N},b=N=>{d?.readyState===WebSocket.OPEN&&d.bufferedAmount<131072&&d.send(JSON.stringify(N))};function _(N){let V=s.resolveCollisions(1.5+(N===3?1.2:N===4?-1.2:0),N===2?.65:-.6);return{id:N,player:{...s.player,...V,heldItem:null},trayItem:null,selectedOrderKey:null,stationChoiceOverride:{},hint:"",call:0}}function S(){for(let N of a.keys())a.set(N,_(N));a.set(1,{..._(1),...ra(s)}),o.clear(),l.clear()}function w(){let N=c==="guest";c="off",h=1,u="",f=0,p="";let V=d;d=void 0,V?.close(),a.clear(),l.clear(),o.clear(),n.hidden=!0,r([],1),delete document.body.dataset.crew,N&&s.resetAll()}function A(){w(),i.close(),s.screen!=="title"&&s.resetAll()}function v(){document.body.dataset.crew=c,n.hidden=!1,n.innerHTML=`<span></span>
      <button data-pass>${Lt("\u4EA4\u6536","Pass")} Q</button>
      <button data-call>${Lt("\u5E6B\u624B","Help")} N</button>
      <button data-out>${Lt("\u96E2\u968A","Leave")}</button>`,n.querySelector("[data-out]").onclick=A,n.querySelector("[data-pass]").onclick=()=>H("pass"),n.querySelector("[data-call]").onclick=()=>H("call"),T()}function T(){let N="P"+h+" \xB7 "+a.size+"/4 "+u,V=n.querySelector("span");V&&V.textContent!==N&&(V.textContent=N),i.open&&c==="host"&&(y(Lt("\u623F\u865F ","Room ")+u+" \xB7 "+a.size+"/4"),m("[data-start]").disabled=a.size<2)}function z(){s.startShift(Number(m("select").value)),S(),x=0,v(),i.close()}function C(N=""){w(),i.innerHTML=`
      <h2>${Lt("\u4F19\u8A08\u958B\u5DE5","Team shift")} \xB7 2\u20134 P</h2>
      <label>${Lt("\u66F4\u671F","Shift")} <select>${nr.map((V,J)=>'<option value="'+(J+1)+'">'+V.title[Rt()==="en"?1:0]+"</option>").join("")}</select></label>
      <p>${Lt("\u540C\u6A5F\u9375\u76E4 \uFF5C \u79FB\u52D5\u3001\u4E92\u52D5\u3001\u4EA4\u6536\u3001\u6539\u55AE\u3001\u63DB\u76E4\u3001\u8F49\u55AE\u3001\u6C42\u52A9","Keyboard \uFF5C Move, serve, pass, adjust, tray, ticket, help")}</p>
      <p>P1\u3000WASD\u3000E\u3000Q\u3000X\u3000Z\u3000Tab\u3000N<br>
         P2\u3000\u2190\u2191\u2193\u2192\u3000Enter\u3000RShift\u3000/\u3000.\u3000,\u3000;<br>
         P3\u3000IJKL\u3000U\u3000O\u3000Y\u3000]\u30000\u3000[<br>
         P4\u3000TFGH\u3000R\u3000V\u3000B\u3000\u2013\u3000~\u3000\uFF3C</p>
      <div class="line">${[2,3,4].map(V=>'<button class="primary" data-local="'+V+'">'+Lt("\u540C\u6A5F ","Local ")+V+"P</button>").join("")}</div>
      <details open><summary>${Lt("\u7DB2\u4E0A\u5408\u4F5C \xB7 2\u20134 \u4EBA","Online \xB7 2\u20134 players")}</summary>
        <p>${Lt("\u623F\u4E3B\u958B\u623F\u5F8C\u5206\u4EAB\u623F\u865F\u3002\u53EA\u540C\u4FE1\u4EFB\u5605\u670B\u53CB\u5206\u4EAB\uFF0C\u5165\u623F\u5F8C\u7528 P1 \u9375\u4F4D\u3002","Host shares a room code. Join trusted friends only. Each player uses P1 keys.")}</p>
        <details><summary>${Lt("\u9032\u968E \xB7 \u81EA\u8A02\u4F3A\u670D\u5668","Advanced \xB7 custom relay")}</summary><input aria-label="Relay URL" placeholder="Supabase Realtime" type="url" id="crew-url"></details>
        <div class="line"><button data-host>${Lt("\u958B\u623F","Host")}</button>
        <input aria-label="Room" placeholder="${Lt("10 \u4F4D\u623F\u865F","Room code")}" maxlength="10" style="width:120px" id="crew-code">
        <button data-join>${Lt("\u52A0\u5165","Join")}</button></div>
      </details>
      <output aria-live="polite"></output>
      <div class="line"><button data-back>${Lt("\u8FD4\u56DE","Back")}</button>
      <button class="primary" data-start disabled>${Lt("\u623F\u4E3B\u958B\u6A94","Start team shift")}</button></div>`,location.port==="8787"&&(m("#crew-url").value="ws://"+location.host+"/coop"),i.querySelectorAll("[data-local]").forEach(V=>V.onclick=()=>{w(),c="local";for(let J=1;J<=Number(V.dataset.local);J++)a.set(J,_(J));z()}),m("[data-back]").onclick=A,m("[data-start]").onclick=()=>{c==="host"&&a.size>=2&&z()},m("[data-host]").onclick=()=>O(!0),m("[data-join]").onclick=()=>O(!1),y(N),i.open||i.showModal()}i.oncancel=()=>w();function B(N,V,J,ae){let ne=a.get(N);if(!(!ne||s.screen!=="playing")){if(V==="call"){ne.call=2.5;return}if(V==="pass"){let ie=s.player,$e=[...a.values()].filter(Ke=>Ke.id!==N&&!Ke.player.heldItem).map(Ke=>({t:Ke,d:Math.hypot(Ke.player.x-ie.x,Ke.player.z-ie.z)})).sort((Ke,ee)=>Ke.d-ee.d)[0];if(!ie.heldItem||!$e||$e.d>2.1){ne.call=1.5;return}$e.t.player.heldItem=ie.heldItem,ie.heldItem=s.trayItem,s.trayItem=null}else V==="adjust"?s.seasonDrink():V==="swap"?s.swapTray():V==="cycle"?s.cycleSelectedOrder():V==="focus"&&ae&&s.getActiveOrderedTickets().some(ie=>ie.key===ae)?s.selectOrder(ae):V==="use"&&s.interact(J)}}function H(N,V,J){c==="guest"?b({type:"input",data:{cmd:N,option:V,key:J}}):B(1,N,V,J)}function k(N){if(!N||!Array.isArray(N.team)||!N.team.some(ie=>ie.id===h))return;let V=N.team.find(ie=>ie.id===h),J=N.state;if(!J.singleShift||!["playing","paused","night_summary","gameover"].includes(J.screen)||!Number.isInteger(J.night)||!nr[J.night-1]||N.team.length>4)throw Error("Bad shift");let ae=s.screen,ne={};for(let ie of dm){if(!Object.hasOwn(J,ie))throw Error("Bad shift field");Object.assign(ne,{[ie]:J[ie]})}Object.assign(s,ne,ra(V)),a.clear();for(let ie of N.team)a.set(ie.id,ie);i.open&&(i.close(),v()),T(),s.screen!==ae&&t()}function L(N,V){if(!V||N===1||!a.has(N)||s.screen!=="playing")return;let{cmd:J,option:ae,key:ne,x:ie,z:$e}=V;if(J&&(ku.includes(J)||J==="focus")){if(ae!==void 0&&(!Number.isInteger(ae)||ae<0||ae>100))return;Nc(s,a.get(N),()=>B(N,J,ae,ne))}else typeof ie=="number"&&typeof $e=="number"&&Math.abs(ie)<=2&&Math.abs($e)<=2&&o.set(N,{x:ie,z:$e,at:performance.now()})}function O(N){let V=m("#crew-code").value.trim().toUpperCase();if(!N&&!/^[0-9A-F]{10}$/.test(V))return y(Lt("\u8ACB\u8F38\u5165\u5B8C\u6574\u623F\u865F","Enter a 10-character code"));w();let J;try{let ne=m("#crew-url").value.trim();if(!ne)J=new Lc(N,V);else{let ie=new URL(ne);if(!["ws:","wss:"].includes(ie.protocol))throw Error();J=new WebSocket(ie)}}catch{return y(Lt("\u8ACB\u6AA2\u67E5\u9023\u7DDA\u7DB2\u5740","Check the relay URL"))}d=J,m("[data-start]").disabled=!0,y(Lt("\u9023\u7DDA\u4E2D\u2026","Connecting\u2026"));let ae=setTimeout(()=>{d===J&&!u&&J.close(N?4002:4001)},15e3);J.onopen=()=>{d===J&&b({type:N?"host":"join",code:V})},J.onclose=ne=>{if(clearTimeout(ae),d!==J)return;let ie=ne.code===4001?Lt("\u623F\u865F\u932F\u8AA4\u6216\u5DF2\u6EFF","Room unavailable"):Lt("\u9023\u7DDA\u4E2D\u65B7\uFF0C\u8ACB\u6AA2\u67E5\u7DB2\u7D61\u6216\u91CD\u65B0\u958B\u623F\u3002","Disconnected. Check relay or create another room.");c==="host"&&s.screen!=="title"&&(w(),s.resetAll()),C(ie)},J.onmessage=ne=>{if(d===J)try{if(typeof ne.data!="string"||ne.data.length>65536)throw Error();let ie=JSON.parse(ne.data,($e,Ke)=>{if(["__proto__","constructor","prototype"].includes($e)||/[<>"'&]/.test($e)||typeof Ke=="string"&&/[<>"'&]/.test(Ke))throw Error();return Ke});if(ie.type==="welcome"&&!u){if(!(N?ie.id===1:[2,3,4].includes(ie.id))||!/^[0-9A-F]{10}$/.test(ie.code))throw Error();h=ie.id,u=ie.code,c=N?"host":"guest",a.set(h,_(h)),N?T():y("P"+h+Lt(" \xB7 \u5DF2\u5165\u623F\uFF0C\u7B49\u623F\u4E3B\u958B\u6A94"," \xB7 Waiting for host"))}else c==="host"&&[2,3,4].includes(ie.id)?(ie.type==="join"&&a.set(ie.id,_(ie.id)),ie.type==="leave"&&(a.delete(ie.id),o.delete(ie.id)),ie.type==="input"?L(ie.id,ie.data):T()):c==="guest"&&ie.type==="state"&&k(ie.data)}catch{J.close(4e3,"invalid data")}}}window.addEventListener("cafe-coop",()=>C()),window.addEventListener("blur",()=>l.clear()),window.addEventListener("keyup",N=>l.delete(N.code)),window.addEventListener("keydown",N=>{if(i.open){N.stopImmediatePropagation();return}if(!(c==="off"||N.metaKey||N.ctrlKey||N.altKey)){if(c==="guest"&&["Escape","KeyC","KeyP"].includes(N.code)){N.preventDefault(),N.stopImmediatePropagation();return}if(s.screen==="playing")for(let V=1;V<=(c==="local"?a.size:1);V++){let J=um[V].indexOf(N.code);if(!(J===-1||V===1&&J<=4)){N.preventDefault(),N.stopImmediatePropagation(),J<4?l.add(N.code):N.repeat||(V===1?H(ku[J-4]):Nc(s,a.get(V),()=>B(V,ku[J-4])));return}}}},!0),document.addEventListener("click",N=>{if(c!=="guest"||i.open||!(N.target instanceof Element))return;let V=N.target.closest("[data-order],[data-select-order],[data-station-choice],#cafe-customize,#cafe-tray-swap,#btn-pause,#btn-hud-menu,#btn-hud-help,#overlay-layer");V&&(N.preventDefault(),N.stopImmediatePropagation(),V.dataset.stationChoice!==void 0?H("use",Number(V.dataset.stationChoice)):V.dataset.order||V.dataset.selectOrder?H("focus",void 0,V.dataset.order||V.dataset.selectOrder):V.id==="cafe-customize"?H("adjust"):V.id==="cafe-tray-swap"&&H("swap"))},!0);function F(N){let[V,J,ae,ne]=um[N].map($e=>Number(l.has($e))),ie=e.getCameraBasisXZ();return{x:ie.right.x*(ne-J)+ie.forward.x*(V-ae),z:ie.right.y*(ne-J)+ie.forward.y*(V-ae)}}return{get local(){return c==="local"},interact(N){c==="guest"?H("use",N):s.interact(N)},step(N,V,J){if(c==="off"){J();return}if(i.open)return;let ae=performance.now();if(c==="guest"){let ne=V.x+","+V.z;(ne!==p&&(ne==="0,0"||ae-f>=45)||ne!=="0,0"&&ae-f>200)&&(b({type:"input",data:V}),p=ne,f=ae)}else{if(s.screen==="title"){w();return}if(s.nightElapsed<x&&S(),s.screen==="playing")for(let[ne,ie]of a){if(ie.call=Math.max(0,ie.call-N),ne===1)continue;let $e=o.get(ne),Ke=c==="local"?F(ne):$e&&ae-$e.at<650?$e:g;Nc(s,ie,()=>{s.updatePlayer(N,Ke),ie.hint=s.getNearestInteractable()?.actionText||""})}if(J(),x=s.nightElapsed,Object.assign(a.get(1),ra(s),{hint:s.getNearestInteractable()?.actionText||""}),c==="host"&&ae-f>=50){f=ae;let ne=Object.fromEntries(dm.map(ie=>[ie,s[ie]]));b({type:"state",data:{state:ne,team:[...a.values()]}})}}r(s.screen==="playing"?[...a.values()]:[],h)}}}var nt={...Object.fromEntries(gs.map((s,e)=>{let t=Xn[s];return[s,{id:s,index:11+e,price:t.price,category:t.category,variant:"variant"in t?t.variant:void 0,steps:t.steps.map(i=>({station:i[1]}))}]})),pineapple_bun:{id:"pineapple_bun",index:1,price:18,category:"bakery",steps:[{station:"bakery"}]},pineapple_butter:{id:"pineapple_butter",index:2,price:25,category:"bakery",steps:[{station:"bakery"},{station:"prep"}]},hot_milk_tea:{id:"hot_milk_tea",index:3,price:20,variant:"hot",category:"drink",steps:[{station:"kettle"},{station:"cup"}]},iced_milk_tea:{id:"iced_milk_tea",index:4,price:23,variant:"iced",category:"drink",steps:[{station:"kettle"},{station:"cup"},{station:"ice"}]},iced_lemon_tea:{id:"iced_lemon_tea",index:5,price:24,variant:"iced",category:"drink",steps:[{station:"kettle"},{station:"prep"},{station:"ice"}]},yuenyeung:{id:"yuenyeung",index:6,price:25,variant:"hot",category:"drink",steps:[{station:"kettle"},{station:"espresso"},{station:"cup"}]},luncheon_noodles:{id:"luncheon_noodles",index:7,price:38,category:"hot",steps:[{station:"stove"},{station:"prep"},{station:"griddle"}]},french_toast:{id:"french_toast",index:8,price:32,category:"hot",steps:[{station:"prep"},{station:"griddle"},{station:"prep"}]},club_sandwich:{id:"club_sandwich",index:9,price:36,category:"hot",steps:[{station:"griddle"},{station:"prep"},{station:"prep"}]},curry_fishballs:{id:"curry_fishballs",index:10,price:28,category:"hot",steps:[{station:"curry"},{station:"prep"}]}},ln=[nt.pineapple_bun,nt.pineapple_butter,nt.hot_milk_tea,nt.iced_milk_tea,nt.iced_lemon_tea,nt.yuenyeung,nt.luncheon_noodles,nt.french_toast,nt.club_sandwich,nt.curry_fishballs,...gs.map(s=>nt[s])];function Ot(s,e,t,i,n){return{id:s,label:tm(s),verb:im(s),duration:e,output:t,targetRecipes:i,iconKey:n}}function dv(s,e){return s==="bakery"?e?[]:[Ot("take_bun",0,{kind:"dish",recipe:"pineapple_bun"},["pineapple_bun","pineapple_butter"],"pineapple_bun")]:s==="kettle"?e?[]:[Ot("brew_tea",1.4,{kind:"prep",item:"brewed_tea"},["hot_milk_tea","iced_milk_tea","iced_lemon_tea","yuenyeung"],"brewed_tea")]:s==="espresso"?e?.kind==="prep"&&e.item==="brewed_tea"?[Ot("pull_coffee",1.3,{kind:"prep",item:"tea_with_coffee"},["yuenyeung"],"tea_with_coffee")]:[]:s==="cup"?e?.kind==="prep"&&e.item==="brewed_tea"?[Ot("pour_hot_tea",1.1,{kind:"dish",recipe:"hot_milk_tea"},["hot_milk_tea"],"hot_milk_tea"),Ot("pour_cold_tea",1.1,{kind:"prep",item:"cold_milk_tea_base"},["iced_milk_tea"],"iced_milk_tea")]:e?.kind==="prep"&&e.item==="tea_with_coffee"?[Ot("mix_yuenyeung",1,{kind:"dish",recipe:"yuenyeung"},["yuenyeung"],"yuenyeung")]:[]:s==="ice"?e?.kind==="prep"&&e.item==="cold_milk_tea_base"?[Ot("ice_milk_tea",.9,{kind:"dish",recipe:"iced_milk_tea"},["iced_milk_tea"],"iced_milk_tea")]:e?.kind==="prep"&&e.item==="lemon_tea_base"?[Ot("ice_lemon_tea",.9,{kind:"dish",recipe:"iced_lemon_tea"},["iced_lemon_tea"],"iced_lemon_tea")]:[]:s==="stove"?e?[]:[Ot("boil_noodles",1.6,{kind:"prep",item:"boiled_noodles"},["luncheon_noodles"],"boiled_noodles")]:s==="curry"?e?[]:[Ot("simmer_fishballs",1.5,{kind:"prep",item:"simmered_fishballs"},["curry_fishballs"],"curry_fishballs")]:s==="griddle"?e?e.kind==="prep"&&e.item==="noodle_bowl"?[Ot("fry_luncheon_egg",1.5,{kind:"dish",recipe:"luncheon_noodles"},["luncheon_noodles"],"luncheon_noodles")]:e.kind==="prep"&&e.item==="egg_bread"?[Ot("fry_french_toast",1.4,{kind:"prep",item:"fried_toast"},["french_toast"],"fried_toast")]:[]:[Ot("toast_bread",1.3,{kind:"prep",item:"toasted_bread"},["club_sandwich"],"toasted_bread")]:s==="prep"?e?e.kind==="dish"&&e.recipe==="pineapple_bun"?[Ot("butter_bun",1.1,{kind:"dish",recipe:"pineapple_butter"},["pineapple_butter"],"pineapple_butter")]:e.kind==="prep"&&e.item==="brewed_tea"?[Ot("muddle_lemon",1.1,{kind:"prep",item:"lemon_tea_base"},["iced_lemon_tea"],"lemon_tea_base")]:e.kind==="prep"&&e.item==="boiled_noodles"?[Ot("scoop_noodles",1,{kind:"prep",item:"noodle_bowl"},["luncheon_noodles"],"noodle_bowl")]:e.kind==="prep"&&e.item==="fried_toast"?[Ot("plate_syrup",.9,{kind:"dish",recipe:"french_toast"},["french_toast"],"french_toast")]:e.kind==="prep"&&e.item==="toasted_bread"?[Ot("assemble_club",1.2,{kind:"prep",item:"assembled_sandwich"},["club_sandwich"],"assembled_sandwich")]:e.kind==="prep"&&e.item==="assembled_sandwich"?[Ot("slice_club",.9,{kind:"dish",recipe:"club_sandwich"},["club_sandwich"],"club_sandwich")]:e.kind==="prep"&&e.item==="simmered_fishballs"?[Ot("skewer_fishballs",.9,{kind:"dish",recipe:"curry_fishballs"},["curry_fishballs"],"curry_fishballs")]:[]:[Ot("dip_egg_bread",1.2,{kind:"prep",item:"egg_bread"},["french_toast"],"egg_bread")]:[]}function sr(s,e){let t=dv(s,e),i=Sc(e);for(let n of uo.get(s)??[]){if(n.input!==i)continue;let r=t.find(a=>a.id===n.id);r?r.targetRecipes.push(n.recipe):t.push(Ot(n.id,n.duration,n.output,[n.recipe],Sc(n.output)))}return t}function pm(s,e){if(e?.kind==="dish"&&e.recipe===s)return{stationLabel:K("next.serveOrPack"),verb:K("next.deliver"),iconKey:s};if(e?.kind==="bag"&&e.recipe===s)return{stationLabel:K("next.pickupCounter"),verb:K("next.handoff"),iconKey:"bag"};let t=Up.get(s)??[];if(t.length){let n=t.find(r=>r.input===Sc(e))??t[0];return{stationLabel:vt(n.station),verb:ii(s,n.index),iconKey:s}}if(e?.kind==="prep")switch(e.item){case"brewed_tea":if(s==="hot_milk_tea")return{stationLabel:vt("cup"),verb:ii("hot_milk_tea",1),iconKey:"hot_milk_tea"};if(s==="iced_milk_tea")return{stationLabel:vt("cup"),verb:ii("iced_milk_tea",1),iconKey:"iced_milk_tea"};if(s==="iced_lemon_tea")return{stationLabel:vt("prep"),verb:ii("iced_lemon_tea",1),iconKey:"iced_lemon_tea"};if(s==="yuenyeung")return{stationLabel:vt("espresso"),verb:ii("yuenyeung",1),iconKey:"yuenyeung"};break;case"cold_milk_tea_base":return{stationLabel:vt("ice"),verb:ii("iced_milk_tea",2),iconKey:"iced_milk_tea"};case"lemon_tea_base":return{stationLabel:vt("ice"),verb:ii("iced_lemon_tea",2),iconKey:"iced_lemon_tea"};case"tea_with_coffee":return{stationLabel:vt("cup"),verb:ii("yuenyeung",2),iconKey:"yuenyeung"};case"boiled_noodles":return{stationLabel:vt("prep"),verb:ii("luncheon_noodles",1),iconKey:"luncheon_noodles"};case"noodle_bowl":return{stationLabel:vt("griddle"),verb:ii("luncheon_noodles",2),iconKey:"luncheon_noodles"};case"egg_bread":return{stationLabel:vt("griddle"),verb:ii("french_toast",1),iconKey:"french_toast"};case"fried_toast":return{stationLabel:vt("prep"),verb:ii("french_toast",2),iconKey:"french_toast"};case"toasted_bread":return{stationLabel:vt("prep"),verb:ii("club_sandwich",1),iconKey:"club_sandwich"};case"assembled_sandwich":return{stationLabel:vt("prep"),verb:ii("club_sandwich",2),iconKey:"club_sandwich"};case"simmered_fishballs":return{stationLabel:vt("prep"),verb:ii("curry_fishballs",1),iconKey:"curry_fishballs"}}if(e?.kind==="dish"&&e.recipe==="pineapple_bun"&&s==="pineapple_butter")return{stationLabel:vt("prep"),verb:ii("pineapple_butter",1),iconKey:"pineapple_butter"};let i=nt[s].steps[0];return{stationLabel:vt(i.station),verb:ii(s,0),iconKey:s}}function Dc(s){return ir(s)}function Lu(s){let e=nt[s];if(e.category!=="hot")return e.category;let t=jr[s]?.[2];return s==="tomato_pork_rice"||t==="rice"?"rice":s==="luncheon_noodles"||s==="beef_hor_fun"||t==="noodles"?"noodles":s==="french_toast"||s==="club_sandwich"||s==="corned_beef_egg"?"bakery":"snacks"}function mm(s){switch(Lu(s)){case"drink":return nt[s].variant==="iced"?["noIce","lessSweet","plain","later","lightIced"]:s==="hot_milk_tea"||s==="yuenyeung"?["lessSweet","teaSilk","later"]:["lessSweet","later"];case"bakery":return s==="club_sandwich"||s==="corned_beef_egg"?["noCrust","toast","addEgg","toastTrim"]:s==="egg_tart"||s==="giant_toast"||s==="french_toast"?["separate"]:["toast","separate"];case"rice":case"noodles":return["swap","extra","noGreen","lightOil","addEgg","separate","eggLarge","lean"];case"snacks":return["lightOil","separate"]}}function gm(s,e){let[t,i]=e.split("_");return t==="group"?s.groupTable.group:t==="tw"?s.takeawayCustomers.find(n=>n.id===Number(i)):s.tables.find(n=>n.id===Number(i))?.customer}function xm(s,e){let t=document.createElement("button");t.id="delegate-order",t.type="button",document.body.append(t);let i,n=l=>e.indexOf({drink:1,hot:2,bakery:5}[nt[l].category]),r=(l,c)=>Rt()==="en"?c:l,a=l=>{t.textContent!==l&&(t.textContent=l)};t.onclick=()=>{if(s.screen==="playing"){if(!i){let l=s.getFocusedRecipe();if(!l)return;let c=n(l.recipe),h=gm(s,l.key)?.id;if(c<0||h===void 0)return;i={ticket:l.key,recipe:l.recipe,employee:c,customer:h,step:0,elapsed:0,held:null};return}i.held?.kind==="dish"&&!s.player.heldItem&&(s.player.heldItem=i.held,s.selectOrder(i.ticket),i=void 0)}};let o=new Map;return{dispose(){t.remove()},update(l,c){if(t.hidden=!0,s.screen!=="playing")return-1;if(i){let{ticket:_,customer:S}=i;(gm(s,_)?.id!==S||!s.getActiveOrderedTickets().some(w=>w.key===_))&&(o.clear(),i=void 0)}if(!i){let _=s.getFocusedRecipe();return _&&n(_.recipe)>=0&&(t.hidden=!1,a(r("\u4EA4\u4FFE","Ask ")+s.staff[n(_.recipe)].role+" \xB7 "+Ai(_.recipe))),-1}t.hidden=!1;let{recipe:h,employee:u,step:d,held:f}=i,p=s.staff[u];if(f?.kind==="dish")return a((s.player.heldItem?r("\u5148\u9A30\u7A7A\u96D9\u624B","Free your hands"):r("\u63A5\u904E","Collect"))+" \xB7 "+Ai(h)),u;let x=nt[h].steps[d].station,g=s.stations[x].pos,m=sr(x,f).find(_=>_.targetRecipes.includes(h));if(!m)return i=void 0,-1;let y=c(e[u]);a(p.role+" \xB7 "+vt(x)+" "+(d+1)+"/"+nt[h].steps.length),o.has(d)||o.set(d,Pc(p,g,s.upgrades.extraTable));let b=o.get(d);if(b.length){let _=b[0].x-p.x,S=b[0].z-p.z,w=Math.hypot(_,S),A=Math.min(1,l*4*y/Math.max(.001,w));p.x+=A*_,p.z+=A*S,w<.08&&b.shift()}else i.elapsed+=l*y,i.elapsed>1+m.duration*1.5&&(i.held={...m.output},i.step++,i.elapsed=0,o.clear());return u}}}var me=(s,e)=>Rt()==="en"?e:s,aa=s=>Math.max(0,Math.min(100,Math.round(s))),gi=(s,e)=>me(s,e).split("|"),Bc=()=>gi("\u6DF1\u6C34\u57D7|\u65FA\u89D2|\u4E2D\u74B0|\u9285\u947C\u7063|\u6CB9\u9EBB\u5730|\u897F\u8CA2|\u5927\u6FB3|\u5C71\u9802","Sham Shui Po|Mong Kok|Central|Causeway Bay|Yau Ma Tei|Sai Kung|Tai O|The Peak"),vm=[8,14,25,21,17,23,18,41],fv=()=>gi("\u516D\u5341\u5E74\u4EE3\u51B0\u5BA4|\u516B\u5341\u5E74\u4EE3\u61F7\u820A\u8336\u8A18|\u4E5D\u5341\u5E74\u4EE3\u8857\u574A\u8336\u8A18|\u73FE\u4EE3\u6E2F\u5F0F\u8336\u8A18|\u9713\u8679\u6DF1\u591C\u51B0\u5BA4","1960s ice room|1980s classic|1990s diner|Contemporary caf\xE9|Midnight neon"),Mm=()=>gi("\u6A13\u9762|\u6C34\u5427\u5E2B\u5085|\u5927\u5EDA|\u6536\u9280\u54E1|\u6D17\u7897\u963F\u59D0|\u5B78\u5F92","Waiter|Barista|Chef|Cashier|Dishwasher|Apprentice"),zu=[10,9,12,13,7,5],ym=()=>gi("\u5831\u7D19\u4F2F\u4F2F|\u4E2D\u74B0\u963F\u5091|\u7684\u58EB\u9673\u53D4|\u653E\u5B78\u5605\u963F\u60A0|\u8857\u574A\u5A1F\u59D0|\u9000\u4F11\u6881\u5E2B\u5085|\u98DF\u5BB6\u963F\u6674|\u795E\u79D8\u98DF\u8A55\u5BB6","Uncle Po|Jason|Taxi Chan|Yau|Auntie Kuen|Chef Leung|Food blogger Ching|Mystery critic"),go=["hot_milk_tea","pineapple_butter","beef_hor_fun","french_toast","red_bean_ice","curry_fishballs","egg_tart","yuenyeung"],_m=()=>gi("\u5E6B\u6211\u7559\u8FD4\u7A97\u908A\u500B\u4F4D\uFF0C\u7747\u99AC\u7D93\u8981\u5920\u5149\u3002|\u8D95\u4F4F\u642D\u8343\u7063\u7DAB\uFF0C\u5E6B\u6211\u5305\u8D77\u5416\uFF01|\u5571\u5571\u4EA4\u66F4\uFF0C\u96E8\u591C\u8DD1\u5497\u6210\u665A\u3002|\u807D\u65E5\u8003\u8A66\uFF0C\u98DF\u5B8C\u4EF2\u8981\u8FD4\u53BB\u6EAB\u66F8\u3002|\u5E36\u5497\u8001\u8857\u574A\u569F\uFF0C\u4FFE\u500B\u975A\u4F4D\u5416\u3002|\u6536\u5497\u5C71\uFF0C\u4EF2\u4FC2\u639B\u4F4F\u8001\u8C46\u55F0\u9663\u944A\u6C23\u3002|\u4ECA\u65E5\u60F3\u5F71\u5413\u8336\u8A18\u5572\u820A\u62DB\u724C\u3002|\u8336\u81BD\u5920\u6FC3\uFF0C\u5148\u98F2\u5F97\u51FA\u9593\u92EA\u5605\u529F\u592B\u3002","Save me the window seat for my paper.|Got a train to catch!|Been driving in the rain all night.|One last meal before my exams.|The neighbours are coming too.|I still miss Dad\u2019s wok hei.|Can I take a picture of the sign?|A strong brew is the mark of a great caf\xE9."),pv=()=>gi("\u5F35\u5831\u7D19\u767B\u5497\u4F60\u9593\u8216\uFF0C\u5E6B\u4F60\u526A\u4F4E\u5497\uFF01|\u6210\u500B\u5BEB\u5B57\u6A13\u90FD\u8981\u8A02\u4F60\u5605\u65E9\u9910\u3002|\u6211\u5C07\u4F60\u9593\u8216\u52A0\u5497\u843D\u8ECA\u884C\u5BB5\u591C\u5730\u5716\u3002|\u8003\u5230\u5566\uFF01\u7B49\u6211\u8ACB\u8FD4\u4F60\u98DF\u897F\u591A\u3002|\u593E\u57CB\u6210\u689D\u8857\u9001\u5497\u500B\u958B\u5F35\u82B1\u724C\u4FFE\u4F60\u3002|\u5462\u672C\u4FC2\u6211\u5F8C\u751F\u5BEB\u4F4E\u5605\u98DF\u8B5C\uFF0C\u4EA4\u4FFE\u4F60\u5587\u3002|\u4F60\u500B\u62DB\u724C\u4E0A\u5497\u6211\u672C\u76F8\u96C6\u5C01\u9762\u3002|\u6211\u7540\u4F60\u4E94\u7C92\u661F\uFF0C\u7559\u8FD4\u500B\u7A97\u908A\u4F4D\u6211\u5440\u3002","Your caf\xE9 made the paper. Here\u2019s the clipping!|My whole office wants your breakfasts.|I put you on our taxi supper map.|I passed! French toast is on me.|The whole street chipped in for a flower stand.|Here is my old recipe book. It\u2019s yours now.|Your sign made my photobook cover.|Five stars. Save me that window seat."),mv=()=>gi("\u9ED1\u96E8\u907F\u96E8\u5BA2|\u6253\u98A8\u524D\u5916\u8CE3\u6F6E|\u7403\u8CFD\u76F4\u64AD|\u65C5\u884C\u5718\u5230\u57D7|\u88FD\u51B0\u6A5F\u6545\u969C|\u96FB\u8996\u53F0\u5230\u8A2A|\u65B0\u5E74\u5229\u662F|\u4E2D\u79CB\u5718\u5713|\u8056\u8A95\u7D04\u6703|\u5976\u8336\u6BD4\u8CFD|\u5927\u5EDA\u8ACB\u5047|\u98DF\u6750\u5EF6\u8AA4","Black rain|Typhoon warning|Football final|Tour group|Ice machine fault|TV crew|Lunar New Year|Mid-Autumn|Christmas dates|Tea contest|Chef away|Late supplies"),gv=()=>gi("\u81EA\u52D5\u5E6B\u5802\u98DF\u5BA2\u843D\u55AE|\u88FD\u4F5C\u6307\u5B9A\u98F2\u54C1|\u88FD\u4F5C\u6307\u5B9A\u71B1\u98DF|\u81EA\u52D5\u63A5\u5916\u8CE3\u3001\u57CB\u55AE|\u81EA\u52D5\u57F7\u67B1\u3001\u6539\u5584\u885B\u751F|\u5354\u52A9\u5099\u9910\u677F\u540C\u9EB5\u5305\u6AC3","Takes dine-in orders|Quicker drinks|Quicker hot dishes|Takes takeaway orders and bills|Clears tables and improves hygiene|Speeds up bakery and prep"),Sm=()=>gi("\u7172\u8336\u81BD|\u84B8\u98EF\u716E\u9EB5|\u5207\u6599|\u5099\u5496\u55B1|\u88DC\u51B0|\u647A\u5916\u8CE3\u76D2","Brew tea|Rice & noodles|Cut ingredients|Curry|Stock ice|Fold boxes"),xv=["kettle","stove","prep","curry","ice"],yv=()=>gi("\u5FEB\u624B\u7210\u982D|\u52A0\u958B\u5361\u4F4D|\u96D9\u624B\u6258\u76E4|\u5F8C\u5EDA\u96EA\u6AC3|\u5916\u8CE3\u7A97\u53E3","Fast hob|Extra booth|Double tray|Cold storage|Takeaway window"),Nu=[85,65,50,100,125],_v=()=>gi("\u5802\u98DF\u591A\u5169\u55AE|\u5916\u8CE3\u591A\u5169\u55AE|\u52A0\u5169\u5F35\u5B56\u4EBA\u55AE|\u591A\u4E09\u5F35\u55AE|\u52A0\u51B0\u9700\u6642\u5169\u500D|\u53E3\u7891\u734E\u52F5\u7FFB\u500D|\u6BCF\u55AE\u5229\u662F $5|\u5BB6\u5EAD\u5BA2\u589E\u52A0|\u5B56\u4EBA\u67B1\u589E\u52A0|\u9054\u6A19\u734E $75|\u71B1\u5EDA\u5E6B\u624B\u4F11\u606F\u4E00\u65E5|\u5165\u8CA8\u6210\u672C\u5347\u81F3 42%","Two extra tables|Two extra takeaways|Two extra pairs|Three extra orders|Ice takes twice as long|Double reputation gain|$5 extra per order|Family groups|Couple orders|$75 on target|Hot kitchen helper off duty|Food cost rises to 42%"),bv=()=>gi("\u982D\u7248\u526A\u5831|\u820A\u8ECA\u7968|\u7684\u58EB\u6A21\u578B|\u624B\u7E6A\u660E\u4FE1\u7247|\u82B1\u724C|\u91D1\u944A\u734E\u7AE0|\u7F8E\u98DF\u5C08\u6B04|\u661F\u7D1A\u8B49\u66F8","Newspaper clipping|Train ticket|Taxi miniature|Postcard|Flower plaque|Golden wok|Food column|Star award"),vv=()=>gi("\u5571\u5571\u7747\u5230\u7BC7\u5831\u9053\u5BEB\u8001\u5E97\uFF0C\u4F60\u5462\u5EA6\u5C31\u4FC2\u6211\u7B2C\u4E8C\u500B\u5C4B\u4F01\u3002|\u5750\u4F4E\u6162\u6162\u98DF\uFF0C\u4ECA\u65E5\u7D42\u65BC\u5514\u4F7F\u8FFD\u8ECA\u3002|\u500B\u5973\u4ECA\u65E5\u7562\u696D\uFF0C\u6536\u5DE5\u8CB7\u591A\u4EFD\u8FD4\u5C4B\u4F01\u3002|\u8003\u5B8C\u8A66\u5587\uFF0C\u60F3\u756B\u5F35\u756B\u9001\u4FFE\u4F60\u3002|\u6211\u540C\u6210\u73ED\u8857\u574A\u8B1B\uFF0C\u4F60\u8A18\u5F97\u6211\u54CB\u98DF\u4E5C\u3002|\u7576\u5E74\u6211\u5B78\u5EDA\uFF0C\u5E2B\u5085\u90FD\u4FC2\u53EB\u6211\u5148\u7172\u597D\u4E00\u58FA\u8336\u3002|\u8A2A\u554F\u5497\u597D\u591A\u540D\u5E97\uFF0C\u6700\u639B\u4F4F\u5462\u5EA6\u5605\u86CB\u64BB\u3002|\u4F60\u4F30\u5230\u6211\u4FC2\u908A\u500B\u672A\uFF1F","This feels like my second home.|Finally, time to sit down.|My daughter graduates today!|My exams are over. I made a drawing for you.|You remember every order.|My first lesson was brewing tea.|Nothing beats this egg tart.|Have you guessed my secret yet?"),bm=()=>({v:1,name:me("\u91D1\u8A18\u8336\u9910\u5EF3","Kam Kee Caf\xE9"),day:1,money:145,rep:20,hygiene:95,mood:85,district:0,theme:1,branches:[0],designs:[1],tools:[],crew:[],xp:zu.map(()=>0),stock:Sm().map(()=>0),menu:["pineapple_bun","hot_milk_tea","egg_tart","pineapple_butter"],bonds:go.map(()=>0),event:-1,choice:0,history:[],difficulty:1,guest:0}),Du=s=>s.replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),wm=s=>"hk_cafe_life_v1_"+s,Fu=new Map,Oc=!1;function Bu(s){if(Fu.has(s))return Fu.get(s);try{let e=JSON.parse(localStorage.getItem(wm(s))||"null");if(e?.v===1&&typeof e.name=="string"&&Array.isArray(e.menu)&&Array.isArray(e.history)&&Array.isArray(e.crew)&&e.menu.length>=2&&e.menu.every(t=>Object.hasOwn(nt,t)))return e}catch{Oc=!0}}function Tm(s,e){Fu.set(s,e);try{localStorage.setItem(wm(s),JSON.stringify(e)),Oc=!1}catch{Oc=!0}}var Uu=s=>s.crew.reduce((e,t)=>e+zu[t],0),Hu=s=>vm[s.district]+5,Gu=s=>Math.min(8,3+Math.floor(s.day/3))+(s.difficulty-1),rr=s=>s.choice!==1,Mv=s=>[0,1,2,3].includes(s.event)&&rr(s)?s.event===3?3:2:0,Em=s=>6+Math.min(6,Math.floor(s.day/3))+Math.floor(s.rep/40)+Mv(s)+(s.district===1?2:0),Sv=s=>ln.slice(0,16+5*s.day+3*s.bonds.reduce((e,t)=>e+t,0)),Am=s=>[1,1.08,1.35,1.2,1.14,1.23,1.08,1.55][s.district];function Rm(s){let e=Em(s),t=Math.min(220,100+e*7),i=Math.round((100+(s.theme===0?9:0)+(s.district===6?25:s.district===2?-12:0)+(s.hygiene<50?-15:0)+(s.choice===1?12:0))*[1.5,1,.78][s.difficulty]),n={night:2,duration:t,arrivals:[],preOrderPatience:i-20,orderPatience:i,takeawayPatience:i+(s.tools.includes(4)?25:0)+(s.stock[5]?15:0),groupPatience:i+30,checkoutPatience:i-26},r=go[s.guest],a=n.arrivals;for(let o=0;o<e;o++){let l=o===0?r:s.menu[(o+s.day-2)%s.menu.length],c=2+Math.floor(o*(t-14)/e),h=o===0?s.guest===1:s.event===1&&rr(s)&&o<=3||(o%3===1||s.district===2&&o%2===1)&&s.event!==0;o>0&&(o%5===4||([2,7,8].includes(s.event)&&rr(s)||s.district===5)&&o%4===2)?a.push({time:c,kind:"group",groupItems:[l,s.menu[(o+s.day-1)%s.menu.length]]}):a.push({time:c,kind:h?"takeaway":"dine_in",recipe:l})}return n}var xo;function wv(s,e,t,i){let n=Rm(e);i(2),Cm(s,e,t,i,n)}function Cm(s,e,t,i,n){t.careerConfig=n,t.nightTimer=n.duration,t.upgrades={fastPrep:e.tools.includes(0),extraTable:e.tools.includes(1),doubleTray:e.tools.includes(2),cashierHelp:e.crew.includes(3)};for(let r of t.tables)r.id===5&&(r.unlocked=t.upgrades.extraTable);t.staff=e.crew.map(r=>({x:1,z:1,role:Mm()[r]})),Object.assign(document.body.dataset,{shop:e.name,district:String(e.district),day:String(e.day),goal:String(Gu(e)),display:String(e.display??-1),theme:String(e.theme),weather:[0,1].includes(e.event)?"storm":e.day%3===0?"clear":"rain"}),xo?.brigade.dispose(),xo={brigade:xm(t,e.crew.map(r=>r===2&&e.event===10&&rr(e)?-1:r)),slot:s,p:e,sim:t,start:i,stock:[...e.stock],best:0,stats:t.nightStats,paid:new Set,sales:new Map,servedGuest:!1}}function Tv(s){let{p:e,sim:t}=s,i=t.nightStats,n=i.served>=Gu(e),r=aa(45+i.served*5-i.lost*6+i.tips/4+(e.hygiene-80)*.35),a=Math.round(i.revenue*(e.event===11&&rr(e)?.42:e.difficulty===2?.34:.22)),o=Math.round(i.revenue*(Am(e)-1)+(e.event===6?5:0)*i.served+(n&&e.event===9?75:0)+(s.servedGuest?20:0)+(e.branches.length-1)*5+(n&&e.choice===2?35:0)),l=i.revenue+o-a-Uu(e)-Hu(e),c=Array.from(s.sales).sort((h,u)=>u[1]-h[1])[0]?.[0]??go[e.guest];e.history.unshift({...i,cost:a,rewards:o,delta:l,review:r,top:c,met:n,best:s.best,guest:e.guest,lease:Hu(e),salary:Uu(e),day:e.day,theme:e.theme,district:e.district}),e.history=e.history.slice(0,30),e.money=Math.max(0,e.money+l),e.rep=aa(e.rep+(n?e.event===5?12:6:-3)+Math.round((r-60)/12)),e.hygiene=aa(e.hygiene-6-t.getDirtyTableCount()*3+(e.crew.includes(4)?12:0)),e.mood=aa(e.mood+(n?5:-7));for(let h of e.crew)e.xp[h]+=i.served;s.servedGuest&&(e.bonds[e.guest]=Math.min(3,e.bonds[e.guest]+1)),e.stock.fill(0),e.day++,e.guest=(e.day-1)%8,e.choice=0,e.event=(e.event+1+Math.floor(Math.random()*11))%12,Tm(s.slot,e)}function Ev(s,e){let{p:t,sim:i}=s;s.best=Math.max(s.best,i.timelyStreak);let n=(d,f,p)=>{if(s.visitor??=d,!(s.paid.has(d)||!["eating","leaving_happy"].includes(p))){d===s.visitor&&(s.servedGuest=!0),s.paid.add(d);for(let x of f)s.sales.set(x,(s.sales.get(x)??0)+1)}};for(let d of i.tables)d.customer&&n(d.customer.id,[d.customer.recipe],d.customer.status);for(let d of i.takeawayCustomers)n(d.id,[d.recipe],d.status);let r=i.groupTable.group;r&&n(r.id,r.items,r.status);let a=d=>.8+t.mood/250+Math.min(1,t.xp[d]/50),o=s.brigade.update(e,a),l=i.tables.find(d=>d.customer?.status==="waiting_order"),c=i.tables.find(d=>d.dirty&&!d.customer),h=Object.values(i.stations),u=d=>["kettle","ice","cup","espresso"].includes(d)?1:["prep","bakery"].includes(d)?5:2;for(let d=0;d<i.staff.length;d++){if(d===o)continue;let f=t.crew[d],p=i.staff[d],x=(f===0?(l??(r?.status==="waiting_order"?i.groupTable:null))?.pos:f===4?c?.pos:f===3?(i.getWaitingCheckoutCount()?i.counters.exit_register:i.counters.cashier).pos:h.find(m=>m.status==="cooking"&&u(m.id)===f)?.pos)??[{x:-4,z:2},{x:6,z:1},{x:3,z:-4},{x:1,z:4},{x:-4,z:-2},{x:5,z:-1}][f],g=Math.hypot(x.x-p.x,x.z-p.z);if(g>1.25){let m=Math.min(1,4*a(f)*e/g);p.x+=(x.x-p.x)*m,p.z+=(x.z-p.z)*m}else if(f===0||f===4){let m=i.selectedOrderKey;f===4&&c&&i.interactTable(c.id),f===0&&(l?i.interactTable(l.id):r?.status==="waiting_order"&&i.interactGroupTable()),m&&(i.selectedOrderKey=m)}}for(let d of h){if(d.status!=="cooking")continue;let f=u(d.id),p=1;t.crew.includes(f)&&!(f===2&&t.event===10&&rr(t))&&(p+=.48*a(f)),d.id==="ice"&&t.event===4&&rr(t)&&(p*=.5),d.progress=Math.min(.999,Math.max(0,d.progress+(p-1)*e/Math.max(.15,i.getEffectiveDuration(d.duration))));let x=xv.indexOf(d.id);x>=0&&s.stock[x]>0&&i.nightElapsed<(t.tools.includes(3)?160:75)&&d.progress<.48&&(d.progress=.52,s.stock[x]--)}}function Vu(s,e){let t=xo;if(!(!t||t.sim!==s)){if(s.screen==="paused"){t.brigade.update(0,()=>1);return}if(s.screen==="playing"){t.stats!==s.nightStats?Cm(t.slot,t.p,s,t.start,Rm(t.p)):e>0&&Ev(t,e);return}t.brigade.dispose(),xo=void 0,s.careerConfig=void 0,s.staff=[];for(let i of["theme","shop","district","weather","day","goal","display"])delete document.body.dataset[i];(s.screen==="night_summary"||s.screen==="gameover")&&(Tv(t),s.resetAll(),Wu(s,t.start,t.slot,6))}}var Ft=(s,e,t=!1,i=!1)=>'<button type="button" data-cmd="'+s+'" class="'+(t?"chosen":"")+'" '+(i?"disabled":"")+">"+e+"</button>",mi=(s,e,t="")=>"<article><strong>"+s+"</strong><small>"+e+"</small>"+t+"</article>",vi=s=>" $"+s,Av=s=>s<0?"\u2212$"+Math.abs(s):"+$"+s,Ou=(s,e)=>"<span>"+s+" <b>"+e+"</b></span>";function Rv(s){return s.history.map(e=>mi(me("\u7B2C "+e.day+" \u65E5","Day "+e.day)+" \xB7 "+Bc()[e.district]+" \xB7 "+Av(e.delta),me("\u51FA\u55AE ","Served ")+e.served+me("\u3000\u6D41\u5931 ","\u3000Lost ")+e.lost+me("\u3000\u6700\u9AD8\u9023\u55AE ","\u3000Best streak ")+e.best+me("\u3000\u8A55\u5206 ","\u3000Rating ")+e.review+"/100"+(e.served?me("\u3000\u4EBA\u6C23 ","\u3000Top ")+Ai(e.top):"")+"<br>"+me("\u71DF\u696D\u984D ","Sales ")+vi(e.revenue)+me("\uFF08\u542B\u5C0F\u8CBB "," (tips ")+vi(e.tips)+")"+me("\u3000\u734E\u52F5 ","\u3000Bonus ")+vi(e.rewards)+me("\u3000\u5165\u8CA8 ","\u3000Stock ")+vi(e.cost)+me("\u3000\u79DF\u91D1\u6C34\u96FB ","\u3000Rent & bills ")+vi(e.lease)+me("\u3000\u85AA\u91D1 ","\u3000Wages ")+vi(e.salary)+"<br>"+(e.met?me("\u8857\u574A\u8A71\u300C\u4ECA\u65E5\u62DB\u547C\u5468\u5230\uFF0C\u807D\u65E5\u518D\u569F\uFF01\u300D","\u201CSee you tomorrow!\u201D"):me("\u8857\u574A\u8A71\u300C\u6709\u5572\u8D95\u6642\u9593\uFF0C\u807D\u65E5\u5FEB\u5572\u5440\uFF01\u300D","\u201CI was in a rush. Faster tomorrow?\u201D")))).join("")||me("\u958B\u6A94\u4E4B\u5F8C\u5C31\u6709\u7B2C\u4E00\u5F35\u55AE\u3002","Open the shop to start your ledger.")}function Wu(s,e,t=-1,i=0){if(xo||document.getElementById("life"))return;let n=document.createElement("dialog");n.id="life",document.body.appendChild(n),n.onclose=()=>n.remove(),n.onkeydown=o=>{o.stopPropagation()};let r=Bu(t)??bm();function a(o=!1){let l=o?0:n.querySelector("main")?.scrollTop??0,c=n.querySelector("nav")?.scrollLeft??0,h=t===-1,u=h?me("\u8336\u8A18\u4EBA\u751F","Caf\xE9 Life"):Du(r.name),d=h?me("\u63C0\u4E00\u672C\u751F\u610F\u7C3F","Choose a save book"):Bc()[r.district]+me(" \xB7 \u7B2C "+r.day+" \u65E5"," \xB7 Day "+r.day),f=gi("\u958B\u6A94|\u9910\u724C|\u5165\u8CA8|\u5925\u8A08|\u88DD\u4FEE|\u8857\u574A|\u57CB\u6578","Today|Menu|Prep|Team|Shop|Locals|Ledger"),p="";if(h)for(let g=0;g<3;g++){let m=Bu(g);p+=mi("0"+(g+1)+"\u3000"+(m?Du(m.name):me("\u65B0\u8336\u8A18","New shop")),m?Bc()[m.district]+" \xB7 "+me("\u7B2C "+m.day+" \u65E5","Day "+m.day)+" \xB7 "+vi(m.money):me("\u63A5\u624B\u6DF1\u6C34\u57D7\u8001\u8216\uFF0C\u9760\u4E00\u676F\u5976\u8336\u7559\u4F4F\u8857\u574A\u3002","Take over a little diner in Sham Shui Po."),Ft("slot:"+g,m?me("\u7E7C\u7E8C","Continue"):me("\u63A5\u624B","Start")))}else if(i===0)p=mi(me("\u4ECA\u65E5\u9810\u7D04","Reservation")+"\u3000"+ym()[r.guest],"\u300C"+_m()[r.guest]+"\u300D<br>"+me("\u982D\u55AE\u9810\u7559 ","First ticket ")+Ai(go[r.guest])+" \xB7 "+me("\u9001\u5230\u734E ","Serve for ")+vi(20)),p+=mi(me("\u4ECA\u65E5\u76EE\u6A19","Target")+"\u3000"+Gu(r)+" / "+Em(r),me("\u79DF\u91D1\u6C34\u96FB ","Rent & bills ")+vi(Hu(r))+me("\u3000\u4EBA\u5DE5 ","\u3000Wages ")+vi(Uu(r))+me("\u3000\u5165\u8CA8\u96A8\u71DF\u696D\u984D\u6263\u9664\u3002\u9910\u724C\u4EE5\u5916\u53E6\u9810\u7559\u719F\u5BA2\u982D\u55AE\u3002","\u3000Ingredients deducted at close. The first ticket is a special for a regular."),gi("\u4F11\u9592|\u6A19\u6E96|\u786C\u6838","Easy|Normal|Hard").map((g,m)=>Ft("level:"+m,g,r.difficulty===m)).join("")),r.event!==-1&&(p+=mi(mv()[r.event],_v()[r.event]+" \xB7 "+me("\u61C9\u8B8A\u53EF\u7DE9\u89E3\u8CA0\u9762\u4E8B\u4EF6\u4E26\u589E\u52A0\u8010\u6027\uFF0C\u6311\u6230\u9054\u6A19\u591A\u8CFA $35\u3002","Mitigate disruptions and increase patience or meet the target for $35 extra."),r.choice?me("\u5DF2\u5B89\u6392","Booked")+" \xB7 "+(r.choice===1?me("\u61C9\u8B8A","Mitigate"):me("\u6311\u6230","Challenge")):Ft("event:1",me("\u61C9\u8B8A","Mitigate")+" $15",!1,r.money<15)+Ft("event:2",me("\u6311\u6230","Challenge")))),p+=mi(me("\u958B\u8216\u6E96\u5099","Ready to open"),r.menu.map(g=>Ai(g)).join(" \xB7 "),Ft("tab:1",me("\u7DE8\u6392\u9910\u724C","Edit menu"))+Ft("tab:2",me("\u5099\u6599","Prep")));else if(i===1){let g=Sv(r);p="<p>"+me("\u63C0 2\u20138 \u6B3E\u3002\u71DF\u696D\u540C\u670D\u52D9\u719F\u5BA2\u53EF\u4EE5\u89E3\u9396\u65B0\u98DF\u8B5C\u3002","Pick 2\u20138 dishes. Open daily and serve locals to learn recipes.")+"\u3000"+g.length+"/"+ln.length+"</p>";for(let m of["bakery","drink","hot"]){p+="<article><strong>"+{bakery:me("\u9EB5\u5305","Bakery"),drink:me("\u6C34\u5427","Drinks"),hot:me("\u71B1\u5EDA","Kitchen")}[m]+"</strong><div>";for(let y of g.filter(b=>b.category===m)){let b=r.menu.includes(y.id);p+=Ft("menu:"+ln.indexOf(y),(b?"\u2713 ":"")+Ai(y.id)+vi(y.price),b,b?r.menu.length<=2:r.menu.length>=8)}p+="</div></article>"}}else if(i===2)p="<p>"+me("\u6BCF\u4EFD\u52A0\u5FEB\u4E00\u6B21\u5DE5\u5E8F\uFF0C\u958B\u6A94\u5F8C\u4FDD\u9BAE ","One boost per portion. Fresh for ")+(r.tools.includes(3)?160:75)+me(" \u79D2\u3002\u5099\u76D2\u53EF\u5EF6\u9577\u5916\u8CE3\u7B49\u5019 15 \u79D2\u3002\u6536\u6A94\u6E05\u8CA8\u3002","s. Folded boxes give takeaway orders 15s more. Stock expires at close.")+"</p>",p+=Sm().map((g,m)=>mi(g+" \xD7 "+r.stock[m],m===5?"+15s":"\u221252%",Ft("stock:"+m,"+ $4",!1,r.money<4||r.stock[m]>=(m===5?1:5))+Ft("undo:"+m,me("\u9000\u8CA8","Refund"),!1,!r.stock[m]))).join(""),p+=mi(me("\u6E05\u6F54","Cleaning"),me("\u885B\u751F\u4F4E\u904E 50 \u6703\u7E2E\u77ED\u7B49\u5019\u6642\u9593\u3002","Below 50 hygiene, customers lose patience faster."),Ft("clean","+30\u3000$10",!1,r.hygiene>=100||r.money<10));else if(i===3)p=Mm().map((g,m)=>mi(g+"\u3000Lv."+(1+Math.min(5,Math.floor(r.xp[m]/10))),gv()[m]+me(" \xB7 \u65E5\u85AA "," \xB7 Pay ")+vi(zu[m]),Ft("job:"+m,r.crew.includes(m)?me("\u4F11\u73ED","Rest"):me("\u7576\u503C","Work"),r.crew.includes(m)))).join(""),p+=mi(me("\u5206\u5DE5","Delegation"),me("\u8FFD\u8E64\u4E00\u5F35\u55AE\uFF0C\u64B3\u53F3\u908A\u6309\u9215\u4EA4\u4FFE\u6C34\u5427\u3001\u5927\u5EDA\u6216\u5B78\u5F92\u6574\u98F2\u54C1\u3001\u71B1\u98DF\u6216\u5305\u9EDE\u3002\u6574\u597D\u5F8C\u7A7A\u624B\u64B3\u540C\u4E00\u63A3\u63A5\u904E\uFF0C\u518D\u6539\u55AE\u4E0A\u83DC\u3002","Track a ticket and use the right button to assign drinks, hot dishes or bakery to your barista, chef or apprentice. Tap again with empty hands to collect, adjust and serve.")),p+=mi(me("\u54E1\u5DE5\u9910","Staff meal"),me("\u58EB\u6C23\u52A0\u5FEB\u5DE5\u4F5C\u901F\u5EA6\u3002","Morale improves speed."),Ft("meal","+20\u3000$12",!1,r.mood>=100||r.money<12));else if(i===4){p=mi(me("\u62DB\u724C","Sign"),me("\u6700\u591A 14 \u500B\u5B57","14 characters"),'<input maxlength="14" value="'+Du(r.name)+'" aria-label="'+me("\u5E97\u540D","Shop name")+'">'+Ft("rename",me("\u6539\u540D","Rename"))),p+=mi(me("\u8A2D\u5099","Equipment"),me("\u96EA\u6AC3\u4FDD\u9BAE 160 \u79D2\uFF0C\u5916\u8CE3\u7A97\u53E3\u5EF6\u9577\u8010\u6027 25 \u79D2\u3002","Storage extends freshness to 160s. Window adds 25s of patience."),yv().map((m,y)=>Ft("tool:"+y,m+(r.tools.includes(y)?" \u2713":vi(Nu[y])),r.tools.includes(y),r.tools.includes(y)||r.money<Nu[y])).join("")),p+=mi(me("\u88DD\u4FEE","Renovate"),me("\u51B0\u5BA4\u984D\u5916\u589E\u52A0 9 \u79D2\u8010\u6027\u3002","Ice room adds 9s patience."),fv().map((m,y)=>Ft("design:"+y,m+(r.designs.includes(y)?"":" $65"),r.theme===y,!r.designs.includes(y)&&r.money<65)).join("")),p+="<p>"+me("\u6BCF\u9593\u5176\u4ED6\u5206\u5E97\u6BCF\u65E5\u5206\u7D05 $5\uFF0C\u540C\u6642\u53EA\u9700\u89AA\u8EAB\u6253\u7406\u4E00\u9593\u3002","Each other branch earns $5 daily. Run one shop in person.")+"</p>";let g=gi("\u8857\u574A\u5C0F\u5E97|\u5BA2\u6D41 +2|\u8D95\u6642\u9593\u5916\u8CE3\u5BA2|\u65FA\u5340\u9AD8\u6D88\u8CBB|\u591C\u5E02\u98DF\u5BA2|\u5BB6\u5EAD\u5BA2|\u6162\u6D3B\u7B49\u5019 +25 \u79D2|\u9AD8\u7D1A\u9910\u98F2","Neighbourhood|+2 customers|Busy takeaways|High spenders|Late diners|Family groups|+25s patience|Fine dining");p+=Bc().map((m,y)=>mi(m+"\u3000"+g[y],me("\u65E5\u79DF ","Rent ")+vi(vm[y])+me("\u3000\u9910\u8CBB ","\u3000Sales ")+Math.round(Am({...r,district:y})*100)+"%",Ft("branch:"+y,r.branches.includes(y)?me("\u99D0\u5E97","Manage"):me("\u958B\u5206\u5E97 ","Open ")+vi(90+y*35),r.district===y,!r.branches.includes(y)&&r.money<90+y*35))).join("")}else i===5?p=ym().map((g,m)=>mi(g+"\u3000"+"\u2665".repeat(r.bonds[m])+"\u2661".repeat(3-r.bonds[m]),Ai(go[m])+"<br>"+(r.bonds[m]===3?pv()[m]:r.bonds[m]?vv()[m]:_m()[m]),Ft("invite:"+m,me("\u9080\u8ACB","Invite"),m===r.guest)+(r.bonds[m]===3?Ft("display:"+m,(r.display===m?me("\u6536\u8D77 ","Store "):me("\u5C55\u793A ","Display "))+bv()[m],r.display===m):""))).join(""):p=Rv(r);n.innerHTML="<header><div><small>"+d+"</small><h2>"+u+"</h2></div>"+(h?"":"<b>$"+r.money+"</b>")+Ft("close","\xD7")+"</header>"+(h?"":"<aside>"+Ou(me("\u53E3\u7891","Rep"),r.rep)+Ou(me("\u885B\u751F","Hygiene"),r.hygiene)+Ou(me("\u58EB\u6C23","Morale"),r.mood)+"</aside><nav>"+f.map((g,m)=>Ft("tab:"+m,g,i===m)).join("")+"</nav>")+"<main>"+p+"</main><footer><small>"+(Oc?me("\u7121\u6CD5\u5BEB\u5165\u700F\u89BD\u5668\uFF0C\u66AB\u5B58\u81F3\u96E2\u958B\u9801\u9762\u3002","Session only. Storage unavailable."):me("\u81EA\u52D5\u5132\u5B58\u65BC\u6B64\u700F\u89BD\u5668","Auto-saved on this browser"))+"</small>"+(h?"":Ft("back",me("\u8F49\u7C3F","Saves"))+Ft("open",me("\u958B\u6A94 \u2192","Open \u2192"),!0))+"</footer>",n.querySelector("main").scrollTop=l;let x=n.querySelector("nav");x&&(x.scrollLeft=c)}n.onclick=o=>{let l=o.target.closest("button");if(!l?.dataset.cmd||l.disabled)return;let[c,h]=l.dataset.cmd.split(":"),u=Number(h);if(c==="close"){n.close();return}if(c==="back"){t=-1,a(!0);return}if(c==="slot"&&(t=u,r=Bu(t)??bm(),i=0),c==="tab"&&(i=u),c==="open"){n.close(),wv(t,r,s,e);return}if(c==="level"&&(r.difficulty=u),c==="event"&&(r.choice=u,u===1&&(r.money-=15)),c==="menu"){let d=ln[u].id;r.menu=r.menu.includes(d)?r.menu.filter(f=>f!==d):[...r.menu,d]}c==="stock"&&(r.stock[u]++,r.money-=4),c==="undo"&&(r.stock[u]--,r.money+=4),c==="job"&&(r.crew=r.crew.includes(u)?r.crew.filter(d=>d!==u):[...r.crew,u]),c==="clean"&&(r.money-=10,r.hygiene=aa(r.hygiene+30)),c==="meal"&&(r.money-=12,r.mood=aa(r.mood+20)),c==="tool"&&(r.tools.push(u),r.money-=Nu[u]),c==="design"&&(r.designs.includes(u)||(r.money-=65,r.designs.push(u)),r.theme=u),c==="branch"&&(r.branches.includes(u)||(r.money-=90+u*35,r.branches.push(u)),r.district=u),c==="rename"&&(r.name=n.querySelector("input").value.trim().slice(0,14)||r.name),c==="display"&&(r.display=r.display===u?-1:u),c==="invite"&&(r.guest=u),Tm(t,r),a(["slot","tab"].includes(c))},a(),n.showModal()}var Im={bell:{file:"assets/audio/bell.wav",volume:.62},order:{file:"assets/audio/order.wav",volume:.65},cook_start:{file:"assets/audio/cook_start.wav",volume:.55},ready:{file:"assets/audio/ready.wav",volume:.68},pickup:{file:"assets/audio/pickup.wav",volume:.62},serve_good:{file:"assets/audio/serve_good.wav",volume:.72},serve_tip:{file:"assets/audio/serve_tip.wav",volume:.78},wrong:{file:"assets/audio/wrong.wav",volume:.65},discard:{file:"assets/audio/discard.wav",volume:.58},angry_leave:{file:"assets/audio/angry_leave.wav",volume:.62},ui_click:{file:"assets/audio/ui_click.wav",volume:.45},night_end:{file:"assets/audio/night_end.wav",volume:.68}},Fc=class{ctx=null;buffers=new Map;loadingBuffers=!1;bgmEl=null;rainEl=null;unlocked=!1;muted=Wi("hk_cafe_audio_v1")==="muted";platformMuted=!1;effects=null;noise=null;speaking=!1;lastLine=-1/0;voiceOn=Wi("hk_cafe_voice")==="on";get voice(){return this.voiceOn}set voice(e){this.voiceOn=e,qn("hk_cafe_voice",e?"on":"off"),e?this.say("\u958B\u6A94\u5587\uFF01",!0):this.hush()}hush(){this.speaking&&window.speechSynthesis?.cancel(),this.speaking=!1}say(e,t=!1){if(!this.voiceOn||this.muted||this.platformMuted||this.paused||typeof window>"u")return;let i=window.speechSynthesis;if(!i||i.speaking||!t&&performance.now()-this.lastLine<4500)return;let n=i.getVoices().find(a=>/^(yue|zh[-_]HK)/i.test(a.lang)&&a.localService);if(!n)return;let r=new SpeechSynthesisUtterance(e);r.lang=n.lang,r.voice=n,r.volume=.74,r.rate=1.06,r.onend=r.onerror=()=>{this.speaking=!1},this.speaking=!0,this.lastLine=performance.now(),i.speak(r)}burst(e,t,i,n=0,r=!1){let a=this.ctx;if(!a||!this.effects||this.paused||this.muted||this.platformMuted)return;let o=a.currentTime+n,l=a.createGain();if(l.connect(this.effects),l.gain.setValueAtTime(0,o),l.gain.linearRampToValueAtTime(t,o+.009),l.gain.exponentialRampToValueAtTime(1e-4,o+i),r){if(!this.noise){this.noise=a.createBuffer(1,a.sampleRate,a.sampleRate);let u=this.noise.getChannelData(0);for(let d=0;d<u.length;d++)u[d]=2*Math.random()-1}let c=a.createBufferSource();c.buffer=this.noise,c.loop=!0;let h=a.createBiquadFilter();h.type="bandpass",h.frequency.value=e,c.connect(h).connect(l),c.start(o),c.stop(o+i)}else{let c=a.createOscillator();c.frequency.value=e,c.connect(l),c.start(o),c.stop(o+i)}}kitchen(e,t){if(!(!this.ctx||this.platformMuted||this.muted))if(e==="griddle"){this.burst(5100,.23,t,0,!0);for(let i=0;i<10;i++)this.burst(3400+Math.random()*2700,.12,.07,i*t/11,!0)}else if(e==="prep"||e==="bakery")for(let i of[0,.14,.31])this.burst(245,.09,.09,i),this.burst(1750,.13,.06,i,!0);else if(e==="ice")for(let i of[0,.08,.19,.32])this.burst(1520+Math.random()*880,.036,.22,i);else{this.burst(e==="espresso"?3800:1050,.15,t,0,!0);let i=e==="stove"||e==="curry"?220:480;for(let n=0;n<7;n++)this.burst(i*(1+n*.09+Math.random()*.35),.025,.085,n*t/9)}}setPlatformSilent(e){this.platformMuted=e,this.syncVolumes(),this.ctx&&this.unlocked&&(e?this.ctx.suspend():this.ctx.resume()).catch(()=>{})}paused=!1;rush=!1;setRush(e){this.rush=e,this.syncVolumes()}unlock(){if(this.unlocked)!this.platformMuted&&this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});else{this.unlocked=!0;try{let e=window.AudioContext||window.webkitAudioContext;e&&!this.ctx&&(this.ctx=new e,this.effects=this.ctx.createGain(),this.effects.connect(this.ctx.destination),window.speechSynthesis?.getVoices()),!this.platformMuted&&this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}try{this.bgmEl||(this.bgmEl=new Audio("assets/audio/bgm_rainy_cafe.mp3"),this.bgmEl.loop=!0),this.rainEl||(this.rainEl=new Audio("assets/audio/rain_loop.mp3"),this.rainEl.loop=!0),this.syncVolumes(),!this.muted&&!this.platformMuted&&(this.bgmEl.play().catch(()=>{}),this.rainEl.play().catch(()=>{}))}catch{}this.loadingBuffers||(this.loadingBuffers=!0,this.preloadSfxBuffers())}}async preloadSfxBuffers(){if(!this.ctx)return;let e=Object.entries(Im);await Promise.all(e.map(async([t,i])=>{try{let n=await fetch(i.file);if(!n.ok)return;let r=await n.arrayBuffer();if(!this.ctx)return;let a=await this.ctx.decodeAudioData(r);this.buffers.set(t,a)}catch{}}))}isMuted(){return this.muted}setMuted(e){this.muted=e,qn("hk_cafe_audio_v1",e?"muted":"unmuted"),this.syncVolumes()}toggleMute(){return this.setMuted(!this.muted),this.muted}setPaused(e){this.paused=e,this.syncVolumes()}syncVolumes(){(this.muted||this.platformMuted||this.paused)&&this.hush(),this.effects&&(this.effects.gain.value=this.muted||this.platformMuted?0:this.paused?.25:1),this.bgmEl&&(this.bgmEl.muted=this.muted||this.platformMuted,this.bgmEl.playbackRate=this.rush?1.18:1,this.bgmEl.volume=this.paused?.14:.34,!this.muted&&!this.platformMuted&&this.unlocked&&this.bgmEl.paused&&this.bgmEl.play().catch(()=>{})),this.rainEl&&(this.rainEl.muted=this.muted||this.platformMuted,this.rainEl.volume=this.paused?.12:.24,!this.muted&&!this.platformMuted&&this.unlocked&&this.rainEl.paused&&this.rainEl.play().catch(()=>{}))}playSfx(e){if(!(this.muted||this.platformMuted||!this.unlocked||!this.ctx))try{e==="order"&&(this.burst(2600,.1,.28,0,!0),this.say("\u8001\u7D30\uFF0C\u5514\u8A72\u843D\u55AE\uFF01")),e==="bell"&&this.say("\u6709\u4F4D\uFF0C\u5165\u569F\u5750\uFF01"),(e==="serve_good"||e==="serve_tip")&&(this.burst(1150,.035,.18),this.burst(1770,.03,.25,.08),this.say(e==="serve_tip"?"\u597D\u5473\u5440\uFF0C\u591A\u8B1D\u6652\uFF01":"\u5514\u8A72\u6652\uFF01")),e==="angry_leave"&&this.say("\u8D95\u6642\u9593\uFF0C\u4E0B\u6B21\u5148\u5566\uFF01"),e==="night_end"&&this.say("\u6536\u5DE5\u5587\uFF0C\u807D\u65E5\u898B\uFF01");let t=this.buffers.get(e);if(!t)return;let i=this.ctx.createBufferSource(),n=this.ctx.createGain();n.gain.value=Im[e].volume,i.buffer=t,i.connect(n),n.connect(this.effects??this.ctx.destination),i.start(0)}catch{}}};var oa=class{reduced=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)");waiting;arcs=[];frame(e,t,i,n,r=!document.body.dataset.crew&&!(this.reduced&&this.reduced.matches)){if(!r||e.screen!=="playing"&&e.screen!=="paused"){this.waiting=void 0,this.arcs.length=0;return}if(e.screen==="paused")return;for(let h=this.arcs.length-1;h>=0;h--)(this.arcs[h].age+=i)>=.34&&this.arcs.splice(h,1);let a=e.player.heldItem,o=this.waiting;if(this.waiting=void 0,o&&o.item!==a){let{order:h,slot:u}=o;("delivered"in h?e.groupTable.group===h&&h.delivered[u]:h.status==="eating"&&e.tables.some(f=>f.customer===h))&&this.arcs.push({...o,age:0})}if(!n||a?.kind!=="dish")return;let l=t?.kind==="group"?e.groupTable.group:t?.kind==="table"?e.tables.find(h=>h.id===t.tableId)?.customer:null;if(l?.status!=="ordered")return;let c="items"in l?l.items.findIndex((h,u)=>!l.delivered[u]&&h===a.recipe):l.recipe===a.recipe?0:-1;c>=0&&(this.waiting={order:l,slot:c,item:a,from:{x:n.x,y:n.y,z:n.z}})}position(e,t,i){let n=this.arcs.find(h=>h.order===e&&h.slot===t);if(!n)return i;let{from:r,age:a}=n,o=a/.34,l=o*o*(3-2*o),c=4*o*(1-o);return{x:r.x+(i.x-r.x)*l,y:r.y+(i.y-r.y)*l+.34*c*c,z:r.z+(i.z-r.z)*l}}};function Uc(s,e,t,i){let{lookAt:n,pos:r}=Et,a=t*Math.PI/180,o=r.x-n.x,l=r.z-n.z,c=Math.min(.72,Math.max(0,1-s.aspect/.96)),h=Math.max(c,1-1/i),u=n.x+e.x*h,d=n.z+e.z*h;s.position.set(u+o*Math.cos(a)+l*Math.sin(a),r.y,d+l*Math.cos(a)-o*Math.sin(a)),s.lookAt(u,n.y,d),s.zoom!==i&&(s.zoom=i,s.updateProjectionMatrix())}var hn=class{pieces=[];transform=new bt;add(e,t,i,n,r,a,o,l=0,c=0,h=0){let u=this.transform;u.position.set(e,t,i),u.scale.set(n,r,a),u.rotation.set(0,c,h),u.updateMatrix(),this.pieces.push([l,u.matrix.clone(),o])}batch(e,t=!0){let i=t?new ce({roughness:.62}):new qt,n=new we;for(let r of new Set(this.pieces.map(a=>a[0]))){let a=this.pieces.filter(c=>c[0]===r),o=r===1?new st(.5,.5,1,12):r===2?new On(.5,10,6):new _e,l=new hs(o,i,a.length);a.forEach(([,c,h],u)=>{l.setMatrixAt(u,c),l.setColorAt(u,n.setHex(h))}),e.add(l)}}},Xu=[[2319966,15258785,3630162,9616039,6984582],[1457208,16764791,11412276,12969425,10142130],[6828842,15842929,12015146,16309174,15706476],[2636117,15184216,2705013,14805226,10662593],[2892619,16742826,7813502,10657241,8550058]],Pm=["\u6DF1\u6C34\u57D7","\u65FA\u89D2","\u4E2D\u74B0","\u9285\u947C\u7063","\u6CB9\u9EBB\u5730","\u897F\u8CA2","\u5927\u6FB3","\u5C71\u9802"],ys=15250022,yo=11322047,cn=2110517,la=16772542;function Cv(){let s=document.createElement("canvas");s.width=s.height=256;let e=s.getContext("2d");e.fillStyle="#b2aea0",e.fillRect(0,0,256,256);for(let i=0;i<4;i++)for(let n=0;n<4;n++)e.fillStyle=(i+n)%2?"#fff8e9":"#e9e6d7",e.fillRect(64*i+1,64*n+1,62,62),e.save(),e.translate(i*64,n*64),e.rotate(Math.PI/4),e.fillStyle="#708679",e.fillRect(-7,-7,14,14),e.restore();let t=new tn(s);return t.colorSpace=pt,t.wrapS=t.wrapT=Pi,t.repeat.set(8,6.333),t.anisotropy=4,t}function Iv(s){let e=document.createElement("canvas");e.width=768,e.height=256;let t=e.getContext("2d"),i=new tn(e);i.colorSpace=pt,i.anisotropy=4;let n=new Z(new _e(4.56,1.52,.12),new qt({map:i}));return n.position.set(-7.13,2.74,-7.35),s.add(n),(r,a,o)=>{let[l,c]=Xu[o],h=u=>"#"+u.toString(16).padStart(6,"0");t.fillStyle=h(l),t.fillRect(0,0,768,256),t.lineWidth=7,t.strokeStyle=h(c),t.strokeRect(8,8,752,240),t.lineWidth=2,t.strokeRect(19,19,730,218),t.textAlign="center",t.fillStyle="#fff5cc",t.font="900 120px serif",t.fillText(r,384,150,686),t.fillStyle=h(c),t.font="bold 42px sans-serif",t.fillText("\u25C6   "+Pm[a]+"   \xB7   \u6E2F \u5F0F \u51B0 \u5BA4   \u25C6",384,211),i.needsUpdate=!0}}function Pv(s){let e=new hn,t=new hn,i=e.add.bind(e),n=t.add.bind(t);i(0,3.93,-7.6,19.6,.2,.44,cn),i(0,3.81,-7.37,19.5,.07,.04,ys),i(0,1.29,-7.42,19.3,.07,.08,ys);for(let o=-9.45;o<9.5;o+=.34)i(o,.58,-7.46,.04,1.1,.04,3434326);for(let o of[-9.23,.57,9.24])i(o,.017,0,.085,.01,15.15,3496018);for(let o of[-7.26,7.33])i(0,.02,o,18.52,.012,.095,3496018);i(0,-.28,0,19.42,.54,15.4,cn),i(0,-.14,7.72,19.4,.044,.04,ys),i(1.6,2.96,-7.14,1.85,.42,.69,yo),i(1.6,3.5,-7.27,.78,.75,.4,10003882);for(let o=0;o<13;o++)i(.8+o*.13,2.96,-6.78,.066,.25,.03,cn);n(1.6,2.71,-6.89,1.68,.08,.12,16768392),i(5.9,2.35,-7.32,2.1,.055,.08,ys);for(let o=0;o<5;o++)i(5.2+o*.35,2.1,-7.31,.048,.48,.06,cn),i(5.2+o*.35,1.8,-7.31,.21,.26,.1,yo,2);for(let o of[5.35,6.15,6.95])i(o,3.14,-7.21,.31,.41,.31,12990246,1),i(o,3.15,-7.21,.32,.18,.32,la,1);i(6.15,2.91,-7.24,2.88,.09,.5,cn);for(let o of[-2,-1.52,-1.04,-.56,0,.48,.96])for(let l=0;l<5;l++)i(9.2,1.62+l*.056,o,.36,.04,.36,la,1);i(9.2,1.55,-.55,.52,.08,3.7,cn),i(8.44,2.62,-7.13,1.49,1.15,.65,5123106),i(8.32,2.62,-6.79,1.08,.88,.08,cn),[15324588,15706451,4763565,4817004,14574473,12070974,3492231].forEach((o,l)=>n(7.9+l*.14,2.62,-6.735,.14,.72,.04,o));for(let o of[-1,1])i(9,2.63+o*.18,-6.75,.14,.14,.14,ys,2),i(8.44+o*.15,3.36,-7.13,.035,.64,.04,yo,0,0,-o*.57);for(let o=-6;o<7;o+=3){i(-9.6,3.97,o,.35,.12,2.94,ys),i(-9.39,1.03,o,.31,.13,2.91,7160624);for(let l=-2;l<=2;l++){let c=-9.38+l*.035;i(c,1.46,o+l*.08,.095,.55,.11,l%2?4819044:7842662,2,0,-l*.2)}i(-9.4,1.18,o,.28,.28,.28,12082496,1)}e.batch(s),t.batch(s,!1);let r=new ct,a=new hn;for(let o=0;o<4;o++){let l=o*Math.PI/2;a.add(.4*Math.cos(l),.4*Math.sin(l),0,.66,.19,.054,6855818,0,0,l)}return a.add(0,0,0,.32,.32,.22,ys,2),a.batch(r),r.position.set(0,2.7,-6.92),s.add(r),r}function kv(s){let e=new hn,t=new hn,i=new hn,n=new hn,r=e.add.bind(e),a=t.add.bind(t);r(-13.8,-.19,0,8,.26,31,1781308),r(-10.55,-.035,0,1.44,.12,24,5662834);for(let u=-6;u<7;u++){let d=u*2.2;r(-14.6,2.85,d,1.8,6,2.16,u%2?2372681:2117722);for(let f=2.7;f<6;f+=1.65){for(let p of[-.48,.48])a(-13.68,f,d+p,.05,.89,.77,u%3===0?15971705:p<0?4813194:1253682),r(-13.63,f,d+p,.07,.96,.045,cn);r(-13.53,f-.53,d,.38,.12,2.12,7372951),r(-13.48,f-.36,d+.45,.42,.47,.82,8622235);for(let p=0;p<3;p++)r(-13.26,f-.49+.11*p,d+.51,.03,.055,.49,cn)}a(-13.55,1.62,d,.44,.23,2.1,u%2?16736915:6020041),r(-11.34,.008,d,.07,.02,2.22,15707466),r(-11.48,.008,d,.07,.02,2.22,15707466);for(let f=0;f<6;f++)a(-12.6+Math.cos(f*4+u)*.44,.009,d+.03*f,.6+f*.084,.01,.035,u%2?9058643:3630956)}e.batch(s),t.batch(s,!1);let o=new ct,l=new ct;i.add(0,.53,0,1.48,.57,3.48,13181744),i.add(0,1,-.08,1.28,.47,2.03,1585473),i.add(0,1.26,-.08,1.35,.1,2.15,14277861),i.add(0,1.43,-.16,.49,.2,.23,la);for(let u of[-1,1]){i.add(u*.66,1,0,.055,.5,.11,yo),i.add(u*.48,.59,1.75,.32,.21,.04,16770435);for(let d of[-1.12,1.12])i.add(u*.69,.3,d,.23,.59,.59,1251619,2)}i.batch(o),n.add(0,.83,0,.45,.8,.29,15376458),n.add(0,1.36,0,.38,.41,.39,14593663,2),n.add(0,1.76,0,1.56,.42,1.56,15161189,2),n.add(.23,1.36,0,.04,.77,.04,yo,1);for(let u of[-1,1])n.add(.11*u,.23,.11*u,.14,.53,.14,cn);n.batch(l);let c=new ct,h=new hn;h.add(0,.79,0,1.65,1.12,5.2,16768393),h.add(0,1.61,0,1.61,.78,5.14,2308935),h.add(0,2.06,0,1.7,.22,5.25,1675879);for(let u of[-1,1]){for(let d=-2;d<=2;d++)h.add(u*.81,1.66,d,.05,.87,.095,la);for(let d of[-1.7,1.7])h.add(u*.74,.31,d,.28,.7,.7,1448995,2);h.add(u*.58,.72,2.61,.28,.16,.05,la)}return h.batch(c),s.add(o,l,c),{cab:o,walker:l,bus:c}}function km(s){let e=new hn;e.add(.4,.765,.02,.27,.018,.42,la);for(let t=0;t<4;t++)e.add(.4,.778,-.13+.07*t,.22,.008,.025,t===0?13776434:cn);e.add(-.39,.855,.015,.115,.22,.115,11547427,1);for(let t=-1;t<2;t++)e.add(-.39+.03*t,1,.015,.016,.225,.016,ys,0,0,-t*.11);e.batch(s)}function Lv(s,e){let t=new hs(new Oa(.5),new qt({transparent:!0,opacity:.69,depthWrite:!1}),Pt.length*9),i=new bt,n=new we;return t.frustumCulled=!1,s.add(t),r=>{let a=0;for(let o of Pt){let l=e.stations[o];if(l.status!=="cooking")continue;let c=["griddle","bakery","curry"].includes(o),h=o==="ice"||o==="prep";for(let u=0;u<9;u++){let d=u*2.38,f=(r*(h?2:c?1.7:.85)+u/9)%1,p=.1+f*.14,x=Math.sin(f*Math.PI)*(c||h?.12:.18);i.position.set(l.pos.x+Math.sin(d+f)*p,1.15+(h||c?Math.sin(f*Math.PI)*.55:f*.96),l.pos.z+Math.cos(d)*p),i.scale.set(x,x*(c?2.2:1),x),i.updateMatrix(),t.setMatrixAt(a,i.matrix),t.setColorAt(a++,n.setHex(c?u%2?16746805:16768888:h?12840959:16776437))}}t.count=a,t.visible=a>0,a&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}}function Lm(s,e){let{cab:t,walker:i,bus:n}=kv(s),r=document.createElement("canvas");r.width=384,r.height=224;let a=new tn(r);a.colorSpace=pt;let o=new Z(new _e(1.88,1.1,.11),new qt({map:a}));o.position.set(3.53,2.98,-7.31),s.add(o);let l=Pv(s),c=Iv(s),h=Lv(s,e),u=m=>s.getObjectByName(m),d=u("CafeFloor"),f=u("KitchenFloor"),p=Cv();f.material.map=p.clone(),f.material.map.repeat.set(3.58,4.67),f.material.map.needsUpdate=!0;let x="",g=new zs(15070975,16767917,0);return s.add(g),m=>{let{theme:y="1",district:b="0",shop:_="\u6E2F\u5F0F\u8336\u8A18",day:S,weather:w="rain",low:A}=document.body.dataset,v=Number(document.body.dataset.display??-1),T=[y,b,_,S,w,v].join("|");if(T!==x||d.material.map!==p){let H=Xu[Number(y)]?Number(y):1,[,,k,L,O]=Xu[H];if(o.visible=v>=0,o.visible){let F=r.getContext("2d");F.fillStyle="#773e1e",F.fillRect(0,0,384,224),F.fillStyle="#fff0cf",F.fillRect(12,12,360,200),F.fillStyle="#143f38",F.textAlign="center",F.font="900 56px serif",F.fillText(["\u8857\u574A\u65E5\u5831","\u5730\u9435\u521D\u4EE3\u7968","\u7684\u58EB\u4E4B\u661F","\u963F\u60A0\u624B\u7E6A","\u8857\u574A\u81F3\u611B","\u91D1\u944A\u5927\u734E","\u7F8E\u98DF\u63A8\u4ECB","\u661F\u7D1A\u8336\u8A18"][v],192,105,332),F.fillStyle="#c74421",F.font="bold 40px sans-serif",F.fillText("\u2605 \u2605 \u2605",192,173),a.needsUpdate=!0}c(_,Pm[Number(b)]?Number(b):0,H),s.traverse(F=>{let N=F;N.isMesh&&N.material.name==="RedVinylMat"&&N.material.color.setHex(k)}),d.material.map=p,d.material.needsUpdate=!0,f.material.color.setHex(O);for(let F of["BackTileWall","RightBacksplash"])u(F).material.color.setHex(L);x=T}let z=w==="clear"?1:S&&w!=="storm"?.22:0;g.intensity=z*(.68+.35*Math.cos(m*.022)),s.background.setHex(z===1?5338506:w==="storm"?1315627:595744),l.rotation.z=m*3.5,h(m);let C=Number(b)===6?.45:Number(b)===1?1.35:1,B=(m*4.8*C+5)%98;n.visible=t.visible=i.visible=A!=="1",n.position.set(-12.42,0,B-73),w==="storm"&&A!=="1"&&m%27<.12&&(g.intensity=1.2),t.position.set(-12.42,0,B-24),i.position.set(-10.53,.04+Math.sin(m*8)*.045,14-m*1.15%28),i.rotation.y=Math.PI+Math.sin(m*4)*.08}}var Ie=(s,e,t,i,n,r,a,o)=>[s,e,t,i,n,r,a,o],or=s=>[Ie("disk",s,0,.14,0,.177,.238,.177),Ie("disk",13956852,0,.26,0,.184,.015,.184)],lr=s=>[Ie("disk",s,0,.072,0,.326,.104,.326)],$u=Ie("box",14219775,.024,.281,.018,.068,.04,.068),Nm=Ie("disk",16767318,-.05,.282,-.015,.082,.022,.082),Dm=[Ie("dot",9775936,-.04,.13,.01,.07,.05,.08),Ie("dot",13000038,.035,.156,-.026,.063,.048,.062)],Hc=Ie("dot",16775131,-.025,.087,.027,.236,.13,.196),Bm=Ie("box",12543298,.055,.129,-.005,.144,.044,.121),qu=Ie("box",13668685,0,.057,0,.21,.066,.172),Om=[Ie("box",14068318,-.02,.133,-.013,.212,.025,.16),Ie("box",15779453,.016,.142,.035,.168,.024,.119)],ni={egg_tart:[Ie("disk",12745781,0,.062,0,.237,.079,.237),Ie("disk",16764748,0,.112,0,.184,.033,.184),Ie("dot",16773036,.017,.134,-.018,.081,.024,.081)],condensed_toast:[qu,Ie("box",16042371,0,.097,0,.18,.018,.142),Ie("box",16772776,-.026,.116,.02,.098,.021,.043)],corned_egg:[Ie("dot",16765778,0,.075,0,.178,.094,.15),Ie("box",11163719,.031,.131,.016,.11,.024,.087)],corned_beef_egg:[qu,Ie("box",14709343,0,.096,0,.177,.028,.159),Ie("box",16765786,.01,.126,0,.182,.023,.152),Ie("box",15250549,0,.157,0,.214,.04,.173)],flat_noodles:[...lr(5086339),...Om],beef_hor_fun:[...lr(2255709),...Om,Ie("box",9257773,.046,.167,-.046,.11,.025,.06),Ie("box",5547844,-.03,.176,.033,.145,.018,.028),Ie("box",7649875,.045,.168,.053,.048,.021,.107)],steamed_rice:[Hc],pork_rice_base:[Hc,Bm],tomato_pork_rice:[Hc,Bm,Ie("dot",13649456,.057,.16,.035,.078,.05,.066),Ie("dot",16737344,.008,.161,-.036,.074,.036,.083),Ie("box",6072139,.069,.16,-.053,.034,.02,.072)],cola_base:or(5780523),salted_lemon_cola:[...or(6897976),Nm],lemon_cola:[...or(6501161),Nm,$u,Ie("disk",9616210,.063,.309,.035,.022,.124,.022)],red_bean_base:[...or(12879498),...Dm],red_bean_ice:[...or(15049127),...Dm,$u,Ie("dot",10302809,-.045,.278,-.032,.068,.046,.072),Ie("disk",14402298,.055,.312,.035,.022,.113,.022)],hot_water:[Ie("disk",16053471,0,.103,0,.187,.17,.187),Ie("disk",11983053,0,.19,0,.148,.014,.148),Ie("dot",16053471,.089,.115,0,.064,.068,.029)],hot_lemon_water:[Ie("disk",16775133,0,.099,0,.183,.165,.183),Ie("disk",16044661,0,.187,0,.152,.02,.152),Ie("disk",16771162,-.036,.202,-.021,.078,.015,.077),Ie("dot",16775133,.093,.111,0,.061,.079,.03)]};function zc(s){return ni[s]}var ar={egg_tart:'<path d="M3 12h18l-3 7H6z" fill="#bd7836"/><ellipse cx="12" cy="11" rx="9" ry="5" fill="#ffc75b"/><path d="M9 10h6" stroke="#fff2ba"/>',condensed_toast:'<path d="M6 9a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v10H6z" fill="#e5a550"/><path d="m9 14 5-4m-3 6 4-3" stroke="#fff0aa"/>',corned_beef_egg:'<path d="m3 17 8-12 10 12z" fill="#f0bc70"/><path d="m6 14 12 0" stroke="#b75243"/><path d="m7 11 9 0" stroke="#ffdd55"/>',beef_hor_fun:'<path d="M3 10h18l-3 8H6z" fill="#227858"/><ellipse cx="12" cy="10" rx="9" ry="3" fill="#bc7539"/><path d="M8 10h3m3-1h3" stroke="#98cd55"/>',tomato_pork_rice:'<ellipse cx="12" cy="15" rx="9" ry="5" fill="#fff7df"/><path d="M9 13c0-6 9-7 10-2 0 4-8 6-10 2z" fill="#e8553d"/><path d="M12 9l4-2" stroke="#4d8a51"/>',lemon_cola:'<path d="m7 7 1 13h8l1-13z" fill="#743d34"/><path d="m14 10 4-6" stroke="#96d769"/><circle cx="8" cy="7" r="3" fill="#ffdb45"/>',red_bean_ice:'<path d="m6 8 2 12h8l2-12z" fill="#f8b6b3"/><path d="M15 9l3-6" stroke="#ad7cc3"/><circle cx="10" cy="14" r="2" fill="#a53857"/><circle cx="14" cy="17" r="1.5" fill="#a53857"/>',hot_lemon_water:'<path d="M16 10h3c3 0 3 5-2 5" fill="none"/><path d="M4 9h13v5c0 3-3 5-6 5s-7-2-7-5z" fill="#fff1b3"/><path d="M9 6V4m4 2V3" stroke="#d4983d"/>'},Hm={corned_egg:"corned_beef_egg",flat_noodles:"beef_hor_fun",steamed_rice:"tomato_pork_rice",pork_rice_base:"tomato_pork_rice",cola_base:"lemon_cola",salted_lemon_cola:"lemon_cola",red_bean_base:"red_bean_ice",hot_water:"hot_lemon_water"};function zm(s){let e=ar[Hm[s]??s];return e?`<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true" stroke="#31261e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`:void 0}var Fm=[Ie("box",5150808,.056,.182,.025,.066,.014,.024),Ie("box",9616723,-.029,.181,-.034,.023,.016,.072)],Gm=s=>[-.075,-.04,0,.04,.075].map((e,t)=>Ie("box",s,t%2?.01:-.01,.135,e,.171+t%2*.034,.022,.026)),wn=(s,e)=>[Ie("dot",s,-.055,e,.032,.119,.052,.077),Ie("dot",s,.056,e,-.036,.123,.044,.081),Ie("dot",s,.041,e,.058,.078,.037,.057)],Um=[-.046,.046].flatMap(s=>[Ie("dot",16776415,s,.127,.025,.112,.026,.107),Ie("dot",16759862,s,.146,.025,.051,.035,.057)]),Nv=[-2,-1,0,1,2].map(s=>Ie("box",16503392,.038*s,.063,s%2*.025,.03,.051,.201)),Dv=Ie("dot",16773059,0,.286,0,.157,.128,.154),Bv=Ie("disk",14972770,.057,.331,0,.014,.157,.014);for(let[s,[,,e,t,i]]of Object.entries(jr)){let n="#"+t.toString(16).padStart(6,"0");switch(e){case"hot":ni[s]=[ni.hot_lemon_water[0],ni.hot_lemon_water[3],Ie("disk",t,0,.188,0,.158,.017,.158)],s==="lemon_coffee"&&ni[s].push(ni.hot_lemon_water[2]),ar[s]=`<path d="M16 10h3c4 0 3 6-2 5" fill="none"/><path d="M4 9h13v6q-6 9-13 0z" fill="#fffbf0"/><ellipse cx="10.5" cy="9" rx="6.5" ry="2" fill="${n}"/><path d="M8 4V2m5 3V3"/>`;break;case"iced":ni[s]=[...or(t),Bv,$u],s==="black_cow"?ni[s].push(Dv):ni[s].push(Ie("dot",s==="fresh_bean"?9842513:16768355,-.04,.277,-.021,.067,.053,.074)),ar[s]=`<path d="M5 7h14l-2 14H7z" fill="${n}"/><path d="m13 10 3-7h4" fill="none"/><path d="M9 12v2m5 2v1" stroke="#f9ffff"/>`;break;case"rice":ni[s]=s.startsWith("baked_")?[...lr(13875108),Ie("disk",t,0,.125,0,.29,.05,.29),...wn(12678443,.15)]:[Hc,...wn(t,.146),...Fm],s==="boss_set"&&ni[s].push(...Um),ar[s]=`<ellipse cx="12" cy="15" rx="10" ry="5" fill="#c3e5dd"/><path d="M4 14c0-10 16-10 16 0q-8 6-16 0z" fill="#fffce1"/><ellipse cx="14" cy="10" rx="6" ry="4" fill="${n}"/><path d="m10 9 3-3m1 5 3-3" stroke="#fff6c7"/>`;break;case"noodles":ni[s]=[...lr(12141116),...Gm(i==="vermicelli"?16775136:16764784),...wn(t,.151),...Fm],ar[s]=`<path d="M2 11h20q-2 9-10 9T2 11z" fill="#f9f3db"/><ellipse cx="12" cy="11" rx="10" ry="3" fill="${n}"/><path d="m6 11 2-2 2 2 2-2 2 2" fill="none" stroke="#ffe488"/><path d="m13 8 5-6m-2 6 6-5"/>`;break;case"snacks":ni[s]=s==="fries"?[...Nv,Ie("box",t,.014,.113,.042,.198,.046,.036)]:[...wn(t,.068),Ie("dot",t,0,.107,-.006,.135,.076,.091)],ar[s]=s==="fries"?'<path d="m8 13-2-9m5 7V3m5 10 2-9" stroke="#edb332" stroke-width="3"/><path d="M4 10h16l-3 11H7z" fill="#e45132"/>':`<ellipse cx="12" cy="16" rx="10" ry="4" fill="#f2f6db"/><path d="M6 14C0 10 7 3 11 8c3-4 12 0 7 5l-6 3z" fill="${n}"/>`;break;case"bakery":ni[s]=s.includes("bun")?[Ie("dot",12942897,0,.06,0,.266,.089,.191),Ie("box",t,0,.104,0,.264,.049,.175),Ie("dot",15179847,0,.151,0,.249,.12,.181)]:[qu,Ie("box",t,0,.103,0,.184,.031,.147)],s==="double_egg"&&ni[s].push(...Um),s==="giant_toast"&&ni[s].push(Ie("box",14652209,0,.15,0,.21,.064,.17),Ie("box",16771985,0,.197,0,.075,.027,.079)),ar[s]=`<path d="M3 13h18q0 6-4 6H7q-4 0-4-6z" fill="#cd813e"/><rect x="2" y="10" width="20" height="5" rx="2" fill="${n}"/><path d="M3 10C4 1 20 1 21 10z" fill="#eeb063"/>`}}Object.assign(ni,{macaroni:[...lr(15196874),...wn(16043112,.137)],vermicelli:[...lr(7115679),...Gm(16774883)],wings:wn(14649974,.071),battered:wn(16309899,.067),egg_salad:[...lr(15916202),...wn(16767559,.138)],black_coffee:ni.lemon_coffee.slice(0,3),fruit:[...wn(16360506,.09),...wn(16021602,.137)],soda:or(12575462)});Object.assign(Hm,{macaroni:"ham_mac",vermicelli:"mustard_pork",wings:"swiss_wings",battered:"squid",egg_salad:"egg_bun",black_coffee:"lemon_coffee",fruit:"fruit_ice",soda:"ribena"});function Ku(s,e){if(e===jh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===$r||e===so){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let i=t.count-2,n=[];if(e===$r)for(let a=1;a<=i;a++)n.push(t.getX(0)),n.push(t.getX(a)),n.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(n.push(t.getX(a)),n.push(t.getX(a+1)),n.push(t.getX(a+2))):(n.push(t.getX(a+2)),n.push(t.getX(a+1)),n.push(t.getX(a)));n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(n),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Vm(s){let e=new Map,t=new Map,i=s.clone();return Wm(s,i,function(n,r){e.set(r,n),t.set(n,r)}),i.traverse(function(n){if(!n.isSkinnedMesh)return;let r=n,a=e.get(n),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Wm(s,e,t){t(s,e);for(let i=0;i<s.children.length;i++)Wm(s.children[i],e.children[i],t)}var Gc=class extends _n{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new td(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Vc(t,tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vc(t,tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new pd(t)})}load(e,t,i,n){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=zn.extractUrlBase(e);a=zn.resolveURL(c,this.path)}else a=zn.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){n?n(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new zr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ym){try{a[tt.KHR_BINARY_GLTF]=new md(e)}catch(u){n&&n(u);return}r=JSON.parse(a[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Md(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:a[u]=new Qu;break;case tt.KHR_DRACO_MESH_COMPRESSION:a[u]=new gd(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:a[u]=new xd;break;case tt.KHR_MESH_QUANTIZATION:a[u]=new yd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,n)}parseAsync(e,t){let i=this;return new Promise(function(n,r){i.parse(e,t,n,r)})}};function Ov(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Wt(s,e,t){let i=s.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ju=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,n=t.cache.get(i);if(n)return n;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new we(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ai);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Hn(h),c.distance=u;break;case"spot":c=new Va(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Tn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),n=Promise.resolve(c),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},Qu=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return qt}extendParams(e,t,i){let n=[];e.color=new we(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ai),e.opacity=a[3]}r.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",r.baseColorTexture,pt))}return Promise.all(n)}},ed=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},td=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(n.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Se(r,r)}return Promise.all(n)}},id=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},nd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(n)}},sd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ai)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,pt)),i.sheenRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(n)}},rd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&n.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(n)}},ad=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(r[0],r[1],r[2],ai),Promise.all(n)}},od=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5),Promise.resolve()}},ld=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(r[0],r[1],r[2],ai),i.specularColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,pt)),Promise.all(n)}},cd=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&n.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(n)}},hd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?ui:null}extendMaterialParams(e,t){let i=Wt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&n.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(n)}},ud=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let r=n.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},dd=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},fd=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Vc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let n=i.extensions[this.name],r=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=n.byteOffset||0,c=n.byteLength||0,h=n.count,u=n.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,n.mode,n.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,n.mode,n.filter),f})})}else return null}},pd=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let n=t.meshes[i.mesh];for(let c of n.primitives)if(c.mode!==Xi.TRIANGLES&&c.mode!==Xi.TRIANGLE_STRIP&&c.mode!==Xi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let x=new fe,g=new I,m=new ki,y=new I(1,1,1),b=new hs(p.geometry,p.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),b.setMatrixAt(_,x.compose(g,m,y));for(let _ in l)if(_==="_COLOR_0"){let S=l[_];b.instanceColor=new cs(S.array,S.itemSize,S.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,l[_]);bt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Ym="glTF",_o=12,Xm={JSON:1313821514,BIN:5130562},md=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_o),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ym)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-_o,r=new DataView(e,_o),a=0;for(;a<n;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Xm.JSON){let c=new Uint8Array(e,_o+a,o);this.content=i.decode(c)}else if(l===Xm.BIN){let c=_o+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,n=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=bd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=bd[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[e.attributes[h]],f=ca[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){n.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(f)},o,c,ai,d)})})}},xd=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},yd=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},Wc=class extends mn{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n*3+n;for(let a=0;a!==n;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=n-t,u=(i-t)/h,d=u*u,f=d*u,p=e*c,x=p-c,g=-2*f+3*d,m=f-d,y=1-g,b=m-d+u;for(let _=0;_!==o;_++){let S=a[x+_+o],w=a[x+_+l]*h,A=a[p+_+o],v=a[p+_]*h;r[_]=y*S+b*w+g*A+m*v}return r}},Fv=new ki,_d=class extends Wc{interpolate_(e,t,i,n){let r=super.interpolate_(e,t,i,n);return Fv.fromArray(r).normalize().toArray(r),r}},Xi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ca={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$m={9728:zt,9729:Gt,9984:Cl,9985:Vr,9986:qs,9987:sn},qm={33071:Gi,33648:Ar,10497:Pi},Yu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Uv={CUBICSPLINE:void 0,LINEAR:Ns,STEP:Ls},Zu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Hv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ce({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qi})),s.DefaultMaterial}function cr(s,e,t){for(let i in t.extensions)s[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Tn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function zv(s,e,t){let i=!1,n=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(r=!0),i&&n&&r)break}if(!i&&!n&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(n){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(s.morphAttributes.position=h),n&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Gv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)s.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Vv(s){let e,t=s.extensions&&s.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ju(t.attributes):e=s.indices+":"+ju(s.attributes)+":"+s.mode,s.targets!==void 0)for(let i=0,n=s.targets.length;i<n;i++)e+=":"+ju(s.targets[i]);return e}function ju(s){let e="",t=Object.keys(s).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+s[t[i]]+";";return e}function vd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Wv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Xv=new fe,Md=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ov,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||r&&a<98?this.textureLoader=new Us(this.options.manager):this.textureLoader=new Wa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,n=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return cr(r,o,n),Tn(o,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let n=0,r=e.length;n<r;n++){let a=e[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let n=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let n=e(t[i]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let n=0;n<t.length;n++){let r=e(t[n]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":n=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(r,a){i.load(zn.resolveURL(t.uri,n.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let n=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+n)})}loadAccessor(e){let t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let a=Yu[n.type],o=ca[n.componentType],l=n.normalized===!0,c=new o(n.count*a);return Promise.resolve(new Bt(c,a,l))}let r=[];return n.bufferView!==void 0?r.push(this.getDependency("bufferView",n.bufferView)):r.push(null),n.sparse!==void 0&&(r.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Yu[n.type],c=ca[n.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=n.byteOffset||0,f=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,p=n.normalized===!0,x,g;if(f&&f!==u){let m=Math.floor(d/f),y="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+m+":"+n.count,b=t.cache.get(y);b||(x=new c(o,m*f,n.count*f/h),b=new Nr(x,f/h),t.cache.add(y,b)),g=new Dr(b,l,d%f/h,p)}else o===null?x=new c(n.count*l):x=new c(o,d,n.count*l),g=new Bt(x,l,p);if(n.sparse!==void 0){let m=Yu.SCALAR,y=ca[n.sparse.indices.componentType],b=n.sparse.indices.byteOffset||0,_=n.sparse.values.byteOffset||0,S=new y(a[1],b,n.sparse.count*m),w=new c(a[2],_,n.sparse.count*l);o!==null&&(g=new Bt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,v=S.length;A<v;A++){let T=S[A];if(g.setX(T,w[A*l]),l>=2&&g.setY(T,w[A*l+1]),l>=3&&g.setZ(T,w[A*l+2]),l>=4&&g.setW(T,w[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let n=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=$m[d.magFilter]||Gt,h.minFilter=$m[d.minFilter]||sn,h.wrapS=qm[d.wrapS]||Pi,h.wrapT=qm[d.wrapT]||Pi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==zt&&h.minFilter!==Gt,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,n=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=n.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(x){let g=new Kt(x);g.needsUpdate=!0,d(g)}),t.load(zn.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Tn(u,a),u.userData.mimeType=a.mimeType||Wv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,n){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return n!==void 0&&(a.colorSpace=n),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,n=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Ur,wi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new us,wi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(n||r||a){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return ce}loadMaterial(e){let t=this,i=this.json,n=this.extensions,r=i.materials[e],a,o={},l=r.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let u=n[tt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new we(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],ai),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,pt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=_i);let h=r.alphaMode||Zu.OPAQUE;if(h===Zu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Zu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==qt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Se(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==qt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==qt){let u=r.emissiveFactor;o.emissive=new we().setRGB(u[0],u[1],u[2],ai)}return r.emissiveTexture!==void 0&&a!==qt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,pt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Tn(u,r),t.associations.set(u,{materials:e}),r.extensions&&cr(n,u,r),u})}createUniqueName(e){let t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,n=this.primitiveCache;function r(o){return i[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Km(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Vv(c),u=n[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Km(new Ct,c,t),n[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,n=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Hv(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],g=a[f],m,y=c[f];if(g.mode===Xi.TRIANGLES||g.mode===Xi.TRIANGLE_STRIP||g.mode===Xi.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Pa(x,y):new Z(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Xi.TRIANGLE_STRIP?m.geometry=Ku(m.geometry,so):g.mode===Xi.TRIANGLE_FAN&&(m.geometry=Ku(m.geometry,$r));else if(g.mode===Xi.LINES)m=new Os(x,y);else if(g.mode===Xi.LINE_STRIP)m=new Bs(x,y);else if(g.mode===Xi.LINE_LOOP)m=new La(x,y);else if(g.mode===Xi.POINTS)m=new Na(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Gv(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Tn(m,r),g.extensions&&cr(n,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&cr(n,u[0],r),u[0];let d=new ct;r.extensions&&cr(n,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Dt(tu.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new bn(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Tn(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let n=0,r=t.joints.length;n<r;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){let r=n.pop(),a=n,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new fe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ka(o,l)})}loadAnimation(e){let t=this.json,i=this,n=t.animations[e],r=n.name?n.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=n.channels.length;u<d;u++){let f=n.channels[u],p=n.samplers[f.sampler],x=f.target,g=x.node,m=n.parameters!==void 0?n.parameters[p.input]:p.input,y=n.parameters!==void 0?n.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let b=0,_=d.length;b<_;b++){let S=d[b],w=f[b],A=p[b],v=x[b],T=g[b];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let z=i._createAnimationTracks(S,w,A,v,T);if(z)for(let C=0;C<z.length;C++)m.push(z[C])}let y=new Ha(r,void 0,m);return Tn(y,n),y})}createNodeMesh(e){let t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,n.mesh,r);return n.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=n.weights.length;l<c;l++)o.morphTargetInfluences[l]=n.weights[l]}),a})}loadNode(e){let t=this.json,i=this,n=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=n.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Xv)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new I().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?n.createUniqueName(r.name):"",o=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(n.getDependency("camera",r.camera).then(function(c){return n._getNodeRef(n.cameraCache,r.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Br:c.length>1?h=new ct:c.length===1?h=c[0]:h=new bt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Tn(h,r),r.extensions&&cr(i,h,r),r.matrix!==void 0){let u=new fe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!n.associations.has(h))n.associations.set(h,{});else if(r.mesh!==void 0&&n.meshCache.refs[r.mesh]>1){let u=n.associations.get(h);n.associations.set(h,{...u})}return n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],n=this,r=new ct;i.name&&(r.name=n.createUniqueName(i.name)),Tn(r,i),i.extensions&&cr(t,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(n.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(Vm(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of n.associations)(d instanceof wi||d instanceof Kt)&&u.set(d,f);return h.traverse(d=>{let f=n.associations.get(d);f!=null&&u.set(d,f)}),u};return n.associations=c(r),r})}_createAnimationTracks(e,t,i,n,r){let a=[],o=e.name?e.name:e.uuid,l=[];_s[r.path]===_s.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(_s[r.path]){case _s.weights:c=gn;break;case _s.rotation:c=xn;break;case _s.translation:case _s.scale:c=yn;break;default:i.itemSize===1?c=gn:c=yn;break}let h=n.interpolation!==void 0?Uv[n.interpolation]:Ns,u=this._getArrayFromAccessor(i);for(let d=0,f=l.length;d<f;d++){let p=new c(l[d]+"."+_s[r.path],t.array,u,h);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=vd(t.constructor),n=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)n[r]=t[r]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let n=this instanceof xn?_d:Wc;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function $v(s,e,t){let i=e.attributes,n=new Li;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let h=vd(ca[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=vd(ca[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}s.boundingBox=n;let a=new Si;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,s.boundingSphere=a}function Km(s,e,t){let i=e.attributes,n=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in i){let o=bd[a]||a.toLowerCase();o in s.attributes||n.push(r(i[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});n.push(a)}return Qe.workingColorSpace!==ai&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),Tn(s,e),$v(s,e,t),Promise.all(n).then(function(){return e.targets!==void 0?zv(s,e.targets,t):s})}var ha={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ui=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},qv=new bn(-1,1,1,-1,0,1),Sd=class extends Ct{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},Kv=new Sd,bs=class{constructor(e){this._mesh=new Z(Kv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,qv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Xc=class extends Ui{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Vn.clone(e.uniforms),this.material=new Vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new bs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var bo=class extends Ui{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},$c=class extends Ui{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var qc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Se);this._width=i.width,this._height=i.height,t=new Yt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:di}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xc(ha),this.copyPass.material.blending=Vi,this.timer=new Vs}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}bo!==void 0&&(a instanceof bo?i=!0:a instanceof $c&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Kc=class extends Ui{constructor(e,t,i=null,n=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new we}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=n}};var Zm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new we(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ua=class s extends Ui{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new Se(e.x,e.y):new Se(256,256),this.clearColor=new we(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Yt(r,a,{type:di}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Yt(r,a,{type:di});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Yt(r,a,{type:di});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Zm;this.highPassUniforms=Vn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Vt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Se(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Vn.clone(ha.uniforms),this.blendMaterial=new Vt({uniforms:this.copyUniforms,vertexShader:ha.vertexShader,fragmentShader:ha.fragmentShader,premultipliedAlpha:!0,blending:$a,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new we,this._oldClearAlpha=1,this._basic=new qt,this._fsQuad=new bs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new Se(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(i*i))/i);return new Vt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Se(.5,.5)},direction:{value:new Se(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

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
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ua.BlurDirectionX=new Se(1,0);ua.BlurDirectionY=new Se(0,1);var vo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Yc=class extends Ui{constructor(){super(),this.isOutputPass=!0,this.uniforms=Vn.clone(vo.uniforms),this.material=new Hr({name:vo.name,uniforms:this.uniforms,vertexShader:vo.vertexShader,fragmentShader:vo.fragmentShader}),this._fsQuad=new bs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Qe.getTransfer(this._outputColorSpace)===lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ka?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ya?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ja?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Za&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Zc=class{mode="webgl";renderer;scene;camera;composer=null;bloomPass=null;sim;canvas;templates={};playerGroup=new ct;playerModel;playerArmL;playerArmR;playerLegL;playerLegR;playerTray;currentHeldKey="";currentHeldMesh;tableGroups=new Map;tableDirtyVisuals=new Map;groupDishVisuals=[null,null];groupDishKeys=["",""];customerVisuals=new Map;stationReadyMeshes={};highlightRing;rainLines;rainPositions;windowCanvas;windowCtx;windowTex;raindrops=[];neonLights=[];clockMinuteHand;menuSignCanvas;menuSignTex;neonSignCanvas;neonSignTex;handoff=new oa;trayPoint=new I;elapsed=0;lastWindowDraw=-1;low=!1;updateStreet;stationModels=new Map;items=new Map;cameraYaw=0;cameraZoom=1;constructor(e,t){this.canvas=e,this.sim=t;let i;try{i=new lo({canvas:e,antialias:!0,powerPreference:"high-performance"})}catch{i=new lo({canvas:e,antialias:!1})}if(!i.getContext())throw i.dispose(),new Error("WebGL context unavailable");this.renderer=i,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=pt,this.renderer.toneMapping=Xs,this.renderer.toneMappingExposure=1.15,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ws,this.scene=new Ra,this.scene.background=new we(726556),this.scene.fog=new Aa(726556,.011),this.camera=new Dt(Et.fov,16/9,Et.near,Et.far),this.camera.position.set(Et.pos.x,Et.pos.y,Et.pos.z),this.camera.lookAt(Et.lookAt.x,Et.lookAt.y,Et.lookAt.z);try{let o=new qc(this.renderer);o.addPass(new Kc(this.scene,this.camera));let l=new ua(new Se(800,600),.18,.38,.92);o.addPass(l),o.addPass(new Yc),this.composer=o,this.bloomPass=l}catch{this.composer=null,this.bloomPass=null}let r=new Fa(.76,.94,36);r.rotateX(-Math.PI/2);let a=new qt({color:16765530,transparent:!0,opacity:.92,side:_i});this.highlightRing=new Z(r,a),this.highlightRing.position.y=.04,this.highlightRing.visible=!1,this.scene.add(this.highlightRing),this.scene.add(this.playerGroup),this.setupLighting(),this.buildCafeArchitecture(),this.buildServiceFurniture(),this.buildExtraKitchenStations(),this.buildRainAndNeonExterior(),this.updateStreet=Lm(this.scene,this.sim),this.installCameraControls(),this.resize()}createTakeawayBagMesh(){let e=new ct,t=new ce({color:13211227,roughness:.8}),i=new ce({color:12988971,roughness:.5}),n=new ce({color:6043164,roughness:.7}),r=new Z(new _e(.24,.28,.16),t);r.position.y=.14,r.castShadow=!0,e.add(r);let a=new Z(new _e(.246,.06,.166),i);a.position.y=.15,e.add(a);let o=new Z(new _e(.24,.04,.12),t);o.position.y=.29,e.add(o);let l=new Z(new Fs(.06,.012,6,12,Math.PI),n);return l.position.y=.3,e.add(l),e}createItemMesh(e){let t=this.items.get(e);return t||(t=this.makeDish(e),t.scale.multiplyScalar(1.24),this.items.set(e,t)),t.clone()}makeDish(e){if(e==="bag")return this.createTakeawayBagMesh();if((e==="pineapple_butter"||e==="pineapple_bun")&&this.templates.dish_bun){let o=this.templates.dish_bun.clone();return o.scale.setScalar(e==="pineapple_bun"?.96:1.1),o}if(e==="hot_milk_tea"&&this.templates.dish_tea){let o=this.templates.dish_tea.clone();return o.scale.setScalar(1.15),o}let t=new ct,i=new ce({color:16052195,roughness:.35}),n=new Z(new st(.18,.15,.025,14),i);n.position.y=.015,t.add(n);let r=zc(e);if(r){for(let[o,l,c,h,u,d,f,p]of r){let x=o==="box"?new _e(d,f,p):o==="dot"?new On(.5,10,8):new st(d/2,d*.44,f,14),g=new ce({color:l,roughness:o==="disk"?.43:.63}),m=new Z(x,g);o==="dot"&&m.scale.set(d,f,p),m.position.set(c,h,u),t.add(m)}return t}if(e==="iced_milk_tea"||e==="cold_milk_tea_base"||e==="iced_lemon_tea"||e==="lemon_tea_base"){let o=e.includes("lemon"),l=e==="iced_milk_tea"||e==="iced_lemon_tea",c=new ce({color:o?12077848:13929542,roughness:.25}),h=new Z(new st(.095,.075,.24,12),c);if(h.position.y=.14,t.add(h),o){let u=new Z(new st(.065,.065,.02,10),new ce({color:16770125,roughness:.4}));u.position.set(.02,.22,0),u.rotation.z=.5,t.add(u)}if(l){let u=new ce({color:14087423,roughness:.15}),d=new Z(new _e(.05,.05,.05),u);d.position.set(-.02,.25,.02),t.add(d);let f=new Z(new st(.01,.01,.16,6),new ce({color:o?4040830:2985174}));f.position.set(.03,.3,0),f.rotation.z=-.22,t.add(f)}return t}if(e==="yuenyeung"||e==="tea_with_coffee"||e==="brewed_tea"){let o=new ce({color:16249576,roughness:.3}),l=new Z(new st(.1,.08,.15,12),o);l.position.y=.09,t.add(l);let c=e==="brewed_tea"?9388824:6042653,h=new Z(new st(.092,.092,.02,12),new ce({color:c,roughness:.3}));return h.position.y=.165,t.add(h),t}if(e==="luncheon_noodles"||e==="noodle_bowl"||e==="boiled_noodles"){let o=new Z(new st(.17,.11,.12,14),new ce({color:e==="luncheon_noodles"?14235694:16052195,roughness:.4}));o.position.y=.07,t.add(o);let l=new Z(new st(.15,.14,.03,12),new ce({color:16107596,roughness:.7}));if(l.position.y=.13,t.add(l),e==="luncheon_noodles"){let c=new Z(new _e(.1,.025,.08),new ce({color:15231851,roughness:.5}));c.position.set(-.04,.155,0),t.add(c);let h=new Z(new st(.055,.055,.015,10),new ce({color:16777215,roughness:.4}));h.position.set(.05,.155,.02),t.add(h);let u=new Z(new On(.024,8,6),new ce({color:16758531,roughness:.3}));u.position.set(.05,.168,.02),t.add(u)}return t}if(e==="french_toast"||e==="fried_toast"||e==="egg_bread"||e==="toasted_bread"){let o=e==="egg_bread"?16770155:e==="toasted_bread"?13932106:14255138,l=new Z(new _e(.2,.07,.18),new ce({color:o,roughness:.65}));if(l.position.y=.065,t.add(l),e==="french_toast"){let c=new Z(new _e(.07,.025,.07),new ce({color:16770125,roughness:.35}));c.position.y=.11,t.add(c)}return t}if(e==="club_sandwich"||e==="assembled_sandwich"){let o=new ce({color:15450232,roughness:.7}),l=new ce({color:5025616,roughness:.7}),c=new ce({color:16743805,roughness:.6}),h=new Z(new _e(.2,.03,.16),o);h.position.y=.045,t.add(h);let u=new Z(new _e(.19,.02,.15),l);u.position.y=.07,t.add(u);let d=new Z(new _e(.18,.02,.15),c);d.position.y=.09,t.add(d);let f=new Z(new _e(.2,.03,.16),o);return f.position.y=.115,t.add(f),t}let a=new ce({color:15902976,roughness:.4});for(let o of[-.06,0,.06]){let l=new Z(new On(.042,8,8),a);l.position.set(o,.065,0),t.add(l)}if(e==="curry_fishballs"){let o=new Z(new st(.008,.008,.28,6),new ce({color:9067051}));o.rotation.z=Math.PI/2,o.position.y=.065,t.add(o)}return t}createDirtyDishesMesh(){let e=new ct,t=new ce({color:14933192,roughness:.55}),i=new ce({color:8211498,roughness:.7}),n=new ce({color:14275264,roughness:.5}),r=new Z(new st(.18,.15,.03,12),t);r.position.set(.05,.76,-.05),e.add(r);let a=new Z(new st(.16,.14,.03,12),t);a.position.set(.08,.795,-.03),a.rotation.z=.08,e.add(a);let o=new Z(new st(.1,.1,.01,10),i);o.position.set(.08,.815,-.03),e.add(o);let l=new Z(new st(.06,.05,.11,10),n);return l.position.set(-.18,.79,.1),l.rotation.z=1.1,e.add(l),e}async loadAssets(){let e=new Us,t=new Gc,i=async(S,w,A,v)=>{try{let T=await e.loadAsync(S);return T.wrapS=Pi,T.wrapT=Pi,T.repeat.set(A,v),w&&(T.colorSpace=pt),T}catch(T){return console.warn("Texture load fallback:",S,T),null}},n=async S=>{try{return(await t.loadAsync(S)).scene}catch(w){return console.warn("GLB load fallback:",S,w),null}},[r,a,o,l,c,h,u,d,f,p,x,g,m,y,b]=await Promise.all([i("assets/textures/cafe_floor.webp",!0,10,8),i("assets/textures/cafe_floor_normal.webp",!1,10,8),i("assets/textures/cafe_floor_roughness.webp",!1,10,8),i("assets/textures/mint_tiles.webp",!0,10,2),i("assets/textures/mint_tiles_normal.webp",!1,10,2),i("assets/textures/mint_tiles_roughness.webp",!1,10,2),n("assets/models/player.glb"),n("assets/models/customer.glb"),n("assets/models/booth_table.glb"),n("assets/models/bun_station.glb"),n("assets/models/tea_station.glb"),n("assets/models/discard_bin.glb"),n("assets/models/dish_bun.glb"),n("assets/models/dish_tea.glb"),n("assets/models/pendant_lamp.glb")]);if(r){let S=this.scene.getObjectByName("CafeFloor");S&&(S.material=new ce({map:r,normalMap:a??void 0,roughnessMap:o??void 0,roughness:.72,metalness:.05}))}if(l)for(let S of["BackTileWall","RightBacksplash"]){let w=this.scene.getObjectByName(S);w&&(w.material=new ce({map:l,normalMap:c??void 0,roughnessMap:h??void 0,roughness:.42,metalness:.08}))}let _=S=>{S&&S.traverse(w=>{w.isMesh&&(w.castShadow=!0,w.receiveShadow=!0)})};if(_(u),_(d),_(f),_(p),_(x),_(g),_(m),_(y),_(b),d&&(this.templates.customer=d),m&&(this.templates.dish_bun=m),y&&(this.templates.dish_tea=y),u&&(this.playerModel=u,this.playerGroup.add(this.playerModel),this.dressCharacter(this.playerModel,-1),this.playerArmL=this.playerModel.getObjectByName("ArmL"),this.playerArmR=this.playerModel.getObjectByName("ArmR"),this.playerLegL=this.playerModel.getObjectByName("LegL"),this.playerLegR=this.playerModel.getObjectByName("LegR"),this.playerTray=this.playerModel.getObjectByName("TrayPivot")),f)for(let S of this.sim.tables){let w=f.clone();w.position.set(S.pos.x,0,S.pos.z),w.visible=S.unlocked,km(w),this.scene.add(w),this.tableGroups.set(S.id,w);let A=this.createDirtyDishesMesh();A.position.set(S.pos.x,0,S.pos.z),A.visible=!1,this.scene.add(A),this.tableDirtyVisuals.set(S.id,A)}if(p){let S=Fi.bakery;p.position.set(S.pos.x,0,S.pos.z),p.rotation.y=S.facingYaw,p.scale.set(.95,1,.95),this.stationModels.set("bakery",p),this.scene.add(p)}if(x){let S=Fi.kettle;x.position.set(S.pos.x,0,S.pos.z),x.rotation.y=S.facingYaw,x.scale.set(.92,1,.92),this.stationModels.set("kettle",x),this.scene.add(x)}if(g&&(g.position.set(this.sim.counters.discard.pos.x,0,this.sim.counters.discard.pos.z),this.scene.add(g)),b)for(let S of Wn){let w=b.clone();w.position.set(S.x,S.y,S.z),this.scene.add(w)}}setupLighting(){let e=new zs(10736844,3876380,1.45);this.scene.add(e);let t=new Gs(16769202,1.65);t.position.set(10,20,12),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.camera.near=3,t.shadow.camera.far=52,t.shadow.camera.left=-14,t.shadow.camera.right=14,t.shadow.camera.top=14,t.shadow.camera.bottom=-14,t.shadow.bias=-5e-4,this.scene.add(t);for(let i of Wn){let n=new Hn(16760427,i.intensity,12,1.6);n.position.set(i.x,i.y-.65,i.z),this.scene.add(n)}}buildCafeArchitecture(){let e=new Ni(q.width,q.depth);e.rotateX(-Math.PI/2);let t=new ce({color:14537146,roughness:.75}),i=new Z(e,t);i.name="CafeFloor",i.position.set(q.centerX,0,q.centerZ),i.receiveShadow=!0,this.scene.add(i);let n=new ce({color:12177348,roughness:.65}),r=new Z(new Ni(8.6,11.2),n);r.rotation.x=-Math.PI/2,r.position.set(5,.008,-1.8),r.name="KitchenFloor",r.receiveShadow=!0,this.scene.add(r);let a=new ce({color:14071950,roughness:.7}),o=new Z(new Ni(5.6,2.9),a);o.rotation.x=-Math.PI/2,o.position.set(3.9,.012,5.75),o.receiveShadow=!0,this.scene.add(o);let l=new ce({color:10803646,roughness:.65}),c=new Z(new Ni(4.4,2.2),l);c.rotation.x=-Math.PI/2,c.position.set(-5.2,.013,6),c.receiveShadow=!0,this.scene.add(c);let h=new ce({color:16765516,roughness:.4});for(let O of Ve.exit_register.queueSlots){let F=new Z(new st(.18,.18,.015,14),h);F.position.set(O.x,.018,O.z),this.scene.add(F)}let u=new ce({color:2115389,roughness:.5}),d=new Z(new _e(q.width+.2,.16,.2),u);d.position.set(q.centerX,.08,q.maxZ),d.receiveShadow=!0,this.scene.add(d);let f=new Z(new _e(1.5,.03,.9),new ce({color:9054242,roughness:.9}));f.position.set(It.x,.015,It.z+.45),f.receiveShadow=!0,this.scene.add(f);let p=new ce({color:1985601,roughness:.55}),x=new Z(new _e(q.width+.2,1.2,.24),p);x.position.set(q.centerX,.6,q.minZ),x.receiveShadow=!0,this.scene.add(x);let g=new Z(new _e(q.width+.25,.1,.28),new ce({color:6043170,roughness:.5}));g.position.set(q.centerX,1.22,q.minZ+.02),this.scene.add(g);let m=new Z(new _e(q.width,2.7,.18),new ce({color:10212030,roughness:.45}));m.name="BackTileWall",m.position.set(q.centerX,2.58,q.minZ-.02),m.receiveShadow=!0,this.scene.add(m);let y=new Z(new _e(.22,3,q.depth),new ce({color:10212030,roughness:.45}));y.name="RightBacksplash",y.position.set(q.maxX,1.5,q.centerZ),y.receiveShadow=!0,this.scene.add(y);let b=this.createMenuSignTexture(),_=new Z(new Ni(5.2,1.5),new ce({map:b,roughness:.35}));_.position.set(-2.2,2.7,q.minZ+.13),this.scene.add(_);let S=new Z(new _e(5.36,1.66,.08),new ce({color:5057818,roughness:.5}));S.position.set(-2.2,2.7,q.minZ+.08),this.scene.add(S);let w=new ct;w.position.set(3.8,2.8,q.minZ+.12);let A=new Z(new st(.45,.45,.07,20),new ce({color:12752200,roughness:.3,metalness:.7}));A.rotation.x=Math.PI/2,w.add(A);let v=new Z(new st(.39,.39,.08,20),new ce({color:16512228,roughness:.35}));v.rotation.x=Math.PI/2,w.add(v);let T=new ct;T.position.z=.05;let z=new Z(new _e(.03,.26,.02),new ce({color:1907224}));z.position.y=.11,T.add(z),w.add(T),this.clockMinuteHand=T,this.scene.add(w);let C=new ce({color:1522739,roughness:.55}),B=new Z(new _e(.28,1,q.depth+.2),C);B.position.set(q.minX,.5,q.centerZ),B.receiveShadow=!0,this.scene.add(B);let H=new Z(new _e(.28,.48,q.depth+.2),C);H.position.set(q.minX,3.65,q.centerZ),this.scene.add(H);for(let O of[-7.5,-4.5,-1.5,1.5,4.5,7.5]){let F=new Z(new _e(.26,2.55,.18),C);F.position.set(q.minX,2.22,O),this.scene.add(F)}this.windowCanvas=document.createElement("canvas"),this.windowCanvas.width=512,this.windowCanvas.height=256,this.windowCtx=this.windowCanvas.getContext("2d"),this.windowTex=new tn(this.windowCanvas),this.windowTex.colorSpace=pt;for(let O=0;O<72;O++)this.raindrops.push({x:Math.random()*512,y:Math.random()*256,len:12+Math.random()*28,speed:140+Math.random()*140});let k=new ui({map:this.windowTex,transparent:!0,opacity:.62,roughness:.12,metalness:.05,side:_i}),L=new Z(new Ni(q.depth-.3,2.42),k);L.position.set(q.minX+.02,2.22,q.centerZ),L.rotation.y=Math.PI/2,this.scene.add(L)}buildServiceFurniture(){let e=new ce({color:12722468,roughness:.48});e.name="RedVinylMat";let t=new ce({color:15456696,roughness:.5}),i=new ce({color:4335129,roughness:.6}),n=new ce({color:15919832,roughness:.3}),r=new ce({color:13949666,roughness:.25,metalness:.7}),a=new ce({color:1989708,roughness:.5}),o=new ce({color:13935682,roughness:.35,metalness:.6}),l=new ce({color:10381884,roughness:.55}),c=new ce({color:13211227,roughness:.8});{let h=new ct;h.position.set(bi.pos.x,0,bi.pos.z);let u=new Z(new _e(2.1,.07,.78),n);u.position.y=.74,u.castShadow=!0,u.receiveShadow=!0,h.add(u);let d=new Z(new _e(2.16,.05,.84),o);d.position.y=.72,h.add(d);for(let f of[-.65,.65]){let p=new Z(new st(.06,.07,.7,10),r);p.position.set(f,.35,0),h.add(p);let x=new Z(new _e(.45,.04,.45),r);x.position.set(f,.02,0),h.add(x)}for(let f of[-1,1]){let p=f*.66,x=new Z(new _e(2.15,.22,.48),i);x.position.set(0,.11,p),x.castShadow=!0,h.add(x);let g=new Z(new _e(2.12,.22,.5),e);g.position.set(0,.32,p-f*.02),g.castShadow=!0,h.add(g);let m=new Z(new _e(2.15,.76,.14),e);m.position.set(0,.62,p+f*.18),m.castShadow=!0,h.add(m);let y=new Z(new _e(2.16,.06,.16),t);y.position.set(0,1,p+f*.18),h.add(y)}this.scene.add(h)}{let h=Ve.exit_register,u=new ct;u.position.set(h.pos.x,0,h.pos.z);let d=new Z(new _e(1.42,.92,.78),i);d.position.y=.46,d.castShadow=!0,d.receiveShadow=!0,u.add(d);let f=new Z(new _e(1.36,.56,.04),a);f.position.set(0,.48,.39),u.add(f);let p=new Z(new _e(1.44,.08,.05),o);p.position.set(0,.8,.39),u.add(p);let x=new Z(new _e(1.5,.07,.86),n);x.position.y=.95,x.castShadow=!0,u.add(x);let g=new Z(new _e(.46,.34,.36),o);g.position.set(0,1.15,0),g.castShadow=!0,u.add(g);let m=new Z(new _e(.32,.14,.04),new ce({color:5109160,emissive:2406514,emissiveIntensity:.75}));m.position.set(0,1.36,.04),u.add(m),this.scene.add(u)}{let h=Ve.cashier,u=new ct;u.position.set(h.pos.x,0,h.pos.z);let d=new Z(new _e(1.78,.92,.86),a);d.position.y=.46,d.castShadow=!0,d.receiveShadow=!0,u.add(d);let f=new Z(new _e(1.86,.07,.94),n);f.position.y=.95,f.castShadow=!0,u.add(f);let p=new Z(new _e(1.8,.14,.04),o);p.position.set(0,.74,.44),u.add(p);let x=new Z(new _e(.34,.28,.08),e);x.position.set(.38,1.12,.1),u.add(x),this.scene.add(u)}{let h=Ve.packing,u=new ct;u.position.set(h.pos.x,0,h.pos.z);let d=new Z(new _e(1.26,.88,1.06),a);d.position.y=.44,d.castShadow=!0,d.receiveShadow=!0,u.add(d);let f=new Z(new _e(1.34,.07,1.14),l);f.position.y=.91,f.castShadow=!0,u.add(f);for(let x=0;x<3;x++){let g=new Z(new _e(.26,.04,.32),c);g.position.set(-.3,.96+x*.045,-.15),g.rotation.y=(x-1)*.08,u.add(g)}let p=this.createTakeawayBagMesh();p.position.set(.28,.94,.1),u.add(p),this.scene.add(u)}{let h=Ve.pickup,u=new ct;u.position.set(h.pos.x,0,h.pos.z);let d=new Z(new _e(1.78,.92,.86),e);d.position.y=.46,d.castShadow=!0,d.receiveShadow=!0,u.add(d);let f=new Z(new _e(1.86,.07,.94),n);f.position.y=.95,f.castShadow=!0,u.add(f);let p=new Z(new _e(1.8,.14,.04),t);p.position.set(0,.74,.44),u.add(p);let x=new Z(new _e(.95,.03,.48),o);x.position.set(0,1,.04),u.add(x),this.scene.add(u)}}buildExtraKitchenStations(){let e=new ce({color:12772308,roughness:.55}),t=new ce({color:13621215,roughness:.3,metalness:.6}),i=new ce({color:3883080,roughness:.4,metalness:.5}),n=new ce({color:12880722,roughness:.6}),r=new ce({color:15108608,roughness:.35,emissive:4858368,emissiveIntensity:.35}),a=new ce({color:10216191,roughness:.15,emissive:2521768,emissiveIntensity:.25}),o=new ce({color:13935682,roughness:.35,metalness:.6}),l=new ce({color:16249576,roughness:.3}),c=(h,u)=>{let d=Fi[h],f=new ct;f.position.set(d.pos.x,0,d.pos.z),this.stationModels.set(h,f);let p=d.halfSize.x*1.92,x=d.halfSize.z*1.92,g=new Z(new _e(p,.86,x),e);g.position.y=.43,g.castShadow=!0,g.receiveShadow=!0,f.add(g);let m=new Z(new _e(p+.06,.06,x+.06),u);return m.position.y=.89,m.castShadow=!0,f.add(m),this.scene.add(f),f};{let h=c("stove",t),u=new Z(new st(.24,.22,.28,14),t);u.position.set(-.18,1.06,0),u.castShadow=!0,h.add(u);let d=new Z(new st(.21,.21,.02,12),new ce({color:16770206,roughness:.25}));d.position.set(-.18,1.2,0),h.add(d);let f=new Z(new st(.12,.09,.18,10),o);f.position.set(.24,1.02,0),h.add(f)}{let h=c("griddle",t),u=new Z(new _e(.95,.06,.62),i);u.position.set(0,.95,0),h.add(u);let d=new Z(new _e(.26,.22,.22),t);d.position.set(.36,1.05,-.18),h.add(d)}{let h=c("curry",t),u=new Z(new st(.28,.26,.24,14),i);u.position.set(0,1.04,0),u.castShadow=!0,h.add(u);let d=new Z(new st(.24,.24,.02,14),r);d.position.set(0,1.16,0),h.add(d)}{let h=c("espresso",t),u=new Z(new _e(.54,.44,.72),i);u.position.set(.08,1.14,0),u.castShadow=!0,h.add(u);let d=new Z(new _e(.56,.08,.74),o);d.position.set(.08,1.35,0),h.add(d)}{let h=c("cup",t);for(let d of[-.26,0,.26]){let f=new Z(new st(.08,.065,.14,10),l);f.position.set(.05,.99,d),h.add(f)}let u=new Z(new _e(.24,.34,.85),o);u.position.set(.28,1.1,0),h.add(u)}{let h=c("ice",t),u=new Z(new _e(.68,.18,.76),a);u.position.set(0,.99,0),h.add(u)}{let h=c("prep",n),u=new Z(new _e(.74,.04,.52),new ce({color:15122058,roughness:.7}));u.position.set(-.1,.94,0),h.add(u);let d=new Z(new _e(.2,.06,.14),new ce({color:16770125,roughness:.4}));d.position.set(.42,.95,-.22),h.add(d);let f=new Z(new st(.06,.07,.22,8),new ce({color:10046208,roughness:.3}));f.position.set(.45,1.03,.22),h.add(f)}}buildRainAndNeonExterior(){let e=new Ni(5.5,q.depth+5);e.rotateX(-Math.PI/2);let t=new ce({color:1054752,roughness:.14,metalness:.45}),i=new Z(e,t);i.position.set(q.minX-2.8,-.02,q.centerZ),this.scene.add(i);let n=this.createNeonExteriorTexture(),r=new Z(new _e(.22,1.85,3.4),new ce({map:n,emissiveMap:n,emissive:new we(16777215),emissiveIntensity:1.55,roughness:.3}));r.position.set(q.minX-2.9,2.35,-.8),this.scene.add(r);let a=new Z(new st(.05,.05,4.2,8),new ce({color:5109224,emissive:2549464,emissiveIntensity:2.2}));a.rotation.x=Math.PI/2,a.position.set(q.minX-2.1,3.1,3),this.scene.add(a);let o=new Z(new st(.05,.05,3.6,8),new ce({color:16736936,emissive:16726931,emissiveIntensity:2.2}));o.rotation.x=Math.PI/2,o.position.set(q.minX-2.2,1.45,-4.2),this.scene.add(o);let l=new Hn(3337696,7,14,1.5);l.position.set(q.minX-1.2,2.6,2.6),this.scene.add(l);let c=new Hn(16728722,6.8,14,1.5);c.position.set(q.minX-1.2,1.9,-3.5),this.scene.add(c),this.neonLights.push(l,c);let h=240;this.rainPositions=new Float32Array(h*6);for(let f=0;f<h;f++){let p=q.minX-.35-Math.random()*4.5,x=Math.random()*5.4,g=q.minZ-1+Math.random()*(q.depth+2),m=f*6;this.rainPositions[m]=p,this.rainPositions[m+1]=x,this.rainPositions[m+2]=g,this.rainPositions[m+3]=p-.05,this.rainPositions[m+4]=x-.38,this.rainPositions[m+5]=g+.07}let u=new Ct;u.setAttribute("position",new Bt(this.rainPositions,3));let d=new us({color:11196646,transparent:!0,opacity:.45});this.rainLines=new Os(u,d),this.scene.add(this.rainLines)}refreshLocalizedSigns(){this.menuSignCanvas&&this.menuSignTex&&(na(this.menuSignCanvas),this.menuSignTex.needsUpdate=!0),this.neonSignCanvas&&this.neonSignTex&&(sa(this.neonSignCanvas),this.neonSignTex.needsUpdate=!0)}createMenuSignTexture(){let e=document.createElement("canvas");e.width=512,e.height=192,na(e),this.menuSignCanvas=e;let t=new tn(e);return t.colorSpace=pt,this.menuSignTex=t,t}createNeonExteriorTexture(){let e=document.createElement("canvas");e.width=512,e.height=256,sa(e),this.neonSignCanvas=e;let t=new tn(e);return t.colorSpace=pt,this.neonSignTex=t,t}getCameraBasisXZ(){let e=new I;this.camera.getWorldDirection(e),e.y=0,e.normalize();let t=new I().crossVectors(e,new I(0,1,0)).normalize();return{right:new Se(t.x,t.z),forward:new Se(e.x,e.z)}}installCameraControls(){let e=(t,i)=>{let n=document.body.dataset;n.yaw=String(Math.max(-25,Math.min(25,t))),n.zoom=String(Math.max(.8,Math.min(1.45,i)))};window.addEventListener("keydown",t=>{t.ctrlKey||t.altKey||t.metaKey||t.target instanceof HTMLInputElement||t.target instanceof HTMLTextAreaElement||(t.code==="BracketLeft"&&e(this.cameraYaw-5,this.cameraZoom),t.code==="BracketRight"&&e(this.cameraYaw+5,this.cameraZoom),t.code==="Digit0"&&e(0,1),(t.code==="Minus"||t.code==="Equal")&&e(this.cameraYaw,this.cameraZoom+(t.code==="Minus"?-.05:.05)))}),this.canvas.addEventListener("wheel",t=>{t.ctrlKey||e(this.cameraYaw,this.cameraZoom-Math.sign(t.deltaY)*.05)})}updateCamera(){let e=document.body.dataset,t=Number(e.yaw)||0,i=Number(e.zoom)||1;this.cameraYaw=t,this.cameraZoom=i,Uc(this.camera,this.sim.player,t,i)}resize(){let e=this.canvas.parentElement,t=e?e.clientWidth:window.innerWidth,i=e?e.clientHeight:window.innerHeight;if(!(t<=0||i<=0)&&(this.camera.aspect=t/i,this.camera.aspect<1.15?this.camera.fov=Math.min(60,Et.fov+(1.15-this.camera.aspect)*34):this.camera.fov=Et.fov,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,i,!1),this.composer&&this.bloomPass))try{this.composer.setSize(t,i),this.bloomPass.setSize(t,i)}catch{this.composer=null,this.bloomPass=null}}render(e){this.elapsed+=e;let t=document.body.dataset.low==="1";if(this.low!==t&&(this.low=t,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1:2)),this.renderer.shadowMap.enabled=!t,this.resize()),this.updateCamera(),this.updateStreet(this.elapsed),this.updateWeatherAndNeon(e),this.syncSimulationVisuals(e),this.composer&&!this.low)try{this.composer.render()}catch{this.composer=null,this.renderer.render(this.scene,this.camera)}else this.renderer.render(this.scene,this.camera)}updateWeatherAndNeon(e){let t=document.body.dataset.weather;this.rainLines.visible=t!=="clear",this.rainLines.geometry.setDrawRange(0,this.low?80:t==="storm"?480:310),t==="storm"&&(e*=1.4);let i=this.rainPositions;for(let a=0;a<i.length;a+=6)i[a]-=.7*e,i[a+1]-=8.4*e,i[a+2]+=1*e,i[a+3]=i[a]-.05,i[a+4]=i[a+1]-.38,i[a+5]=i[a+2]+.07,i[a+1]<0&&(i[a]=q.minX-.35-Math.random()*4.5,i[a+1]=5+Math.random()*.8,i[a+2]=q.minZ-1+Math.random()*(q.depth+2),i[a+3]=i[a]-.05,i[a+4]=i[a+1]-.38,i[a+5]=i[a+2]+.07);if(this.rainLines.geometry.attributes.position.needsUpdate=!0,this.elapsed-this.lastWindowDraw<(this.low?.18:.055))return;e=this.elapsed-this.lastWindowDraw,this.lastWindowDraw=this.elapsed;let n=this.windowCtx;n.clearRect(0,0,512,256);let r=n.createLinearGradient(0,0,512,256);if(r.addColorStop(0,"rgba(26, 62, 74, 0.38)"),r.addColorStop(.5,"rgba(72, 34, 70, 0.34)"),r.addColorStop(1,"rgba(22, 74, 78, 0.42)"),n.fillStyle=r,n.fillRect(0,0,512,256),n.fillStyle="rgba(255, 76, 152, 0.16)",n.beginPath(),n.arc(140,120,46,0,Math.PI*2),n.fill(),n.fillStyle="rgba(66, 240, 224, 0.16)",n.beginPath(),n.arc(360,95,52,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(210, 245, 255, 0.58)",n.lineWidth=2,t!=="clear")for(let a of this.raindrops)a.y+=a.speed*e,a.x+=12*e,a.y>265&&(a.y=-20,a.x=Math.random()*512),n.beginPath(),n.moveTo(a.x,a.y),n.lineTo(a.x+2,a.y+a.len),n.stroke();this.windowTex.needsUpdate=!0,this.neonLights.length>=2&&(this.neonLights[0].intensity=6.8+Math.sin(this.elapsed*3.1)*.4,this.neonLights[1].intensity=6.5+Math.sin(this.elapsed*4.7+1.2)*.45),this.clockMinuteHand&&(this.clockMinuteHand.rotation.z=-this.elapsed*.12)}faceBox=new _e;glassesRing=new Fs(.049,.008,5,14);smile=new Fs(.042,.009,5,10,Math.PI);hat=new st(.245,.22,.14,16);dressCharacter(e,t){let i=e.getObjectByName("Head");if(!i)return;let n=new ce({color:4203050}),r=new Z(this.smile,n);if(r.name="Smile",r.position.set(0,.112,.202),r.rotation.z=Math.PI,r.scale.y=.52,i.add(r),t<0){let a=new Z(this.hat,new ce({color:t===-1?16775134:1471847}));a.position.set(0,.414,-.014),i.add(a);let o=new Z(this.faceBox,new ce({color:t===-1?13187124:16371855}));o.position.set(0,.354,.158),o.scale.set(.41,.04,.22),i.add(o)}else if(t%3===0){for(let o of[-1,1]){let l=new Z(this.glassesRing,n);l.position.set(o*.069,.178,.211),i.add(l)}let a=new Z(this.faceBox,n);a.scale.set(.05,.018,.019),a.position.set(0,.18,.211),i.add(a)}else if(t%3===1){let a=new Z(this.faceBox,new ce({color:16545640}));a.position.set(.14,.344,.107),a.rotation.z=.35,a.scale.set(.17,.077,.088),i.add(a)}}getOrCreateCustomerVisual(e,t,i){let n=this.customerVisuals.get(e);if(!n&&this.templates.customer){let r=this.templates.customer.clone();r.traverse(a=>{let o=a;if(o.isMesh&&o.material){let l=o.material.clone();l.name==="ShirtMat"&&l.color.setHex(t),l.name==="HairMat"&&l.color.setHex(i),o.material=l}}),this.dressCharacter(r,e.startsWith("staff_")?-2:t),this.scene.add(r),n={group:r,armL:r.getObjectByName("ArmL"),armR:r.getObjectByName("ArmR"),legL:r.getObjectByName("LegL"),legR:r.getObjectByName("LegR"),head:r.getObjectByName("Head"),mouth:r.getObjectByName("Smile")},this.customerVisuals.set(e,n)}return n??null}poseCustomer(e,t,i,n,r,a,o){if(e.group.position.set(t,r?-.18:0,i),e.group.rotation.y=n,e.head&&(e.head.rotation.y=0,e.head.rotation.x=a?-.19:.07*Math.sin(this.elapsed*2.8+t),e.head.rotation.z=a?.1*Math.sin(this.elapsed*5):0),r)e.legL&&(e.legL.rotation.x=-Math.PI/2),e.legR&&(e.legR.rotation.x=-Math.PI/2),e.armL&&(e.armL.rotation.x=a?-2.2+Math.sin(this.elapsed*5)*.15:-.4),e.armR&&(e.armR.rotation.x=-.4);else{let l=Math.sin(o)*.55;e.legL&&(e.legL.rotation.x=l),e.legR&&(e.legR.rotation.x=-l),e.armL&&(e.armL.rotation.x=a?-2.1+Math.sin(this.elapsed*5)*.15:-l*.6),e.armR&&(e.armR.rotation.x=l*.6)}}heldVisualKey(e){return e?e.kind==="bag"?"bag":e.kind==="dish"?e.recipe:e.item:""}syncSimulationVisuals(e){this.playerGroup.position.set(this.sim.player.x,0,this.sim.player.z),this.playerGroup.rotation.y=this.sim.player.yaw;let t=this.sim.player.isMoving?Math.sin(this.sim.player.walkPhase)*.55:0;this.playerLegL&&(this.playerLegL.rotation.x=t),this.playerLegR&&(this.playerLegR.rotation.x=-t);let i=this.sim.player.heldItem,n=i!==null;if(this.playerArmL&&(this.playerArmL.rotation.x=n?-.82:-t*.6),this.playerArmR&&(this.playerArmR.rotation.x=n?-.82:t*.6),this.playerTray){this.playerTray.visible=n,this.playerTray.position.y=.96;let h=this.heldVisualKey(i);if(h!==this.currentHeldKey&&(this.currentHeldMesh&&(this.playerTray.remove(this.currentHeldMesh),this.currentHeldMesh=void 0),this.currentHeldKey=h,h)){let u=this.createItemMesh(h);u.position.set(0,.02,0),this.playerTray.add(u),this.currentHeldMesh=u}}let r=this.sim.getNearestInteractable(),a=this.currentHeldMesh?.getWorldPosition(this.trayPoint);this.handoff.frame(this.sim,r,e,a);for(let h of this.sim.tables){let u=this.tableGroups.get(h.id);u&&(u.visible=h.unlocked,u.position.set(h.pos.x,0,h.pos.z));let d=this.tableDirtyVisuals.get(h.id);d&&(d.visible=h.unlocked&&h.dirty,d.position.set(h.pos.x,0,h.pos.z))}let o=this.sim.groupTable.group;for(let h=0;h<2;h++){let u=o&&(o.status==="ordered"||o.status==="eating")&&o.delivered[h]?o.items[h]:"";if(u!==this.groupDishKeys[h]&&(this.groupDishVisuals[h]&&(this.scene.remove(this.groupDishVisuals[h]),this.groupDishVisuals[h]=null),this.groupDishKeys[h]=u,u)){let f=this.createItemMesh(u);this.scene.add(f),this.groupDishVisuals[h]=f}let d=this.groupDishVisuals[h];if(o&&d){let f=this.handoff.position(o,h,{x:bi.pos.x+(h===0?-.35:.35),y:.78,z:bi.pos.z-.05});d.position.set(f.x,f.y,f.z)}}for(let h of Pt){let u=this.sim.stations[h];this.stationModels.get(h)?.position.set(u.pos.x,0,u.pos.z);let d=u.status==="ready"?this.heldVisualKey(u.outputItem):"",f=this.stationReadyMeshes[h];if(!d)f&&(this.scene.remove(f.mesh),delete this.stationReadyMeshes[h]);else if(!f||f.key!==d){f&&this.scene.remove(f.mesh);let p=this.createItemMesh(d);p.position.set(u.pos.x,.96,u.pos.z),this.scene.add(p),this.stationReadyMeshes[h]={key:d,mesh:p}}}if(r){this.highlightRing.visible=!0,this.highlightRing.position.set(r.worldX,.04,r.worldZ);let h=1+Math.sin(this.elapsed*6)*.06;this.highlightRing.scale.setScalar(r.ringRadius*h)}else this.highlightRing.visible=!1;let l=new Set;this.sim.staff.forEach((h,u)=>{let d="staff_"+h.role+"_"+u;l.add(d);let f=this.getOrCreateCustomerVisual(d,[2129517,13853229,3440311][u%3],3876125);if(!f)return;let p=h.x-f.group.position.x,x=h.z-f.group.position.z,g=Math.hypot(p,x)>.001;this.poseCustomer(f,h.x,h.z,g?Math.atan2(p,x):f.group.rotation.y,!1,!1,g?this.elapsed*9:0)});for(let h of this.sim.tables){let u=h.customer;if(!u)continue;let d=`dine_${u.id}`;l.add(d);let f=this.getOrCreateCustomerVisual(d,u.shirtColor,u.hairColor);if(f){let p=u.status==="waiting_order"||u.status==="ordered"||u.status==="eating";if(this.poseCustomer(f,u.pos.x,u.pos.z,u.yaw,p,u.status==="waiting_order",u.walkPhase),f.mouth&&(f.mouth.rotation.z=Math.PI),u.status==="eating"){let x=Math.max(0,Math.sin(this.elapsed*3));f.armR&&(f.armR.rotation.x=-.55-x*.95),f.head&&(f.head.rotation.x=.3*x)}else u.status==="ordered"&&u.patience<u.maxPatience*.24&&(f.mouth&&(f.mouth.rotation.z=0),f.head&&(f.head.rotation.y=.48*Math.sin(this.elapsed*7)),f.armR&&(f.armR.rotation.x=-1+.3*Math.sin(this.elapsed*11)));if(u.status==="eating"&&!f.servedDish){let x=this.createItemMesh(u.recipe);this.scene.add(x),f.servedDish=x}else u.status!=="eating"&&f.servedDish&&(this.scene.remove(f.servedDish),f.servedDish=void 0);if(f.servedDish){let x=this.handoff.position(u,0,{x:h.pos.x+.08,y:.75,z:h.pos.z-.12});f.servedDish.position.set(x.x,x.y,x.z)}}}if(o){let h=o.status==="waiting_order"||o.status==="ordered"||o.status==="eating";o.members.forEach((u,d)=>{let f=`grp_${o.id}_${d}`;l.add(f);let p=this.getOrCreateCustomerVisual(f,u.shirtColor,u.hairColor);if(p){let x=o.pos.x+u.offsetX,g=o.pos.z+(h?0:d*.35);this.poseCustomer(p,x,g,o.yaw,h,o.status==="waiting_order"&&d===0,o.walkPhase+d*1.2)}})}for(let h of this.sim.checkoutQueue)h.members.forEach((u,d)=>{let f=`chk_${h.id}_${d}`;l.add(f);let p=this.getOrCreateCustomerVisual(f,u.shirtColor,u.hairColor);if(p){let x=h.status==="waiting_checkout",g=h.pos.x+u.offsetX,m=h.pos.z+(d===1?.25:0);this.poseCustomer(p,g,m,h.yaw,!1,h.status==="waiting_checkout"&&h.queueSlot===0&&d===0,x?0:h.walkPhase+d*1.1)}});for(let h of this.sim.takeawayCustomers){let u=`tw_${h.id}`;l.add(u);let d=this.getOrCreateCustomerVisual(u,h.shirtColor,h.hairColor);if(d){let f=h.status==="waiting_order",p=h.status==="waiting_order"||h.status==="waiting_pickup";this.poseCustomer(d,h.pos.x,h.pos.z,h.yaw,!1,f,p?0:h.walkPhase)}}for(let[h,u]of this.customerVisuals.entries())l.has(h)||(this.scene.remove(u.group),u.servedDish&&this.scene.remove(u.servedDish),u.group.traverse(d=>{let f=d;f.isMesh&&!Array.isArray(f.material)&&f.material.dispose()}),this.customerVisuals.delete(h))}};var wd=["pineapple_bun","pineapple_butter","luncheon_noodles","french_toast","club_sandwich","curry_fishballs",...gs.filter(s=>Xn[s].category!=="drink")],Td=["hot_milk_tea","iced_milk_tea","iced_lemon_tea","yuenyeung",...gs.filter(s=>Xn[s].category==="drink")],jm=3,Ed="hk_cafe_market_v1";function Ad(s){return Math.min(6,1+Math.floor(s/4))}function Rd(s){let e=s>>>0||1831565813,t=()=>(e^=e<<13,e^=e>>>17,e^=e<<5,(e>>>0)/4294967296),i=a=>a[Math.floor(t()*a.length)],n=0,r;return a=>{let o=Ad(a),l=Math.max(11,22-(o-1)*2+t()*4-2),c=n>=3&&n%4===3,h=n<2,u=n===0||!h&&t()<.5;if(n++,c)return{entry:{time:0,kind:"group",groupItems:[i(wd),i(Td)]},nextIn:l};let d=h?[...wd.slice(0,2),...Td.slice(0,2)]:[...wd,...Td],f=i(d.filter(p=>p!==r));return r=f,{entry:{time:0,kind:u?"takeaway":"dine_in",recipe:f},nextIn:l}}}var Mi=[{night:1,duration:145,arrivals:[{time:1.5,kind:"dine_in",recipe:"pineapple_bun"},{time:14,kind:"takeaway",recipe:"hot_milk_tea"},{time:28,kind:"takeaway",recipe:"iced_milk_tea"},{time:44,kind:"dine_in",recipe:"luncheon_noodles"},{time:62,kind:"group",groupItems:["pineapple_butter","hot_milk_tea"]},{time:86,kind:"dine_in",recipe:"curry_fishballs"},{time:108,kind:"takeaway",recipe:"pineapple_butter"},{time:126,kind:"dine_in",recipe:"iced_lemon_tea"}],preOrderPatience:65,orderPatience:88,takeawayPatience:95,groupPatience:112,checkoutPatience:60},{night:2,duration:150,arrivals:[{time:2,kind:"dine_in",recipe:"french_toast"},{time:18,kind:"takeaway",recipe:"yuenyeung"},{time:34,kind:"group",groupItems:["club_sandwich","iced_lemon_tea"]},{time:54,kind:"dine_in",recipe:"club_sandwich"},{time:72,kind:"takeaway",recipe:"curry_fishballs"},{time:90,kind:"dine_in",recipe:"yuenyeung"},{time:108,kind:"group",groupItems:["french_toast","iced_milk_tea"]},{time:128,kind:"takeaway",recipe:"pineapple_bun"}],preOrderPatience:58,orderPatience:78,takeawayPatience:86,groupPatience:102,checkoutPatience:55},{night:3,duration:155,arrivals:[{time:2,kind:"takeaway",recipe:"iced_lemon_tea"},{time:16,kind:"dine_in",recipe:"luncheon_noodles"},{time:32,kind:"group",groupItems:["luncheon_noodles","yuenyeung"]},{time:52,kind:"dine_in",recipe:"pineapple_butter"},{time:68,kind:"takeaway",recipe:"club_sandwich"},{time:86,kind:"dine_in",recipe:"french_toast"},{time:102,kind:"group",groupItems:["curry_fishballs","iced_milk_tea"]},{time:122,kind:"takeaway",recipe:"hot_milk_tea"},{time:136,kind:"dine_in",recipe:"pineapple_bun"}],preOrderPatience:54,orderPatience:74,takeawayPatience:82,groupPatience:96,checkoutPatience:52},...hm],Yv=4,Cd=6,Zn={fastPrep:65,extraTable:55,doubleTray:45,cashierHelp:75},Mo=15,vs=[3895964,13076788,5212776,9264010,5663618,12081227,4947852,12872523],Ms=[1775384,3088666,4535597,1447450],Zv=7,En=4.8,Jm=.4,da=class s{careerConfig;staff=[];pace=1;screen="title";singleShift=!1;night=1;nightTimer=Mi[0].duration;nightElapsed=0;clearing=!1;endless=!1;marketUnlocked=!1;marketBest=0;get marketLives(){return Math.max(0,jm-this.nightStats.lost)}get marketTier(){return Ad(this.nightStats.served)}marketNext=2;marketOffer=null;marketDraw=Rd(1);cash=0;totalRevenue=0;totalOrders=0;totalLost=0;nightStats={served:0,lost:0,revenue:0,tips:0};upgrades={fastPrep:!1,extraTable:!1};player={x:co.x,z:co.z,yaw:0,walkPhase:0,isMoving:!1,heldItem:null};tables=[];groupTable;takeawayCustomers=[];checkoutQueue=[];stations;counters;popups=[];feedbackSpec=null;feedbackKind="info";feedbackTimer=0;rushAnnounced=!1;trayItem=null;timelyStreak=0;clerkWait=0;static drinkOptions(e){return mm(e)}orderOption(e){if(this.night<2&&!this.endless)return;let t=s.drinkOptions(e),i=!this.endless&&this.night===2?t.slice(0,2):t;return i.length?i[(this.night+this.nextCustomerId)%i.length]:void 0}seasonDrink(){let e=this.player.heldItem;if(this.screen!=="playing"||this.night<2&&!this.endless||e?.kind!=="dish")return;let t=s.drinkOptions(e.recipe);if(!t.length)return;let i=e.option?t.indexOf(e.option)+1:0;this.player.heldItem={...e,option:t[i]},this.audio.playSfx("ui_click"),this.onStateChange?.(this)}swapTray(){this.screen!=="playing"||!this.trayItem||([this.player.heldItem,this.trayItem]=[this.trayItem,this.player.heldItem],this.onStateChange?.(this))}hasTraySpace(e){return!this.player.heldItem||!!this.upgrades.doubleTray&&!this.trayItem&&e.kind==="dish"&&this.player.heldItem.kind!=="prep"}stationOptions(e){let t=this.player.heldItem;return sr(e,e==="bakery"&&t&&this.hasTraySpace({kind:"dish",recipe:"pineapple_bun"})?null:t)}burnProgress(e){return!(this.night>=2||this.endless)||e.status!=="ready"||!["griddle","stove"].includes(e.id)?null:Math.min(1,(e.readyAge??0)/15)}takeDish(e){if(!this.player.heldItem)this.player.heldItem=e;else if(this.upgrades.doubleTray&&!this.trayItem&&e.kind==="dish"&&this.player.heldItem.kind!=="prep")this.trayItem=e;else return!1;return!0}consumeTrayItem(){this.player.heldItem=this.trayItem,this.trayItem=null}tipFor(e,t,i){return this.timelyStreak=e?this.timelyStreak+1:0,this.timelyStreak>=2&&this.showMessageKey("toast.combo","cue",1.7,{n:this.timelyStreak}),(e?t+Math.min(6,(this.timelyStreak-1)*2):0)+i}runClerk(e){if(this.upgrades.cashierHelp&&(this.clerkWait-=e,!(this.clerkWait>0))){if(this.checkoutQueue.some(t=>t.status==="waiting_checkout"&&!t.paid))this.interactExitRegister(),this.clerkWait=2.5;else if(this.takeawayCustomers.some(t=>t.status==="waiting_order")){let t=this.selectedOrderKey;this.interactCashier(),t&&this.getActiveOrderedTickets().some(i=>i.key===t)&&(this.selectedOrderKey=t),this.clerkWait=2.5}}}get feedbackMessage(){return ia(this.feedbackSpec)}getStationActiveLabel(e){return e.outputItem?ir(e.outputItem):e.activeLabel}selectedOrderKey=null;stationChoiceOverride={};seenFlows={dine_in:!1,takeaway:!1,group:!1,checkout:!1};pendingQueue=[];nextArrivalIdx=0;introArrivalPaused=!1;nextCustomerId=1;nextOrderNumber=1;nextPopupId=1;recipePatternIdx=0;audio;onStateChange;constructor(e,t){this.audio=e,this.onStateChange=t;let i={};for(let n of Pt){let r=Fi[n];i[n]={id:n,label:r.label,status:"idle",progress:0,duration:1.2,outputItem:null,activeLabel:"",activeIconKey:"",pos:{...r.pos},halfSize:{...r.halfSize}}}this.stations=i,this.counters={exit_register:{id:"exit_register",label:Ve.exit_register.label,pos:{...Ve.exit_register.pos},halfSize:{...Ve.exit_register.halfSize}},cashier:{id:"cashier",label:Ve.cashier.label,pos:{...Ve.cashier.pos},halfSize:{...Ve.cashier.halfSize}},packing:{id:"packing",label:Ve.packing.label,pos:{...Ve.packing.pos},halfSize:{...Ve.packing.halfSize}},pickup:{id:"pickup",label:Ve.pickup.label,pos:{...Ve.pickup.pos},halfSize:{...Ve.pickup.halfSize}},discard:{id:"discard",label:Ve.discard.label,pos:{...Ve.discard.pos},halfSize:{...Ve.discard.halfSize}}},this.groupTable={id:"group",label:bi.label,pos:{...bi.pos},halfSize:{...bi.halfSize},seatPos:{...bi.seatPos},seatYaw:bi.seatYaw,group:null},this.resetAll(),this.screen="title"}get queuedArrivals(){return this.pendingQueue.length}getWalkableMetrics(){return Fp(this.upgrades.extraTable)}resetAll(){this.endless=!1,this.singleShift=!1,this.night=1,this.cash=0,this.totalRevenue=0,this.totalOrders=0,this.totalLost=0,this.upgrades={fastPrep:!1,extraTable:!1},this.seenFlows={dine_in:!1,takeaway:!1,group:!1,checkout:!1},this.nextOrderNumber=1,this.popups=[],this.selectedOrderKey=null,this.stationChoiceOverride={},this.initTables(),this.setupNight(1),this.screen="title",this.onStateChange?.(this)}initTables(){this.tables=Qs.map(e=>({id:e.id,label:e.label,unlocked:!e.requiresUpgrade||this.upgrades.extraTable,dirty:!1,pos:{...e.pos},halfSize:{...e.halfSize},seatPos:{...e.seatPos},seatYaw:e.seatYaw,customer:null}))}startNewGame(){this.resetAll(),this.screen="playing",this.audio.unlock(),this.audio.setPaused(!1),this.audio.playSfx("ui_click"),this.showMessageKey("toast.openShop","info",2),this.onStateChange?.(this)}startShift(e){!Number.isInteger(e)||!Mi[e-1]||(this.resetAll(),this.singleShift=!0,e>=4&&(this.upgrades={extraTable:!0,fastPrep:e>=7,doubleTray:e>=6}),this.setupNight(e),this.screen="playing",this.audio.unlock(),this.audio.setPaused(!1),this.audio.playSfx("ui_click"),this.showMessageKey("toast.openNight","info",2.2,{n:e}),this.onStateChange?.(this))}loadNightMarket(){try{let e=JSON.parse(Wi(Ed)??"{}");this.marketUnlocked=e?.unlocked===!0,this.marketBest=Number.isSafeInteger(e?.best)&&e.best>0?e.best:0}catch{}}saveNightMarket(){try{qn(Ed,JSON.stringify({unlocked:this.marketUnlocked,best:this.marketBest}))}catch{}}startNightMarket(e){this.resetAll(),this.endless=!0,this.upgrades={fastPrep:!0,extraTable:!0},this.seenFlows={dine_in:!0,takeaway:!0,group:!0,checkout:!0},this.setupNight(3),this.marketDraw=Rd(e??(Date.now()^Math.floor(Math.random()*4294967295))>>>0),this.marketNext=2,this.marketOffer=null,this.screen="playing",this.audio.unlock(),this.audio.setPaused(!1),this.audio.playSfx("ui_click"),this.showMessageKey("market.open","info",2.2),this.onStateChange?.(this)}stopNightMarket(){!this.endless||this.screen!=="playing"&&this.screen!=="paused"||(this.nightStats.served>this.marketBest&&(this.marketBest=this.nightStats.served,this.saveNightMarket()),this.marketOffer=null,this.setupMarketResult(),this.audio.setPaused(!1),this.audio.setRush?.(!1),this.audio.playSfx("night_end"),this.screen="gameover",this.onStateChange?.(this))}setupMarketResult(){this.pendingQueue=[],this.groupTable.group=null,this.takeawayCustomers=[],this.checkoutQueue=[];for(let e of this.tables)e.customer=null}startNextNight(){if(this.singleShift){this.resetAll();return}if(this.night>=3){this.startNewGame();return}let e=this.night+1;this.setupNight(e),this.screen="playing",this.audio.unlock(),this.audio.playSfx("ui_click"),this.showMessageKey("toast.openNight","info",2.2,{n:e}),this.onStateChange?.(this)}setupNight(e){let t=this.careerConfig??Mi[e-1];this.night=e,this.nightTimer=t.duration,this.nightElapsed=0,this.clearing=!1,this.rushAnnounced=!1,this.trayItem=null,this.timelyStreak=0,this.clerkWait=0,this.audio.setPaused(!1),this.audio.setRush?.(!1),this.pendingQueue=[],this.nextArrivalIdx=0,this.introArrivalPaused=e===1,this.nightStats={served:0,lost:0,revenue:0,tips:0},this.selectedOrderKey=null,this.stationChoiceOverride={},this.player.x=co.x,this.player.z=co.z,this.player.yaw=0,this.player.heldItem=null,this.player.isMoving=!1;for(let i of this.tables){let n=Qs.find(r=>r.id===i.id);i.unlocked=!n.requiresUpgrade||this.upgrades.extraTable,i.dirty=!1,i.customer=null}this.groupTable.group=null,this.takeawayCustomers=[],this.checkoutQueue=[];for(let i of Pt){let n=this.stations[i];n.status="idle",n.progress=0,n.readyAge=0,n.outputItem=null,n.activeLabel="",n.activeIconKey=""}this.popups=[],this.feedbackTimer=0,this.feedbackSpec=null}buyUpgrade(e){if(this.screen!=="night_summary")return!1;if(this.upgrades[e]||this.cash<Zn[e])return this.audio.playSfx("wrong"),!1;if(this.cash-=Zn[e],this.upgrades[e]=!0,e==="extraTable"){let t=this.tables.find(i=>i.id===5);t&&(t.unlocked=!0)}return this.audio.playSfx("serve_tip"),this.onStateChange?.(this),!0}pause(){this.screen==="playing"&&(this.screen="paused",this.audio.setPaused(!0),this.onStateChange?.(this))}resume(){this.screen==="paused"&&(this.screen="playing",this.audio.setPaused(!1),this.onStateChange?.(this))}togglePause(){this.screen==="playing"?this.pause():this.screen==="paused"&&this.resume()}getEffectiveDuration(e){return this.upgrades.fastPrep?e*.62:e}getActiveCustomerCount(){let e=0;for(let t of this.tables)t.customer&&t.customer.status!=="leaving_angry"&&t.customer.status!=="leaving_happy"&&e++;this.groupTable.group&&this.groupTable.group.status!=="leaving_angry"&&this.groupTable.group.status!=="leaving_happy"&&e++;for(let t of this.takeawayCustomers)t.status!=="leaving_angry"&&t.status!=="leaving_happy"&&e++;for(let t of this.checkoutQueue)t.status!=="leaving_angry"&&t.status!=="leaving_happy"&&e++;return e}getDirtyTableCount(){let e=0;for(let t of this.tables)t.unlocked&&t.dirty&&e++;return e}getWaitingCheckoutCount(){let e=0;for(let t of this.checkoutQueue)!t.paid&&(t.status==="waiting_checkout"||t.status==="walking_checkout")&&e++;return e}getActiveOrderedTickets(){let e=[];for(let i of this.tables){let n=i.customer;n&&n.status==="ordered"&&e.push({key:`table_${i.id}`,label:xs(i.id),recipe:n.recipe,urgency:n.patience/Math.max(.01,n.maxPatience),remaining:Math.max(0,n.patience)})}let t=this.groupTable.group;if(t&&t.status==="ordered")for(let i=0;i<2;i++)t.delivered[i]||e.push({key:`group_${i}`,label:Cu(),recipe:t.items[i],urgency:t.patience/Math.max(.01,t.maxPatience),remaining:Math.max(0,t.patience)});for(let i of this.takeawayCustomers)if(i.status==="walking_pickup"||i.status==="waiting_pickup"){let n=i.status==="walking_pickup"?Math.hypot(i.targetPos.x-i.pos.x,i.targetPos.z-i.pos.z)/En:0;e.push({key:`tw_${i.id}`,label:`#${String(i.orderNumber??0).padStart(2,"0")}`,recipe:i.recipe,urgency:i.patience/Math.max(.01,i.maxPatience),remaining:n+Math.max(0,i.patience-n*Jm)})}return e.sort((i,n)=>i.remaining-n.remaining),e}selectOrder(e){this.selectedOrderKey=e,this.stationChoiceOverride={},this.onStateChange?.(this)}cycleSelectedOrder(){let e=this.getActiveOrderedTickets();if(e.length===0){this.selectedOrderKey=null;return}let t=e.findIndex(n=>n.key===this.selectedOrderKey),i=e[(t+1)%e.length];this.selectedOrderKey=i.key,this.stationChoiceOverride={},this.audio.playSfx("ui_click"),this.onStateChange?.(this)}getFocusedRecipe(){let e=this.getActiveOrderedTickets();if(e.length===0)return null;if(this.selectedOrderKey){let t=e.find(i=>i.key===this.selectedOrderKey);if(t)return t}return e[0]}getPreferredOptionIndex(e,t){if(t.length<=1)return 0;let i=this.stationChoiceOverride[e];if(i!==void 0&&i>=0&&i<t.length)return i;let n=this.getFocusedRecipe();if(n){let a=t.findIndex(o=>o.targetRecipes.includes(n.recipe));if(a>=0)return a}let r=this.getActiveOrderedTickets();for(let a of r){let o=t.findIndex(l=>l.targetRecipes.includes(a.recipe));if(o>=0)return o}return 0}chooseStationOption(e,t){this.stationChoiceOverride[e]=t;let i=this.getNearestInteractable();i?.kind==="station"&&i.stationId===e?this.interactStation(e,t):this.onStateChange?.(this)}step(e,t){Yn.tick(this.screen==="playing",this.stations,e),this.updatePopups(e),this.screen==="playing"&&(this.feedbackTimer>0&&(this.feedbackTimer=Math.max(0,this.feedbackTimer-e),this.feedbackTimer===0&&(this.feedbackSpec=null)),this.updatePlayer(e,t),this.updateStations(e),this.endless||(e*=this.pace),this.updateNightSchedule(e),this.updateDineInCustomers(e),this.updateGroupOrder(e),this.updateCheckoutQueue(e),this.runClerk(e),this.updateTakeawayCustomers(e),this.checkNightCompletion())}updatePlayer(e,t){let i=Math.hypot(t.x,t.z);if(i>.05){let n=t.x/Math.max(1,i),r=t.z/Math.max(1,i),a=Zv*Math.min(1,i),o=this.player.x+n*a*e,l=this.player.z+r*a*e,c=this.resolveCollisions(o,l);this.player.x=c.x,this.player.z=c.z,this.player.yaw=Math.atan2(n,r),this.player.isMoving=!0,this.player.walkPhase+=e*13.5}else this.player.isMoving=!1}resolveCollisions(e,t){let i=Math.max(Jt.minX,Math.min(Jt.maxX,e)),n=Math.max(Jt.minZ,Math.min(Jt.maxZ,t)),r=ho(this.upgrades.extraTable);for(let a=0;a<2;a++)for(let o of r){let l=o.pos.x-o.halfSize.x,c=o.pos.x+o.halfSize.x,h=o.pos.z-o.halfSize.z,u=o.pos.z+o.halfSize.z,d=Math.max(l,Math.min(i,c)),f=Math.max(h,Math.min(n,u)),p=i-d,x=n-f,g=p*p+x*x;if(g<Oi*Oi){let m=Math.sqrt(g);if(m>1e-5){let y=Oi-m;i+=p/m*y,n+=x/m*y}else{let y=Math.abs(i-l),b=Math.abs(c-i),_=Math.abs(n-h),S=Math.abs(u-n),w=Math.min(y,b,_,S);w===y?i=l-Oi:w===b?i=c+Oi:w===_?n=h-Oi:n=u+Oi}}}return{x:Math.max(Jt.minX,Math.min(Jt.maxX,i)),z:Math.max(Jt.minZ,Math.min(Jt.maxZ,n))}}updateStations(e){for(let t of Pt){let i=this.stations[t];if(this.burnProgress(i)!==null&&i.outputItem)i.readyAge=(i.readyAge??0)+e,i.readyAge>=15&&(i.status="idle",i.progress=0,i.outputItem=null,this.timelyStreak=0,this.addPopupKey("popup.scorched","#ff9468",i.pos.x,2,i.pos.z),this.audio.playSfx("discard"));else if(i.status==="cooking"){let n=Math.max(.15,this.getEffectiveDuration(i.duration));i.progress+=e/n,i.progress>=1&&(i.progress=1,i.status="ready",i.readyAge=0,this.audio.playSfx("ready"),this.addPopupKey("popup.ready","#6ee79c",i.pos.x,1.9,i.pos.z,i.outputItem?{item:{held:i.outputItem}}:{item:i.activeLabel}))}}}releaseIntroArrivals(){this.introArrivalPaused&&(this.introArrivalPaused=!1,this.nightElapsed=Math.max(12,this.nightElapsed))}updateNightMarket(e){if(this.nightElapsed+=e,this.marketNext=Math.max(0,this.marketNext-e),this.marketNext>0||this.getActiveCustomerCount()>=4||this.marketLives===0)return;this.marketOffer??=this.marketDraw(this.nightStats.served);let{entry:t,nextIn:i}=this.marketOffer;!this.trySpawnEntry(t)&&(this.getActiveCustomerCount()!==0||!this.trySpawnEntry({time:0,kind:"takeaway",recipe:t.recipe??"hot_milk_tea"}))||(this.marketOffer=null,this.marketNext=i)}updateNightSchedule(e){if(this.endless){this.updateNightMarket(e);return}let t=this.careerConfig??Mi[this.night-1];if(!(this.introArrivalPaused&&this.nextArrivalIdx>0)){for(this.nightElapsed+=e,this.clearing||(this.nightTimer=Math.max(0,this.nightTimer-e),!this.rushAnnounced&&this.nightTimer<=25&&(this.rushAnnounced=!0,this.audio.setRush?.(!0),this.showMessageKey("toast.rush","warn",2.6)),this.nightTimer<=0&&(this.clearing=!0,this.audio.setRush?.(!1),this.showMessageKey("toast.clearing","info",3)));(!this.introArrivalPaused||this.nextArrivalIdx===0)&&this.nextArrivalIdx<t.arrivals.length&&this.nightElapsed>=t.arrivals[this.nextArrivalIdx].time;)this.pendingQueue.push(t.arrivals[this.nextArrivalIdx]),this.nextArrivalIdx++;if(this.pendingQueue.length>0)for(let i=0;i<this.pendingQueue.length;){let n=this.pendingQueue[i];this.trySpawnEntry(n)?this.pendingQueue.splice(i,1):i++}}}trySpawnEntry(e){if(e.kind==="dine_in"){let t=this.tables.find(i=>i.unlocked&&!i.dirty&&i.customer===null);return t?(this.spawnDineInCustomer(t,e.recipe),!0):!1}if(e.kind==="takeaway"){let t=this.takeawayCustomers.some(n=>n.status==="entering_cashier"||n.status==="waiting_order"),i=this.takeawayCustomers.filter(n=>n.status!=="leaving_happy"&&n.status!=="leaving_angry").length;return t||i>=2?!1:(this.spawnTakeawayCustomer(e.recipe),!0)}return e.kind==="group"?this.groupTable.group!==null?!1:(this.spawnGroupOrder(e.groupItems),!0):!1}nextRecipe(e){if(e)return e;let t=ln[this.recipePatternIdx%ln.length].id;return this.recipePatternIdx++,t}spawnDineInCustomer(e,t){let i=this.careerConfig??Mi[this.night-1],n=!this.seenFlows.dine_in;this.seenFlows.dine_in=!0;let r=this.nextRecipe(t),a=n?95:i.preOrderPatience,o=this.nextCustomerId++;e.customer={id:o,tableId:e.id,status:"entering",recipe:r,option:this.orderOption(r),patience:a,maxPatience:a,isTutorial:n,eatingTimer:0,pendingBill:null,pos:{...It},targetPos:{...e.seatPos},yaw:0,shirtColor:vs[(o-1)%vs.length],hairColor:Ms[(o-1)%Ms.length],walkPhase:0},this.audio.playSfx("bell"),this.addPopupKey("popup.dineIn","#ffe69a",It.x+.5,1.9,It.z-.3),n&&this.showMessageKey("toast.tutDineIn","cue",4.8)}spawnTakeawayCustomer(e){let t=this.careerConfig??Mi[this.night-1],i=!this.seenFlows.takeaway;this.seenFlows.takeaway=!0;let n=this.nextRecipe(e),r=i?95:t.preOrderPatience,a=this.nextCustomerId++;this.takeawayCustomers.push({id:a,orderNumber:null,status:"entering_cashier",recipe:n,option:this.orderOption(n),patience:r,maxPatience:r,isTutorial:i,pickupSlot:0,pos:{...It},targetPos:{...Ve.cashier.customerSpot},yaw:Math.PI/2,shirtColor:vs[(a-1)%vs.length],hairColor:Ms[(a-1)%Ms.length],walkPhase:0}),this.audio.playSfx("bell"),this.addPopupKey("popup.takeaway","#9be2ff",It.x+.5,1.9,It.z-.3),i&&this.showMessageKey("toast.tutTakeaway","cue",4.8)}spawnGroupOrder(e){let t=this.careerConfig??Mi[this.night-1],i=!this.seenFlows.group;this.seenFlows.group=!0;let n=e??["pineapple_butter","hot_milk_tea"],r=i?110:t.preOrderPatience+10,a=this.nextCustomerId++;this.groupTable.group={id:a,status:"entering",items:n,delivered:[!1,!1],options:n.map(o=>this.orderOption(o)),customTips:0,patience:r,maxPatience:r,isTutorial:i,eatingTimer:0,pendingBill:null,pos:{...It},targetPos:{...this.groupTable.seatPos},yaw:0,walkPhase:0,members:[{shirtColor:vs[(a-1)%vs.length],hairColor:Ms[(a-1)%Ms.length],offsetX:-.42},{shirtColor:vs[(a+2)%vs.length],hairColor:Ms[(a+1)%Ms.length],offsetX:.42}]},this.audio.playSfx("bell"),this.addPopupKey("popup.group","#ffb8ec",It.x+.5,1.9,It.z-.3),i&&this.showMessageKey("toast.tutGroup","cue",4.8)}enqueueCheckoutBill(e){let t=this.careerConfig??Mi[this.night-1],n={id:this.nextCustomerId++,sourceKind:e.sourceKind,sourceLabel:e.sourceLabel,status:"walking_checkout",basePrice:e.basePrice,tip:e.tip,totalPay:e.totalPay,paid:!1,patience:t.checkoutPatience,maxPatience:t.checkoutPatience,queueSlot:0,pos:{...e.startPos},targetPos:{...Ve.exit_register.queueSlots[0]},yaw:0,walkPhase:0,members:e.members};this.checkoutQueue.push(n),this.reassignCheckoutSlots(),this.seenFlows.checkout||(this.seenFlows.checkout=!0,this.showMessageKey("toast.tutCheckout","cue",4.8))}reassignCheckoutSlots(){let e=Ve.exit_register.queueSlots,t=0;for(let i of this.checkoutQueue)if(i.status==="walking_checkout"||i.status==="waiting_checkout"){i.queueSlot=t;let n=Math.min(t,e.length-1),r=t>=e.length?-.7*(t-e.length+1):0;i.targetPos={x:Math.max(Jt.minX+.2,e[n].x+r),z:e[n].z},i.status==="waiting_checkout"&&Math.hypot(i.targetPos.x-i.pos.x,i.targetPos.z-i.pos.z)>.12&&(i.status="walking_checkout"),t++}}updateDineInCustomers(e){let t=this.careerConfig??Mi[this.night-1];for(let i of this.tables){let n=i.customer;if(n)if(n.status==="entering")this.moveEntityToward(n,n.targetPos,e,En)&&(n.status="waiting_order",n.yaw=i.seatYaw,n.maxPatience=n.isTutorial?95:t.preOrderPatience,n.patience=n.maxPatience);else if(n.status==="waiting_order"||n.status==="ordered")n.patience-=e,n.patience<=0&&(n.patience=0,n.status="leaving_angry",n.targetPos={...It},this.timelyStreak=0,this.nightStats.lost++,this.totalLost++,this.releaseIntroArrivals(),this.audio.playSfx("angry_leave"),this.addPopupKey("popup.left","#ff6b6b",i.pos.x,2,i.pos.z),this.showMessageKey("toast.tableLeft","warn",2.4,{table:{tableId:i.id}}));else if(n.status==="eating"){if(n.eatingTimer-=e,n.eatingTimer<=0){i.dirty=!0;let r=n.pendingBill??{basePrice:nt[n.recipe].price,tip:0,totalPay:nt[n.recipe].price};this.enqueueCheckoutBill({sourceKind:"dine_in",sourceLabel:xs(i.id),basePrice:r.basePrice,tip:r.tip,totalPay:r.totalPay,startPos:{...i.seatPos},members:[{shirtColor:n.shirtColor,hairColor:n.hairColor,offsetX:0}]}),i.customer=null,this.addPopupKey("popup.clearAndPay","#ffd166",i.pos.x,1.85,i.pos.z),this.onStateChange?.(this)}}else(n.status==="leaving_happy"||n.status==="leaving_angry")&&this.moveEntityToward(n,n.targetPos,e,En*1.05)&&(i.customer=null)}}updateGroupOrder(e){let t=this.groupTable.group;if(!t)return;let i=this.careerConfig??Mi[this.night-1];if(t.status==="entering")this.moveEntityToward(t,t.targetPos,e,En)&&(t.status="waiting_order",t.yaw=this.groupTable.seatYaw,t.maxPatience=t.isTutorial?110:i.preOrderPatience+10,t.patience=t.maxPatience);else if(t.status==="waiting_order"||t.status==="ordered")t.patience-=e,t.patience<=0&&(t.patience=0,t.status="leaving_angry",t.targetPos={...It},this.timelyStreak=0,this.nightStats.lost++,this.totalLost++,this.audio.playSfx("angry_leave"),this.addPopupKey("popup.groupLeft","#ff6b6b",this.groupTable.pos.x,2,this.groupTable.pos.z),this.showMessageKey("toast.groupLeft","warn",2.4));else if(t.status==="eating"){if(t.eatingTimer-=e,t.eatingTimer<=0){let n=t.pendingBill??{basePrice:nt[t.items[0]].price+nt[t.items[1]].price+Cd,tip:0,totalPay:nt[t.items[0]].price+nt[t.items[1]].price+Cd};this.enqueueCheckoutBill({sourceKind:"group",sourceLabel:Cu(),basePrice:n.basePrice,tip:n.tip,totalPay:n.totalPay,startPos:{...this.groupTable.seatPos},members:t.members.map(r=>({shirtColor:r.shirtColor,hairColor:r.hairColor,offsetX:r.offsetX*.65}))}),this.groupTable.group=null,this.addPopupKey("popup.goPay","#ffd166",this.groupTable.pos.x,1.9,this.groupTable.pos.z),this.onStateChange?.(this)}}else(t.status==="leaving_happy"||t.status==="leaving_angry")&&this.moveEntityToward(t,t.targetPos,e,En*1.05)&&(this.groupTable.group=null)}updateCheckoutQueue(e){for(let t=this.checkoutQueue.length-1;t>=0;t--){let i=this.checkoutQueue[t];if(i.status==="walking_checkout")this.moveEntityToward(i,i.targetPos,e,En)&&(i.status="waiting_checkout",i.yaw=Math.PI,this.introArrivalPaused&&(this.audio.playSfx("bell"),this.showMessageKey("toast.tutCheckout","cue",4.8)));else if(i.status==="waiting_checkout"){let n=this.clearing?1.25:1;i.patience-=e*n,i.patience<=0&&!i.paid&&(i.patience=0,i.status="leaving_angry",i.targetPos={...It},this.timelyStreak=0,this.nightStats.lost++,this.totalLost++,this.releaseIntroArrivals(),this.audio.playSfx("angry_leave"),this.addPopupKey("popup.walkout","#ff6b6b",i.pos.x,2,i.pos.z),this.showMessageKey("toast.checkoutLeft","warn",2.4),this.reassignCheckoutSlots())}else(i.status==="leaving_happy"||i.status==="leaving_angry")&&this.moveEntityToward(i,i.targetPos,e,En*1.1)&&this.checkoutQueue.splice(t,1)}}updateTakeawayCustomers(e){let t=this.careerConfig??Mi[this.night-1];for(let i=this.takeawayCustomers.length-1;i>=0;i--){let n=this.takeawayCustomers[i];if(n.status==="entering_cashier")this.moveEntityToward(n,n.targetPos,e,En)&&(n.status="waiting_order",n.yaw=Math.PI,n.maxPatience=n.isTutorial?95:t.preOrderPatience,n.patience=n.maxPatience);else if(n.status==="walking_pickup")this.moveEntityToward(n,n.targetPos,e,En)&&(n.status="waiting_pickup",n.yaw=Math.PI),n.patience-=e*Jm;else if(n.status==="waiting_order"||n.status==="waiting_pickup"){if(n.patience-=e,n.patience<=0){if(n.patience=0,n.status="leaving_angry",n.targetPos={...It},this.timelyStreak=0,this.nightStats.lost++,this.totalLost++,this.audio.playSfx("angry_leave"),n.orderNumber){let r=`#${String(n.orderNumber).padStart(2,"0")}`;this.addPopupKey("popup.takeawayNumLeft","#ff6b6b",n.pos.x,2,n.pos.z,{code:r})}else this.addPopupKey("popup.takeawayLeft","#ff6b6b",n.pos.x,2,n.pos.z);this.showMessageKey("toast.takeawayLeft","warn",2.4)}}else(n.status==="leaving_happy"||n.status==="leaving_angry")&&this.moveEntityToward(n,n.targetPos,e,En*1.05)&&this.takeawayCustomers.splice(i,1)}}moveEntityToward(e,t,i,n){let r=t.x-e.pos.x,a=t.z-e.pos.z,o=Math.hypot(r,a);return o<=n*i+.05?(e.pos.x=t.x,e.pos.z=t.z,!0):(e.pos.x+=r/o*n*i,e.pos.z+=a/o*n*i,e.yaw=Math.atan2(r,a),e.walkPhase+=i*11,!1)}checkNightCompletion(){if(this.endless){this.nightStats.served>this.marketBest&&(this.marketBest=this.nightStats.served,this.saveNightMarket()),this.marketLives===0&&this.stopNightMarket();return}if(!this.clearing)return;let e=this.careerConfig??Mi[this.night-1];if(this.nextArrivalIdx<e.arrivals.length||this.pendingQueue.length>0)return;let t=this.tables.some(a=>a.customer!==null),i=this.groupTable.group!==null,n=this.takeawayCustomers.length>0,r=this.checkoutQueue.length>0;t||i||n||r||(this.audio.setRush?.(!1),this.audio.playSfx("night_end"),this.singleShift?this.screen="night_summary":this.night>=3?(this.marketUnlocked=!0,this.saveNightMarket(),this.screen="gameover"):this.screen="night_summary",this.onStateChange?.(this))}getNearestInteractable(){if(this.screen!=="playing")return null;let e=null,t=1.48,i=(a,o,l,c)=>{let h=Math.max(0,Math.abs(this.player.x-a)-l),u=Math.max(0,Math.abs(this.player.z-o)-c);return Math.hypot(h,u)},n=(a,o)=>{a<=t&&(!e||a<e.dist)&&(e={dist:a,target:o})},r=(a,o)=>({hasKeycap:a,actionText:o,actionChip:a?`E ${o}`:o});for(let a of this.tables){if(!a.unlocked)continue;let o=i(a.pos.x,a.pos.z,a.halfSize.x,a.halfSize.z),l=null,c=a.customer;a.dirty&&(!c||c.status==="leaving_happy"||c.status==="leaving_angry")?l=r(!0,K("action.clearTable")):c&&(c.status==="waiting_order"?l=r(!0,K("action.takeOrder")):c.status==="ordered"&&this.player.heldItem&&(l=r(!0,K("action.serve")))),l&&n(o,{kind:"table",id:`table_${a.id}`,tableId:a.id,...l,worldX:a.pos.x,worldY:2.35,worldZ:a.pos.z,ringRadius:1.38})}{let a=this.groupTable,o=i(a.pos.x,a.pos.z,a.halfSize.x,a.halfSize.z),l=a.group,c=null;l&&(l.status==="waiting_order"?c=r(!0,K("action.takeOrder")):l.status==="ordered"&&this.player.heldItem&&(c=r(!0,K("action.serve")))),c&&n(o,{kind:"group",id:"group_table",...c,worldX:a.pos.x,worldY:2.45,worldZ:a.pos.z,ringRadius:1.72})}{let a=this.counters.exit_register,o=i(a.pos.x,a.pos.z,a.halfSize.x,a.halfSize.z),l=this.checkoutQueue.find(h=>!h.paid&&h.status==="waiting_checkout"),c=this.checkoutQueue.some(h=>!h.paid&&h.status==="walking_checkout");l?n(o,{kind:"exit_register",id:"counter_exit_register",...r(!0,K("action.checkoutPay",{amount:l.totalPay})),worldX:a.pos.x,worldY:2.25,worldZ:a.pos.z,ringRadius:1.22}):c&&n(o,{kind:"exit_register",id:"counter_exit_register",...r(!1,K("action.waitCheckout")),worldX:a.pos.x,worldY:2.25,worldZ:a.pos.z,ringRadius:1.22})}for(let a of Pt){let o=this.stations[a],l=i(o.pos.x,o.pos.z,o.halfSize.x,o.halfSize.z),c=null,h=this.getStationActiveLabel(o);if(o.status==="ready")c=!o.outputItem||!this.hasTraySpace(o.outputItem)?r(!1,K("action.handsFull")):r(!0,K("action.pickupItem",{item:h}));else if(o.status==="cooking")c=r(!1,`${h} ${Math.round(o.progress*100)}%`);else{let u=this.stationOptions(a);if(u.length===1)c=r(!0,u[0].verb);else if(u.length>1){let d=u[this.getPreferredOptionIndex(a,u)];c=r(!0,d.verb)}}c&&n(l,{kind:"station",id:`station_${a}`,stationId:a,...c,worldX:o.pos.x,worldY:2.28,worldZ:o.pos.z,ringRadius:1})}{let a=this.counters.cashier,o=i(a.pos.x,a.pos.z,a.halfSize.x,a.halfSize.z);this.takeawayCustomers.some(c=>c.status==="waiting_order")&&n(o,{kind:"cashier",id:"counter_cashier",...r(!0,K("action.takeawayOrder")),worldX:a.pos.x,worldY:2.25,worldZ:a.pos.z,ringRadius:1.22})}{let a=this.counters.packing,o=i(a.pos.x,a.pos.z,a.halfSize.x,a.halfSize.z);this.player.heldItem?.kind==="dish"&&n(o,{kind:"packing",id:"counter_packing",...r(!0,K("action.pack")),worldX:a.pos.x,worldY:2.25,worldZ:a.pos.z,ringRadius:1.08})}{let a=this.counters.pickup,o=i(a.pos.x,a.pos.z,a.halfSize.x,a.halfSize.z);this.takeawayCustomers.some(c=>c.status==="waiting_pickup"||c.status==="walking_pickup")&&this.player.heldItem&&n(o,{kind:"pickup",id:"counter_pickup",...this.player.heldItem.kind==="bag"?r(!0,K("action.handoff")):r(!1,K("action.packFirst")),worldX:a.pos.x,worldY:2.25,worldZ:a.pos.z,ringRadius:1.22})}{let a=this.counters.discard,o=i(a.pos.x,a.pos.z,a.halfSize.x,a.halfSize.z);this.player.heldItem&&n(o,{kind:"discard",id:"discard",...r(!0,K("action.discard")),worldX:a.pos.x,worldY:1.9,worldZ:a.pos.z,ringRadius:.85})}return e?e.target:null}interact(e){if(this.screen!=="playing")return;let t=this.getNearestInteractable();if(t)switch(t.kind){case"table":t.tableId!==void 0&&this.interactTable(t.tableId);break;case"group":this.interactGroupTable();break;case"exit_register":this.interactExitRegister();break;case"station":t.stationId!==void 0&&this.interactStation(t.stationId,e);break;case"cashier":this.interactCashier();break;case"packing":this.interactPacking();break;case"pickup":this.interactPickup();break;case"discard":this.interactDiscard();break}}interactTable(e){let t=this.tables.find(r=>r.id===e);if(!t)return;let i=t.customer;if(t.dirty&&(!i||i.status==="leaving_happy"||i.status==="leaving_angry")){t.dirty=!1,this.audio.playSfx("pickup"),this.addPopupKey("popup.cleaned","#7df09e",t.pos.x,1.95,t.pos.z),this.onStateChange?.(this);return}if(!i)return;let n=this.careerConfig??Mi[this.night-1];if(i.status==="waiting_order"){i.status="ordered",i.maxPatience=i.isTutorial?105:n.orderPatience,i.patience=i.maxPatience,this.selectedOrderKey=`table_${t.id}`,this.stationChoiceOverride={},this.audio.playSfx("order"),this.addPopupKey("popup.orderItem","#ffe484",t.pos.x,1.95,t.pos.z,{item:{recipe:i.recipe}}),this.onStateChange?.(this);return}if(i.status==="ordered"){let r=this.player.heldItem;if(!r){this.audio.playSfx("wrong"),this.showMessageKey("toast.emptyHands","warn",1.6);return}if(r.kind==="bag"){this.audio.playSfx("wrong"),this.showMessageKey("toast.bagToPickup","warn",2);return}if(r.kind==="prep"){this.audio.playSfx("wrong"),this.showMessageKey("toast.prepNotReady","warn",2.4,{item:{intermediate:r.item},hint:{intermediateHint:r.item}});return}if(r.recipe===i.recipe){let o=nt[i.recipe].price,l=Yn.tip(r)+this.tipFor(i.patience/i.maxPatience>=.38,5,i.option&&r.option===i.option?4:0),c=o+l;i.pendingBill={basePrice:o,tip:l,totalPay:c},this.consumeTrayItem(),i.status="eating",i.eatingTimer=1.6,l>0?(this.audio.playSfx("serve_tip"),this.addPopupKey("popup.serveTip","#8effa4",t.pos.x,2.05,t.pos.z,{tip:l})):(this.audio.playSfx("serve_good"),this.addPopupKey("popup.serveGood","#ffe680",t.pos.x,2.05,t.pos.z)),this.onStateChange?.(this);return}this.audio.playSfx("wrong");let a=r.recipe==="hot_milk_tea"&&i.recipe==="iced_milk_tea"||r.recipe==="iced_milk_tea"&&i.recipe==="hot_milk_tea";this.showMessageKey(a?"toast.wrongTableTemp":"toast.wrongTableDish","warn",2.2,{table:{tableId:t.id},recipe:{recipe:i.recipe},held:{recipe:r.recipe}}),this.addPopupKey("popup.wrongDish","#ff8270",t.pos.x,1.95,t.pos.z)}}interactGroupTable(){let e=this.groupTable.group;if(!e)return;let t=this.careerConfig??Mi[this.night-1];if(e.status==="waiting_order"){e.status="ordered",e.maxPatience=e.isTutorial?120:t.groupPatience,e.patience=e.maxPatience,this.selectedOrderKey="group_0",this.stationChoiceOverride={},this.audio.playSfx("order"),this.addPopupSpec({kind:"group_order_pair",items:[e.items[0],e.items[1]]},"#ffb8ec",this.groupTable.pos.x,2.05,this.groupTable.pos.z),this.onStateChange?.(this);return}if(e.status==="ordered"){let i=this.player.heldItem;if(!i){this.audio.playSfx("wrong");return}if(i.kind==="bag"){this.audio.playSfx("wrong"),this.showMessageKey("toast.bagToPickup","warn",2);return}if(i.kind==="prep"){this.audio.playSfx("wrong"),this.showMessageKey("toast.prepNotReadyShort","warn",2,{item:{intermediate:i.item}});return}let n=e.items.findIndex((r,a)=>r===i.recipe&&!e.delivered[a]);if(n===-1){let r=e.items.some((a,o)=>a===i.recipe&&e.delivered[o]);if(this.audio.playSfx("wrong"),r)this.showMessageKey("toast.alreadyServed","warn",2,{recipe:{recipe:i.recipe}});else{let a=e.items.filter((o,l)=>!e.delivered[l]);a.length>1?this.showMessageKey("toast.wrongGroupPair","warn",2.2,{first:{recipe:a[0]},second:{recipe:a[1]}}):a[0]&&this.showMessageKey("toast.wrongGroupSingle","warn",2.2,{recipe:{recipe:a[0]}})}return}if(e.delivered[n]=!0,e.customTips=(e.customTips??0)+Yn.tip(i),e.options?.[n]&&i.option===e.options[n]&&(e.customTips=(e.customTips??0)+4),this.consumeTrayItem(),e.delivered[0]&&e.delivered[1]){let r=nt[e.items[0]].price+nt[e.items[1]].price+Cd,a=this.tipFor(e.patience/e.maxPatience>=.36,10,e.customTips??0),o=r+a;e.pendingBill={basePrice:r,tip:a,totalPay:o},e.status="eating",e.eatingTimer=1.8,a>0?(this.audio.playSfx("serve_tip"),this.addPopupKey("popup.comboDoneTip","#8effa4",this.groupTable.pos.x,2.15,this.groupTable.pos.z,{tip:a})):(this.audio.playSfx("serve_good"),this.addPopupKey("popup.comboDone","#ffe680",this.groupTable.pos.x,2.15,this.groupTable.pos.z))}else e.patience=Math.min(e.maxPatience,e.patience+12),this.audio.playSfx("order"),this.addPopupSpec({kind:"group_partial",recipe:i.recipe},"#9be2ff",this.groupTable.pos.x,2.1,this.groupTable.pos.z);this.onStateChange?.(this)}}interactExitRegister(){let e=this.checkoutQueue.find(i=>!i.paid&&i.status==="waiting_checkout");if(!e)return;e.paid=!0,e.status="leaving_happy",e.targetPos={...It},this.releaseIntroArrivals(),this.cash+=e.totalPay,this.totalRevenue+=e.totalPay,this.totalOrders++,this.nightStats.served++,this.nightStats.revenue+=e.totalPay,this.nightStats.tips+=e.tip,this.reassignCheckoutSlots();let t=this.counters.exit_register;e.tip>0?(this.audio.playSfx("serve_tip"),this.addPopupKey("popup.paidTip","#8effa4",t.pos.x,2.15,t.pos.z,{amount:e.totalPay})):(this.audio.playSfx("serve_good"),this.addPopupKey("popup.paid","#ffe680",t.pos.x,2.15,t.pos.z,{amount:e.totalPay})),this.onStateChange?.(this)}interactCashier(){let e=this.takeawayCustomers.find(a=>a.status==="waiting_order");if(!e)return;let t=this.careerConfig??Mi[this.night-1],i=this.nextOrderNumber++;e.orderNumber=i,e.status="walking_pickup",e.maxPatience=e.isTutorial?105:t.takeawayPatience,e.patience=e.maxPatience,this.selectedOrderKey=`tw_${e.id}`,this.stationChoiceOverride={};let n=this.takeawayCustomers.some(a=>a.id!==e.id&&(a.status==="walking_pickup"||a.status==="waiting_pickup")&&a.pickupSlot===0);e.pickupSlot=n?1:0,e.targetPos={...Ve.pickup.customerSlots[e.pickupSlot]},this.audio.playSfx("order");let r=`#${String(i).padStart(2,"0")}`;this.addPopupSpec({kind:"takeaway_ticket",code:r,recipe:e.recipe},"#9be2ff",this.counters.cashier.pos.x,2,this.counters.cashier.pos.z),this.onStateChange?.(this)}interactPacking(){let e=this.player.heldItem;if(!e||e.kind!=="dish")return;let t=this.takeawayCustomers.filter(r=>(r.status==="walking_pickup"||r.status==="waiting_pickup")&&r.recipe===e.recipe&&r.orderNumber!==null),i=t.find(r=>r.option===e.option)??t[0];if(!i||i.orderNumber===null){this.audio.playSfx("wrong"),this.showMessageKey("toast.noMatchingTakeaway","warn",2);return}this.player.heldItem={...e,kind:"bag",recipe:e.recipe,orderNumber:i.orderNumber,option:e.option},this.audio.playSfx("pickup");let n=`#${String(i.orderNumber).padStart(2,"0")}`;this.addPopupKey("popup.packed","#7df09e",this.counters.packing.pos.x,2,this.counters.packing.pos.z,{code:n}),this.onStateChange?.(this)}interactPickup(){let e=this.player.heldItem;if(!e)return;if(e.kind!=="bag"){this.audio.playSfx("wrong"),this.showMessageKey("toast.packFirst","warn",2.2);return}let t=this.takeawayCustomers.find(a=>(a.status==="waiting_pickup"||a.status==="walking_pickup")&&a.orderNumber===e.orderNumber);if(t||(t=this.takeawayCustomers.find(a=>(a.status==="waiting_pickup"||a.status==="walking_pickup")&&a.recipe===e.recipe)),!t){this.audio.playSfx("wrong"),this.showMessageKey("toast.customerGone","warn",2);return}let i=nt[t.recipe].price+Yv,n=Yn.tip(e)+this.tipFor(t.patience/t.maxPatience>=.38,5,t.option&&e.option===t.option?4:0),r=i+n;this.consumeTrayItem(),t.status="leaving_happy",t.targetPos={...It},this.cash+=r,this.totalRevenue+=r,this.totalOrders++,this.nightStats.served++,this.nightStats.revenue+=r,this.nightStats.tips+=n,n>0?(this.audio.playSfx("serve_tip"),this.addPopupKey("popup.takeawayPaidTip","#8effa4",this.counters.pickup.pos.x,2.1,this.counters.pickup.pos.z,{amount:r})):(this.audio.playSfx("serve_good"),this.addPopupKey("popup.takeawayPaid","#ffe680",this.counters.pickup.pos.x,2.1,this.counters.pickup.pos.z,{amount:r})),this.onStateChange?.(this)}interactStation(e,t){let i=this.stations[e];if(i.status==="ready"){let l=i.outputItem;if(!l||!this.takeDish(l)){this.audio.playSfx("wrong"),this.showMessageKey("toast.handsFull","warn",1.8);return}i.status="idle",i.progress=0,i.readyAge=0,i.outputItem=null,i.activeLabel="",i.activeIconKey="",l&&(this.audio.playSfx("pickup"),this.addPopupKey("popup.pickedUp","#ffe794",i.pos.x,1.9,i.pos.z,{item:{held:l}})),this.onStateChange?.(this);return}if(i.status==="cooking")return;let n=this.stationOptions(e);if(n.length===0){this.audio.playSfx("wrong"),this.player.heldItem?.kind==="prep"?this.showMessageSpec({kind:"intermediate_hint",item:this.player.heldItem.item},"warn",2.2):this.showMessageKey("toast.wrongIngredient","warn",2);return}let r=t!==void 0&&t>=0&&t<n.length?t:this.getPreferredOptionIndex(e,n),a=n[r];if(delete this.stationChoiceOverride[e],a.duration<=0){if(!this.takeDish(a.output))return;this.audio.playSfx("pickup"),this.addPopupKey("popup.pickedUp","#ffe794",i.pos.x,1.9,i.pos.z,{item:{held:a.output}}),this.onStateChange?.(this);return}let o=this.player.heldItem;this.player.heldItem=null,i.status="cooking",i.progress=0,i.duration=a.duration,i.outputItem=a.output,i.activeLabel=a.label,i.activeIconKey=a.iconKey,this.audio.playSfx("cook_start"),Yn.start(i,o,this.audio),this.onStateChange?.(this)}interactDiscard(){this.player.heldItem&&(this.consumeTrayItem(),this.audio.playSfx("discard"),this.addPopupKey("popup.discarded","#ffaa88",this.counters.discard.pos.x,1.7,this.counters.discard.pos.z),this.onStateChange?.(this))}getNextStepBanner(){let e=this.player.heldItem,t=this.getFocusedRecipe();if(t){let i=pm(t.recipe,e);return{recipeShort:oi(t.recipe),stationLabel:i.stationLabel,verb:i.verb,iconKey:i.iconKey}}return e?.kind==="prep"?{recipeShort:Cc(e.item),stationLabel:Ic(e.item),verb:"",iconKey:e.item}:null}showMessageKey(e,t,i,n){this.showMessageSpec({kind:"key",key:e,params:n},t,i)}showMessageSpec(e,t,i){this.feedbackSpec=e,this.feedbackKind=t,this.feedbackTimer=i}addPopupKey(e,t,i,n,r,a){this.addPopupSpec({kind:"key",key:e,params:a},t,i,n,r)}addPopupSpec(e,t,i,n,r){this.popups.push({id:this.nextPopupId++,text:ia(e),textSpec:e,color:t,worldX:i,worldY:n,worldZ:r,age:0,duration:1.35})}updatePopups(e){for(let t=this.popups.length-1;t>=0;t--){let i=this.popups[t];i.age+=e,i.worldY+=e*.65,i.age>=i.duration&&this.popups.splice(t,1)}}};var Id=new I(10,20,12).normalize();function jn(s){return[s>>16&255,s>>8&255,s&255]}function fa(s){return s<0?0:s>255?255:Math.round(s)}var So=class{mode="software2d";camera;canvas;ctx;sim;viewW=1280;viewH=720;dpr=1;handoff=new oa;trayPoint=new I;elapsed=0;projViewMatrix=new fe;tmpNorm=new I;tmpCent=new I;tmpE1=new I;tmpE2=new I;tmpToCam=new I;faces=[];exteriorRain=[];windowDrops=[];menuSignCanvas;neonSignCanvas;constructor(e,t){this.canvas=e,this.sim=t;let i=e.getContext("2d");if(!i)throw new Error("Canvas 2D context unavailable");this.ctx=i,this.camera=new Dt(Et.fov,16/9,Et.near,Et.far),this.camera.position.set(Et.pos.x,Et.pos.y,Et.pos.z),this.camera.lookAt(Et.lookAt.x,Et.lookAt.y,Et.lookAt.z),this.camera.updateMatrixWorld(!0),this.menuSignCanvas=this.createMenuSignCanvas(),this.neonSignCanvas=this.createNeonSignCanvas();for(let n=0;n<160;n++)this.exteriorRain.push({x:q.minX-.35-Math.random()*4.5,y:Math.random()*5.4,z:q.minZ-1+Math.random()*(q.depth+2)});for(let n=0;n<54;n++)this.windowDrops.push({u:Math.random(),v:Math.random(),len:.05+Math.random()*.11,speed:.55+Math.random()*.55});this.resize()}async loadAssets(){return Promise.resolve()}getCameraBasisXZ(){let e=new I;this.camera.getWorldDirection(e),e.y=0,e.normalize();let t=new I().crossVectors(e,new I(0,1,0)).normalize();return{right:new Se(t.x,t.z),forward:new Se(e.x,e.z)}}resize(){let e=this.canvas.parentElement,t=e?e.clientWidth:window.innerWidth,i=e?e.clientHeight:window.innerHeight;t<=0||i<=0||(this.viewW=t,this.viewH=i,this.dpr=Math.min(window.devicePixelRatio||1,2),this.canvas.width=Math.max(1,Math.round(t*this.dpr)),this.canvas.height=Math.max(1,Math.round(i*this.dpr)),this.camera.aspect=t/i,this.camera.aspect<1.15?this.camera.fov=Math.min(60,Et.fov+(1.15-this.camera.aspect)*34):this.camera.fov=Et.fov,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0))}render(e){Uc(this.camera,this.sim.player,Number(document.body.dataset.yaw)||0,Number(document.body.dataset.zoom)||1),this.elapsed+=e,this.updateWeather(e);let t=this.ctx;t.setTransform(this.dpr,0,0,this.dpr,0,0),t.fillStyle="#0b161c",t.fillRect(0,0,this.viewW,this.viewH),this.camera.updateMatrixWorld(!0),this.projViewMatrix.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.drawExteriorScene(t),this.drawFloorAndHighlight(t,e),this.faces.length=0,this.emitArchitectureFaces(),this.emitWindowGlassAndFrames(),this.emitBoothsAndGroupTable(),this.emitStationsAndCounters(),this.emitCharacters(),this.emitPendantLamps(),this.faces.sort((i,n)=>n.depth-i.depth);for(let i=0;i<this.faces.length;i++){let n=this.faces[i];if(n.tag==="menu_sign"){this.drawTexturedQuad(t,n.pts,this.menuSignCanvas);continue}if(n.tag==="neon_sign"){this.drawTexturedQuad(t,n.pts,this.neonSignCanvas);continue}n.alpha!==void 0&&n.alpha<1&&(t.save(),t.globalAlpha=n.alpha),t.beginPath(),t.moveTo(n.pts[0].sx,n.pts[0].sy);for(let r=1;r<n.pts.length;r++)t.lineTo(n.pts[r].sx,n.pts[r].sy);t.closePath(),t.fillStyle=n.fill,t.fill(),n.stroke&&(t.strokeStyle=n.stroke,t.lineWidth=.7,t.stroke()),n.tag==="clock_face"&&this.drawClockHands(t,n.pts),n.alpha!==void 0&&n.alpha<1&&t.restore()}this.drawLampGlows(t),this.drawCookingSteam(t)}updateWeather(e){for(let t of this.exteriorRain)t.x-=.7*e,t.y-=8.4*e,t.z+=1*e,t.y<0&&(t.x=q.minX-.35-Math.random()*4.5,t.y=5+Math.random()*.8,t.z=q.minZ-1+Math.random()*(q.depth+2));for(let t of this.windowDrops)t.v+=t.speed*e,t.u+=.025*e,t.v>1.05&&(t.v=-.08,t.u=Math.random())}project(e,t,i){let n=this.projViewMatrix.elements,r=n[0]*e+n[4]*t+n[8]*i+n[12],a=n[1]*e+n[5]*t+n[9]*i+n[13],o=n[3]*e+n[7]*t+n[11]*i+n[15];if(o<=.05)return null;let l=r/o,c=a/o;return{sx:(l*.5+.5)*this.viewW,sy:(-c*.5+.5)*this.viewH,depth:o}}shadeColor(e,t,i,n,r,a,o,l=!1){if(l)return`rgb(${fa(e[0])},${fa(e[1])},${fa(e[2])})`;let c=Math.max(0,t*Id.x+i*Id.y+n*Id.z),h=.5+.5*i,u=.36+(.76-.36)*h,d=.27+(.88-.27)*h,f=.22+(.85-.22)*h,p=0;for(let S=0;S<Wn.length;S++){let w=Wn[S],A=r-w.x,v=a-(w.y-.7),T=o-w.z,z=A*A+v*v+T*T;z<32&&(p+=(1-z/32)*.24)}p=Math.min(.45,p);let x=0,g=0,m=0;if(r<-4.5){let S=Math.max(0,1-(r-q.minX)/5.1);o>-.2?(g+=S*.14,m+=S*.16):(x+=S*.16,m+=S*.11)}let y=u*.74+c*.62+p*1.05+x,b=d*.74+c*.56+p*.8+g,_=f*.74+c*.46+p*.45+m;return`rgb(${fa(e[0]*y)},${fa(e[1]*b)},${fa(e[2]*_)})`}emitPoly(e,t,i){if(e.length<3)return;this.tmpE1.subVectors(e[1],e[0]),this.tmpE2.subVectors(e[2],e[0]),this.tmpNorm.crossVectors(this.tmpE1,this.tmpE2);let n=this.tmpNorm.length();if(n<1e-6)return;this.tmpNorm.divideScalar(n),this.tmpCent.set(0,0,0);for(let l=0;l<e.length;l++)this.tmpCent.add(e[l]);if(this.tmpCent.divideScalar(e.length),!i?.doubleSided&&(this.tmpToCam.subVectors(this.camera.position,this.tmpCent),this.tmpNorm.dot(this.tmpToCam)<=0))return;let r=[],a=0;for(let l=0;l<e.length;l++){let c=this.project(e[l].x,e[l].y,e[l].z);if(!c)return;r.push({sx:c.sx,sy:c.sy}),a+=c.depth}let o=this.shadeColor(t,this.tmpNorm.x,this.tmpNorm.y,this.tmpNorm.z,this.tmpCent.x,this.tmpCent.y,this.tmpCent.z,i?.unlit);this.faces.push({pts:r,depth:a/e.length+(i?.depthBias??0),fill:o,stroke:i?.stroke===!1?void 0:o,alpha:i?.alpha,tag:i?.tag})}emitBox(e,t,i,n,r,a,o,l,c){let h=n*.5,u=r*.5,d=a*.5,f=e-h,p=e+h,x=t-u,g=t+u,m=i-d,y=i+d,b=(B,H,k)=>{let L=new I(B,H,k);return l&&L.applyMatrix4(l),L},_=b(f,x,m),S=b(p,x,m),w=b(p,g,m),A=b(f,g,m),v=b(f,x,y),T=b(p,x,y),z=b(p,g,y),C=b(f,g,y);this.emitPoly([v,T,z,C],o,c),this.emitPoly([S,_,A,w],o,c),this.emitPoly([T,S,w,z],o,c),this.emitPoly([_,v,C,A],o,c),this.emitPoly([C,z,w,A],o,c),this.emitPoly([_,S,T,v],o,c)}emitCylinder(e,t,i,n,r,a,o,l,c,h){let u=t-a*.5,d=t+a*.5,f=[],p=[];for(let x=0;x<o;x++){let g=x/o*Math.PI*2,m=Math.cos(g),y=Math.sin(g),b=new I(e+n*m,u,i-n*y),_=new I(e+r*m,d,i-r*y);c&&(b.applyMatrix4(c),_.applyMatrix4(c)),f.push(b),p.push(_)}for(let x=0;x<o;x++){let g=(x+1)%o;this.emitPoly([f[x],f[g],p[g],p[x]],l,h)}this.emitPoly(p,l,h),this.emitPoly([...f].reverse(),l,h)}emitEllipsoid(e,t,i,n,r,a,o,l,c=8,h=5,u){let d=[];for(let f=0;f<=h;f++){let p=f/h*Math.PI,x=Math.sin(p),g=Math.cos(p),m=[];for(let y=0;y<c;y++){let b=y/c*Math.PI*2,_=new I(e+n*x*Math.cos(b),t+r*g,i-a*x*Math.sin(b));l&&_.applyMatrix4(l),m.push(_)}d.push(m)}for(let f=0;f<h;f++)for(let p=0;p<c;p++){let x=(p+1)%c;f===0?this.emitPoly([d[0][p],d[1][p],d[1][x]],o,u):f===h-1?this.emitPoly([d[f][p],d[f+1][p],d[f][x]],o,u):this.emitPoly([d[f][p],d[f+1][p],d[f+1][x],d[f][x]],o,u)}}drawExteriorScene(e){let t=q.minX-5.5,i=q.minX,n=q.minZ-2,r=q.maxZ+2,a=this.project(t,-.02,n),o=this.project(i,-.02,n),l=this.project(i,-.02,r),c=this.project(t,-.02,r);if(a&&o&&l&&c){e.save(),e.beginPath(),e.moveTo(a.sx,a.sy),e.lineTo(o.sx,o.sy),e.lineTo(l.sx,l.sy),e.lineTo(c.sx,c.sy),e.closePath(),e.fillStyle="#0e161f",e.fill(),e.clip();let p=.22+Math.sin(this.elapsed*3.1)*.05,x=.22+Math.sin(this.elapsed*4.7+1.2)*.05,g=this.project(q.minX-2.1,-.01,2.8);if(g){let y=e.createRadialGradient(g.sx,g.sy,6,g.sx,g.sy,110);y.addColorStop(0,`rgba(50, 237, 224, ${p})`),y.addColorStop(1,"rgba(50, 237, 224, 0)"),e.fillStyle=y,e.fillRect(g.sx-120,g.sy-90,240,180)}let m=this.project(q.minX-2.2,-.01,-3.5);if(m){let y=e.createRadialGradient(m.sx,m.sy,6,m.sx,m.sy,110);y.addColorStop(0,`rgba(255, 66, 146, ${x})`),y.addColorStop(1,"rgba(255, 66, 146, 0)"),e.fillStyle=y,e.fillRect(m.sx-120,m.sy-90,240,180)}e.restore()}let h=this.project(q.minX-2.8,3.28,.9),u=this.project(q.minX-2.8,3.28,-2.5),d=this.project(q.minX-2.8,1.42,-2.5),f=this.project(q.minX-2.8,1.42,.9);h&&u&&d&&f&&this.drawTexturedQuad(e,[h,u,d,f],this.neonSignCanvas),this.drawGlowingSegment(e,q.minX-2.1,3.1,.9,q.minX-2.1,3.1,5.1,"#4df5e8",5),this.drawGlowingSegment(e,q.minX-2.2,1.45,-6,q.minX-2.2,1.45,-2.4,"#ff62a8",5),e.save(),e.strokeStyle="rgba(170, 216, 230, 0.45)",e.lineWidth=1.25,e.beginPath();for(let p=0;p<this.exteriorRain.length;p++){let x=this.exteriorRain[p],g=this.project(x.x,x.y,x.z),m=this.project(x.x-.05,x.y-.38,x.z+.07);g&&m&&(e.moveTo(g.sx,g.sy),e.lineTo(m.sx,m.sy))}e.stroke(),e.restore()}drawGlowingSegment(e,t,i,n,r,a,o,l,c){let h=this.project(t,i,n),u=this.project(r,a,o);!h||!u||(e.save(),e.lineCap="round",e.strokeStyle=l,e.shadowColor=l,e.shadowBlur=14,e.lineWidth=c,e.beginPath(),e.moveTo(h.sx,h.sy),e.lineTo(u.sx,u.sy),e.stroke(),e.strokeStyle="#ffffff",e.shadowBlur=0,e.lineWidth=Math.max(1.5,c*.4),e.stroke(),e.restore())}drawProjectedQuad(e,t,i,n,r,a,o,l){let c=this.project(t,a,i),h=this.project(n,a,i),u=this.project(n,a,r),d=this.project(t,a,r);!c||!h||!u||!d||(e.beginPath(),e.moveTo(c.sx,c.sy),e.lineTo(h.sx,h.sy),e.lineTo(u.sx,u.sy),e.lineTo(d.sx,d.sy),e.closePath(),e.fillStyle=o,e.fill(),l&&(e.strokeStyle=l,e.lineWidth=1.5,e.stroke()))}drawFloorAndHighlight(e,t){let i=this.project(q.minX,0,q.minZ),n=this.project(q.maxX,0,q.minZ),r=this.project(q.maxX,0,q.maxZ),a=this.project(q.minX,0,q.maxZ);if(!i||!n||!r||!a)return;e.save(),e.beginPath(),e.moveTo(i.sx,i.sy),e.lineTo(n.sx,n.sy),e.lineTo(r.sx,r.sy),e.lineTo(a.sx,a.sy),e.closePath(),e.fillStyle="#c9bca2",e.fill(),e.clip(),this.drawProjectedQuad(e,.7,q.minZ+.25,9.3,3.8,.005,"rgba(155, 206, 186, 0.42)"),this.drawProjectedQuad(e,1.1,4.25,6.7,7.25,.008,"rgba(218, 178, 126, 0.36)"),this.drawProjectedQuad(e,-7.4,4.9,-3,7.1,.009,"rgba(142, 224, 190, 0.42)","#3da87e");for(let h of Ve.exit_register.queueSlots){let u=this.project(h.x,.02,h.z);u&&(e.fillStyle="#ffd24c",e.strokeStyle="#1e1b18",e.lineWidth=1.5,e.beginPath(),e.arc(u.sx,u.sy,6,0,Math.PI*2),e.fill(),e.stroke())}e.strokeStyle="rgba(130, 114, 92, 0.32)",e.lineWidth=1,e.beginPath();for(let h=q.minX;h<=q.maxX+.05;h+=1.6){let u=this.project(h,0,q.minZ),d=this.project(h,0,q.maxZ);u&&d&&(e.moveTo(u.sx,u.sy),e.lineTo(d.sx,d.sy))}for(let h=q.minZ;h<=q.maxZ+.05;h+=1.6){let u=this.project(q.minX,0,h),d=this.project(q.maxX,0,h);u&&d&&(e.moveTo(u.sx,u.sy),e.lineTo(d.sx,d.sy))}e.stroke();for(let h of Wn){let u=this.project(h.x,0,h.z);if(u){let d=e.createRadialGradient(u.sx,u.sy,6,u.sx,u.sy,110);d.addColorStop(0,"rgba(255, 214, 145, 0.25)"),d.addColorStop(1,"rgba(255, 214, 145, 0)"),e.fillStyle=d,e.fillRect(u.sx-120,u.sy-100,240,200)}}this.drawProjectedQuad(e,It.x-.75,It.z,It.x+.75,It.z+.9,.02,"#8a2822","#5e1a16");let o=this.sim.getNearestInteractable(),l=this.sim.player,c=l.heldItem?this.trayPoint.set(l.x+Math.sin(l.yaw)*.38,.98,l.z+Math.cos(l.yaw)*.38):void 0;if(this.handoff.frame(this.sim,o,t,c),o){let h=1+Math.sin(this.elapsed*6)*.06,u=o.ringRadius*.92*h,d=o.ringRadius*.75*h,f=28;e.beginPath();for(let p=0;p<=f;p++){let x=p/f*Math.PI*2,g=this.project(o.worldX+Math.cos(x)*u,.04,o.worldZ+Math.sin(x)*u);g&&(p===0?e.moveTo(g.sx,g.sy):e.lineTo(g.sx,g.sy))}for(let p=f;p>=0;p--){let x=p/f*Math.PI*2,g=this.project(o.worldX+Math.cos(x)*d,.04,o.worldZ+Math.sin(x)*d);g&&e.lineTo(g.sx,g.sy)}e.closePath(),e.fillStyle="rgba(255, 210, 90, 0.9)",e.fill()}e.restore()}emitArchitectureFaces(){let t=q.width/8;for(let a=0;a<8;a++){let o=q.minX+(a+.5)*t,l=t+.02;this.emitBox(o,.6,q.minZ,l,1.2,.24,[30,76,65]),this.emitBox(o,1.22,q.minZ+.02,l,.1,.28,[92,54,34]),this.emitBox(o,2.58,q.minZ-.02,l,2.7,.18,[155,210,190]);for(let c=1;c<=7;c++){let h=1.26+c*.34;this.emitBox(o,h,q.minZ+.08,t,.016,.01,[118,168,150],void 0,{depthBias:-.015})}}let i=6,n=q.depth/i;for(let a=0;a<i;a++){let o=q.minZ+(a+.5)*n,l=n+.02;this.emitBox(q.maxX,1.5,o,.22,3,l,[155,210,190]);for(let c=1;c<=7;c++){let h=.25+c*.36;this.emitBox(q.maxX-.12,h,o,.01,.016,n,[118,168,150],void 0,{depthBias:-.015})}}this.emitBox(q.centerX,.08,q.maxZ,q.width+.2,.16,.2,[32,71,61]),this.emitBox(-2.2,2.7,q.minZ+.08,5.36,1.66,.08,[77,45,26],void 0,{depthBias:-.65}),this.emitPoly([new I(-4.8,3.45,q.minZ+.14),new I(.4,3.45,q.minZ+.14),new I(.4,1.95,q.minZ+.14),new I(-4.8,1.95,q.minZ+.14)],[255,255,255],{doubleSided:!0,unlit:!0,depthBias:-.75,tag:"menu_sign",stroke:!1});let r=new fe().makeTranslation(3.8,2.8,q.minZ+.12).multiply(new fe().makeRotationX(Math.PI/2));this.emitCylinder(0,0,0,.45,.45,.07,14,[194,149,72],r,{depthBias:-.65}),this.emitPoly(this.makeClockCircleVerts(3.8,2.8,q.minZ+.17,.39,16),[251,244,228],{unlit:!0,depthBias:-.75,tag:"clock_face"})}makeClockCircleVerts(e,t,i,n,r){let a=[];for(let o=0;o<r;o++){let l=o/r*Math.PI*2;a.push(new I(e+Math.cos(l)*n,t+Math.sin(l)*n,i))}return a}drawClockHands(e,t){let i=0,n=0;for(let o of t)i+=o.sx,n+=o.sy;i/=t.length,n/=t.length;let r=Math.hypot(t[0].sx-i,t[0].sy-n),a=-this.elapsed*.12-Math.PI/2;e.save(),e.strokeStyle="#1d1a18",e.lineWidth=2,e.beginPath(),e.moveTo(i,n),e.lineTo(i+Math.cos(a)*r*.72,n+Math.sin(a)*r*.72),e.stroke(),e.beginPath(),e.moveTo(i,n),e.lineTo(i+Math.cos(a*.15)*r*.48,n+Math.sin(a*.15)*r*.48),e.stroke(),e.restore()}emitWindowGlassAndFrames(){this.emitPoly([new I(q.minX+.02,1,q.minZ+.15),new I(q.minX+.02,1,q.maxZ-.15),new I(q.minX+.02,3.42,q.maxZ-.15),new I(q.minX+.02,3.42,q.minZ+.15)],[42,86,102],{doubleSided:!0,unlit:!0,alpha:.34,stroke:!1});for(let i of this.windowDrops){let n=q.minZ+.25+i.u*(q.depth-.5),r=3.38-i.v*2.3,a=Math.max(1.02,r-i.len*2.2),o=Math.min(q.maxZ-.2,n+.05),l=this.project(q.minX+.04,r,n),c=this.project(q.minX+.04,a,o);l&&c&&this.faces.push({pts:[{sx:l.sx,sy:l.sy},{sx:c.sx,sy:c.sy},{sx:c.sx+1.4,sy:c.sy},{sx:l.sx+1.4,sy:l.sy}],depth:(l.depth+c.depth)*.5-.02,fill:"rgba(210, 245, 255, 0.55)",stroke:void 0})}let e=[23,60,51],t=6;for(let i=0;i<t;i++){let n=q.minZ+(i+.5)*(q.depth/t),r=q.depth/t+.02;this.emitBox(q.minX,.5,n,.28,1,r,e),this.emitBox(q.minX,3.65,n,.28,.48,r,e)}for(let i of[-7.5,-4.5,-1.5,1.5,4.5,7.5])this.emitBox(q.minX,2.22,i,.26,2.55,.18,e)}emitBoothsAndGroupTable(){let e=[194,33,36],t=[235,217,184],i=[66,38,25],n=[240,232,214],r=[212,218,226],a=[212,164,66];for(let o of this.sim.tables){if(!o.unlocked)continue;let l=new fe().makeTranslation(o.pos.x,0,o.pos.z);this.emitBox(0,.02,0,.48,.04,.36,r,l),this.emitCylinder(0,.36,0,.06,.06,.66,8,r,l),this.emitBox(0,.715,0,1.2,.055,.68,r,l),this.emitBox(0,.725,0,1.16,.05,.64,n,l,{depthBias:-.005});for(let c of[-1,1]){let h=c*.64;this.emitBox(0,.09,h,1.28,.18,.46,i,l),this.emitBox(0,.29,h-c*.03,1.26,.22,.48,e,l),this.emitBox(0,.56,h+c*.2,1.3,.76,.12,i,l),this.emitBox(0,.64,h+c*.14,1.22,.58,.12,e,l),this.emitBox(0,.95,h+c*.16,1.28,.05,.14,t,l)}if(o.customer&&o.customer.status==="eating"){let c=this.handoff.position(o.customer,0,{x:o.pos.x+.08,y:.76,z:o.pos.z-.1}),h=new fe().makeTranslation(c.x,c.y,c.z);this.emitItemVisual(o.customer.recipe,h,-.03)}else o.dirty&&(this.emitCylinder(.06,.77,-.04,.18,.18,.03,8,[227,220,200],l,{depthBias:-.03}),this.emitCylinder(.08,.8,-.02,.15,.15,.025,8,[125,76,42],l,{depthBias:-.04}),this.emitBox(-.18,.79,.08,.12,.08,.09,[215,208,192],l,{depthBias:-.03}))}{let o=bi,l=new fe().makeTranslation(o.pos.x,0,o.pos.z);this.emitBox(0,.72,0,2.16,.05,.84,a,l),this.emitBox(0,.745,0,2.1,.06,.78,n,l,{depthBias:-.005});for(let h of[-.65,.65])this.emitCylinder(h,.35,0,.06,.06,.7,6,r,l);for(let h of[-1,1]){let u=h*.66;this.emitBox(0,.11,u,2.15,.22,.48,i,l),this.emitBox(0,.32,u-h*.02,2.12,.22,.5,e,l),this.emitBox(0,.62,u+h*.18,2.15,.76,.14,e,l),this.emitBox(0,1,u+h*.18,2.16,.06,.16,t,l)}let c=this.sim.groupTable.group;if(c&&(c.status==="ordered"||c.status==="eating"))for(let h=0;h<2;h++){if(!c.delivered[h])continue;let u=this.handoff.position(c,h,{x:o.pos.x+(h===0?-.35:.35),y:.78,z:o.pos.z-.05}),d=new fe().makeTranslation(u.x,u.y,u.z);this.emitItemVisual(c.items[h],d,-.03)}}}heldKey(e){return e?e.kind==="bag"?"bag":e.kind==="dish"?e.recipe:e.item:""}emitStationsAndCounters(){let e=[194,227,212],t=[30,92,76],i=[66,38,25],n=[194,33,36],r=[242,234,216],a=[204,212,220],o=[60,66,76],l=[178,126,74],c=[255,209,115],h=[219,138,46],u=[212,164,66],d=[204,122,61],f=[230,138,0],p=[155,226,255],x=[201,150,91];for(let g of Pt){let m=Fi[g],y=this.sim.stations[g],b=new fe().makeTranslation(m.pos.x,0,m.pos.z),_=m.halfSize.x*1.92,S=m.halfSize.z*1.92;if(this.emitBox(0,.43,0,_,.86,S,e,b),this.emitBox(0,.89,0,_+.06,.06,S+.06,g==="prep"?l:a,b),g==="bakery"){this.emitBox(0,1.32,0,_*.85,.06,S*.78,u,b),this.emitBox(0,1.28,0,_*.7,.04,.1,c,b,{unlit:!0});for(let w of[-.24,0,.24])this.emitEllipsoid(0,1,w,.11,.07,.11,h,b,6,4)}else if(g==="kettle")this.emitCylinder(0,1.15,-.2,.12,.09,.3,8,d,b,{depthBias:-.01}),this.emitCylinder(0,1.15,.2,.12,.09,.3,8,d,b,{depthBias:-.01});else if(g==="espresso")this.emitBox(.08,1.14,0,.5,.44,.7,o,b),this.emitBox(.08,1.36,0,.52,.07,.72,u,b);else if(g==="cup"){this.emitBox(.24,1.1,0,.22,.34,.82,u,b);for(let w of[-.24,0,.24])this.emitCylinder(-.04,1,w,.07,.08,.14,6,r,b)}else g==="ice"?this.emitBox(0,.99,0,.64,.16,.72,p,b,{unlit:!0,depthBias:-.01}):g==="stove"?(this.emitCylinder(-.16,1.06,0,.22,.24,.26,8,a,b),this.emitCylinder(-.16,1.2,0,.2,.2,.02,8,[255,228,158],b,{unlit:!0})):g==="griddle"?(this.emitBox(0,.95,0,.92,.06,.6,o,b,{depthBias:-.01}),this.emitBox(.36,1.06,-.16,.24,.2,.2,a,b)):g==="curry"?(this.emitCylinder(0,1.04,0,.24,.26,.24,8,o,b),this.emitCylinder(0,1.16,0,.22,.22,.02,8,f,b,{unlit:!0})):g==="prep"&&(this.emitBox(-.1,.94,0,.72,.04,.5,[230,190,138],b,{depthBias:-.01}),this.emitBox(.42,.95,-.22,.18,.06,.14,[255,228,77],b,{depthBias:-.02}));if(y.status==="ready"&&y.outputItem){let w=new fe().makeTranslation(y.pos.x,.97,y.pos.z);this.emitItemVisual(this.heldKey(y.outputItem),w,-.03)}}{let g=Ve.exit_register,m=new fe().makeTranslation(g.pos.x,0,g.pos.z);this.emitBox(0,.46,0,1.42,.92,.78,i,m),this.emitBox(0,.48,.39,1.36,.56,.04,t,m),this.emitBox(0,.8,.39,1.44,.08,.05,u,m),this.emitBox(0,.95,0,1.5,.07,.86,r,m),this.emitBox(0,1.15,0,.46,.34,.36,u,m,{depthBias:-.02}),this.emitBox(0,1.36,.04,.32,.14,.04,[77,245,168],m,{unlit:!0,depthBias:-.03})}{let g=Ve.packing,m=new fe().makeTranslation(g.pos.x,0,g.pos.z);this.emitBox(0,.44,0,1.26,.88,1.06,t,m),this.emitBox(0,.91,0,1.34,.07,1.14,l,m),this.emitBox(-.28,.99,-.15,.28,.12,.34,x,m,{depthBias:-.02}),this.emitTakeawayBag(new fe().makeTranslation(g.pos.x+.28,.95,g.pos.z+.1),-.02)}{let g=Ve.cashier,m=new fe().makeTranslation(g.pos.x,0,g.pos.z);this.emitBox(0,.46,0,1.78,.92,.86,t,m),this.emitBox(0,.95,0,1.86,.07,.94,r,m),this.emitBox(0,.74,.44,1.8,.14,.04,u,m),this.emitBox(.38,1.12,.1,.34,.28,.08,n,m,{depthBias:-.02})}{let g=Ve.pickup,m=new fe().makeTranslation(g.pos.x,0,g.pos.z);this.emitBox(0,.46,0,1.78,.92,.86,n,m),this.emitBox(0,.95,0,1.86,.07,.94,r,m),this.emitBox(0,.74,.44,1.8,.14,.04,[235,217,184],m),this.emitBox(0,1,.04,.95,.03,.48,u,m,{depthBias:-.02})}{let g=Ve.discard,m=new fe().makeTranslation(g.pos.x,0,g.pos.z);this.emitBox(0,.37,0,.68,.74,.68,a,m),this.emitBox(0,.66,0,.7,.1,.7,[209,56,46],m),this.emitBox(0,.79,0,.72,.12,.72,a,m),this.emitBox(0,.85,0,.46,.06,.46,[31,33,38],m,{depthBias:-.01})}}emitTakeawayBag(e,t=-.03){let i=[201,150,91],n=[198,50,43];this.emitBox(0,.15,0,.26,.3,.18,i,e,{depthBias:t}),this.emitBox(0,.16,0,.27,.07,.19,n,e,{depthBias:t-.01})}emitItemVisual(e,t,i=-.02){if(e==="bag"){this.emitTakeawayBag(t,i);return}let n=[245,242,235];this.emitCylinder(0,.015,0,.2,.2,.024,8,n,t,{depthBias:i});let r=zc(e);if(r){for(let[a,o,l,c,h,u,d,f]of r){let p=jn(o),x={depthBias:i-.008-c*.02};a==="box"?this.emitBox(l,c,h,u,d,f,p,t,x):a==="dot"?this.emitEllipsoid(l,c,h,u/2,d/2,f/2,p,t,8,5,x):this.emitCylinder(l,c,h,u*.44,u/2,d,11,p,t,x)}return}if(e==="pineapple_bun"||e==="pineapple_butter")this.emitEllipsoid(0,.06,0,.14,.06,.135,[235,189,107],t,6,4,{depthBias:i-.01}),e==="pineapple_butter"&&this.emitBox(0,.105,.03,.17,.045,.13,[252,219,51],t,{depthBias:i-.015}),this.emitEllipsoid(0,.14,-.01,.145,.07,.135,[214,122,36],t,6,4,{depthBias:i-.02});else if(e.includes("iced")||e==="cold_milk_tea_base"||e==="lemon_tea_base"){let a=e.includes("lemon")?[184,75,24]:[212,140,70];this.emitCylinder(0,.13,0,.075,.095,.22,8,a,t,{depthBias:i-.01}),e.includes("iced")&&this.emitBox(0,.25,0,.07,.05,.07,[214,244,255],t,{depthBias:i-.02})}else if(e==="hot_milk_tea"||e==="yuenyeung"||e==="brewed_tea"||e==="tea_with_coffee"){let a=e==="hot_milk_tea"?[184,107,46]:[96,52,28];this.emitCylinder(0,.1,0,.08,.11,.15,8,n,t,{depthBias:i-.01}),this.emitCylinder(0,.17,0,.1,.1,.015,8,a,t,{depthBias:i-.02})}else if(e==="luncheon_noodles"||e==="noodle_bowl"||e==="boiled_noodles"){let a=e==="luncheon_noodles"?[217,56,46]:n;this.emitCylinder(0,.07,0,.11,.17,.11,8,a,t,{depthBias:i-.01}),this.emitCylinder(0,.13,0,.15,.15,.025,8,[245,200,76],t,{depthBias:i-.015}),e==="luncheon_noodles"&&this.emitBox(-.05,.155,0,.09,.025,.07,[232,107,107],t,{depthBias:i-.02})}else if(e==="french_toast"||e==="fried_toast"||e==="egg_bread"||e==="toasted_bread"){let a=e==="egg_bread"?[255,228,107]:[217,132,34];this.emitBox(0,.07,0,.2,.07,.18,a,t,{depthBias:i-.01}),e==="french_toast"&&this.emitBox(0,.115,0,.07,.025,.07,[255,228,77],t,{depthBias:i-.02})}else if(e==="club_sandwich"||e==="assembled_sandwich")this.emitBox(0,.06,0,.2,.04,.16,[235,192,120],t,{depthBias:i-.01}),this.emitBox(0,.09,0,.19,.025,.15,[76,175,80],t,{depthBias:i-.015}),this.emitBox(0,.12,0,.2,.04,.16,[235,192,120],t,{depthBias:i-.02});else for(let a of[-.06,0,.06])this.emitEllipsoid(a,.07,0,.045,.045,.045,[242,169,0],t,6,4,{depthBias:i-.01})}emitCharacters(){this.emitShadowDisc(this.sim.player.x,this.sim.player.z,.36),this.emitWaiterCharacter();for(let t of this.sim.tables){let i=t.customer;if(!i)continue;let n=i.status==="waiting_order"||i.status==="ordered"||i.status==="eating";n||this.emitShadowDisc(i.pos.x,i.pos.z,.34),this.emitCustomerCharacter(i.pos.x,n?-.18:0,i.pos.z,i.yaw,n,i.status==="waiting_order",i.walkPhase,jn(i.shirtColor),jn(i.hairColor))}let e=this.sim.groupTable.group;if(e){let t=e.status==="waiting_order"||e.status==="ordered"||e.status==="eating";e.members.forEach((i,n)=>{let r=e.pos.x+i.offsetX,a=e.pos.z+(t?0:n*.35);t||this.emitShadowDisc(r,a,.32),this.emitCustomerCharacter(r,t?-.18:0,a,e.yaw,t,e.status==="waiting_order"&&n===0,e.walkPhase+n*1.2,jn(i.shirtColor),jn(i.hairColor))})}for(let t of this.sim.checkoutQueue){let i=t.status==="waiting_checkout";t.members.forEach((n,r)=>{let a=t.pos.x+n.offsetX,o=t.pos.z+(r===1?.25:0);this.emitShadowDisc(a,o,.33),this.emitCustomerCharacter(a,0,o,t.yaw,!1,t.status==="waiting_checkout"&&t.queueSlot===0&&r===0,i?0:t.walkPhase+r*1.1,jn(n.shirtColor),jn(n.hairColor))})}for(let t of this.sim.takeawayCustomers){this.emitShadowDisc(t.pos.x,t.pos.z,.34);let i=t.status==="waiting_order"||t.status==="waiting_pickup";this.emitCustomerCharacter(t.pos.x,0,t.pos.z,t.yaw,!1,t.status==="waiting_order",i?0:t.walkPhase,jn(t.shirtColor),jn(t.hairColor))}}emitShadowDisc(e,t,i){let n=[];for(let a=0;a<10;a++){let o=a/10*Math.PI*2;n.push(new I(e+Math.cos(o)*i,.015,t-Math.sin(o)*i))}this.emitPoly(n,[20,16,14],{unlit:!0,alpha:.28,depthBias:.25,stroke:!1})}emitWaiterCharacter(){let e=this.sim.player,t=new fe().makeTranslation(e.x,0,e.z).multiply(new fe().makeRotationY(e.yaw)),i=[240,194,158],n=[245,242,232],r=[194,41,41],a=[36,46,66],o=[23,20,20],l=[23,20,26],c=[15,15,20],h=[217,56,46],u=[214,219,227],d=e.isMoving?Math.sin(e.walkPhase)*.55:0,f=e.heldItem!==null;this.emitBox(0,.92,0,.46,.48,.28,n,t),this.emitBox(0,.68,0,.44,.14,.26,a,t),this.emitBox(0,.78,.145,.4,.44,.04,r,t),this.emitBox(0,1.14,.155,.14,.06,.04,h,t),this.emitEllipsoid(0,1.4,0,.22,.22,.21,i,t,7,4),this.emitEllipsoid(0,1.45,-.03,.23,.19,.22,l,t,7,4),this.emitBox(.075,1.41,.19,.04,.04,.03,c,t,{unlit:!0}),this.emitBox(-.075,1.41,.19,.04,.04,.03,c,t,{unlit:!0});let p=t.clone().multiply(new fe().makeTranslation(.11,.62,0)).multiply(new fe().makeRotationX(d));this.emitBox(0,-.26,0,.15,.5,.16,a,p),this.emitBox(0,-.56,.04,.15,.1,.24,o,p);let x=t.clone().multiply(new fe().makeTranslation(-.11,.62,0)).multiply(new fe().makeRotationX(-d));this.emitBox(0,-.26,0,.15,.5,.16,a,x),this.emitBox(0,-.56,.04,.15,.1,.24,o,x);let g=f?-.82:-d*.6,m=f?-.82:d*.6,y=t.clone().multiply(new fe().makeTranslation(.28,1.12,0)).multiply(new fe().makeRotationX(g));this.emitBox(.02,-.18,0,.12,.38,.12,n,y);let b=t.clone().multiply(new fe().makeTranslation(-.28,1.12,0)).multiply(new fe().makeRotationX(m));if(this.emitBox(-.02,-.18,0,.12,.38,.12,n,b),e.heldItem){let _=t.clone().multiply(new fe().makeTranslation(0,.96,.38));this.emitCylinder(0,0,0,.24,.24,.025,8,u,_,{depthBias:-.02});let S=_.clone().multiply(new fe().makeTranslation(0,.02,0));this.emitItemVisual(this.heldKey(e.heldItem),S,-.03)}}emitCustomerCharacter(e,t,i,n,r,a,o,l,c){let h=new fe().makeTranslation(e,t,i).multiply(new fe().makeRotationY(n)),u=[237,196,163],d=[51,56,71],f=[41,31,26],p=[15,15,20];this.emitBox(0,.9,0,.44,.48,.27,l,h),this.emitBox(0,.66,0,.42,.14,.26,d,h),this.emitEllipsoid(0,1.37,0,.205,.21,.195,u,h,7,4),this.emitEllipsoid(0,1.42,-.03,.218,.18,.215,c,h,7,4),this.emitBox(.07,1.38,.185,.036,.036,.025,p,h,{unlit:!0}),this.emitBox(-.07,1.38,.185,.036,.036,.025,p,h,{unlit:!0});let x=r?0:Math.sin(o)*.55,g=r?-Math.PI/2:x,m=r?-Math.PI/2:-x,y=h.clone().multiply(new fe().makeTranslation(.11,.6,0)).multiply(new fe().makeRotationX(g));this.emitBox(0,-.25,0,.15,.48,.15,d,y),this.emitBox(0,-.54,.04,.15,.09,.23,f,y);let b=h.clone().multiply(new fe().makeTranslation(-.11,.6,0)).multiply(new fe().makeRotationX(m));this.emitBox(0,-.25,0,.15,.48,.15,d,b),this.emitBox(0,-.54,.04,.15,.09,.23,f,b);let _=a?-2.2+Math.sin(this.elapsed*5)*.15:r?-.4:-x*.6,S=r?-.4:x*.6,w=h.clone().multiply(new fe().makeTranslation(.27,1.1,0)).multiply(new fe().makeRotationX(_));this.emitBox(.02,-.19,0,.11,.42,.12,l,w);let A=h.clone().multiply(new fe().makeTranslation(-.27,1.1,0)).multiply(new fe().makeRotationX(S));this.emitBox(-.02,-.19,0,.11,.42,.12,l,A)}emitPendantLamps(){let e=[31,107,71],t=[199,158,66],i=[255,232,162];for(let n of Wn){let r=new fe().makeTranslation(n.x,n.y,n.z);this.emitCylinder(0,.45,0,.015,.015,.9,6,t,r),this.emitCylinder(0,-.07,0,.28,.07,.16,8,e,r),this.emitEllipsoid(0,-.13,0,.065,.065,.065,i,r,6,4,{unlit:!0})}}drawLampGlows(e){e.save();for(let t of Wn){let i=this.project(t.x,t.y-.15,t.z);if(!i)continue;let n=e.createRadialGradient(i.sx,i.sy,2,i.sx,i.sy,28);n.addColorStop(0,"rgba(255, 224, 140, 0.42)"),n.addColorStop(1,"rgba(255, 224, 140, 0)"),e.fillStyle=n,e.beginPath(),e.arc(i.sx,i.sy,28,0,Math.PI*2),e.fill()}e.restore()}drawCookingSteam(e){e.save();for(let t of Pt){let i=this.sim.stations[t];if(i.status==="cooking")for(let n=0;n<3;n++){let r=(this.elapsed*1.4+n*.33)%1,a=i.pos.x+Math.sin(this.elapsed*3+n)*.12,o=1.15+r*.72,l=i.pos.z+(n-1)*.14,c=this.project(a,o,l);c&&(e.fillStyle=`rgba(255, 245, 220, ${(1-r)*.42})`,e.beginPath(),e.arc(c.sx,c.sy,4.5+r*7,0,Math.PI*2),e.fill())}}e.restore()}drawTexturedQuad(e,t,i){if(t.length<4)return;let[n,r,a,o]=t,l=i.width,c=i.height,h=(u,d,f,p,x,g,m,y,b,_,S,w)=>{let A=f*(y-w)+m*(w-p)+S*(p-y);if(Math.abs(A)<1e-4)return;let v=(u*(y-w)+x*(w-p)+b*(p-y))/A,T=(d*(y-w)+g*(w-p)+_*(p-y))/A,z=(u*(S-m)+x*(f-S)+b*(m-f))/A,C=(d*(S-m)+g*(f-S)+_*(m-f))/A,B=(u*(m*w-S*y)+x*(S*p-f*w)+b*(f*y-m*p))/A,H=(d*(m*w-S*y)+g*(S*p-f*w)+_*(f*y-m*p))/A;e.save(),e.beginPath(),e.moveTo(u,d),e.lineTo(x,g),e.lineTo(b,_),e.closePath(),e.clip(),e.transform(v,T,z,C,B,H),e.drawImage(i,0,0),e.restore()};h(n.sx,n.sy,0,0,r.sx,r.sy,l,0,a.sx,a.sy,l,c),h(n.sx,n.sy,0,0,a.sx,a.sy,l,c,o.sx,o.sy,0,c)}refreshLocalizedSigns(){na(this.menuSignCanvas),sa(this.neonSignCanvas)}createMenuSignCanvas(){let e=document.createElement("canvas");return e.width=512,e.height=192,na(e),e}createNeonSignCanvas(){let e=document.createElement("canvas");return e.width=512,e.height=256,sa(e),e}};var Qm=12;function jc(s){return s?nm(s):""}function Ss(s){return s?`<small class="cafe-custom">${jc(s)}</small>`:""}var He={clock:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.4"/><path d="M12 7v5l3.5 2" fill="none" stroke="#1e1b18" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',coin:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#ffd24c" stroke="#1e1b18" stroke-width="2.4"/><text x="12" y="16" text-anchor="middle" font-size="12" font-weight="900" fill="#1e1b18">$</text></svg>',receipt:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-2.5-2-2.5 2-2.5-2L8 21l-2-2V3z" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.3" stroke-linejoin="round"/><path d="M9 8h6M9 12h6M9 15.5h4" stroke="#1e1b18" stroke-width="2.2" stroke-linecap="round"/></svg>',menu:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3" fill="#ffd24c" stroke="#1e1b18" stroke-width="2.2"/><path d="M8 9h8M8 12.5h8M8 16h5" stroke="#1e1b18" stroke-width="2.2" stroke-linecap="round"/></svg>',tray:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 16h18l-1.5 3.5h-15L3 16z" fill="#d4dae2" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/><path d="M6 16a6 6 0 0 1 12 0" fill="#ffd24c" stroke="#1e1b18" stroke-width="2.2"/></svg>',soundOn:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h4l5-4v13l-5-4H4v-5z" fill="#ffd24c" stroke="#1e1b18" stroke-width="2.3" stroke-linejoin="round"/><path d="M16.5 8.5a4.5 4.5 0 0 1 0 7M19 6a8 8 0 0 1 0 12" fill="none" stroke="#1e1b18" stroke-width="2.3" stroke-linecap="round"/></svg>',soundOff:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h4l5-4v13l-5-4H4v-5z" fill="#d6d0c4" stroke="#1e1b18" stroke-width="2.3" stroke-linejoin="round"/><path d="M16.5 9l4.5 6M21 9l-4.5 6" stroke="#e03e36" stroke-width="2.5" stroke-linecap="round"/></svg>',pause:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.5" height="14" rx="1.5" fill="#1e1b18"/><rect x="13.5" y="5" width="4.5" height="14" rx="1.5" fill="#1e1b18"/></svg>',play:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7V5z" fill="#1e1b18" stroke="#1e1b18" stroke-width="1.5" stroke-linejoin="round"/></svg>',bag:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="7" width="14" height="13.5" rx="2.5" fill="#d49d5e" stroke="#1e1b18" stroke-width="2.2"/><rect x="5" y="12" width="14" height="3.5" fill="#e03e36" stroke="#1e1b18" stroke-width="1.6"/><path d="M9 7a3 3 0 0 1 6 0" fill="none" stroke="#1e1b18" stroke-width="2.2"/></svg>',register:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="10" width="17" height="10" rx="2.2" fill="#3da87e" stroke="#1e1b18" stroke-width="2.2"/><rect x="6" y="4.5" width="10" height="5.5" rx="1.2" fill="#ffd24c" stroke="#1e1b18" stroke-width="2"/><path d="M3.5 15.5h17" stroke="#1e1b18" stroke-width="2"/><circle cx="12" cy="17.8" r="1.2" fill="#fff7e6"/><text x="11" y="9" text-anchor="middle" font-size="5.8" font-weight="900" fill="#1e1b18">$</text></svg>',dine:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.2"/><circle cx="12" cy="12" r="4.5" fill="#ffd24c" stroke="#1e1b18" stroke-width="1.8"/></svg>',group:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="8.5" cy="8.5" r="3.2" fill="#ff9ed2" stroke="#1e1b18" stroke-width="2"/><circle cx="15.5" cy="8.5" r="3.2" fill="#8ad8ff" stroke="#1e1b18" stroke-width="2"/><path d="M3.5 19a5 5 0 0 1 10 0M10.5 19a5 5 0 0 1 10 0" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.2" stroke-linecap="round"/></svg>',broom:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 4l-6 9" stroke="#1e1b18" stroke-width="2.5" stroke-linecap="round"/><path d="M6 13l8 4-3 4-7-3.5L6 13z" fill="#ffd24c" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/></svg>',trash:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12l-1 13H7L6 7z" fill="#e03e36" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/><path d="M4.5 7h15M9.5 4h5" stroke="#1e1b18" stroke-width="2.3" stroke-linecap="round"/></svg>',person:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.2"/><path d="M5.5 19.5a6.5 6.5 0 0 1 13 0" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.2" stroke-linecap="round"/></svg>',pineapple_bun:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="14" rx="9" ry="6.2" fill="#e8a138" stroke="#1e1b18" stroke-width="2.2"/><path d="M6.5 11.5l3.5 2 4-2 3.5 2M8 9.5l4 2 4-2" fill="none" stroke="#8a4b10" stroke-width="1.6" stroke-linecap="round"/></svg>',pineapple_butter:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="14" rx="9" ry="6" fill="#e8a138" stroke="#1e1b18" stroke-width="2.2"/><rect x="4.5" y="12.5" width="15" height="3.6" rx="1" fill="#ffe44d" stroke="#1e1b18" stroke-width="1.8"/><path d="M7 10l3 1.5 3-1.5 3 1.5" fill="none" stroke="#8a4b10" stroke-width="1.5" stroke-linecap="round"/></svg>',hot_milk_tea:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8h10l-1.1 10.5a2 2 0 0 1-2 1.8H8.6a2 2 0 0 1-2-1.8L5.5 8z" fill="#c97936" stroke="#1e1b18" stroke-width="2.2"/><path d="M15.5 10.5h2.4a2 2 0 0 1 0 4H15" fill="none" stroke="#1e1b18" stroke-width="2.1"/><path d="M8.5 5.2c0-1.2 1.2-1.2 1.2-2.4M12 5.2c0-1.2 1.2-1.2 1.2-2.4" fill="none" stroke="#e03e36" stroke-width="1.8" stroke-linecap="round"/></svg>',iced_milk_tea:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6h11l-1.3 14.5H7.8L6.5 6z" fill="#d99552" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/><rect x="8.5" y="8" width="3.5" height="3.5" rx="0.6" fill="#d8f4ff" stroke="#1e1b18" stroke-width="1.4"/><rect x="12.5" y="10.5" width="3.2" height="3.2" rx="0.6" fill="#d8f4ff" stroke="#1e1b18" stroke-width="1.4"/><path d="M14.5 2.5L12.5 8" stroke="#2d8cd6" stroke-width="2.2" stroke-linecap="round"/></svg>',iced_lemon_tea:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6h11l-1.3 14.5H7.8L6.5 6z" fill="#b84b18" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.8" fill="#ffe44d" stroke="#1e1b18" stroke-width="1.6"/><rect x="8.5" y="7.5" width="3.2" height="3.2" rx="0.5" fill="#d8f4ff" stroke="#1e1b18" stroke-width="1.3"/><path d="M14.5 2.5L13 7.5" stroke="#3da87e" stroke-width="2.2" stroke-linecap="round"/></svg>',yuenyeung:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 7.5h10l-1.1 11a2 2 0 0 1-2 1.8H8.6a2 2 0 0 1-2-1.8L5.5 7.5z" fill="#6b3e26" stroke="#1e1b18" stroke-width="2.2"/><path d="M10.5 7.5h5l-1 11a2 2 0 0 1-2 1.8h-2V7.5z" fill="#c97936"/><path d="M15.5 10.5h2.4a2 2 0 0 1 0 4H15" fill="none" stroke="#1e1b18" stroke-width="2.1"/><ellipse cx="10.5" cy="7.5" rx="5" ry="1.8" fill="#fff0d4" stroke="#1e1b18" stroke-width="1.6"/></svg>',luncheon_noodles:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12h17a8.5 8.5 0 0 1-17 0z" fill="#e03e36" stroke="#1e1b18" stroke-width="2.2"/><ellipse cx="12" cy="12" rx="8.5" ry="3.2" fill="#ffe180" stroke="#1e1b18" stroke-width="2"/><rect x="6.5" y="9.2" width="5" height="3.2" rx="0.8" fill="#ff7d7d" stroke="#1e1b18" stroke-width="1.4"/><circle cx="15" cy="11" r="2.6" fill="#ffffff" stroke="#1e1b18" stroke-width="1.3"/><circle cx="15" cy="11" r="1.2" fill="#ffb703"/></svg>',french_toast:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="7" width="16" height="12" rx="2.5" fill="#e69b2e" stroke="#1e1b18" stroke-width="2.2"/><path d="M6 12c2 2 4-1 6 1s4-1 6 1" fill="none" stroke="#994b00" stroke-width="2" stroke-linecap="round"/><rect x="9.5" y="9" width="5" height="4" rx="0.8" fill="#ffe44d" stroke="#1e1b18" stroke-width="1.6"/></svg>',club_sandwich:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><polygon points="4,18 12,5 20,18" fill="#f3c677" stroke="#1e1b18" stroke-width="2.2" stroke-linejoin="round"/><path d="M6.5 14.5h11" stroke="#4caf50" stroke-width="2.2"/><path d="M7.5 12.2h9" stroke="#ff7d7d" stroke-width="2"/><circle cx="12" cy="4.5" r="1.4" fill="#e03e36" stroke="#1e1b18" stroke-width="1.2"/></svg>',curry_fishballs:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20L20 4" stroke="#7a4b20" stroke-width="2.4" stroke-linecap="round"/><circle cx="9.5" cy="14.5" r="3" fill="#f2a900" stroke="#1e1b18" stroke-width="1.8"/><circle cx="13.2" cy="10.8" r="3" fill="#e68a00" stroke="#1e1b18" stroke-width="1.8"/><circle cx="16.8" cy="7.2" r="2.8" fill="#f2a900" stroke="#1e1b18" stroke-width="1.8"/></svg>',brewed_tea:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9h10v8a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4V9z" fill="#b86b2e" stroke="#1e1b18" stroke-width="2.1"/><path d="M16 11h3l-1.5 3.5H16" fill="none" stroke="#1e1b18" stroke-width="2"/><path d="M8 6h6v3H8z" fill="#d4dae2" stroke="#1e1b18" stroke-width="1.8"/></svg>',cold_milk_tea_base:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6h11l-1.3 14.5H7.8L6.5 6z" fill="#d99552" stroke="#1e1b18" stroke-width="2.2"/></svg>',lemon_tea_base:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6h11l-1.3 14.5H7.8L6.5 6z" fill="#b84b18" stroke="#1e1b18" stroke-width="2.2"/><circle cx="12" cy="14" r="3.4" fill="#ffe44d" stroke="#1e1b18" stroke-width="1.5"/></svg>',tea_with_coffee:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="6.5" fill="#59321c" stroke="#1e1b18" stroke-width="2.1"/><path d="M12 6.5a6.5 6.5 0 0 1 0 13" fill="#c97936"/></svg>',boiled_noodles:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 10c2-3 5 3 7 0s5 3 7 0M5 14c2-3 5 3 7 0s5 3 7 0M5 18c2-3 5 3 7 0s5 3 7 0" fill="none" stroke="#f5c84c" stroke-width="2.5" stroke-linecap="round"/></svg>',noodle_bowl:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12h17a8.5 8.5 0 0 1-17 0z" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.2"/><ellipse cx="12" cy="12" rx="8.5" ry="3" fill="#ffe180" stroke="#1e1b18" stroke-width="1.8"/></svg>',egg_bread:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="7" width="15" height="11" rx="2.5" fill="#ffe46b" stroke="#1e1b18" stroke-width="2.1"/></svg>',fried_toast:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="7" width="15" height="11" rx="2.5" fill="#d98a26" stroke="#1e1b18" stroke-width="2.1"/></svg>',toasted_bread:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9a4 4 0 0 1 14 0v10H5V9z" fill="#d4964a" stroke="#1e1b18" stroke-width="2.1"/></svg>',assembled_sandwich:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="7" width="16" height="11" rx="2" fill="#f3c677" stroke="#1e1b18" stroke-width="2.1"/><path d="M4 11h16" stroke="#4caf50" stroke-width="2.2"/><path d="M4 14h16" stroke="#ff7d7d" stroke-width="2"/></svg>',simmered_fishballs:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="14" r="3.2" fill="#f2a900" stroke="#1e1b18" stroke-width="1.8"/><circle cx="15" cy="14" r="3.2" fill="#e68a00" stroke="#1e1b18" stroke-width="1.8"/><circle cx="12" cy="9.5" r="3.2" fill="#f2a900" stroke="#1e1b18" stroke-width="1.8"/></svg>',st_bakery:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="14" rx="8.5" ry="5.5" fill="#e8a138" stroke="#1e1b18" stroke-width="2.1"/></svg>',st_kettle:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9h10v8a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4V9z" fill="#c97936" stroke="#1e1b18" stroke-width="2.1"/><path d="M16 11h3l-1.5 3.5H16" fill="none" stroke="#1e1b18" stroke-width="2"/></svg>',st_espresso:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2.5" fill="#4a4e58" stroke="#1e1b18" stroke-width="2.1"/><rect x="7" y="13" width="6" height="5" fill="#6b3e26" stroke="#1e1b18" stroke-width="1.5"/></svg>',st_cup:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h10l-1.2 12H7.2L6 7z" fill="#fff7e6" stroke="#1e1b18" stroke-width="2.1"/><path d="M16 10h2.5a2 2 0 0 1 0 4H15.5" fill="none" stroke="#1e1b18" stroke-width="2"/></svg>',st_ice:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="5" width="15" height="14" rx="2.5" fill="#9be2ff" stroke="#1e1b18" stroke-width="2.1"/><path d="M12 7.5v9M7.5 12h9" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/></svg>',st_stove:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 10h15v6a4 4 0 0 1-4 4h-7a4 4 0 0 1-4-4v-6z" fill="#d4dae2" stroke="#1e1b18" stroke-width="2.1"/><path d="M8 6.5c0-1.5 1.5-1.5 1.5-3M14 6.5c0-1.5 1.5-1.5 1.5-3" fill="none" stroke="#ff6b57" stroke-width="2" stroke-linecap="round"/></svg>',st_griddle:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="9" width="17" height="9" rx="2" fill="#525866" stroke="#1e1b18" stroke-width="2.1"/><circle cx="10" cy="13.5" r="2.2" fill="#ffffff"/><circle cx="10" cy="13.5" r="1" fill="#ffb703"/></svg>',st_curry:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 10h15v6a4 4 0 0 1-4 4h-7a4 4 0 0 1-4-4v-6z" fill="#e68a00" stroke="#1e1b18" stroke-width="2.1"/><circle cx="10" cy="10" r="2" fill="#ffd24c"/><circle cx="14.5" cy="10" r="2" fill="#ffd24c"/></svg>',st_prep:'<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="7" width="17" height="11" rx="2.5" fill="#d49d5e" stroke="#1e1b18" stroke-width="2.1"/><path d="M7 15l8-6" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/></svg>'};function si(s){return He[s]??zm(s)??He.dine}var Jc=class{sim;audio;hudLayer;overlayLayer;worldLayer;badgeMarkup="";badgeLayer=document.createElement("div");choicePanel=document.createElement("div");ledger=document.createElement("aside");ledgerKey="";ledgerNext=document.createElement("button");ledgerNextKey="";ledgerChoices=document.createElement("div");sort="time";folded=matchMedia("(any-pointer: coarse)").matches;guidance=!0;destination="";shiftStats;seen=new WeakSet;demand=new Map;losses=[0,0,0];longest=0;choiceKey="";helpOpen=!1;menuOpen=!1;lastOverlayKey="";lastMuted=!1;hudNightPill;hudNightEl;hudTimerPill;hudTimerEl;hudCashPill;hudCashEl;hudOrdersPill;hudOrdersEl;hudCheckoutEl;hudCheckoutValEl;hudQueueEl;hudQueueValEl;hudHeldPill;hudHeldEl;hudNextStepEl;hudLangBtn;hudMuteBtn;hudPauseBtn;hudHelpBtn;hudMenuBtn;hudMenuLabelEl;hudCueEl;projVec=new I;constructor(e,t){this.sim=e,this.audio=t,this.hudLayer=document.getElementById("hud-layer"),this.overlayLayer=document.getElementById("overlay-layer"),this.worldLayer=document.getElementById("world-layer"),this.choicePanel.className="station-choices",this.choicePanel.hidden=!0,this.worldLayer.replaceChildren(this.badgeLayer,this.choicePanel),this.buildHudDom(),this.ledger.className="order-ledger",this.ledgerNext.type="button",this.ledgerNext.hidden=!0,this.ledgerNext.className="ledger-next",this.ledger.append(this.ledgerNext,this.ledgerChoices),this.hudLayer.append(this.ledger),this.ledger.addEventListener("click",i=>{let n=i.target.closest("button");n&&(this.audio.playSfx("ui_click"),n.dataset.order&&this.sim.selectOrder(n.dataset.order),n.dataset.action==="sort"&&(this.sort=this.sort==="table"?"station":this.sort==="station"?"time":"table"),n.dataset.action==="fold"&&(this.folded=!this.folded),n.dataset.action==="guide"&&(this.guidance=!this.guidance),this.ledgerKey="")}),this.syncHudStaticLabels(),this.bindWorldDelegation()}onLanguageChanged(){this.syncHudStaticLabels(),this.lastOverlayKey="",this.renderOverlayIfChanged()}toggleMenu(){this.audio.unlock(),this.audio.playSfx("ui_click"),this.helpOpen=!1,this.menuOpen=!this.menuOpen,this.menuOpen&&this.sim.screen==="playing"?this.sim.pause():!this.menuOpen&&this.sim.screen==="paused"&&this.sim.resume(),this.renderOverlayIfChanged()}renderLangToggleInner(){let e=Rt();return`<span class="${e==="zh-HK"?"lang-pill-active":"lang-pill-inactive"}">\u7E41</span><span class="${e==="en"?"lang-pill-active":"lang-pill-inactive"}">EN</span>`}renderLangToggleBtn(e){return`<button class="icon-btn lang-btn" id="${e}" type="button" aria-label="${K("lang.switchAria")}" title="${K("lang.switchTitle")}">${this.renderLangToggleInner()}</button>`}bindLangToggle(e){document.getElementById(e)?.addEventListener("click",()=>{this.audio.unlock(),this.audio.playSfx("ui_click"),Ru()})}bindWorldDelegation(){this.worldLayer.addEventListener("click",e=>{let t=e.target;if(!t)return;let i=t.closest("[data-station-choice]");if(i){let r=i.dataset.stationId,a=Number(i.dataset.stationChoice);this.audio.unlock(),this.audio.playSfx("ui_click"),this.sim.chooseStationOption(r,a);return}let n=t.closest("[data-select-order]");n&&n.dataset.selectOrder&&(this.audio.unlock(),this.audio.playSfx("ui_click"),this.sim.selectOrder(n.dataset.selectOrder))})}buildHudDom(){this.hudLayer.innerHTML=`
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
              ${He.receipt}<span id="hud-orders">0/${Mo}</span>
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
          <div class="cue-chip" id="hud-cue" role="status" style="display:none;"></div>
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
    `,this.hudNightPill=document.getElementById("hud-night-pill"),this.hudNightEl=document.getElementById("hud-night"),this.hudTimerPill=document.getElementById("hud-timer-pill"),this.hudTimerEl=document.getElementById("hud-timer"),this.hudCashPill=document.getElementById("hud-cash-pill"),this.hudCashEl=document.getElementById("hud-cash"),this.hudOrdersPill=document.getElementById("hud-orders-pill"),this.hudOrdersEl=document.getElementById("hud-orders"),this.hudCheckoutEl=document.getElementById("hud-checkout"),this.hudCheckoutValEl=document.getElementById("hud-checkout-val"),this.hudQueueEl=document.getElementById("hud-queue"),this.hudQueueValEl=document.getElementById("hud-queue-val"),this.hudHeldPill=document.getElementById("hud-held-pill"),document.getElementById("cafe-customize").onclick=()=>this.sim.seasonDrink(),document.getElementById("cafe-tray-swap").onclick=()=>this.sim.swapTray(),this.hudHeldEl=document.getElementById("hud-held"),this.hudNextStepEl=document.getElementById("hud-next-step"),this.hudLangBtn=document.getElementById("btn-hud-lang"),this.hudMuteBtn=document.getElementById("btn-mute"),this.hudPauseBtn=document.getElementById("btn-pause"),this.hudHelpBtn=document.getElementById("btn-hud-help"),this.hudMenuBtn=document.getElementById("btn-hud-menu"),this.hudMenuLabelEl=document.getElementById("hud-menu-label"),this.hudCueEl=document.getElementById("hud-cue"),this.hudLangBtn.addEventListener("click",()=>{this.audio.unlock(),this.audio.playSfx("ui_click"),Ru()}),this.hudMuteBtn.addEventListener("click",()=>{this.audio.unlock();let e=this.audio.toggleMute();this.audio.playSfx("ui_click"),this.syncMuteIcon(e)}),this.hudPauseBtn.addEventListener("click",()=>{this.audio.unlock(),this.audio.playSfx("ui_click"),this.helpOpen=!1,this.menuOpen=!1,this.sim.togglePause()}),this.hudHelpBtn.addEventListener("click",()=>{this.audio.unlock(),this.audio.playSfx("ui_click"),this.menuOpen=!1,this.helpOpen=!this.helpOpen,this.helpOpen&&this.sim.screen==="playing"?this.sim.pause():!this.helpOpen&&this.sim.screen==="paused"&&this.sim.resume(),this.renderOverlayIfChanged()}),this.hudMenuBtn.addEventListener("click",()=>{this.toggleMenu()})}syncHudStaticLabels(){this.hudNightPill.setAttribute("aria-label",K("hud.nightAria")),this.hudTimerPill.setAttribute("aria-label",K("hud.timerAria")),this.hudCashPill.setAttribute("aria-label",K("hud.cashAria")),this.hudOrdersPill.setAttribute("aria-label",K("hud.ordersAria")),this.hudCheckoutEl.setAttribute("aria-label",K("hud.checkoutAria")),this.hudQueueEl.setAttribute("aria-label",K("hud.queueAria")),this.hudHeldPill.setAttribute("aria-label",K("hud.heldAria")),this.hudLangBtn.innerHTML=this.renderLangToggleInner(),this.hudLangBtn.setAttribute("aria-label",K("lang.switchAria")),this.hudLangBtn.setAttribute("title",K("lang.switchTitle")),this.hudMenuLabelEl.textContent=K("hud.menu"),this.hudMenuBtn.setAttribute("aria-label",K("hud.menuAria")),this.hudMenuBtn.setAttribute("title",K("hud.menuAria")),this.hudHelpBtn.setAttribute("aria-label",K("hud.helpAria")),this.hudHelpBtn.setAttribute("title",K("hud.helpAria")),this.syncMuteIcon(this.audio.isMuted()),this.hudPauseBtn.setAttribute("aria-label",this.sim.screen==="paused"?K("hud.resumeAria"):K("hud.pauseAria")),this.hudPauseBtn.setAttribute("title",this.sim.screen==="paused"?K("hud.resumeAria"):K("hud.pauseAria"))}syncMuteIcon(e){this.hudMuteBtn.innerHTML=e?He.soundOff:He.soundOn;let t=e?K("hud.soundOffAria"):K("hud.soundOnAria");this.hudMuteBtn.setAttribute("aria-label",t),this.hudMuteBtn.setAttribute("title",t),this.hudMuteBtn.className=e?"icon-btn muted":"icon-btn"}update(e,t,i){let n=this.sim.screen==="playing";if(this.hudLayer.style.display=n?"flex":"none",this.worldLayer.style.display=n?"block":"none",document.getElementById("app")?.classList.toggle("cafe-rush",n&&this.sim.rushAnnounced&&!this.sim.clearing),(n||this.sim.screen==="night_summary"||this.sim.screen==="gameover")&&this.recordShift(),this.sim.screen!=="title"){let r=nr[this.sim.night-1];if(this.hudNightEl.textContent=this.sim.careerConfig?Rt()==="en"?"Day "+document.body.dataset.day:"\u7B2C "+document.body.dataset.day+" \u65E5":this.sim.endless?K("market.tier",{n:this.sim.marketTier}):this.sim.singleShift?r.title[Rt()==="en"?1:0]:K("hud.night",{n:this.sim.night}),this.sim.endless)this.hudTimerEl.textContent="\u2665".repeat(this.sim.marketLives)+"\u2661".repeat(3-this.sim.marketLives),this.hudTimerPill.setAttribute("aria-label",K("market.lives",{n:this.sim.marketLives})),this.hudTimerPill.className=this.sim.marketLives===1?"hud-pill rush-pill":"hud-pill";else if(this.sim.clearing)this.hudTimerEl.textContent=K("hud.clearing"),this.hudTimerPill.className="hud-pill rush-pill";else{let x=Math.ceil(this.sim.nightTimer),g=Math.floor(x/60).toString().padStart(2,"0"),m=(x%60).toString().padStart(2,"0");this.hudTimerEl.textContent=`${g}:${m}`,this.hudTimerPill.className=x<=20?"hud-pill rush-pill":"hud-pill"}this.hudCashEl.textContent=`$${this.sim.cash}`,this.sim.endless||this.hudTimerPill.setAttribute("aria-label",K("hud.timerAria")),this.hudOrdersEl.textContent=this.sim.endless?String(this.sim.totalOrders):`${this.sim.totalOrders}/${this.sim.careerConfig?document.body.dataset.goal:this.sim.singleShift?r.goal:Mo}`;let a=this.sim.getWaitingCheckoutCount();a>0&&n?(this.hudCheckoutEl.style.display="inline-flex",this.hudCheckoutValEl.textContent=`\xD7${a}`):this.hudCheckoutEl.style.display="none",this.sim.queuedArrivals>0&&n?(this.hudQueueEl.style.display="inline-flex",this.hudQueueValEl.textContent=`\xD7${this.sim.queuedArrivals}`):this.hudQueueEl.style.display="none";let o=this.sim.player.heldItem,l=document.getElementById("cafe-customize"),c=document.getElementById("cafe-tray-swap"),h=Rt()==="en";l.hidden=!n||!this.sim.endless&&this.sim.night<2||o?.kind!=="dish"||!da.drinkOptions(o.recipe).length,l.textContent=(h?"Adjust":"\u6539\u55AE")+(o?.kind==="dish"&&o.option?" \xB7 "+jc(o.option):""),c.hidden=!n||!this.sim.trayItem,c.textContent=this.sim.trayItem?"\u21C4 "+Dc(this.sim.trayItem):"",o?(this.hudHeldPill.className="tray-pill holding",o.kind==="bag"?this.hudHeldEl.innerHTML=`${He.bag} ${Dc(o)}${Ss(o.option)}`:o.kind==="dish"?this.hudHeldEl.innerHTML=`${si(o.recipe)} ${oi(o.recipe)}${Ss(o.option)}`:this.hudHeldEl.innerHTML=`${si(o.item)} ${Dc(o)}`):(this.hudHeldPill.className="tray-pill",this.hudHeldEl.textContent=K("hud.emptyHands")),this.guidance||(this.destination="");let u=n&&this.guidance?this.nextDestination():null;if(l.classList.toggle("route-target",this.destination==="change"),n&&this.updateLedger(),u&&n){this.hudNextStepEl.style.display="inline-flex";let x=u.verb?` ${u.verb}`:"";this.hudNextStepEl.innerHTML=`${si(u.iconKey)}<span>${u.recipeShort} \u2192 ${u.stationLabel}${x}</span>`}else this.hudNextStepEl.style.display="none";let d=this.audio.isMuted();d!==this.lastMuted&&(this.lastMuted=d,this.syncMuteIcon(d)),this.hudPauseBtn.innerHTML=this.sim.screen==="paused"?He.play:He.pause;let f=this.sim.screen==="paused"?K("hud.resumeAria"):K("hud.pauseAria");this.hudPauseBtn.setAttribute("aria-label",f),this.hudPauseBtn.setAttribute("title",f);let p=this.sim.feedbackMessage;p&&this.sim.feedbackTimer>0?(this.hudCueEl.style.display="inline-flex",this.hudCueEl.textContent!==p&&(this.hudCueEl.textContent=p),this.hudCueEl.className=`cue-chip ${this.sim.feedbackKind}`):this.hudCueEl.style.display="none"}this.renderOverlayIfChanged(),n?this.renderWorldBadges(e,t,i):(this.badgeMarkup="",this.badgeLayer.innerHTML="",this.choicePanel.hidden=!0)}renderOverlayIfChanged(){let e=Rt(),t=`${e}_${this.sim.screen}_${this.helpOpen}_${this.menuOpen}_${this.sim.night}_${this.sim.upgrades.fastPrep}_${this.sim.upgrades.extraTable}_${this.sim.upgrades.doubleTray}_${this.sim.upgrades.cashierHelp}_${this.sim.cash}_${this.sim.endless}_${this.sim.marketUnlocked}_${this.sim.marketBest}_${this.sim.singleShift}`;if(t!==this.lastOverlayKey){if(this.lastOverlayKey=t,this.sim.screen==="playing"&&!this.helpOpen&&!this.menuOpen){this.overlayLayer.className="",this.overlayLayer.innerHTML="";return}if(this.overlayLayer.className="active",this.menuOpen){let i={all:["\u5168\u90E8","All"],rice:["\u98EF\u985E","Rice"],noodles:["\u7C89\u9EB5","Noodles"],bakery:["\u9EB5\u5305","Bakery"],snacks:["\u5C0F\u98DF","Snacks"],drink:["\u98F2\u54C1","Drinks"]},n=ln.map(h=>`
        <div class="menu-row" data-category="${Lu(h.id)}">
          ${si(h.id)}
          <div class="menu-row-body">
            <div class="menu-row-head">
              <span>${h.index}. ${Ai(h.id)}</span>
              <span class="menu-price">$${h.price}</span>
            </div>
            <div class="menu-steps">${em(h.id)}</div>
          </div>
        </div>
      `).join("");this.overlayLayer.innerHTML=`
        <div class="sticker-card menu-card">
          <div class="modal-head-row">
            <h2 class="modal-title">${He.menu} ${K("menu.title",{count:ln.length})}</h2>
            ${this.renderLangToggleBtn("btn-menu-lang")}
          </div>
          <div class="menu-filters">${Object.entries(i).map(([h,u])=>`<button type="button" data-filter="${h}" aria-pressed="${h==="all"}">${u[e==="en"?1:0]}</button>`).join("")}</div>
          <input id="menu-search" type="search" aria-label="${e==="en"?"Search recipes":"\u641C\u5C0B\u98DF\u8B5C"}" placeholder="${e==="en"?"Search food or station\u2026":"\u6435\u9910\u98F2\u3001\u98DF\u6750\u6216\u8005\u5DE5\u4F5C\u7AD9\u2026"}">
          <div class="menu-grid" tabindex="0">${n}<p hidden role="status">${e==="en"?"No matches":"\u6435\u5514\u5230\uFF0C\u8A66\u5413\u5176\u4ED6\u5B57"}</p></div>
          <button class="btn-cartoon mint" id="btn-close-menu" type="button">${K("menu.close")}</button>
        </div>
      `;let r=this.overlayLayer.querySelector(".menu-grid"),a=this.overlayLayer.querySelector("#menu-search"),o=this.overlayLayer.querySelectorAll("[data-filter]"),l="all",c=()=>{let h=a.value.trim().toLowerCase(),u=!1;r.querySelectorAll("[data-category]").forEach(d=>{d.hidden=l!=="all"&&l!==d.dataset.category||!(d.textContent??"").toLowerCase().includes(h),u||=!d.hidden}),r.querySelector("p").hidden=u,r.scrollTop=0};o.forEach(h=>h.onclick=()=>{l=h.dataset.filter,o.forEach(u=>u.setAttribute("aria-pressed",String(u===h))),c()}),a.oninput=c,a.onkeydown=h=>h.stopPropagation(),this.bindLangToggle("btn-menu-lang"),document.getElementById("btn-close-menu")?.addEventListener("click",()=>{this.audio.playSfx("ui_click"),this.menuOpen=!1,this.sim.screen==="paused"&&this.sim.resume(),this.renderOverlayIfChanged()});return}if(this.helpOpen){this.overlayLayer.innerHTML=`
        <div class="sticker-card">
          <div class="modal-head-row">
            <h2 class="modal-title">${K("help.title")}</h2>
            ${this.renderLangToggleBtn("btn-help-lang")}
          </div>
          <div class="help-list">
            <div class="help-item">
              <span class="help-tag ctrl">${He.receipt} ${e==="en"?"Tickets":"\u843D\u55AE\u7D19"}</span>
              <span>${e==="en"?"Tap a ticket or press Tab to track it. Follow the gold arrow. Adjust a dish before packing or serving it.":"\u64B3\u843D\u55AE\u7D19\u6216\u8005 Tab \u63C0\u55AE\uFF0C\u8DDF\u4F4F\u91D1\u8272\u7BAD\u5634\u53BB\u505A\u3002\u5BA2\u4EBA\u6709\u7279\u5225\u8981\u6C42\uFF0C\u8A18\u5F97\u4E0A\u83DC\u6216\u6253\u5305\u524D\u64B3\u300C\u6539\u55AE\u300D\u3002"}</span>
            </div>
            <div class="help-item">
              <span class="help-tag ctrl">${K("help.ctrlTag")}</span>
              <span>${K("help.ctrlBody")}</span>
            </div>
            <div class="help-item">
              <span class="help-tag dine">${He.dine} ${K("help.dineTag")}</span>
              <span>${K("help.dineBody")}</span>
            </div>
            <div class="help-item">
              <span class="help-tag checkout">${He.register} ${K("help.checkoutTag")}</span>
              <span>${K("help.checkoutBody")}</span>
            </div>
            <div class="help-item">
              <span class="help-tag takeaway">${He.bag} ${K("help.takeawayTag")}</span>
              <span>${K("help.takeawayBody")}</span>
            </div>
            <div class="help-item">
              <span class="help-tag group">${He.group} ${K("help.groupTag")}</span>
              <span>${K("help.groupBody")}</span>
            </div>
          </div>
          <button class="btn-cartoon mint" id="btn-close-help" type="button">${K("help.close")}</button>
        </div>
      `,this.bindLangToggle("btn-help-lang"),document.getElementById("btn-close-help")?.addEventListener("click",()=>{this.audio.playSfx("ui_click"),this.helpOpen=!1,this.sim.screen==="paused"&&this.sim.resume(),this.renderOverlayIfChanged()});return}if(this.sim.screen==="title"){let i=e==="en"?1:0,n=nr.map((r,a)=>`
        <button class="shift-ticket" data-shift="${a+1}" type="button">
          <span class="shift-icon" aria-hidden="true">${si(["pineapple_bun","french_toast","hot_milk_tea","bag","st_griddle","iced_lemon_tea","group","yuenyeung"][a])}</span>
          <span><b>${r.title[i]}</b><small>${r.note[i]}</small></span>
          <sup>${String(a+1).padStart(2,"0")}</sup>
        </button>`).join("");this.overlayLayer.innerHTML=`
        <div class="sticker-card title-card shift-card">
          <header class="cafe-sign">
            <div>
              <h1>${i?"Hong Kong Caf\xE9":"\u6E2F\u5F0F\u8336\u8A18"}</h1>
              <span>${i?"NEIGHBOURHOOD STORIES":"\u8857\u574A\u6B72\u6708\u3000\u2022\u3000HONG KONG CAF\xC9"}</span>
            </div>
            <div class="sign-actions">
              ${this.renderLangToggleBtn("btn-title-lang")}
              <button class="icon-btn" id="btn-settings" type="button">${i?"Settings":"\u8A2D\u5B9A"}</button>
            </div>
          </header>
          <div class="cafe-features">
            <button type="button" id="btn-career">${He.hot_milk_tea}<span>${i?"Caf\xE9 Life":"\u8336\u8A18\u4EBA\u751F"}<small>${i?"Run your own shop":"\u7D93\u71DF\u81EA\u5DF1\u5605\u8336\u9910\u5EF3"}</small></span> \u203A</button>
            <button type="button" id="btn-coop">${He.group}<span>${i?"Play together":"\u4F19\u8A08\u958B\u5DE5"}<small>${i?"2\u20134 players":"\u4E8C\u81F3\u56DB\u4EBA\u5408\u4F5C"}</small></span> \u203A</button>
          </div>
          <div class="shift-head"><h2>${i?"Pick a shift":"\u7E41\u5FD9\u6642\u9593"}</h2><span>${i?"8 shifts \xB7 Start anywhere":"\u516B\u66F4\u81EA\u7531\u63C0\u3000\u2022\u3000\u65B0\u624B\u63C0\u8857\u574A\u958B\u6A94"}</span></div>
          <div class="shift-grid">${n}</div>
          <div class="cta-row">
            <button class="btn-cartoon mint" id="btn-market" type="button">${K("market.title")}${this.sim.marketBest?` \xB7 ${this.sim.marketBest}`:""}</button>
            <button class="btn-cartoon secondary" id="btn-start" type="button">${i?"3-Night Tour":"\u4E09\u665A\u9023\u73A9"}</button>
            <button class="btn-cartoon secondary" id="btn-title-menu" type="button">${K("title.menu")}</button>
            <button class="btn-help-circle" id="btn-title-help" type="button" aria-label="${K("title.helpAria")}" title="${K("title.helpAria")}">?</button>
          </div>
        </div>
      `,this.bindLangToggle("btn-title-lang");for(let r of["career","coop","settings"])document.getElementById("btn-"+r).onclick=()=>{this.audio.unlock(),this.audio.playSfx("ui_click"),window.dispatchEvent(new Event("cafe-"+r))};this.overlayLayer.querySelectorAll("[data-shift]").forEach(r=>{r.addEventListener("click",()=>{this.helpOpen=!1,this.menuOpen=!1,this.sim.startShift(Number(r.dataset.shift))})}),document.getElementById("btn-start")?.addEventListener("click",()=>{this.helpOpen=!1,this.menuOpen=!1,this.sim.startNewGame()}),document.getElementById("btn-market")?.addEventListener("click",()=>this.sim.startNightMarket()),document.getElementById("btn-title-menu")?.addEventListener("click",()=>{this.audio.unlock(),this.audio.playSfx("ui_click"),this.menuOpen=!0,this.renderOverlayIfChanged()}),document.getElementById("btn-title-help")?.addEventListener("click",()=>{this.audio.unlock(),this.audio.playSfx("ui_click"),this.helpOpen=!0,this.renderOverlayIfChanged()});return}if(this.sim.screen==="paused"){this.overlayLayer.innerHTML=`
        <div class="sticker-card title-card">
          <div class="modal-head-row">
            <h2 class="modal-title">${K("pause.title")}</h2>
            ${this.renderLangToggleBtn("btn-pause-lang")}
          </div>
          <div class="cta-row">
            <button class="btn-cartoon" id="btn-resume" type="button">${K("pause.resume")}</button>
            <button class="btn-cartoon secondary" id="btn-restart" type="button" ${document.body.dataset.day?"hidden":""}>${K(this.sim.endless?"market.stop":"pause.restart")}</button>
            <button type="button" class="btn-cartoon secondary" id="btn-pause-settings">${e==="en"?"Settings":"\u8A2D\u5B9A"}</button>
            ${this.sim.endless?"":`<button class="btn-cartoon secondary" id="btn-pause-shifts" type="button">${K("market.home")}</button>`}
          </div>
        </div>
      `,this.bindLangToggle("btn-pause-lang"),document.getElementById("btn-pause-settings").onclick=()=>window.dispatchEvent(new Event("cafe-settings")),document.getElementById("btn-resume")?.addEventListener("click",()=>{this.audio.playSfx("ui_click"),this.sim.resume()}),document.getElementById("btn-restart")?.addEventListener("click",()=>{this.sim.endless?this.sim.stopNightMarket():this.sim.singleShift?this.sim.startShift(this.sim.night):this.sim.startNewGame()}),document.getElementById("btn-pause-shifts")?.addEventListener("click",()=>this.sim.resetAll());return}if(this.sim.screen==="night_summary"&&this.sim.singleShift){let i=nr[this.sim.night-1],{served:n,lost:r,revenue:a}=this.sim.nightStats;this.overlayLayer.innerHTML=`
        <div class="sticker-card">
          <div class="modal-head-row"><h2 class="modal-title">${i.title[e==="en"?1:0]}</h2>${this.renderLangToggleBtn("btn-shift-lang")}</div>
          <div class="stats-grid">
            <div class="stat-sticker"><div class="k">${He.receipt} ${K("summary.orders")}</div><div class="v">${n}/${i.goal}</div></div>
            <div class="stat-sticker"><div class="k">${He.person} ${K("summary.lost")}</div><div class="v">${r}</div></div>
            <div class="stat-sticker"><div class="k">${He.coin} ${K("summary.tonight")}</div><div class="v">$${a}</div></div>
          </div>
          <div class="cta-row">
            ${this.report()}
            <button id="btn-shift-replay" class="btn-cartoon" type="button">${K("gameover.replay")}</button>
            <button id="btn-shift-home" class="btn-cartoon secondary" type="button">${K("market.home")}</button>
          </div>
        </div>`,this.bindLangToggle("btn-shift-lang"),document.getElementById("btn-shift-replay")?.addEventListener("click",()=>{tr("night_completed"),this.sim.startShift(this.sim.night)}),document.getElementById("btn-shift-home")?.addEventListener("click",()=>{tr("night_completed"),this.sim.resetAll()});return}if(this.sim.screen==="night_summary"){let i=this.sim.upgrades.fastPrep,n=this.sim.upgrades.extraTable,r=!i&&this.sim.cash>=Zn.fastPrep,a=!n&&this.sim.cash>=Zn.extraTable,o=this.sim.night+1;this.overlayLayer.innerHTML=`
        <div class="sticker-card">
          <div class="modal-head-row">
            <h2 class="modal-title">${K("summary.title",{n:this.sim.night})}</h2>
            ${this.renderLangToggleBtn("btn-summary-lang")}
          </div>
          <div class="stats-grid">
            <div class="stat-sticker">
              <div class="k">${He.receipt} ${K("summary.orders")}</div>
              <div class="v">${this.sim.nightStats.served}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${He.person} ${K("summary.lost")}</div>
              <div class="v">${this.sim.nightStats.lost}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${He.coin} ${K("summary.tonight")}</div>
              <div class="v">$${this.sim.nightStats.revenue}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${He.coin} ${K("summary.cash")}</div>
              <div class="v">$${this.sim.cash}</div>
            </div>
          </div>

          ${this.report()}
          <div class="shop-grid">
            <div class="upg-card ${i?"owned":""}">
              <div>
                <div class="upg-name">${K("upg.fastPrep.name")}</div>
                <div class="upg-sub">${K("upg.fastPrep.sub")}</div>
              </div>
              <button class="upg-btn" id="btn-upg-fast" type="button" ${r?"":"disabled"}>
                ${i?K("upg.owned"):`$${Zn.fastPrep}`}
              </button>
            </div>
            <div class="upg-card ${n?"owned":""}">
              <div>
                <div class="upg-name">${K("upg.extraTable.name")}</div>
                <div class="upg-sub">${K("upg.extraTable.sub")}</div>
              </div>
              <button class="upg-btn" id="btn-upg-table" type="button" ${a?"":"disabled"}>
                ${n?K("upg.owned"):`$${Zn.extraTable}`}
              </button>
            </div>
            ${["doubleTray","cashierHelp"].map((l,c)=>{let h=Rt()==="en",u=this.sim.upgrades[l];return`<div class="upg-card ${u?"owned":""}"><div><div class="upg-name">${c===0?h?"Double tray":"\u96D9\u624B\u6258\u76E4":h?"Cashier helper":"\u6536\u9280\u5925\u8A08"}</div><div class="upg-sub">${c===0?h?"Carry two dishes":"\u4E00\u6B21\u62CE\u5169\u4EFD":h?"Takes and settles orders":"\u5E6B\u624B\u63A5\u55AE\u540C\u57CB\u55AE"}</div></div><button class="upg-btn" id="btn-cafe-${l}" type="button" ${u||this.sim.cash<Zn[l]?"disabled":""}>${u?K("upg.owned"):"$"+Zn[l]}</button></div>`}).join("")}
          </div>

          <button class="btn-cartoon mint" id="btn-next-night" type="button">
            ${K("summary.nextNight",{n:o})}
          </button>
        </div>
      `,this.bindLangToggle("btn-summary-lang"),document.getElementById("btn-upg-fast")?.addEventListener("click",()=>{this.sim.buyUpgrade("fastPrep")}),document.getElementById("btn-upg-table")?.addEventListener("click",()=>{this.sim.buyUpgrade("extraTable")}),["doubleTray","cashierHelp"].forEach(l=>{document.getElementById("btn-cafe-"+l)?.addEventListener("click",()=>this.sim.buyUpgrade(l))}),document.getElementById("btn-next-night")?.addEventListener("click",()=>{tr("night_completed"),this.sim.startNextNight()});return}if(this.sim.screen==="gameover"&&this.sim.endless){this.overlayLayer.innerHTML=`
        <div class="sticker-card">
          <div class="modal-head-row"><h2 class="modal-title">${K("market.title")}</h2>${this.renderLangToggleBtn("btn-market-lang")}</div>
          <div class="stats-grid">
            <div class="stat-sticker"><div class="k">${He.receipt} ${K("summary.orders")}</div><div class="v">${this.sim.totalOrders}</div></div>
            <div class="stat-sticker"><div class="k">${He.coin} ${K("gameover.revenue")}</div><div class="v">$${this.sim.totalRevenue}</div></div>
          </div>
          ${this.report()}
          <p class="market-best">${K("market.best",{n:this.sim.marketBest})}</p>
          <div class="cta-row">
            <button class="btn-cartoon mint" id="btn-market-again" type="button">${K("gameover.replay")}</button>
            <button class="btn-cartoon secondary" id="btn-market-home" type="button">${K("market.home")}</button>
          </div>
        </div>
      `,this.bindLangToggle("btn-market-lang"),document.getElementById("btn-market-again")?.addEventListener("click",()=>{tr("game_over"),this.sim.startNightMarket()}),document.getElementById("btn-market-home")?.addEventListener("click",()=>{tr("game_over"),this.sim.resetAll()});return}if(this.sim.screen==="gameover"){let i=this.sim.totalOrders>=Mo;this.overlayLayer.innerHTML=`
        <div class="sticker-card">
          <div class="title-top-row">
            ${this.renderLangToggleBtn("btn-gameover-lang")}
          </div>
          <div class="title-badge" style="font-size:28px;margin-bottom:14px;">
            ${i?K("gameover.win"):K("gameover.done")}
          </div>
          <div class="stats-grid">
            <div class="stat-sticker">
              <div class="k">${He.receipt} ${K("gameover.goal")}</div>
              <div class="v">${this.sim.totalOrders}/${Mo}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${He.coin} ${K("gameover.revenue")}</div>
              <div class="v">$${this.sim.totalRevenue}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${He.person} ${K("gameover.lost")}</div>
              <div class="v">${this.sim.totalLost}</div>
            </div>
            <div class="stat-sticker">
              <div class="k">${He.coin} ${K("gameover.cash")}</div>
              <div class="v">$${this.sim.cash}</div>
            </div>
          </div>
          <div class="cta-row">
            <button class="btn-cartoon mint" id="btn-unlock-market" type="button">${K("market.title")}</button>
            <button class="btn-cartoon secondary" id="btn-tour-home" type="button">${K("market.home")}</button>
            <button class="btn-cartoon secondary" id="btn-replay" type="button">${K("gameover.replay")}</button>
          </div>
        </div>
      `,this.bindLangToggle("btn-gameover-lang"),document.getElementById("btn-tour-home").onclick=()=>this.sim.resetAll(),document.getElementById("btn-unlock-market")?.addEventListener("click",()=>this.sim.startNightMarket()),document.getElementById("btn-replay")?.addEventListener("click",()=>{tr("game_over"),this.sim.startNewGame()})}}}recordShift(){this.shiftStats!==this.sim.nightStats&&(this.shiftStats=this.sim.nightStats,this.demand.clear(),this.losses=[0,0,0],this.longest=0),this.longest=Math.max(this.longest,this.sim.timelyStreak);let e=(i,n)=>{if(!this.seen.has(i)){this.seen.add(i);for(let r of n)this.demand.set(r,(this.demand.get(r)??0)+1)}};for(let i of this.sim.tables)i.customer?.status==="ordered"&&e(i.customer,[i.customer.recipe]);let t=this.sim.groupTable.group;t?.status==="ordered"&&e(t,t.items);for(let i of this.sim.takeawayCustomers)i.orderNumber&&e(i,[i.recipe]);for(let i of this.sim.popups){if(this.seen.has(i)||i.textSpec?.kind!=="key")continue;this.seen.add(i);let n=i.textSpec.key;(n==="popup.left"||n==="popup.groupLeft")&&this.losses[0]++,(n==="popup.takeawayLeft"||n==="popup.takeawayNumLeft")&&this.losses[1]++,n==="popup.walkout"&&this.losses[2]++}}report(){let e=Rt()==="en",t=[...this.demand].sort((n,r)=>r[1]-n[1])[0],i=[e?"Best streak":"\u6700\u4F73\u9023\u55AE","\xD7"+this.longest,e?"Tips":"\u5C0F\u8CBB","$"+this.sim.nightStats.tips];return t&&i.push(e?"Most ordered":"\u4EBA\u6C23\u9910\u9EDE",Ai(t[0])+" \xD7"+t[1]),this.losses.some(Boolean)&&i.push(e?"Walkouts":"\u6D41\u5931\u539F\u56E0",this.losses.map((n,r)=>n?(e?["Table","Bag","Till"]:["\u7B49\u5802\u98DF","\u7B49\u5916\u8CE3","\u7B49\u57CB\u55AE"])[r]+" \xD7"+n:"").filter(Boolean).join(" \xB7 ")),'<div class="shift-report">'+i.map((n,r)=>r%2?"<strong>"+n+"</strong>":"<span>"+n+"</span>").join("")+"</div>"}ticketOption(e){let[t,i]=e.split("_");return t==="group"?this.sim.groupTable.group?.options?.[+i]:t==="tw"?this.sim.takeawayCustomers.find(n=>n.id===+i)?.option:this.sim.tables.find(n=>n.id===+i)?.customer?.option}updateLedger(){let e=this.sim.getActiveOrderedTickets(),t=e[0],i=e.some(l=>l.key===this.sim.selectedOrderKey)?this.sim.selectedOrderKey:t?.key,n=Rt()==="en";if(this.ledgerNext.hidden=!t,t){let l=this.ticketOption(t.key),c=[n,t.key,t.label,t.recipe,l].join("|");if(c!==this.ledgerNextKey){this.ledgerNextKey=c,this.ledgerNext.dataset.order=t.key;let u=Ai(t.recipe)+(l?` \xB7 ${jc(l)}`:"");this.ledgerNext.setAttribute("aria-label",K("ledger.trackPriority",{table:t.label,dish:u})),this.ledgerNext.innerHTML=`<span class="ledger-next-icon">${si(t.recipe)}</span><span class="ledger-next-copy">
          <strong><span>${K("ledger.priority")} \xB7 ${t.label}</span><b aria-hidden="true">!</b></strong>
          <span>${oi(t.recipe)}${Ss(l)}</span></span>`}let h=String(t.key===i);this.ledgerNext.getAttribute("aria-pressed")!==h&&this.ledgerNext.setAttribute("aria-pressed",h),this.ledgerNext.classList.toggle("urgent",t.remaining<=Qm)}let r=this.sort;r==="table"&&e.sort((l,c)=>l.label.localeCompare(c.label)),r==="station"&&e.sort((l,c)=>nt[l.recipe].steps[0].station.localeCompare(nt[c.recipe].steps[0].station));let a=[n,i,r,this.folded,this.guidance,...e.map(l=>[l.key,l.recipe,this.ticketOption(l.key)])].join("|");if(a!==this.ledgerKey){this.ledgerKey=a;let l={time:n?"Urgent":"\u6642\u9593",table:n?"Table":"\u67B1\u865F",station:n?"Prep":"\u5DE5\u4F4D"}[r],c=document.activeElement,h=c instanceof HTMLButtonElement&&this.ledgerChoices.contains(c)?c.dataset.action:void 0,u=this.ledgerChoices.lastElementChild?.scrollTop??0;this.ledgerChoices.innerHTML=`<div class="ledger-tools">
        <button data-action="fold" aria-label="${K(this.folded?"ledger.expand":"ledger.collapse")}" aria-controls="cafe-ledger-list" aria-expanded="${!this.folded}">${He.receipt}${e.length} ${this.folded?"\uFF0B":"\u2212"}</button>
        <button data-action="sort" ${this.folded?"hidden":""}>\u21C5 ${l}</button>
        <button data-action="guide" aria-pressed="${this.guidance}" ${this.folded?"hidden":""}>${n?"Guide":"\u5F15\u5C0E"}${this.guidance?"\u2713":"\u25CB"}</button>
      </div>
      <div class="ledger-list" id="cafe-ledger-list" ${this.folded?"hidden":""}>${e.map(d=>`
        <button data-order="${d.key}" aria-pressed="${d.key===i}">
          <strong>${d.label}</strong><b>$${nt[d.recipe].price}</b>
          <span>${si(d.recipe)} ${Ai(d.recipe)} ${Ss(this.ticketOption(d.key))}</span>
          <i></i>
        </button>`).join("")}</div>`,this.ledgerChoices.lastElementChild.scrollTop=u,h&&this.ledgerChoices.querySelector(`[data-action="${h}"]`)?.focus({preventScroll:!0}),!this.folded&&i&&this.sim.selectedOrderKey===i&&this.ledgerChoices.querySelector("[data-order][aria-pressed=true]")?.scrollIntoView({block:"nearest"})}let o=this.ledgerChoices.lastElementChild.children;e.forEach((l,c)=>{let h=o[c].lastElementChild;h.style.width=Math.ceil(Math.max(0,l.urgency)*100)+"%",h.style.background=this.patienceColor(l.urgency),o[c].classList.toggle("urgent",l.remaining<=Qm)})}nextDestination(){this.destination="";let e=Rt()==="en",t=this.sim,i=t.getFocusedRecipe(),n=t.player.heldItem,r=(c,h,u,d)=>(this.destination=c,{recipeShort:h,stationLabel:u,verb:"",iconKey:d});if(n?.kind==="bag")return r("pickup","#"+n.orderNumber,Kn("pickup"),"bag");if(i){let c=oi(i.recipe);if(n?.kind==="dish"&&n.recipe===i.recipe){let h=this.ticketOption(i.key);return n.option!==h?r("change",c,(e?"Adjust \xB7 ":"\u6539\u55AE \xB7 ")+(jc(h)||(e?"Regular":"\u539F\u5473")),i.recipe):i.key.startsWith("tw_")?r("packing",c,Kn("packing"),"bag"):r(i.key,c,i.label,i.recipe)}if(!n)for(let{station:h}of nt[i.recipe].steps){let u=t.stations[h];if(!u.outputItem||u.status==="idle")continue;let d=u.outputItem;if(d.kind==="dish"&&d.recipe===i.recipe||sr(h,null).some(f=>f.iconKey===u.activeIconKey&&f.targetRecipes.includes(i.recipe))||nt[i.recipe].steps.some(f=>sr(f.station,d).some(p=>p.targetRecipes.includes(i.recipe))))return r(h,c,vt(h)+(u.status==="ready"?e?" \xB7 Collect":" \xB7 \u651E\u8D77":e?" \xB7 Wait":" \xB7 \u7B49\u5019"),i.recipe)}}let a=t.getNextStepBanner();if(a)return this.destination=Pt.find(c=>vt(c)===a.stationLabel)??"",a;if(t.checkoutQueue.some(c=>c.status==="waiting_checkout"||c.status==="walking_checkout"))return r("exit_register",e?"Settle bill":"\u57CB\u55AE",Kn("exit_register"),"register");let o=t.tables.find(c=>c.customer?.status==="waiting_order");if(o)return r("table_"+o.id,xs(o.id),e?"Take order":"\u843D\u55AE","dine");if(t.groupTable.group?.status==="waiting_order")return r("group",e?"Group":"\u591A\u4EBA\u67B1",e?"Take order":"\u843D\u55AE","group");if(t.takeawayCustomers.some(c=>c.status==="waiting_order"))return r("cashier",Kn("cashier"),e?"Take order":"\u843D\u55AE","bag");let l=t.tables.find(c=>c.unlocked&&c.dirty);return l?r("table_"+l.id,xs(l.id),e?"Clear table":"\u57F7\u67B1","broom"):!t.nightStats.served&&t.night===1&&!t.endless?r("",matchMedia("(any-pointer: coarse)").matches?e?"Move":"\u79FB\u52D5":"WASD",e?"Approach a guest and interact":"\u884C\u8FD1\u5BA2\u4EBA\uFF0C\u64B3\u4E92\u52D5\u63A3\u6216 E","person"):null}projectToScreen(e,t,i,n,r,a){return this.projVec.set(e,t,i).project(n),{x:(this.projVec.x*.5+.5)*r,y:(-this.projVec.y*.5+.5)*a}}meterHtml(e,t){return`<div class="meter-bar"><div class="meter-fill" style="width:${Math.max(0,Math.min(100,Math.round(e*100)))}%;background:${t};"></div></div>`}patienceColor(e){return e>.55?"#58db82":e>.28?"#ffd24c":"#ff5e52"}renderWorldBadges(e,t,i){let n=[],r=new Set,a=(f,p,x)=>{let g=this.sim.popups.find(y=>y.worldX===f.x&&y.worldZ===f.z&&y.textSpec?.kind==="key"&&["popup.serveTip","popup.serveGood","popup.comboDoneTip","popup.comboDone"].includes(y.textSpec.key));g&&r.add(g.id);let m=g?.textSpec?ia(g.textSpec):K("badge.eating");n.push(`<div class="sticker-tag served-ticket" style="left:${p.x}px;top:${p.y}px;background:#8ef2a9"><div class="sticker-row">${x}<span>${m}</span></div></div>`)},o=f=>this.destination===f?" route-target":"",l=f=>Math.hypot(this.sim.player.x-f.x,this.sim.player.z-f.z)<3.2,c=this.sim.getNearestInteractable(),h=this.sim.getFocusedRecipe();for(let f of Pt){let p=this.sim.stations[f],x=this.projectToScreen(p.pos.x,1.82,p.pos.z,e,t,i);if(p.status==="idle")n.push(`<div class="sticker-tag station${o(f)}" style="left:${x.x}px;top:${x.y}px;"><div class="sticker-row">${si(`st_${f}`)}${l(p.pos)||this.destination===f?"<span>"+vt(f)+"</span>":""}</div></div>`);else if(p.status==="cooking"){let g=this.sim.getStationActiveLabel(p);n.push(`<div class="sticker-tag station${o(f)}" style="left:${x.x}px;top:${x.y}px;"><div class="sticker-row">${si(p.activeIconKey)}<span>${g}</span><svg class="stove-ring" viewBox="0 0 28 28" aria-label="${Math.round(p.progress*100)}%"><circle cx="14" cy="14" r="10"></circle><circle cx="14" cy="14" r="10" pathLength="100" stroke-dasharray="${p.progress*100} 100"></circle></svg></div></div>`)}else{let g=this.sim.getStationActiveLabel(p),m=this.sim.burnProgress(p);n.push(`<div class="sticker-tag station-ready${o(f)}" style="left:${x.x}px;top:${x.y}px;"><div class="sticker-row">${si(p.activeIconKey)}<span>${m!==null&&m>.67?"\u26A0":"\u2713"} ${g}</span></div>${m!==null?this.meterHtml(1-m,m>.67?"#ff6252":"#ffd24c"):""}</div>`)}}if(!this.sim.checkoutQueue.some(p=>(p.status==="waiting_checkout"||p.status==="walking_checkout")&&p.queueSlot===0)){let p=this.sim.counters.exit_register,x=this.projectToScreen(p.pos.x,1.72,p.pos.z,e,t,i);n.push(`<div class="sticker-tag counter-exit${o("exit_register")}" style="left:${x.x}px;top:${x.y}px;"><div class="sticker-row">${He.register}<span>${Kn("exit_register")}</span></div></div>`)}if(!this.sim.takeawayCustomers.some(p=>p.status==="waiting_order")){let p=this.sim.counters.cashier,x=this.projectToScreen(p.pos.x,1.72,p.pos.z,e,t,i);n.push(`<div class="sticker-tag counter-cashier" style="left:${x.x}px;top:${x.y}px;"><div class="sticker-row">${He.bag}<span>${Kn("cashier")}</span></div></div>`)}{let f=this.sim.counters.packing,p=this.projectToScreen(f.pos.x,1.72,f.pos.z,e,t,i);n.push(`<div class="sticker-tag counter-packing${o("packing")}" style="left:${p.x}px;top:${p.y}px;"><div class="sticker-row">${He.bag}<span>${Kn("packing")}</span></div></div>`)}if(!this.sim.takeawayCustomers.some(p=>p.status==="waiting_pickup"||p.status==="walking_pickup")){let p=this.sim.counters.pickup,x=this.projectToScreen(p.pos.x,1.72,p.pos.z,e,t,i);n.push(`<div class="sticker-tag counter-pickup${o("pickup")}" style="left:${x.x}px;top:${x.y}px;"><div class="sticker-row">${He.bag}<span>${Kn("pickup")}</span></div></div>`)}{let f=this.sim.counters.discard,p=this.projectToScreen(f.pos.x,1.35,f.pos.z,e,t,i);n.push(`<div class="sticker-tag discard" style="left:${p.x}px;top:${p.y}px;"><div class="sticker-row">${He.trash}<span>${K("badge.discard")}</span></div></div>`)}for(let f of this.sim.tables){if(!f.unlocked)continue;let p=f.customer;if(f.dirty&&(!p||p.status==="leaving_happy"||p.status==="leaving_angry")){let b=this.projectToScreen(f.pos.x,1.65,f.pos.z,e,t,i);n.push(`<div class="sticker-tag ticket-dirty${o("table_"+f.id)}" style="left:${b.x}px;top:${b.y}px;"><div class="sticker-row">${He.broom}<span>${K("badge.clearTable")}</span></div></div>`);continue}if(!p||p.status==="entering"||p.status==="leaving_happy"||p.status==="leaving_angry")continue;let x=this.projectToScreen(f.seatPos.x,1.9,f.seatPos.z,e,t,i),g=Math.max(0,Math.min(1,p.patience/Math.max(.01,p.maxPatience))),m=this.patienceColor(g),y=`<span class="ticket-num table-number" aria-label="${xs(f.id)}">${f.id}</span>`;if(p.status==="waiting_order")n.push(`<div class="sticker-tag ticket-dine${o("table_"+f.id)}" style="left:${x.x}px;top:${x.y}px;"><div class="sticker-row">${y}<span>${K("badge.order")}</span></div>${this.meterHtml(g,m)}</div>`);else if(p.status==="ordered"){let b=g>=.38?'<span class="tip-badge">+$5</span>':"",_=h?.key===`table_${f.id}`?" ticket-focused":"";n.push(`<div class="sticker-tag ticket-dine clickable-ticket${_}${o("table_"+f.id)}" data-select-order="table_${f.id}" style="left:${x.x}px;top:${x.y}px;"><div class="sticker-row">${y}${si(p.recipe)}<span>${oi(p.recipe)}</span>${Ss(p.option)}${b}</div>${this.meterHtml(g,m)}</div>`)}else p.status==="eating"&&a(f.pos,x,y+si(p.recipe))}{let f=this.sim.groupTable,p=f.group;if(p&&p.status!=="entering"&&p.status!=="leaving_happy"&&p.status!=="leaving_angry"){let x=this.projectToScreen(f.pos.x,2,f.seatPos.z,e,t,i),g=Math.max(0,Math.min(1,p.patience/Math.max(.01,p.maxPatience))),m=this.patienceColor(g);if(p.status==="waiting_order")n.push(`<div class="sticker-tag ticket-group${o("group")}" style="left:${x.x}px;top:${x.y}px;"><div class="sticker-row">${He.group}<span>${K("badge.groupOrder")}</span></div>${this.meterHtml(g,m)}</div>`);else if(p.status==="ordered"){let y=p.delivered[0]?"chk-chip done":"chk-chip",b=p.delivered[1]?"chk-chip done":"chk-chip",_=p.delivered[0]?"\u2713":"\u25CB",S=p.delivered[1]?"\u2713":"\u25CB",w=h?.key.startsWith("group_")?" ticket-focused":"";n.push(`<div class="sticker-tag ticket-group clickable-ticket${w}${o(h?.key??"group")}" data-select-order="${p.delivered[0]?"group_1":"group_0"}" style="left:${x.x}px;top:${x.y}px;"><div class="group-checks"><span class="${y}">${_}${si(p.items[0])}${oi(p.items[0])}${Ss(p.options?.[0])}</span><span class="${b}">${S}${si(p.items[1])}${oi(p.items[1])}${Ss(p.options?.[1])}</span></div>${this.meterHtml(g,m)}</div>`)}else p.status==="eating"&&a(f.pos,x,He.group+si(p.items[0])+si(p.items[1]))}}for(let f of this.sim.checkoutQueue){if(f.status!=="waiting_checkout"&&f.status!=="walking_checkout")continue;let p=this.projectToScreen(f.pos.x,2.05,f.pos.z,e,t,i),x=Math.max(0,Math.min(1,f.patience/Math.max(.01,f.maxPatience))),g=this.patienceColor(x),m=f.tip>0?'<span class="tip-badge">\u2605</span>':"",y=f.queueSlot+1;n.push(`<div class="sticker-tag ticket-checkout${o("exit_register")}" style="left:${p.x}px;top:${p.y}px;"><div class="sticker-row">${He.register}<span class="ticket-num">${K("badge.queuePos",{n:y})}</span><span>$${f.totalPay}</span>${m}</div>${this.meterHtml(x,g)}</div>`)}for(let f of this.sim.takeawayCustomers){if(f.status==="entering_cashier"||f.status==="leaving_happy"||f.status==="leaving_angry")continue;let p=this.projectToScreen(f.pos.x,2.05,f.pos.z,e,t,i),x=Math.max(0,Math.min(1,f.patience/Math.max(.01,f.maxPatience))),g=this.patienceColor(x);if(f.status==="waiting_order")n.push(`<div class="sticker-tag ticket-takeaway${o("cashier")}" style="left:${p.x}px;top:${p.y}px;"><div class="sticker-row">${He.bag}<span>${K("badge.takeawayOrder")}</span></div>${this.meterHtml(x,g)}</div>`);else if(f.status==="walking_pickup"||f.status==="waiting_pickup"){let m=`#${String(f.orderNumber??0).padStart(2,"0")}`,y=h?.key===`tw_${f.id}`?" ticket-focused":"";n.push(`<div class="sticker-tag ticket-takeaway clickable-ticket${y}${o("pickup")}" data-select-order="tw_${f.id}" style="left:${p.x}px;top:${p.y}px;"><div class="sticker-row"><span class="ticket-num">${m}</span>${si(f.recipe)}<span>${oi(f.recipe)}</span>${Ss(f.option)}</div>${this.meterHtml(x,g)}</div>`)}}let u=!1;if(c?.kind==="station"&&c.stationId){let f=this.sim.stations[c.stationId];if(f.status==="idle"){let p=this.sim.stationOptions(c.stationId);if(p.length>1){u=!0;let x=this.sim.getPreferredOptionIndex(c.stationId,p),g=this.projectToScreen(f.pos.x,2.58,f.pos.z,e,t,i),m=Math.min(t*.46,190);g.x=Math.max(m+2,Math.min(t-m-2,g.x)),g.y=Math.max(p.length>4?166:136,g.y);let y=this.sim.getActiveOrderedTickets().map(S=>S.recipe),b=p.map((S,w)=>({o:S,idx:w})).sort((S,w)=>{let A=({o:v,idx:T})=>T===x?0:v.targetRecipes.some(z=>y.includes(z))?1:2;return A(S)-A(w)}),_=[c.stationId,Rt(),x,...b.map(({o:S,idx:w})=>w+S.id)].join("|");_!==this.choiceKey&&(this.choiceKey=_,this.choicePanel.scrollTop=0,this.choicePanel.innerHTML=b.map(({o:S,idx:w})=>`<button class="choice-pill" data-station-id="${c.stationId}" data-station-choice="${w}" type="button"><span class="keycap">${w===x?"E":w<9?w+1:"\u2022"}</span>${si(S.iconKey)}<span>${S.label}</span></button>`).join("")),Array.from(this.choicePanel.children).forEach((S,w)=>S.classList.toggle("selected",w===0)),this.choicePanel.style.left=`${g.x}px`,this.choicePanel.style.top=`${g.y}px`}}}if(this.choicePanel.hidden=!u,c&&!u){let f=this.projectToScreen(c.worldX,c.worldY+.22,c.worldZ,e,t,i);c.hasKeycap?n.push(`<div class="action-chip" style="left:${f.x}px;top:${f.y}px;"><span class="keycap">E</span><span>${c.actionText}</span></div>`):n.push(`<div class="action-chip" style="left:${f.x}px;top:${f.y}px;background:#fff7e6;"><span>${c.actionText}</span></div>`)}for(let f of this.sim.popups){if(r.has(f.id)||f.textSpec?.kind==="group_partial"&&this.sim.groupTable.group?.delivered.some(Boolean))continue;let p=Math.max(0,1-f.age/f.duration),x=this.projectToScreen(f.worldX,f.worldY+.55,f.worldZ,e,t,i),g=f.textSpec?ia(f.textSpec):f.text;n.push(`<div class="float-popup" style="left:${x.x}px;top:${x.y}px;color:${f.color};opacity:${p.toFixed(2)};">${g}</div>`)}let d=n.join("");this.badgeMarkup!==d&&(this.badgeMarkup=d,this.badgeLayer.innerHTML=d)}};function jv(s){let e=document.createElement("canvas");return e.id=s.id,e.className=s.className,e.style.cssText=s.style.cssText,s.replaceWith(e),e}function Jv(s,e){let t=s;if(!!window.__FORCE_SOFTWARE_3D__||new URLSearchParams(window.location.search).get("software3d")==="1")return{canvas:t,renderer:new So(t,e)};try{return{canvas:t,renderer:new Zc(t,e)}}catch(n){return console.warn("WebGL 3D unavailable, falling back to Canvas 2D software 3D:",n),t=jv(t),{canvas:t,renderer:new So(t,e)}}}function Qv(){let s=Wp(),e=Wi("hk_cafe_lang");e==="zh-HK"||e==="en"?ta(e,!1):s&&ta(/^zh/i.test(s)?"zh-HK":"en",!1),ea();let t=document.getElementById("game-canvas"),i=new Fc,n=null,r=()=>{},a=()=>{},o=()=>{};om();let l=new da(i,k=>{o(),r(),a()});l.loadNightMarket();let{canvas:c,renderer:h}=Jv(t,l);n=new Jc(l,i);let u=lm(l,h,c,i),d=fm(l,h,()=>o());window.addEventListener("cafe-career",()=>Wu(l,k=>l.startShift(k)));let f=()=>{let k=c.parentElement,L=(k?k.clientWidth:window.innerWidth)||1280,O=(k?k.clientHeight:window.innerHeight)||720;return{w:L,h:O}};a=()=>{if(!n)return;let{w:k,h:L}=f();n.update(h.camera,k,L)},Jp(()=>{h.refreshLocalizedSigns(),o(),n?.onLanguageChanged(),r(),a(),h.render(0)});let p=new Set,x=!1,g,m=k=>{if(document.querySelector("dialog[open]")||k.target?.closest?.("input,textarea,select,[contenteditable=true]"))return;let L=k.code,O=k.key.toLowerCase();l.screen==="playing"&&!((L==="Space"||L==="Tab")&&k.target?.closest?.("button, a, input"))&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"].includes(L)&&k.preventDefault(),i.unlock(),!k.repeat&&!$n()&&(L==="KeyE"||O==="e"?(x=!0,g=void 0):/^[1-9]$/.test(O)?(x=!0,g=Number(O)-1):L==="Tab"?l.cycleSelectedOrder():L==="KeyC"||O==="c"?n?.toggleMenu():L==="Escape"||L==="KeyP"?l.togglePause():L==="KeyM"&&i.toggleMute()),p.add(L)},y=k=>{p.delete(k.code)},b=document.getElementById("cafe-touch"),_=new Map,S=matchMedia("(any-pointer: coarse)"),w=b.querySelector("[data-cafe-interact]");o=()=>{let k=S.matches,L=l.screen==="playing"&&!$n();b.hidden=!k||!L,w.setAttribute("aria-label",K("touch.interact")),b.querySelectorAll("[data-cafe-key]").forEach((O,F)=>O.setAttribute("aria-label",(Rt()==="en"?["Up","Left","Down","Right"]:["\u4E0A","\u5DE6","\u4E0B","\u53F3"])[F])),L||_.clear(),qp(!k&&L,K("touch.interact"))},b.querySelectorAll("[data-cafe-key]").forEach(k=>{k.addEventListener("pointerdown",L=>{L.preventDefault(),k.setPointerCapture(L.pointerId),_.set(L.pointerId,k.dataset.cafeKey)});for(let L of["pointerup","pointercancel","lostpointercapture"])k.addEventListener(L,O=>_.delete(O.pointerId))}),w.addEventListener("click",()=>{i.unlock(),x=!0}),S.addEventListener?.("change",o),$p(()=>{let k=$n();i.setPlatformSilent(Xp()),document.getElementById("app")?.toggleAttribute("data-pg-blocked",k),k&&(p.clear(),_.clear(),x=!1,g=void 0),o()}),window.addEventListener("blur",()=>{p.clear(),_.clear()});let A=()=>{h.resize(),a()},v=k=>{k.preventDefault()};window.addEventListener("keydown",m),window.addEventListener("keyup",y),window.addEventListener("resize",A),h.mode==="webgl"&&c.addEventListener("webglcontextlost",v);let T=()=>{let k=u.stick.x,L=u.stick.y,O=new Set(_.values());(O.has("KeyW")||p.has("KeyW")||!d.local&&p.has("ArrowUp"))&&(L+=1),(O.has("KeyS")||p.has("KeyS")||!d.local&&p.has("ArrowDown"))&&(L-=1),(O.has("KeyA")||p.has("KeyA")||!d.local&&p.has("ArrowLeft"))&&(k-=1),(O.has("KeyD")||p.has("KeyD")||!d.local&&p.has("ArrowRight"))&&(k+=1);try{let N=!d.local&&navigator.getGamepads?navigator.getGamepads():[];for(let V of N)V&&(Math.abs(V.axes[0]??0)>.2&&(k+=V.axes[0]),Math.abs(V.axes[1]??0)>.2&&(L-=V.axes[1]),V.buttons[0]?.pressed&&(x=!0))}catch{}if(Math.abs(k)<.05&&Math.abs(L)<.05)return{x:0,z:0};let F=h.getCameraBasisXZ();return{x:F.right.x*k+F.forward.x*L,z:F.right.y*k+F.forward.y*L}};r=()=>{let k=l.getNearestInteractable(),L=l.player.heldItem,O=L?L.kind==="bag"?`bag_${L.recipe}`:L.kind==="dish"?L.recipe:`prep_${L.item}`:null,F={};for(let N of Pt){let V=l.stations[N];F[N]={status:V.status,progress:Number(V.progress.toFixed(2)),activeLabel:l.getStationActiveLabel(V)}}window.game={state:{screen:l.screen,language:Rt(),score:l.totalRevenue,lives:l.endless?l.marketLives:l.night,endless:l.endless,marketTier:l.marketTier,night:l.night,timer:Number(l.nightTimer.toFixed(2)),clearing:l.clearing,cash:l.cash,heldDish:O,heldItem:L?{...L}:null,totalOrders:l.totalOrders,nightOrders:l.nightStats.served,nightLost:l.nightStats.lost,upgrades:{...l.upgrades},activeCustomers:l.getActiveCustomerCount(),queuedArrivals:l.queuedArrivals,dirtyTables:l.getDirtyTableCount(),checkoutQueue:l.checkoutQueue.map(N=>({id:N.id,sourceKind:N.sourceKind,sourceLabel:N.sourceLabel,status:N.status,basePrice:N.basePrice,tip:N.tip,totalPay:N.totalPay,paid:N.paid,queueSlot:N.queueSlot})),takeawayOrders:l.takeawayCustomers.map(N=>({id:N.id,orderNumber:N.orderNumber,status:N.status,recipe:N.recipe})),groupOrder:l.groupTable.group?{status:l.groupTable.group.status,items:[...l.groupTable.group.items],delivered:[...l.groupTable.group.delivered]}:null,dineInOrders:l.tables.filter(N=>N.customer!==null).map(N=>({tableId:N.id,status:N.customer.status,recipe:N.customer.recipe})),stations:F,player:{x:Number(l.player.x.toFixed(2)),z:Number(l.player.z.toFixed(2)),yaw:Number(l.player.yaw.toFixed(2))},nearestTarget:k?k.id:null,nearestAction:k?k.actionChip:null,rendererMode:h.mode,walkableMetrics:l.getWalkableMetrics()},sim:N=>{let V=.016666666666666666,J=Math.max(1,Math.round(N/V));for(let ae=0;ae<J;ae++)l.step(V,{x:0,z:0}),Vu(l,V);r(),a()},pause:()=>l.pause(),resume:()=>l.resume(),moveTo:(N,V)=>{let J=l.resolveCollisions(N,V);l.player.x=J.x,l.player.z=J.z,r(),a()},interact:N=>{l.interact(N),r(),a()},toggleMenu:()=>{n?.toggleMenu()},setLanguage:N=>{ta(N,!0)}}},r(),o(),h.resize(),h.render(0),a(),Qp().catch(()=>{});let z=window.setTimeout(Tu,4500);h.loadAssets().catch(k=>{console.warn("Asset loading error:",k)}).finally(()=>{window.clearTimeout(z),Tu()});let C=new Vs,B=-1/0,H=k=>{if(k-B<1e3/u.prefs.fps-1){requestAnimationFrame(H);return}B=k,C.update(k);let L=Math.min(.05,C.getDelta());if($n()){requestAnimationFrame(H);return}if(x){x=!1;let F=g;g=void 0,d.interact(F)}let O=u.move(T(),L);d.step(L,O,()=>l.step(L,O)),Vu(l,L),h.render(L),a(),r(),requestAnimationFrame(H)};requestAnimationFrame(H)}var eg=()=>{Vp().then(Qv)};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",eg,{once:!0}):eg();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
