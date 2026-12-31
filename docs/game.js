var wf=0,lh=1,Tf=2;var ia=1,Af=2,er=3,Vi=0,sn=1,pe=2,gs=0,nr=1,ir=2,ch=3,hh=4,Rf=5;var xs=100,Cf=101,Pf=102,If=103,Lf=104,Nf=200,Df=201,Uf=202,Ff=203,uh=204,fh=205,Of=206,Bf=207,zf=208,kf=209,Hf=210,Gf=211,Vf=212,Wf=213,Xf=214,lo=0,co=1,ho=2,Ws=3,uo=4,fo=5,po=6,mo=7,dh=0,qf=1,Yf=2,ci=0,ph=1,mh=2,gh=3,xh=4,_h=5,vh=6,yh=7;var Mh=300,Ai=301,Wi=302,sa=303,ra=304,go=1e3,ii=1001,xo=1002,Ue=1003,Jo=1004;var bh=1005;var je=1006,Zf=1007;var _s=1008;var Pn=1009,Sh=1010,Eh=1011,sr=1012,Ko=1013,Zn=1014,In=1015,$n=1016,Qo=1017,jo=1018,vs=1020,wh=35902,Th=35899,Ah=1021,Rh=1022,Jn=1023,ri=1026,hi=1027,tl=1028,el=1029,Xi=1030,nl=1031;var il=1033,aa=33776,oa=33777,la=33778,ca=33779,sl=35840,rl=35841,al=35842,ol=35843,ll=36196,cl=37492,hl=37496,ul=37488,fl=37489,ha=37490,dl=37491,pl=37808,ml=37809,gl=37810,xl=37811,_l=37812,vl=37813,yl=37814,Ml=37815,bl=37816,Sl=37817,El=37818,wl=37819,Tl=37820,Al=37821,Rl=36492,Cl=36494,Pl=36495,Il=36283,Ll=36284,ua=36285,Nl=36286;var Rr=2300,_o=2301,ao=2302,Kc=2303,Qc=2400,jc=2401,th=2402;var $f=3200;var Ch=0,Jf=1,Ri="",An="srgb",us="srgb-linear",Cr="linear",Ee="srgb";var oo=7680;var fa=7682;var da=514;var Kf=519,Qf=512,jf=513,td=514,Ph=515,ed=516,nd=517,Ih=518,Lh=519,Nh=35044;var Dh="300 es",Fn=2e3,Pr=2001;function Lp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Np={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Np.Float16Array=Float16Array);function Dp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function id(){let s=Ir("canvas");return s.style.display="block",s}var zu={},Xs=null;function Lr(...s){let t="THREE."+s.shift();Xs?Xs("log",t,...s):console.log(t,...s)}function sd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function qt(...s){s=sd(s);let t="THREE."+s.shift();if(Xs)Xs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Yt(...s){s=sd(s);let t="THREE."+s.shift();if(Xs)Xs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function si(...s){let t=s.join(" ");t in zu||(zu[t]=!0,qt(...s))}function rd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ad={[lo]:lo,[ho]:po,[uo]:uo,[Ws]:fo,[co]:co,[po]:ho,[mo]:mo,[fo]:Ws},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ec=Math.PI/180,vo=180/Math.PI;function qi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[s&255]+cn[s>>8&255]+cn[s>>16&255]+cn[s>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function ue(s,t,e){return Math.max(t,Math.min(e,s))}function Up(s,t){return(s%t+t)%t}function wc(s,t,e){return(1-e)*s+e*t}function Dl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Ul(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function od(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function ld(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var kh=class kh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kh.prototype.isVector2=!0;var ut=kh,Mn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],f=r[a+0],h=r[a+1],p=r[a+2],g=r[a+3];if(d!==g||l!==f||c!==h||u!==p){let m=l*f+c*h+u*p+d*g;m<0&&(f=-f,h=-h,p=-p,g=-g,m=-m);let x=1-o;if(m<.9995){let v=Math.acos(m),E=Math.sin(v);x=Math.sin(x*v)/E,o=Math.sin(o*v)/E,l=l*x+f*o,c=c*x+h*o,u=u*x+p*o,d=d*x+g*o}else{l=l*x+f*o,c=c*x+h*o,u=u*x+p*o,d=d*x+g*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[a],f=r[a+1],h=r[a+2],p=r[a+3];return t[e]=o*p+u*d+l*h-c*f,t[e+1]=l*p+u*f+c*d-o*h,t[e+2]=c*p+u*h+o*f-l*d,t[e+3]=u*p-o*d-l*f-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(r/2),f=l(n/2),h=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=n+o+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-i)*h}else if(n>o&&n>d){let h=2*Math.sqrt(1+n-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(i+a)/h,this._z=(r+c)/h}else if(o>d){let h=2*Math.sqrt(1+o-n-d);this._w=(r-c)/h,this._x=(i+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-n-o);this._w=(a-i)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hh=class Hh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=i+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tc.copy(this).projectOnVector(t),this.sub(Tc)}reflect(t){return this.sub(Tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hh.prototype.isVector3=!0;var U=Hh,Tc=new U,ku=new Mn,Gh=class Gh{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],p=n[8],g=i[0],m=i[3],x=i[6],v=i[1],E=i[4],b=i[7],T=i[2],S=i[5],_=i[8];return r[0]=a*g+o*v+l*T,r[3]=a*m+o*E+l*S,r[6]=a*x+o*b+l*_,r[1]=c*g+u*v+d*T,r[4]=c*m+u*E+d*S,r[7]=c*x+u*b+d*_,r[2]=f*g+h*v+p*T,r[5]=f*m+h*E+p*S,r[8]=f*x+h*b+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,f=o*l-u*r,h=c*r-a*l,p=e*d+n*f+i*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=d*g,t[1]=(i*c-u*n)*g,t[2]=(o*n-i*a)*g,t[3]=f*g,t[4]=(u*e-i*l)*g,t[5]=(i*r-o*e)*g,t[6]=h*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ac.makeScale(t,e)),this}rotate(t){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ac.makeRotation(-t)),this}translate(t,e){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gh.prototype.isMatrix3=!0;var Qt=Gh,Ac=new Qt,Hu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fp(){let s={enabled:!0,workingColorSpace:us,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(i.r=Vs(i.r),i.g=Vs(i.g),i.b=Vs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ri?Cr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[us]:{primaries:t,whitePoint:n,transfer:Cr,toXYZ:Hu,fromXYZ:Gu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Hu,fromXYZ:Gu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),s}var he=Fp();function yi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Cs,yo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cs===void 0&&(Cs=Ir("canvas")),Cs.width=t.width,Cs.height=t.height;let i=Cs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Op=0,qs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Rc(i[a].image)):r.push(Rc(i[a]))}else r=Rc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?yo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Bp=0,Cc=new U,xn=class s extends ai{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ii,i=ii,r=je,a=_s,o=Jn,l=Pn,c=s.DEFAULT_ANISOTROPY,u=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=qi(),this.name="",this.source=new qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case go:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case go:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Mh;xn.DEFAULT_ANISOTROPY=1;var Vh=class Vh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,b=(h+1)/2,T=(x+1)/2,S=(u+f)/4,_=(d+g)/4,M=(p+m)/4;return E>b&&E>T?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=S/n,r=_/n):b>T?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=S/i,r=M/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=_/r,i=M/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-g)/v,this.z=(f-u)/v,this.w=Math.acos((c+h+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vh.prototype.isVector4=!0;var Ae=Vh,Mo=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new qs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Mo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Nr=class extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bo=class extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $o=class $o{constructor(t,e,n,i,r,a,o,l,c,u,d,f,h,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,u,d,f,h,p,g,m)}set(t,e,n,i,r,a,o,l,c,u,d,f,h,p,g,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=d,x[14]=f,x[3]=h,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $o().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),a=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,h=a*d,p=o*u,g=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=h+p*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=p+h*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,h=l*d,p=c*u,g=c*d;e[0]=f+g*o,e[4]=p*o-h,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=h*o-p,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,h=l*d,p=c*u,g=c*d;e[0]=f-g*o,e[4]=-a*d,e[8]=p+h*o,e[1]=h+p*o,e[5]=a*u,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,h=a*d,p=o*u,g=o*d;e[0]=l*u,e[4]=p*c-h,e[8]=f*c+g,e[1]=l*d,e[5]=g*c+f,e[9]=h*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,h=a*c,p=o*l,g=o*c;e[0]=l*u,e[4]=g-f*d,e[8]=p*d+h,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=h*d+p,e[10]=f-g*d}else if(t.order==="XZY"){let f=a*l,h=a*c,p=o*l,g=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+g,e[5]=a*u,e[9]=h*d-p,e[2]=p*d-h,e[6]=o*u,e[10]=g*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zp,t,kp)}lookAt(t,e,n){let i=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Di.crossVectors(n,wn),Di.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Di.crossVectors(n,wn)),Di.normalize(),Ra.crossVectors(wn,Di),i[0]=Di.x,i[4]=Ra.x,i[8]=wn.x,i[1]=Di.y,i[5]=Ra.y,i[9]=wn.y,i[2]=Di.z,i[6]=Ra.z,i[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],p=n[2],g=n[6],m=n[10],x=n[14],v=n[3],E=n[7],b=n[11],T=n[15],S=i[0],_=i[4],M=i[8],I=i[12],y=i[1],w=i[5],A=i[9],P=i[13],L=i[2],D=i[6],B=i[10],O=i[14],V=i[3],H=i[7],q=i[11],j=i[15];return r[0]=a*S+o*y+l*L+c*V,r[4]=a*_+o*w+l*D+c*H,r[8]=a*M+o*A+l*B+c*q,r[12]=a*I+o*P+l*O+c*j,r[1]=u*S+d*y+f*L+h*V,r[5]=u*_+d*w+f*D+h*H,r[9]=u*M+d*A+f*B+h*q,r[13]=u*I+d*P+f*O+h*j,r[2]=p*S+g*y+m*L+x*V,r[6]=p*_+g*w+m*D+x*H,r[10]=p*M+g*A+m*B+x*q,r[14]=p*I+g*P+m*O+x*j,r[3]=v*S+E*y+b*L+T*V,r[7]=v*_+E*w+b*D+T*H,r[11]=v*M+E*A+b*B+T*q,r[15]=v*I+E*P+b*O+T*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],h=t[14],p=t[3],g=t[7],m=t[11],x=t[15],v=l*h-c*f,E=o*h-c*d,b=o*f-l*d,T=a*h-c*u,S=a*f-l*u,_=a*d-o*u;return e*(g*v-m*E+x*b)-n*(p*v-m*T+x*S)+i*(p*E-g*T+x*_)-r*(p*b-g*S+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],h=t[11],p=t[12],g=t[13],m=t[14],x=t[15],v=e*o-n*a,E=e*l-i*a,b=e*c-r*a,T=n*l-i*o,S=n*c-r*o,_=i*c-r*l,M=u*g-d*p,I=u*m-f*p,y=u*x-h*p,w=d*m-f*g,A=d*x-h*g,P=f*x-h*m,L=v*P-E*A+b*w+T*y-S*I+_*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return t[0]=(o*P-l*A+c*w)*D,t[1]=(i*A-n*P-r*w)*D,t[2]=(g*_-m*S+x*T)*D,t[3]=(f*S-d*_-h*T)*D,t[4]=(l*y-a*P-c*I)*D,t[5]=(e*P-i*y+r*I)*D,t[6]=(m*b-p*_-x*E)*D,t[7]=(u*_-f*b+h*E)*D,t[8]=(a*A-o*y+c*M)*D,t[9]=(n*y-e*A-r*M)*D,t[10]=(p*S-g*b+x*v)*D,t[11]=(d*b-u*S-h*v)*D,t[12]=(o*I-a*w-l*M)*D,t[13]=(e*w-n*I+i*M)*D,t[14]=(g*E-p*T-m*v)*D,t[15]=(u*T-d*E+f*v)*D,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,f=r*c,h=r*u,p=r*d,g=a*u,m=a*d,x=o*d,v=l*c,E=l*u,b=l*d,T=n.x,S=n.y,_=n.z;return i[0]=(1-(g+x))*T,i[1]=(h+b)*T,i[2]=(p-E)*T,i[3]=0,i[4]=(h-b)*S,i[5]=(1-(f+x))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(p+E)*_,i[9]=(m-v)*_,i[10]=(1-(f+g))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ps.set(i[0],i[1],i[2]).length(),o=Ps.set(i[4],i[5],i[6]).length(),l=Ps.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Gn.copy(this);let c=1/a,u=1/o,d=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,e.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Fn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-i),f=(e+t)/(e-t),h=(n+i)/(n-i),p,g;if(l)p=r/(a-r),g=a*r/(a-r);else if(o===Fn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Pr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Fn,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),h=-(n+i)/(n-i),p,g;if(l)p=1/(a-r),g=a/(a-r);else if(o===Fn)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===Pr)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};$o.prototype.isMatrix4=!0;var Pt=$o,Ps=new U,Gn=new Pt,zp=new U(0,0,0),kp=new U(1,1,1),Di=new U,Ra=new U,wn=new U,Vu=new Pt,Wu=new Mn,On=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],f=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hp=0,Xu=new U,Is=new Mn,mi=new Pt,Ca=new U,_r=new U,Gp=new U,Vp=new Mn,qu=new U(1,0,0),Yu=new U(0,1,0),Zu=new U(0,0,1),$u={type:"added"},Wp={type:"removed"},Ls={type:"childadded",child:null},Pc={type:"childremoved",child:null},Ic=!0,Lc=!0,bn=class s extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new On,n=new Mn,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Qt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=Ic,this.matrixWorldAutoUpdate=Lc,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(qu,t)}rotateY(t){return this.rotateOnAxis(Yu,t)}rotateZ(t){return this.rotateOnAxis(Zu,t)}translateOnAxis(t,e){return Xu.copy(t).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qu,t)}translateY(t){return this.translateOnAxis(Yu,t)}translateZ(t){return this.translateOnAxis(Zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ca.copy(t):Ca.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(_r,Ca,this.up):mi.lookAt(Ca,_r,this.up),this.quaternion.setFromRotationMatrix(mi),i&&(mi.extractRotation(i.matrixWorld),Is.setFromRotationMatrix(mi),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($u),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wp),Pc.child=t,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($u),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,Gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),h=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lc=t}};bn.DEFAULT_UP=new U(0,1,0);var Ye=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},as={h:0,s:0,l:0};function Nc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=he.workingColorSpace){if(t=Up(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Nc(a,r,t+1/3),this.g=Nc(a,r,t),this.b=Nc(a,r,t-1/3)}return he.colorSpaceToWorking(this,i),this}setStyle(t,e=An){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let n=cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return he.workingToColorSpace(hn.copy(this),t),Math.round(ue(hn.r*255,0,255))*65536+Math.round(ue(hn.g*255,0,255))*256+Math.round(ue(hn.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(hn.copy(this),e);let n=hn.r,i=hn.g,r=hn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=An){he.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,i=hn.b;return t!==An?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(as),Vn.s===0&&(Vn.h=as.h),as.s===0&&(as.h=Vn.h);let n=wc(Vn.h,as.h,e),i=wc(Vn.s,as.s,e),r=wc(Vn.l,as.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Zt;Zt.NAMES=cd;var Mi=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new U,gi=new U,Dc=new U,xi=new U,Ns=new U,Ds=new U,Ju=new U,Uc=new U,Fc=new U,Oc=new U,Bc=new Ae,zc=new Ae,kc=new Ae,Ur=class s{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Wn.subVectors(t,e),i.cross(Wn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Wn.subVectors(i,e),gi.subVectors(n,e),Dc.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(gi),l=Wn.dot(Dc),c=gi.dot(gi),u=gi.dot(Dc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,h=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-h-p,p,h)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Bc.setScalar(0),zc.setScalar(0),kc.setScalar(0),Bc.fromBufferAttribute(t,e),zc.fromBufferAttribute(t,n),kc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Bc,r.x),a.addScaledVector(zc,r.y),a.addScaledVector(kc,r.z),a}static isFrontFacing(t,e,n,i){return Wn.subVectors(n,e),gi.subVectors(t,e),Wn.cross(gi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Wn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ns.subVectors(i,n),Ds.subVectors(r,n),Uc.subVectors(t,n);let l=Ns.dot(Uc),c=Ds.dot(Uc);if(l<=0&&c<=0)return e.copy(n);Fc.subVectors(t,i);let u=Ns.dot(Fc),d=Ds.dot(Fc);if(u>=0&&d<=u)return e.copy(i);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Ns,a);Oc.subVectors(t,r);let h=Ns.dot(Oc),p=Ds.dot(Oc);if(p>=0&&h<=p)return e.copy(r);let g=h*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ds,o);let m=u*p-h*d;if(m<=0&&d-u>=0&&h-p>=0)return Ju.subVectors(r,i),o=(d-u)/(d-u+(h-p)),e.copy(i).addScaledVector(Ju,o);let x=1/(m+g+f);return a=g*x,o=f*x,e.copy(n).addScaledVector(Ns,a).addScaledVector(Ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(t.matrixWorld),this.union(Pa)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(vr),Ia.subVectors(this.max,vr),Us.subVectors(t.a,vr),Fs.subVectors(t.b,vr),Os.subVectors(t.c,vr),!Hc(qp,Us,Fs,Os,Ia)))return!1;Ui.subVectors(Fs,Us),Fi.subVectors(Os,Fs),os.subVectors(Us,Os);let e=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-os.z,os.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,os.z,0,-os.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-os.y,os.x,0];return Hc(e,Us,Fs,Os,Ia)?(La.crossVectors(Ui,Fi),e=[La.x,La.y,La.z],Hc(e,Us,Fs,Os,Ia)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new U,new U,new U,new U,new U,new U,new U,new U],Xn=new U,Pa=new Bn,Us=new U,Fs=new U,Os=new U,Ui=new U,Fi=new U,os=new U,vr=new U,Ia=new U,La=new U,ls=new U,qp=[1,0,0,0,1,0,0,0,1];function Hc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ls.fromArray(s,r);let o=i.x*Math.abs(ls.x)+i.y*Math.abs(ls.y)+i.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),u=n.dot(ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var He=new U,Na=new ut,Yp=0,we=class extends ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nh,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?Ul(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Na.fromBufferAttribute(this,e),Na.applyMatrix3(t),this.setXY(e,Na.x,Na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):od(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ld(t,this.array)}};var Fr=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Or=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zp=new Bn,yr=new U,Gc=new U,_n=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(yr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(Gc)),this.expandByPoint(yr.copy(t.center).sub(Gc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$p=0,Un=new Pt,Vc=new bn,Bs=new U,Tn=new Bn,Mr=new Bn,ei=new U,Da=new U,Ua=new U,de=class s extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lp(t)?Or:Fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Vc.lookAt(t),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Da.addVectors(this.boundingBox.min,Tn.min),Ua.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Da),this.boundingBox.expandByPoint(Ua)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Da.addVectors(Tn.min,Mr.min),Ua.addVectors(Tn.max,Mr.max),Tn.expandByPoint(Da),Tn.expandByPoint(Ua)):(Tn.expandByPoint(Mr.min),Tn.expandByPoint(Mr.max))}Tn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ei.fromBufferAttribute(o,c),l&&(Bs.fromBufferAttribute(t,c),ei.add(Bs)),i=Math.max(i,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new U,l[I]=new U;let u=new U,d=new U,f=new U,h=new ut,p=new ut,g=new ut,m=new U,x=new U;function v(I,y,w){c[I]=c[y]=c[w]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,y),f.fromBufferAttribute(n,w),h.fromBufferAttribute(r,I),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,w),d.sub(u),f.sub(u),p.sub(h),g.sub(h);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(A),x.copy(f).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(A),o[I].add(m),o[y].add(m),o[w].add(m),l[I].add(x),l[y].add(x),l[w].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,y=E.length;I<y;++I){let w=E[I],A=w.start,P=w.count;for(let L=A,D=Math.min(t.count,A+P);L<D;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new U,T=new U,S=new U,_=new U;function M(I){S.fromBufferAttribute(i,I),_.copy(S);let y=o[I];b.copy(y),b.sub(S.multiplyScalar(S.dot(y))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),T.crossVectors(_,y);let A=T.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,A)}for(let I=0,y=n.count;I<y;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,d=new U;if(t)for(let f=0,h=t.count;f<h;f+=3){let p=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=e.count;f<h;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),h=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?h=l[g]*o.data.stride+o.offset:h=l[g]*u;for(let x=0;x<u;x++)f[p++]=c[h++]}return new we(f,u,d)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=t(f,n);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nh,this.updateRanges=[],this.version=0,this.uuid=qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ku(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ku(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ku(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=qi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var mn=new U,bi=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Ul(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Lr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Lr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):od(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ld(t,this.data.array)}},Wc=new U,Jp=new U,Kp=new Qt,qn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Wc.subVectors(n,e).cross(Jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Wc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kp.getNormalMatrix(t),i=this.coplanarPoint(Wc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qp=0,Si=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=nr,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=fh,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var vi=new U,Xc=new U,Fa=new U,Oa=new U,Zs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Xc.copy(t).add(e).multiplyScalar(.5),Fa.copy(e).sub(t).normalize(),Oa.copy(this.origin).sub(Xc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fa),o=Oa.dot(this.direction),l=-Oa.dot(Fa),c=Oa.lengthSq(),u=Math.abs(1-a*a),d,f,h,p;if(u>0)if(d=a*l-o,f=a*o-l,p=r*u,d>=0)if(f>=-p)if(f<=p){let g=1/u;d*=g,f*=g,h=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),h=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Xc).addScaledVector(Fa,f),h}intersectSphere(t,e){if(t.radius<0)return null;vi.subVectors(t.center,this.origin);let n=vi.dot(this.direction),i=vi.dot(vi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,f=t.y-a.y,h=t.z-a.z,p=e.x-a.x,g=e.y-a.y,m=e.z-a.z,x=n.x-a.x,v=n.y-a.y,E=n.z-a.z,b=Math.abs(l),T=Math.abs(c),S=Math.abs(u),_,M,I,y,w,A,P,L,D,B,O,V;if(b>=T&&b>=S?(I=l,A=d,D=p,V=x,l>=0?(_=c,M=u,y=f,w=h,P=g,L=m,B=v,O=E):(_=u,M=c,y=h,w=f,P=m,L=g,B=E,O=v)):T>=S?(I=c,A=f,D=g,V=v,c>=0?(_=u,M=l,y=h,w=d,P=m,L=p,B=E,O=x):(_=l,M=u,y=d,w=h,P=p,L=m,B=x,O=E)):(I=u,A=h,D=m,V=E,u>=0?(_=l,M=c,y=d,w=f,P=p,L=g,B=x,O=v):(_=c,M=l,y=f,w=d,P=g,L=p,B=v,O=x)),I===0)return null;let H=_/I,q=M/I,j=1/I,et=y-H*A,St=w-q*A,G=P-H*D,tt=L-q*D,at=B-H*V,_t=O-q*V,rt=at*tt-_t*G,Dt=et*_t-St*at,re=G*St-tt*et;if(i){if(rt<0||Dt<0||re<0)return null}else if((rt<0||Dt<0||re<0)&&(rt>0||Dt>0||re>0))return null;let Ct=rt+Dt+re;if(Ct===0)return null;let Xt=j*(rt*A+Dt*D+re*V);return(Ct>0?Xt<0:Xt>0)?null:this.at(Xt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qu=new Pt,cs=new Zs,Ba=new _n,ju=new U,za=new U,ka=new U,Ha=new U,tf=new U,ef=new U,nf=new U,Ga=new ut,Va=new ut,Wa=new ut,qc=new Ae,Xa=new Ae,sf=new U,qa=new U,jt=class extends bn{constructor(t=new de,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Xa.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(qc.fromBufferAttribute(a[c],e),o?Xa.addScaledVector(qc,d):Xa.addScaledVector(qc.sub(n),d))}n.add(Xa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(Ba.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Ba,ju)===null||cs.origin.distanceToSquared(ju)>(t.far-t.near)**2))&&(Qu.copy(r).invert(),cs.copy(t.ray).applyMatrix4(Qu),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let m=f[p],x=a[m.materialIndex],v=Math.max(m.start,h.start),E=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let b=v,T=E;b<T;b+=3){let S=o.getX(b),_=o.getX(b+1),M=o.getX(b+2);i=Ya(this,x,t,n,c,u,d,S,_,M),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,h.start),g=Math.min(o.count,h.start+h.count);for(let m=p,x=g;m<x;m+=3){let v=o.getX(m),E=o.getX(m+1),b=o.getX(m+2);i=Ya(this,a,t,n,c,u,d,v,E,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let m=f[p],x=a[m.materialIndex],v=Math.max(m.start,h.start),E=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let b=v,T=E;b<T;b+=3){let S=b,_=b+1,M=b+2;i=Ya(this,x,t,n,c,u,d,S,_,M),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let m=p,x=g;m<x;m+=3){let v=m,E=m+1,b=m+2;i=Ya(this,a,t,n,c,u,d,v,E,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function jp(s,t,e,n,i,r,a,o){let l;if(t.side===sn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Vi,o),l===null)return null;qa.copy(o),qa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(qa);return c<e.near||c>e.far?null:{distance:c,point:qa.clone(),object:s}}function Ya(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,za),s.getVertexAttribute("position",l,ka),s.getVertexAttribute("position",c,Ha);let u=jp(s,t,e,n,za,ka,Ha,sf);if(u){let d=new U;Ur.getBarycoord(sf,za,ka,Ha,d),i&&(s.getVertexAttribute("uv",o,Ga),s.getVertexAttribute("uv",l,Va),s.getVertexAttribute("uv",c,Wa),u.uv=new ut().addScaledVector(Ga,d.x).addScaledVector(Va,d.y).addScaledVector(Wa,d.z)),r&&(s.getVertexAttribute("uv1",o,Ga),s.getVertexAttribute("uv1",l,Va),s.getVertexAttribute("uv1",c,Wa),u.uv1=new ut().addScaledVector(Ga,d.x).addScaledVector(Va,d.y).addScaledVector(Wa,d.z)),a&&(s.getVertexAttribute("normal",o,tf),s.getVertexAttribute("normal",l,ef),s.getVertexAttribute("normal",c,nf),u.normal=new U().addScaledVector(tf,d.x).addScaledVector(ef,d.y).addScaledVector(nf,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};Ur.getNormal(za,ka,Ha,f.normal),u.face=f,u.barycoord=d}return u}var Br=class extends xn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ue,u=Ue,d,f){super(null,a,o,l,c,u,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zr=class extends we{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zs=new Pt,rf=new Pt,Za=[],af=new Bn,tm=new Pt,br=new jt,Sr=new _n,Ge=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,tm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),af.copy(t.boundingBox).applyMatrix4(zs),this.boundingBox.union(af)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),Sr.copy(t.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),t.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,zs),rf.multiplyMatrices(n,zs),br.matrixWorld=rf,br.raycast(t,Za);for(let a=0,o=Za.length;a<o;a++){let l=Za[a];l.instanceId=r,l.object=this,e.push(l)}Za.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Br(new Float32Array(i*this.count),i,this.count,tl,In));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hs=new _n,em=new ut(.5,.5),$a=new U,ds=class{constructor(t=new qn,e=new qn,n=new qn,i=new qn,r=new qn,a=new qn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],h=r[7],p=r[8],g=r[9],m=r[10],x=r[11],v=r[12],E=r[13],b=r[14],T=r[15];if(i[0].setComponents(c-a,h-u,x-p,T-v).normalize(),i[1].setComponents(c+a,h+u,x+p,T+v).normalize(),i[2].setComponents(c+o,h+d,x+g,T+E).normalize(),i[3].setComponents(c-o,h-d,x-g,T-E).normalize(),n)i[4].setComponents(l,f,m,b).normalize(),i[5].setComponents(c-l,h-f,x-m,T-b).normalize();else if(i[4].setComponents(c-l,h-f,x-m,T-b).normalize(),e===Fn)i[5].setComponents(c+l,h+f,x+m,T+b).normalize();else if(e===Pr)i[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=em.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if($a.x=i.normal.x>0?t.max.x:t.min.x,$a.y=i.normal.y>0?t.max.y:t.min.y,$a.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint($a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},of=new Pt,So=class s{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];of.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ds),n[i].setFromProjectionMatrix(of,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ds),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var $s=class extends Si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Eo=new U,wo=new U,lf=new Pt,Er=new Zs,Ja=new _n,Yc=new U,cf=new U,To=class extends bn{constructor(t=new de,e=new $s){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Eo.fromBufferAttribute(e,i-1),wo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Eo.distanceTo(wo);t.setAttribute("lineDistance",new Kt(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(i),Ja.radius+=r,t.ray.intersectsSphere(Ja)===!1)return;lf.copy(i).invert(),Er.copy(t.ray).applyMatrix4(lf);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let h=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=h,m=p-1;g<m;g+=c){let x=u.getX(g),v=u.getX(g+1),E=Ka(this,t,Er,l,x,v,g);E&&e.push(E)}if(this.isLineLoop){let g=u.getX(p-1),m=u.getX(h),x=Ka(this,t,Er,l,g,m,p-1);x&&e.push(x)}}else{let h=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=h,m=p-1;g<m;g+=c){let x=Ka(this,t,Er,l,g,g+1,g);x&&e.push(x)}if(this.isLineLoop){let g=Ka(this,t,Er,l,p-1,h,p-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ka(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Eo.fromBufferAttribute(o,i),wo.fromBufferAttribute(o,r),e.distanceSqToSegment(Eo,wo,Yc,cf)>n)return;Yc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Yc);if(!(c<t.near||c>t.far))return{distance:c,point:cf.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var hf=new U,uf=new U,kr=class extends To{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)hf.fromBufferAttribute(e,i),uf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+hf.distanceTo(uf);t.setAttribute("lineDistance",new Kt(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ao=class extends Si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ff=new Pt,eh=new Zs,Qa=new _n,ja=new U,Hr=class extends bn{constructor(t=new de,e=new Ao){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(i),Qa.radius+=r,t.ray.intersectsSphere(Qa)===!1)return;ff.copy(i).invert(),eh.copy(t.ray).applyMatrix4(ff);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let p=f,g=h;p<g;p++){let m=c.getX(p);ja.fromBufferAttribute(d,m),df(ja,m,l,i,t,e,this)}}else{let f=Math.max(0,a.start),h=Math.min(d.count,a.start+a.count);for(let p=f,g=h;p<g;p++)ja.fromBufferAttribute(d,p),df(ja,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function df(s,t,e,n,i,r,a){let o=eh.distanceSqToPoint(s);if(o<e){let l=new U;eh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Gr=class extends xn{constructor(t=[],e=Ai,n,i,r,a,o,l,c,u){super(t,e,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yn=class extends xn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends xn{constructor(t,e,n=Zn,i,r,a,o=Ue,l=Ue,c,u=ri,d=1){if(u!==ri&&u!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vr=class extends Ei{constructor(t,e=Zn,n=Ai,i,r,a=Ue,o=Ue,l,c=ri){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wr=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},oi=class s extends de{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(d,2));function p(g,m,x,v,E,b,T,S,_,M,I){let y=b/_,w=T/M,A=b/2,P=T/2,L=S/2,D=_+1,B=M+1,O=0,V=0,H=new U;for(let q=0;q<B;q++){let j=q*w-P;for(let et=0;et<D;et++){let St=et*y-A;H[g]=St*v,H[m]=j*E,H[x]=L,c.push(H.x,H.y,H.z),H[g]=0,H[m]=0,H[x]=S>0?1:-1,u.push(H.x,H.y,H.z),d.push(et/_),d.push(1-q/M),O+=1}}for(let q=0;q<M;q++)for(let j=0;j<_;j++){let et=f+j+D*q,St=f+j+D*(q+1),G=f+(j+1)+D*(q+1),tt=f+(j+1)+D*q;l.push(et,St,tt),l.push(St,G,tt),V+=6}o.addGroup(h,V,I),h+=V,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ps=class s extends de{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,u=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let h=n+d/e*i;c.x=t*Math.cos(h),c.y=t*Math.sin(h),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wi=class s extends de{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],f=[],h=[],p=0,g=[],m=n/2,x=0;v(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(h,2));function v(){let b=new U,T=new U,S=0,_=(e-t)/n;for(let M=0;M<=r;M++){let I=[],y=M/r,w=y*(e-t)+t;for(let A=0;A<=i;A++){let P=A/i,L=P*l+o,D=Math.sin(L),B=Math.cos(L);T.x=w*D,T.y=-y*n+m,T.z=w*B,d.push(T.x,T.y,T.z),b.set(D,_,B).normalize(),f.push(b.x,b.y,b.z),h.push(P,1-y),I.push(p++)}g.push(I)}for(let M=0;M<i;M++)for(let I=0;I<r;I++){let y=g[I][M],w=g[I+1][M],A=g[I+1][M+1],P=g[I][M+1];(t>0||I!==0)&&(u.push(y,w,P),S+=3),(e>0||I!==r-1)&&(u.push(w,A,P),S+=3)}c.addGroup(x,S,0),x+=S}function E(b){let T=p,S=new ut,_=new U,M=0,I=b===!0?t:e,y=b===!0?1:-1;for(let A=1;A<=i;A++)d.push(0,m*y,0),f.push(0,y,0),h.push(.5,.5),p++;let w=p;for(let A=0;A<=i;A++){let L=A/i*l+o,D=Math.cos(L),B=Math.sin(L);_.x=I*B,_.y=m*y,_.z=I*D,d.push(_.x,_.y,_.z),f.push(0,y,0),S.x=D*.5+.5,S.y=B*.5*y+.5,h.push(S.x,S.y),p++}for(let A=0;A<i;A++){let P=T+A,L=w+A;b===!0?u.push(L,L+1,P):u.push(L+1,L,P),M+=3}c.addGroup(x,M,b===!0?1:2),x+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ti=class s extends wi{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ro=class s extends de{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),u(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new U,b=new U,T=new U;for(let S=0;S<e.length;S+=3)h(e[S+0],E),h(e[S+1],b),h(e[S+2],T),l(E,b,T,v)}function l(v,E,b,T){let S=T+1,_=[];for(let M=0;M<=S;M++){_[M]=[];let I=v.clone().lerp(b,M/S),y=E.clone().lerp(b,M/S),w=S-M;for(let A=0;A<=w;A++)A===0&&M===S?_[M][A]=I:_[M][A]=I.clone().lerp(y,A/w)}for(let M=0;M<S;M++)for(let I=0;I<2*(S-M)-1;I++){let y=Math.floor(I/2);I%2===0?(f(_[M][y+1]),f(_[M+1][y]),f(_[M][y])):(f(_[M][y+1]),f(_[M+1][y+1]),f(_[M+1][y]))}}function c(v){let E=new U;for(let b=0;b<r.length;b+=3)E.x=r[b+0],E.y=r[b+1],E.z=r[b+2],E.normalize().multiplyScalar(v),r[b+0]=E.x,r[b+1]=E.y,r[b+2]=E.z}function u(){let v=new U;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let b=m(v)/2/Math.PI+.5,T=x(v)/Math.PI+.5;a.push(b,1-T)}p(),d()}function d(){for(let v=0;v<a.length;v+=6){let E=a[v+0],b=a[v+2],T=a[v+4],S=Math.max(E,b,T),_=Math.min(E,b,T);S>.9&&_<.1&&(E<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function h(v,E){let b=v*3;E.x=t[b+0],E.y=t[b+1],E.z=t[b+2]}function p(){let v=new U,E=new U,b=new U,T=new U,S=new ut,_=new ut,M=new ut;for(let I=0,y=0;I<r.length;I+=9,y+=6){v.set(r[I+0],r[I+1],r[I+2]),E.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),S.set(a[y+0],a[y+1]),_.set(a[y+2],a[y+3]),M.set(a[y+4],a[y+5]),T.copy(v).add(E).add(b).divideScalar(3);let w=m(T);g(S,y+0,v,w),g(_,y+2,E,w),g(M,y+4,b,w)}}function g(v,E,b,T){T<0&&v.x===1&&(a[E]=v.x-1),b.x===0&&b.z===0&&(a[E]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],f=n[i+1]-u,h=(a-u)/f;return(i+h)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ut:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,i=[],r=[],a=[],o=new U,l=new Pt;for(let h=0;h<=t;h++){let p=h/t;i[h]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(i[h-1],i[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ue(i[h-1].dot(i[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,p))}a[h].crossVectors(i[h],r[h])}if(e===!0){let h=Math.acos(ue(r[0].dot(r[t]),-1,1));h/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(h=-h);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],h*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Js=class extends Rn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Co=class extends Js{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Uh(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,h*=u,i(a,o,f,h)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var pf=new U,mf=new U,Zc=new Uh,$c=new Uh,Jc=new Uh,Po=class extends Rn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(mf.subVectors(i[0],i[1]).add(i[0]),c=mf);let d=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(pf.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=pf),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Zc.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,p,g,m),$c.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,p,g,m),Jc.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,p,g,m)}else this.curveType==="catmullrom"&&(Zc.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),$c.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Jc.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(Zc.calc(l),$c.calc(l),Jc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gf(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function nm(s,t){let e=1-s;return e*e*t}function im(s,t){return 2*(1-s)*s*t}function sm(s,t){return s*s*t}function Tr(s,t,e,n){return nm(s,t)+im(s,e)+sm(s,n)}function rm(s,t){let e=1-s;return e*e*e*t}function am(s,t){let e=1-s;return 3*e*e*s*t}function om(s,t){return 3*(1-s)*s*s*t}function lm(s,t){return s*s*s*t}function Ar(s,t,e,n,i){return rm(s,t)+am(s,e)+om(s,n)+lm(s,i)}var Xr=class extends Rn{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ar(t,i.x,r.x,a.x,o.x),Ar(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Io=class extends Rn{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ar(t,i.x,r.x,a.x,o.x),Ar(t,i.y,r.y,a.y,o.y),Ar(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qr=class extends Rn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends Rn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends Rn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Tr(t,i.x,r.x,a.x),Tr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends Rn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Tr(t,i.x,r.x,a.x),Tr(t,i.y,r.y,a.y),Tr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(gf(o,l.x,c.x,u.x,d.x),gf(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ut().fromArray(i))}return this}},nh=Object.freeze({__proto__:null,ArcCurve:Co,CatmullRomCurve3:Po,CubicBezierCurve:Xr,CubicBezierCurve3:Io,EllipseCurve:Js,LineCurve:qr,LineCurve3:Lo,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:No,SplineCurve:Zr}),Do=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new nh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Bi=class extends Do{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qr(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Yr(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Xr(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Zr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Js(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},li=class extends Bi{constructor(t){super(t),this.uuid=qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Bi().fromJSON(i))}return this}};function cm(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=hd(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=pm(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let u=o,d=l;for(let f=e;f<i;f+=e){let h=s[f],p=s[f+1];h<o&&(o=h),p<l&&(l=p),h>u&&(u=h),p>d&&(d=p)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return $r(r,a,e,o,l,c,0),a}function hd(s,t,e,n,i){let r;if(i===wm(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=xf(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=xf(a/n|0,s[a],s[a+1],r);return r&&Ks(r,r.next)&&(Kr(r),r=r.next),r}function ms(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ks(e,e.next)||De(e.prev,e,e.next)===0)){if(Kr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $r(s,t,e,n,i,r,a){if(!s)return;!a&&r&&vm(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?um(s,n,i,r):hm(s)){t.push(l.i,s.i,c.i),Kr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=fm(ms(s),t),$r(s,t,e,n,i,r,2)):a===2&&dm(s,t,e,n,i,r):$r(ms(s),t,e,n,i,r,1);break}}}function hm(s){let t=s.prev,e=s,n=s.next;if(De(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(i,r,a),d=Math.min(o,l,c),f=Math.max(i,r,a),h=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=h&&wr(i,o,r,l,a,c,p.x,p.y)&&De(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function um(s,t,e,n){let i=s.prev,r=s,a=s.next;if(De(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,d=r.y,f=a.y,h=Math.min(o,l,c),p=Math.min(u,d,f),g=Math.max(o,l,c),m=Math.max(u,d,f),x=ih(h,p,t,e,n),v=ih(g,m,t,e,n),E=s.prevZ,b=s.nextZ;for(;E&&E.z>=x&&b&&b.z<=v;){if(E.x>=h&&E.x<=g&&E.y>=p&&E.y<=m&&E!==i&&E!==a&&wr(o,u,l,d,c,f,E.x,E.y)&&De(E.prev,E,E.next)>=0||(E=E.prevZ,b.x>=h&&b.x<=g&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&wr(o,u,l,d,c,f,b.x,b.y)&&De(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;E&&E.z>=x;){if(E.x>=h&&E.x<=g&&E.y>=p&&E.y<=m&&E!==i&&E!==a&&wr(o,u,l,d,c,f,E.x,E.y)&&De(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;b&&b.z<=v;){if(b.x>=h&&b.x<=g&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&wr(o,u,l,d,c,f,b.x,b.y)&&De(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function fm(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Ks(n,i)&&fd(n,e,e.next,i)&&Jr(n,i)&&Jr(i,n)&&(t.push(n.i,e.i,i.i),Kr(e),Kr(e.next),e=s=i),e=e.next}while(e!==s);return ms(e)}function dm(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&bm(a,o)){let l=dd(a,o);a=ms(a,a.next),l=ms(l,l.next),$r(a,t,e,n,i,r,0),$r(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function pm(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=hd(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Mm(c))}i.sort(mm);for(let r=0;r<i.length;r++)e=gm(i[r],e);return e}function mm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function gm(s,t){let e=xm(s,t);if(!e)return t;let n=dd(e,s);return ms(n,n.next),ms(e,e.next)}function xm(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Ks(s,e))return e;do{if(Ks(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ud(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Jr(e,s)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&_m(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function _m(s,t){return De(s.prev,s,t.prev)<0&&De(t.next,s,s.next)<0}function vm(s,t,e,n){let i=s;do i.z===0&&(i.z=ih(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,ym(i)}function ym(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function ih(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Mm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ud(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function wr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&ud(s,t,e,n,i,r,a,o)}function bm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Sm(s,t)&&(Jr(s,t)&&Jr(t,s)&&Em(s,t)&&(De(s.prev,s,t.prev)||De(s,t.prev,t))||Ks(s,t)&&De(s.prev,s,s.next)>0&&De(t.prev,t,t.next)>0)}function De(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ks(s,t){return s.x===t.x&&s.y===t.y}function fd(s,t,e,n){let i=eo(De(s,t,e)),r=eo(De(s,t,n)),a=eo(De(e,n,s)),o=eo(De(e,n,t));return!!(i!==r&&a!==o||i===0&&to(s,e,t)||r===0&&to(s,n,t)||a===0&&to(e,s,n)||o===0&&to(e,t,n))}function to(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function eo(s){return s>0?1:s<0?-1:0}function Sm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&fd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Jr(s,t){return De(s.prev,s,s.next)<0?De(s,t,s.next)>=0&&De(s,s.prev,t)>=0:De(s,t,s.prev)<0||De(s,s.next,t)<0}function Em(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function dd(s,t){let e=sh(s.i,s.x,s.y),n=sh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xf(s,t,e,n){let i=sh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Kr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function sh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wm(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var rh=class{static triangulate(t,e,n=2){return cm(t,e,n)}},gn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];_f(t),vf(n,t);let a=t.length;e.forEach(_f);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,vf(n,e[l]);let o=rh.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _f(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function vf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Qs=class s extends de{constructor(t=new li([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Kt(i,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:h-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Tm,E,b=!1,T,S,_,M;if(x){E=x.getSpacedPoints(u),b=!0,f=!1;let K=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(u,K),S=new U,_=new U,M=new U}f||(m=0,h=0,p=0,g=0);let I=o.extractPoints(c),y=I.shape,w=I.holes;!gn.isClockWise(y)&&(y=y.reverse());for(let K=0,ft=w.length;K<ft;K++){let it=w[K];gn.isClockWise(it)&&(w[K]=it.reverse())}function P(K){let it=10000000000000001e-36,At=K[0];for(let pt=1;pt<=K.length;pt++){let Gt=pt%K.length,Ut=K[Gt],ee=Ut.x-At.x,le=Ut.y-At.y,ge=ee*ee+le*le,z=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(At.x),Math.abs(At.y)),Ne=it*z*z;if(ge<=Ne){K.splice(Gt,1),pt--;continue}At=Ut}}P(y),w.forEach(P);let L=w.length,D=y;for(let K=0;K<L;K++){let ft=w[K];y=y.concat(ft)}function B(K,ft,it){return ft||Yt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ft,it)}let O=y.length;function V(K,ft,it){let At,pt,Gt,Ut=K.x-ft.x,ee=K.y-ft.y,le=it.x-K.x,ge=it.y-K.y,z=Ut*Ut+ee*ee,Ne=Ut*ge-ee*le;if(Math.abs(Ne)>Number.EPSILON){let ne=Math.sqrt(z),Se=Math.sqrt(le*le+ge*ge),mt=ft.x-ee/ne,Ot=ft.y+Ut/ne,Bt=it.x-ge/Se,Vt=it.y+le/Se,N=((Bt-mt)*ge-(Vt-Ot)*le)/(Ut*ge-ee*le);At=mt+Ut*N-K.x,pt=Ot+ee*N-K.y;let R=At*At+pt*pt;if(R<=2)return new ut(At,pt);Gt=Math.sqrt(R/2)}else{let ne=!1;Ut>Number.EPSILON?le>Number.EPSILON&&(ne=!0):Ut<-Number.EPSILON?le<-Number.EPSILON&&(ne=!0):Math.sign(ee)===Math.sign(ge)&&(ne=!0),ne?(At=-ee,pt=Ut,Gt=Math.sqrt(z)):(At=Ut,pt=ee,Gt=Math.sqrt(z/2))}return new ut(At/Gt,pt/Gt)}let H=[];for(let K=0,ft=D.length,it=ft-1,At=K+1;K<ft;K++,it++,At++)it===ft&&(it=0),At===ft&&(At=0),H[K]=V(D[K],D[it],D[At]);let q=[],j,et=H.concat();for(let K=0,ft=L;K<ft;K++){let it=w[K];j=[];for(let At=0,pt=it.length,Gt=pt-1,Ut=At+1;At<pt;At++,Gt++,Ut++)Gt===pt&&(Gt=0),Ut===pt&&(Ut=0),j[At]=V(it[At],it[Gt],it[Ut]);q.push(j),et=et.concat(j)}let St;if(m===0)St=gn.triangulateShape(D,w);else{let K=[],ft=[];for(let it=0;it<m;it++){let At=it/m,pt=h*Math.cos(At*Math.PI/2),Gt=p*Math.sin(At*Math.PI/2)+g;for(let Ut=0,ee=D.length;Ut<ee;Ut++){let le=B(D[Ut],H[Ut],Gt);Dt(le.x,le.y,-pt),At===0&&K.push(le)}for(let Ut=0,ee=L;Ut<ee;Ut++){let le=w[Ut];j=q[Ut];let ge=[];for(let z=0,Ne=le.length;z<Ne;z++){let ne=B(le[z],j[z],Gt);Dt(ne.x,ne.y,-pt),At===0&&ge.push(ne)}At===0&&ft.push(ge)}}St=gn.triangulateShape(K,ft)}let G=St.length,tt=p+g;for(let K=0;K<O;K++){let ft=f?B(y[K],et[K],tt):y[K];b?(_.copy(T.normals[0]).multiplyScalar(ft.x),S.copy(T.binormals[0]).multiplyScalar(ft.y),M.copy(E[0]).add(_).add(S),Dt(M.x,M.y,M.z)):Dt(ft.x,ft.y,0)}for(let K=1;K<=u;K++)for(let ft=0;ft<O;ft++){let it=f?B(y[ft],et[ft],tt):y[ft];b?(_.copy(T.normals[K]).multiplyScalar(it.x),S.copy(T.binormals[K]).multiplyScalar(it.y),M.copy(E[K]).add(_).add(S),Dt(M.x,M.y,M.z)):Dt(it.x,it.y,d/u*K)}for(let K=m-1;K>=0;K--){let ft=K/m,it=h*Math.cos(ft*Math.PI/2),At=p*Math.sin(ft*Math.PI/2)+g;for(let pt=0,Gt=D.length;pt<Gt;pt++){let Ut=B(D[pt],H[pt],At);Dt(Ut.x,Ut.y,d+it)}for(let pt=0,Gt=w.length;pt<Gt;pt++){let Ut=w[pt];j=q[pt];for(let ee=0,le=Ut.length;ee<le;ee++){let ge=B(Ut[ee],j[ee],At);b?Dt(ge.x,ge.y+E[u-1].y,E[u-1].x+it):Dt(ge.x,ge.y,d+it)}}}at(),_t();function at(){let K=i.length/3;if(f){let ft=0,it=O*ft;for(let At=0;At<G;At++){let pt=St[At];re(pt[2]+it,pt[1]+it,pt[0]+it)}ft=u+m*2,it=O*ft;for(let At=0;At<G;At++){let pt=St[At];re(pt[0]+it,pt[1]+it,pt[2]+it)}}else{for(let ft=0;ft<G;ft++){let it=St[ft];re(it[2],it[1],it[0])}for(let ft=0;ft<G;ft++){let it=St[ft];re(it[0]+O*u,it[1]+O*u,it[2]+O*u)}}n.addGroup(K,i.length/3-K,0)}function _t(){let K=i.length/3,ft=0;rt(D,ft),ft+=D.length;for(let it=0,At=w.length;it<At;it++){let pt=w[it];rt(pt,ft),ft+=pt.length}n.addGroup(K,i.length/3-K,1)}function rt(K,ft){let it=K.length;for(;--it>=0;){let At=it,pt=it-1;pt<0&&(pt=K.length-1);for(let Gt=0,Ut=u+m*2;Gt<Ut;Gt++){let ee=O*Gt,le=O*(Gt+1),ge=ft+At+ee,z=ft+pt+ee,Ne=ft+pt+le,ne=ft+At+le;Ct(ge,z,Ne,ne)}}}function Dt(K,ft,it){l.push(K),l.push(ft),l.push(it)}function re(K,ft,it){Xt(K),Xt(ft),Xt(it);let At=i.length/3,pt=v.generateTopUV(n,i,At-3,At-2,At-1);te(pt[0]),te(pt[1]),te(pt[2])}function Ct(K,ft,it,At){Xt(K),Xt(ft),Xt(At),Xt(ft),Xt(it),Xt(At);let pt=i.length/3,Gt=v.generateSideWallUV(n,i,pt-6,pt-3,pt-2,pt-1);te(Gt[0]),te(Gt[1]),te(Gt[3]),te(Gt[1]),te(Gt[2]),te(Gt[3])}function Xt(K){i.push(l[K*3+0]),i.push(l[K*3+1]),i.push(l[K*3+2])}function te(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Am(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new nh[i.type]().fromJSON(i)),new s(n,t.options)}},Tm={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new ut(r,a),new ut(o,l),new ut(c,u)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],f=t[i*3],h=t[i*3+1],p=t[i*3+2],g=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ut(a,1-l),new ut(c,1-d),new ut(f,1-p),new ut(g,1-x)]:[new ut(o,1-l),new ut(u,1-d),new ut(h,1-p),new ut(m,1-x)]}};function Am(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zi=class s extends Ro{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Ve=class s extends de{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=t/o,f=e/l,h=[],p=[],g=[],m=[];for(let x=0;x<u;x++){let v=x*f-a;for(let E=0;E<c;E++){let b=E*d-r;p.push(b,-v,0),g.push(0,0,1),m.push(E/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let E=v+c*x,b=v+c*(x+1),T=v+1+c*(x+1),S=v+1+c*x;h.push(E,b,S),h.push(b,T,S)}this.setIndex(h),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Qr=class s extends de{constructor(t=new li([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Kt(i,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(a,2));function c(u){let d=i.length/3,f=u.extractPoints(e),h=f.shape,p=f.holes;gn.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,x=p.length;m<x;m++){let v=p[m];gn.isClockWise(v)===!0&&(p[m]=v.reverse())}let g=gn.triangulateShape(h,p);for(let m=0,x=p.length;m<x;m++){let v=p[m];h=h.concat(v)}for(let m=0,x=h.length;m<x;m++){let v=h[m];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,x=g.length;m<x;m++){let v=g[m],E=v[0]+d,b=v[1]+d,T=v[2]+d;n.push(E,b,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Rm(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function Rm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var jr=class s extends de{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new U,f=new U,h=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){let v=[],E=x/n,b=a+E*o,T=t*Math.cos(b),S=Math.sqrt(t*t-T*T),_=0;x===0&&a===0?_=.5/e:x===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let I=M/e,y=i+I*r;d.x=-S*Math.cos(y),d.y=T,d.z=S*Math.sin(y),p.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),m.push(I+_,1-E),v.push(c++)}u.push(v)}for(let x=0;x<n;x++)for(let v=0;v<e;v++){let E=u[x][v+1],b=u[x][v],T=u[x+1][v],S=u[x+1][v+1];(x!==0||a>0)&&h.push(E,b,S),(x!==n-1||l<Math.PI)&&h.push(b,T,S)}this.setIndex(h),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ta=class s extends de{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],d=[],f=new U,h=new U,p=new U;for(let g=0;g<=n;g++){let m=a+g/n*o;for(let x=0;x<=i;x++){let v=x/i*r;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),c.push(h.x,h.y,h.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(x/i),d.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){let x=(i+1)*g+m-1,v=(i+1)*(g-1)+m-1,E=(i+1)*(g-1)+m,b=(i+1)*g+m;l.push(x,v,b),l.push(v,E,b)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ys(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(yf(i))i.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(yf(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function un(s){let t={};for(let e=0;e<s.length;e++){let n=ys(s[e]);for(let i in n)t[i]=n[i]}return t}function yf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Cm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Fh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var pd={clone:ys,merge:un},Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=Cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Uo=class extends nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Fo=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oo=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ks(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function no(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ki=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bo=class extends ki{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case jc:r=t,o=2*e-n;break;case th:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jc:a=t,l=2*n-e;break;case th:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(n-e)/(i-e),g=p*p,m=g*p,x=-f*m+2*f*g-f*p,v=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*p+1,E=(-1-h)*m+(1.5+h)*g+.5*p,b=h*m-h*g;for(let T=0;T!==o;++T)r[T]=x*a[u+T]+v*a[c+T]+E*a[l+T]+b*a[d+T];return r}},zo=class extends ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(i-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*u;return r}},ko=class extends ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ho=class extends ki{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-e)/(i-e),g=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*p;return r}let f=o*2,h=t-1;for(let p=0;p!==o;++p){let g=a[c+p],m=a[l+p],x=h*f+p*2,v=d[x],E=d[x+1],b=t*f+p*2,T=u[b],S=u[b+1],_=Nm(n,e,v,T,i);r[p]=md(_,g,E,S,m)}return r}};function md(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Lm(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Nm(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=md(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Lm(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ks(e,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ks(t.times,Array),values:ks(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),no(t.settings)&&(n.settings={inTangents:ks(t.settings.inTangents,Array),outTangents:ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Rr:e=this.InterpolantFactoryMethodDiscrete;break;case _o:e=this.InterpolantFactoryMethodLinear;break;case ao:e=this.InterpolantFactoryMethodSmooth;break;case Kc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return ao;case this.InterpolantFactoryMethodBezier:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;no(this.settings)&&(Mf(this.settings.inTangents,t),Mf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;no(this.settings)&&(bf(this.settings.inTangents,t),bf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Dp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,f=d-n,h=d+n;for(let p=0;p!==n;++p){let g=e[d+p];if(g!==e[f+p]||g!==e[h+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let h=0;h!==n;++h)e[f+h]=e[d+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,no(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Mf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function bf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=_o;var Hi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Rr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Cn{constructor(t,e,n,i){super(t,e,n,i)}};Go.prototype.ValueTypeName="color";var Vo=class extends Cn{constructor(t,e,n,i){super(t,e,n,i)}};Vo.prototype.ValueTypeName="number";var Wo=class extends ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let u=c+o;c!==u;c+=4)Mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ea=class extends Cn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Rr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Cn{constructor(t,e,n,i){super(t,e,n,i)}};Xo.prototype.ValueTypeName="vector";var qo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],p=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gd=new qo,Yo=class{constructor(t){this.manager=t!==void 0?t:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var io=new U,so=new Mn,ni=new U,na=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(io,so,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(io,so,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,ni.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Oi=new U,Sf=new ut,Ef=new ut,ze=class extends na{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,Sf,Ef),e.subVectors(Ef,Sf)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ec*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var js=class extends na{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Hs=-90,Gs=1,tr=class extends bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ze(Hs,Gs,t,e);i.layers=this.layers,this.add(i);let r=new ze(Hs,Gs,t,e);r.layers=this.layers,this.add(r);let a=new ze(Hs,Gs,t,e);a.layers=this.layers,this.add(a);let o=new ze(Hs,Gs,t,e);o.layers=this.layers,this.add(o);let l=new ze(Hs,Gs,t,e);l.layers=this.layers,this.add(l);let c=new ze(Hs,Gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,f,h),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Zo=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Oh="\\[\\]\\.:\\/",Dm=new RegExp("["+Oh+"]","g"),Bh="[^"+Oh+"]",Um="[^"+Oh.replace("\\.","")+"]",Fm=/((?:WC+[\/:])*)/.source.replace("WC",Bh),Om=/(WCOD+)?/.source.replace("WCOD",Um),Bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),km=new RegExp("^"+Fm+Om+Bm+zm+"$"),Hm=["material","materials","bones","map"],ro=["__proto__","constructor","prototype"],ah=class{constructor(t,e,n){let i=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dm,"")}static parseTrackName(t){let e=km.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Hm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ro.includes(n)||ro.includes(e.objectIndex)||ro.includes(i)||ro.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=ah;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gy=new Float32Array(1);var Wh=class Wh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Wh.prototype.isMatrix2=!0;var oh=Wh;function zh(s,t,e,n){let i=Gm(n);switch(e){case Ah:return s*t;case tl:return s*t/i.components*i.byteLength;case el:return s*t/i.components*i.byteLength;case Xi:return s*t*2/i.components*i.byteLength;case nl:return s*t*2/i.components*i.byteLength;case Rh:return s*t*3/i.components*i.byteLength;case Jn:return s*t*4/i.components*i.byteLength;case il:return s*t*4/i.components*i.byteLength;case aa:case oa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case la:case ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rl:case ol:return Math.max(s,16)*Math.max(t,8)/4;case sl:case al:return Math.max(s,8)*Math.max(t,8)/2;case ll:case cl:case ul:case fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case hl:case ha:case dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case vl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case yl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case El:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Al:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Cl:case Pl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Il:case Ll:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ua:case Nl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gm(s){switch(s){case Pn:case Sh:return{byteLength:1,components:1};case sr:case Eh:case $n:return{byteLength:2,components:1};case Qo:case jo:return{byteLength:2,components:4};case Zn:case Ko:case In:return{byteLength:4,components:1};case wh:case Th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Wm(s){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,f=u.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=s.HALF_FLOAT;else if(u instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let d=c.array,f=c.updateRanges;if(s.bindBuffer(u,l),f.length===0)s.bufferSubData(u,0,d);else{f.sort(i);let h=0;for(let p=1;p<f.length;p++){let g=f[h],m=f[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++h,f[h]=m)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){let m=f[p];s.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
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
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Km=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jm=`#ifdef USE_BATCHING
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
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s0=`#ifdef USE_IRIDESCENCE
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
#endif`,r0=`#ifdef USE_BUMPMAP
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p0=`#define PI 3.141592653589793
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
} // validated`,m0=`vec3 transformedNormal = objectNormal;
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
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",M0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,L0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,F0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,G0=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,V0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,W0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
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
#endif`,og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cg=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,Qg=`#define DISTANCE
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
}`,jg=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`uniform float scale;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,ox=`#define LAMBERT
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
}`,lx=`#define MATCAP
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
}`,cx=`#define MATCAP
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
}`,hx=`#define NORMAL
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
}`,ux=`#define NORMAL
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
}`,fx=`#define PHONG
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
}`,dx=`#define PHONG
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
}`,px=`#define STANDARD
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
}`,mx=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,gx=`#define TOON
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
}`,xx=`#define TOON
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
}`,_x=`uniform float size;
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
}`,vx=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,Mx=`uniform vec3 color;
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
}`,bx=`uniform float rotation;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Xm,alphahash_pars_fragment:qm,alphamap_fragment:Ym,alphamap_pars_fragment:Zm,alphatest_fragment:$m,alphatest_pars_fragment:Jm,aomap_fragment:Km,aomap_pars_fragment:Qm,batching_pars_vertex:jm,batching_vertex:t0,begin_vertex:e0,beginnormal_vertex:n0,bsdfs:i0,iridescence_fragment:s0,bumpmap_pars_fragment:r0,clipping_planes_fragment:a0,clipping_planes_pars_fragment:o0,clipping_planes_pars_vertex:l0,clipping_planes_vertex:c0,color_fragment:h0,color_pars_fragment:u0,color_pars_vertex:f0,color_vertex:d0,common:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:g0,displacementmap_vertex:x0,emissivemap_fragment:_0,emissivemap_pars_fragment:v0,colorspace_fragment:y0,colorspace_pars_fragment:M0,envmap_fragment:b0,envmap_common_pars_fragment:S0,envmap_pars_fragment:E0,envmap_pars_vertex:w0,envmap_physical_pars_fragment:F0,envmap_vertex:T0,fog_vertex:A0,fog_pars_vertex:R0,fog_fragment:C0,fog_pars_fragment:P0,gradientmap_pars_fragment:I0,lightmap_pars_fragment:L0,lights_lambert_fragment:N0,lights_lambert_pars_fragment:D0,lights_pars_begin:U0,lights_toon_fragment:O0,lights_toon_pars_fragment:B0,lights_phong_fragment:z0,lights_phong_pars_fragment:k0,lights_physical_fragment:H0,lights_physical_pars_fragment:G0,lights_fragment_begin:V0,lights_fragment_maps:W0,lights_fragment_end:X0,lightprobes_pars_fragment:q0,logdepthbuf_fragment:Y0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:$0,logdepthbuf_vertex:J0,map_fragment:K0,map_pars_fragment:Q0,map_particle_fragment:j0,map_particle_pars_fragment:tg,metalnessmap_fragment:eg,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:ag,morphtarget_vertex:og,normal_fragment_begin:lg,normal_fragment_maps:cg,normal_pars_fragment:hg,normal_pars_vertex:ug,normal_vertex:fg,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:xg,opaque_fragment:_g,packing:vg,premultiplied_alpha_fragment:yg,project_vertex:Mg,dithering_fragment:bg,dithering_pars_fragment:Sg,roughnessmap_fragment:Eg,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:Ag,shadowmap_vertex:Rg,shadowmask_pars_fragment:Cg,skinbase_vertex:Pg,skinning_pars_vertex:Ig,skinning_vertex:Lg,skinnormal_vertex:Ng,specularmap_fragment:Dg,specularmap_pars_fragment:Ug,tonemapping_fragment:Fg,tonemapping_pars_fragment:Og,transmission_fragment:Bg,transmission_pars_fragment:zg,uv_pars_fragment:kg,uv_pars_vertex:Hg,uv_vertex:Gg,worldpos_vertex:Vg,background_vert:Wg,background_frag:Xg,backgroundCube_vert:qg,backgroundCube_frag:Yg,cube_vert:Zg,cube_frag:$g,depth_vert:Jg,depth_frag:Kg,distance_vert:Qg,distance_frag:jg,equirect_vert:tx,equirect_frag:ex,linedashed_vert:nx,linedashed_frag:ix,meshbasic_vert:sx,meshbasic_frag:rx,meshlambert_vert:ax,meshlambert_frag:ox,meshmatcap_vert:lx,meshmatcap_frag:cx,meshnormal_vert:hx,meshnormal_frag:ux,meshphong_vert:fx,meshphong_frag:dx,meshphysical_vert:px,meshphysical_frag:mx,meshtoon_vert:gx,meshtoon_frag:xx,points_vert:_x,points_frag:vx,shadow_vert:yx,shadow_frag:Mx,sprite_vert:bx,sprite_frag:Sx},ga=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Gr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new oi(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:gs});r.uniforms.tEquirect.value=e;let a=new jt(i,r),o=e.minFilter;return e.minFilter===_s&&(e.minFilter=je),new tr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Bl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new tr(1,10,null),this._boxMesh=new jt(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ai||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zl(s,t,e){return new ga(s,{minFilter:_s,generateMipmaps:t,type:$n,colorSpace:us,depthBuffer:e})}function ar(s,t,e){return new nn({name:s,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:sn,blending:gs,depthTest:!1,depthWrite:!1})}function xd(s){return ar(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _d(s){return ar(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ex=256,vd=256,wx=512,Yh=class{constructor(t){this._cubeMapGenerator=new Bl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Dl(6/r),16),Ex),o=Math.min(2*a,vd),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=zl(a,!1,!1),n.texture.minFilter=je);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Tx());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ai||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Dl(i),vd),wx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Tx(){return ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Tt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},fi={basic:{uniforms:un([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:un([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:un([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:un([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:un([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:un([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:un([Tt.points,Tt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:un([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:un([Tt.common,Tt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:un([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:un([Tt.sprite,Tt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:un([Tt.common,Tt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:un([Tt.lights,Tt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};fi.physical={uniforms:un([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Fl={r:0,b:0,g:0},Ax=new Pt,zd=new Qt;zd.set(-1,0,0,0,1,0,0,0,1);function Rx(s,t,e,n,i,r){let a=new Zt(0),o=i===!0?0:1,l,c,u=null,d=0,f=null,h=new WeakMap,p=null;function g(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let _=S.mapping;(_===Ai||_===Wi||_===sa||_===ra)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(T):S=t.get(S)}return S}function m(T){let S=T.background,_=h.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},h.set(T,_));let M=T.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==M){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Yh(s)),_.renderTarget=p.fromTexture(S,M,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function x(T){let S=!1,_=g(T);_===null?E(a,o):_&&_.isColor&&(E(_,1),S=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(T,S){let _=g(S);_&&_.isCubeTexture?(c===void 0&&(c=new jt(new oi(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:ys(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,I,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zd),c.material.toneMapped=he.getTransfer(_.colorSpace)!==Ee,(u!==_||d!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new jt(new Ve(2,2),new nn({name:"BackgroundMaterial",uniforms:ys(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=he.getTransfer(_.colorSpace)!==Ee,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,S){T.getRGB(Fl,Fh(s)),e.buffers.color.setClear(Fl.r,Fl.g,Fl.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:x,addToRenderList:v,dispose:b}}function Cx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(w,A,P,L,D){let B=!1,O=d(w,L,P,A);r!==O&&(r=O,c(r.object)),B=h(w,L,P,D),B&&p(w,L,P,D),D!==null&&t.update(D,s.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,b(w,A,P,L),D!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function u(w){return s.deleteVertexArray(w)}function d(w,A,P,L){let D=L.wireframe===!0,B=n[A.id];B===void 0&&(B={},n[A.id]=B);let O=w.isInstancedMesh===!0?w.id:0,V=B[O];V===void 0&&(V={},B[O]=V);let H=V[P.id];H===void 0&&(H={},V[P.id]=H);let q=H[D];return q===void 0&&(q=f(l()),H[D]=q),q}function f(w){let A=[],P=[],L=[];for(let D=0;D<e;D++)A[D]=0,P[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:L,object:w,attributes:{},index:null}}function h(w,A,P,L){let D=r.attributes,B=A.attributes,O=0,V=P.getAttributes();for(let H in V)if(V[H].location>=0){let j=D[H],et=B[H];if(et===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(et=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(et=w.instanceColor)),j===void 0||j.attribute!==et||et&&j.data!==et.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function p(w,A,P,L){let D={},B=A.attributes,O=0,V=P.getAttributes();for(let H in V)if(V[H].location>=0){let j=B[H];j===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(j=w.instanceColor));let et={};et.attribute=j,j&&j.data&&(et.data=j.data),D[H]=et,O++}r.attributes=D,r.attributesNum=O,r.index=L}function g(){let w=r.newAttributes;for(let A=0,P=w.length;A<P;A++)w[A]=0}function m(w){x(w,0)}function x(w,A){let P=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;P[w]=1,L[w]===0&&(s.enableVertexAttribArray(w),L[w]=1),D[w]!==A&&(s.vertexAttribDivisor(w,A),D[w]=A)}function v(){let w=r.newAttributes,A=r.enabledAttributes;for(let P=0,L=A.length;P<L;P++)A[P]!==w[P]&&(s.disableVertexAttribArray(P),A[P]=0)}function E(w,A,P,L,D,B,O){O===!0?s.vertexAttribIPointer(w,A,P,D,B):s.vertexAttribPointer(w,A,P,L,D,B)}function b(w,A,P,L){g();let D=L.attributes,B=P.getAttributes(),O=A.defaultAttributeValues;for(let V in B){let H=B[V];if(H.location>=0){let q=D[V];if(q===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(q=w.instanceColor)),q!==void 0){let j=q.normalized,et=q.itemSize,St=t.get(q);if(St===void 0)continue;let G=St.buffer,tt=St.type,at=St.bytesPerElement,_t=tt===s.INT||tt===s.UNSIGNED_INT||q.gpuType===Ko;if(q.isInterleavedBufferAttribute){let rt=q.data,Dt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,re=q.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Ct=0;Ct<H.locationSize;Ct++)x(H.location+Ct,rt.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ct=0;Ct<H.locationSize;Ct++)m(H.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,G);for(let Ct=0;Ct<H.locationSize;Ct++)E(H.location+Ct,et/H.locationSize,tt,j,Dt*at,(re+et/H.locationSize*Ct)*at,_t)}else{if(q.isInstancedBufferAttribute){for(let rt=0;rt<H.locationSize;rt++)x(H.location+rt,q.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let rt=0;rt<H.locationSize;rt++)m(H.location+rt);s.bindBuffer(s.ARRAY_BUFFER,G);for(let rt=0;rt<H.locationSize;rt++)E(H.location+rt,et/H.locationSize,tt,j,et*at,et/H.locationSize*rt*at,_t)}}else if(O!==void 0){let j=O[V];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(H.location,j);break;case 3:s.vertexAttrib3fv(H.location,j);break;case 4:s.vertexAttrib4fv(H.location,j);break;default:s.vertexAttrib1fv(H.location,j)}}}}v()}function T(){I();for(let w in n){let A=n[w];for(let P in A){let L=A[P];for(let D in L){let B=L[D];for(let O in B)u(B[O].object),delete B[O];delete L[D]}}delete n[w]}}function S(w){if(n[w.id]===void 0)return;let A=n[w.id];for(let P in A){let L=A[P];for(let D in L){let B=L[D];for(let O in B)u(B[O].object),delete B[O];delete L[D]}}delete n[w.id]}function _(w){for(let A in n){let P=n[A];for(let L in P){let D=P[L];if(D[w.id]===void 0)continue;let B=D[w.id];for(let O in B)u(B[O].object),delete B[O];delete D[w.id]}}}function M(w){for(let A in n){let P=n[A],L=w.isInstancedMesh===!0?w.id:0,D=P[L];if(D!==void 0){for(let B in D){let O=D[B];for(let V in O)u(O[V].object),delete O[V];delete D[B]}delete P[L],Object.keys(P).length===0&&delete n[A]}}}function I(){y(),a=!0,r!==i&&(r=i,c(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function Px(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ix(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Jn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Pn&&_!==In&&!M&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(qt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:b,maxSamples:T,samples:S}}function Lx(s){let t=this,e=null,n=0,i=!1,r=!1,a=new qn,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||i;return i=f,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,x=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,E=v*4,b=x.clippingState||null;l.value=b,b=u(p,f,E,h);for(let T=0;T!==E;++T)b[T]=e[T];x.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,h,p){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=h+g*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let E=0,b=h;E!==g;++E,b+=4)a.copy(d[E]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}var yd=256,Nx=3,Dx=20,kd=256,Hd=16,Ux=3,Fx=new U,Ox=new Zt,kl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=Fx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(Ox));let m=new tr(n,i,u);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=p,t.background=g,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yd,Dl(t))}_fromTexture(t,e){t.mapping===Ai||t.mapping===Wi?this._setSize(t.image.length===0?yd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=zl(t,!1,!1),n=Math.log2(t)-Nx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bx(),this._integrationMaterial=zx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Ux)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(kd*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Bx(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zx(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kx(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Hx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,h=!1){return f==null?null:h?a(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===sa||h===ra)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let g=new ga(p.height);return g.fromEquirectangularTexture(s,f),t.set(f,g),f.addEventListener("dispose",c),o(g.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,p=h===sa||h===ra,g=h===Ai||h===Wi;if(p||g){let m=e.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new kl(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new kl(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,h){return h===sa?f.mapping=Ai:h===ra&&(f.mapping=Wi),f}function l(f){let h=0,p=6;for(let g=0;g<p;g++)f[g]!==void 0&&h++;return h===p}function c(f){let h=f.target;h.removeEventListener("dispose",c);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Gx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&si("WebGLRenderer: "+n+" extension not supported."),i}}}function Vx(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let g=r.get(p);g&&(t.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",o),i[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function u(p){let g=p.attributes;for(let m in g)t.update(g[m],s.ARRAY_BUFFER)}function d(p){let g=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let v=g!==null?g.count:m.count-1,E=m.count>=65535?Or:Fr,b=new E(Math.ceil(v/3)*6,1),T=b.array;if(g!==null){let _=g.array;x=g.version;for(let M=0,I=0;M<v;M+=3){let y=_[M+0],w=_[M+1],A=_[M+2];T[I++]=y,T[I++]=w,T[I++]=w,T[I++]=A,T[I++]=A,T[I++]=y}}else{x=m.version;for(let _=0,M=0;_<v;_+=3){let I=_+0,y=_+1,w=_+2;T[M++]=I,T[M++]=y,T[M++]=y,T[M++]=w,T[M++]=w,T[M++]=I}}b.version=x;let S=r.get(p);S&&t.remove(S),r.set(p,b)}function f(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&d(p)}else d(p);return r.get(p)}function h(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function Wx(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,h){h!==0&&(s.drawElementsInstanced(n,f,r,d*a,h),e.update(f,n,h))}function u(d,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,h);let g=0;for(let m=0;m<h;m++)g+=f[m];e.update(g,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Xx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function qx(s,t,e){let n=new WeakMap,i=new Ae;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==d){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;h===!0&&(E=1),p===!0&&(E=2),g===!0&&(E=3);let b=o.attributes.position.count*E,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*T*4*d),_=new Nr(S,b,T,d);_.type=In,_.needsUpdate=!0;let M=E*4;for(let y=0;y<d;y++){let w=m[y],A=x[y],P=v[y],L=b*T*4*y;for(let D=0;D<w.count;D++){let B=D*M;h===!0&&(i.fromBufferAttribute(w,D),S[L+B+0]=i.x,S[L+B+1]=i.y,S[L+B+2]=i.z,S[L+B+3]=0),p===!0&&(i.fromBufferAttribute(A,D),S[L+B+4]=i.x,S[L+B+5]=i.y,S[L+B+6]=i.z,S[L+B+7]=0),g===!0&&(i.fromBufferAttribute(P,D),S[L+B+8]=i.x,S[L+B+9]=i.y,S[L+B+10]=i.z,S[L+B+11]=P.itemSize===4?i.w:1)}}f={count:d,texture:_,size:new ut(b,T)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];let p=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Yx(s,t,e,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Zx={[ph]:"LINEAR_TONE_MAPPING",[mh]:"REINHARD_TONE_MAPPING",[gh]:"CINEON_TONE_MAPPING",[xh]:"ACES_FILMIC_TONE_MAPPING",[vh]:"AGX_TONE_MAPPING",[yh]:"NEUTRAL_TONE_MAPPING",[_h]:"CUSTOM_TONE_MAPPING"};function $x(s,t,e,n,i,r){let a=new en(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new de;u.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let d=new Uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new jt(u,d),h=new js(-1,1,1,-1,0,1),p=null,g=null,m=!1,x,v=null,E=[],b=!1,T=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let M=0;M<E.length;M++){let I=E[M];I.setSize&&I.setSize(S,_)}},this.setEffects=function(S){E=S,b=E.length>0&&E[0].isRenderPass===!0;let _=a.width,M=a.height;E.length>0&&o===null&&(o=new en(_,M,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new en(_,M,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&E.some(y=>y.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ei(_,M),r===!0&&(c.format=hi,c.type=vs)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let y=0;y<E.length;y++){let w=E[y];w.setSize&&w.setSize(_,M),I&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(S,_){if(m||S.toneMapping===ci&&E.length===0)return!1;if(v=_,_!==null){let M=_.width,I=_.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return b===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=ci,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=x,m=!0;let _=performance.now(),M=(_-T)/1e3;T=_;let I=a,y=o;for(let w=0;w<E.length;w++){let A=E[w];A.enabled!==!1&&(A.render(S,y,I,M),A.needsSwap!==!1&&(I=y,y=y===o?l:o))}if(p!==S.outputColorSpace||g!==S.toneMapping){p=S.outputColorSpace,g=S.toneMapping,d.defines={},he.getTransfer(p)===Ee&&(d.defines.SRGB_TRANSFER="");let w=Zx[g];w&&(d.defines[w]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(v),S.render(f,h),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Gd=new xn,Vd=new Ei(1,1),Wd=new Vr(1),Xd=new Nr,qd=new bo,Yd=new Gr,Md=[],bd=[],Sd=new Float32Array(16),Ed=new Float32Array(9),wd=new Float32Array(4);function or(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Md[i];if(r===void 0&&(r=new Float32Array(i),Md[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function $e(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Gl(s,t){let e=bd[t];e===void 0&&(e=new Int32Array(t),bd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Jx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Kx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2fv(this.addr,t),$e(e,t)}}function Qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;s.uniform3fv(this.addr,t),$e(e,t)}}function jx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4fv(this.addr,t),$e(e,t)}}function t_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;wd.set(n),s.uniformMatrix2fv(this.addr,!1,wd),$e(e,n)}}function e_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Ed.set(n),s.uniformMatrix3fv(this.addr,!1,Ed),$e(e,n)}}function n_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;Sd.set(n),s.uniformMatrix4fv(this.addr,!1,Sd),$e(e,n)}}function i_(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function s_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2iv(this.addr,t),$e(e,t)}}function r_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3iv(this.addr,t),$e(e,t)}}function a_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4iv(this.addr,t),$e(e,t)}}function o_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function l_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2uiv(this.addr,t),$e(e,t)}}function c_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3uiv(this.addr,t),$e(e,t)}}function h_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4uiv(this.addr,t),$e(e,t)}}function Vl(s){return s.version===0&&(s.compareFunction=Lh,s.needsUpdate=!0),s}function u_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Vl(Vd):r=Gd,e.setTexture2D(t||r,i)}function f_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||qd,i)}function d_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Vl(Wd):r=Yd,e.setTextureCube(t||r,i)}function p_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Xd,i)}function m_(s){switch(s){case 5126:return Jx;case 35664:return Kx;case 35665:return Qx;case 35666:return jx;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(s,t){s.uniform1fv(this.addr,t)}function x_(s,t){let e=or(t,this.size,2);s.uniform2fv(this.addr,e)}function __(s,t){let e=or(t,this.size,3);s.uniform3fv(this.addr,e)}function v_(s,t){let e=or(t,this.size,4);s.uniform4fv(this.addr,e)}function y_(s,t){let e=or(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function M_(s,t){let e=or(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function b_(s,t){let e=or(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function S_(s,t){s.uniform1iv(this.addr,t)}function E_(s,t){s.uniform2iv(this.addr,t)}function w_(s,t){s.uniform3iv(this.addr,t)}function T_(s,t){s.uniform4iv(this.addr,t)}function A_(s,t){s.uniform1uiv(this.addr,t)}function R_(s,t){s.uniform2uiv(this.addr,t)}function C_(s,t){s.uniform3uiv(this.addr,t)}function P_(s,t){s.uniform4uiv(this.addr,t)}function I_(s,t,e){let n=this.cache,i=t.length,r=Gl(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Vl(Vd):a=Gd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function L_(s,t,e){let n=this.cache,i=t.length,r=Gl(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||qd,r[a])}function N_(s,t,e){let n=this.cache,i=t.length,r=Gl(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Vl(Wd):a=Yd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function D_(s,t,e){let n=this.cache,i=t.length,r=Gl(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Xd,r[a])}function U_(s){switch(s){case 5126:return g_;case 35664:return x_;case 35665:return __;case 35666:return v_;case 35674:return y_;case 35675:return M_;case 35676:return b_;case 5124:case 35670:return S_;case 35667:case 35671:return E_;case 35668:case 35672:return w_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return D_}}var Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m_(e.type)}},$h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U_(e.type)}},Jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function Td(s,t){s.seq.push(t),s.map[t.id]=t}function F_(s,t,e){let n=s.name,i=n.length;for(Xh.lastIndex=0;;){let r=Xh.exec(n),a=Xh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Td(e,c===void 0?new Zh(o,s,t):new $h(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Jh(o),Td(e,d)),e=d}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);F_(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Ad(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var O_=37297,B_=0;function z_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Rd=new Qt;function k_(s){he._getMatrix(Rd,he.workingColorSpace,s);let t=`mat3( ${Rd.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(s)){case Cr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Cd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+z_(s.getShaderSource(t),o)}else return r}function H_(s,t){let e=k_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var G_={[ph]:"Linear",[mh]:"Reinhard",[gh]:"Cineon",[xh]:"ACESFilmic",[vh]:"AgX",[yh]:"Neutral",[_h]:"Custom"};function V_(s,t){let e=G_[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ol=new U;function W_(){he.getLuminanceCoefficients(Ol);let s=Ol.x.toFixed(4),t=Ol.y.toFixed(4),e=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function q_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Y_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ma(s){return s!==""}function Pd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Id(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kh(s){return s.replace(Z_,$_)}function $_(s,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kh(e)}var J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(s){return s.replace(J_,K_)}function K_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Nd(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Q_={[ia]:"SHADOWMAP_TYPE_PCF",[er]:"SHADOWMAP_TYPE_VSM"};function j_(s){return Q_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tv={[Wi]:"ENVMAP_MODE_REFRACTION"};function ev(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":tv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nv={[dh]:"ENVMAP_BLENDING_MULTIPLY",[qf]:"ENVMAP_BLENDING_MIX",[Yf]:"ENVMAP_BLENDING_ADD"};function iv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":nv[s.combine]||"ENVMAP_BLENDING_NONE"}function sv(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=j_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ev(e),d=iv(e),f=X_(e),h=q_(r),p=i.createProgram(),g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(ma).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(ma).join(`
`),m.length>0&&(m+=`
`)):(g=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),m=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?oe.tonemapping_pars_fragment:"",e.toneMapping!==ci?V_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,H_("linearToOutputTexel",e.outputColorSpace),W_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ma).join(`
`)),a=Kh(a),a=Pd(a,e),a=Id(a,e),o=Kh(o),o=Pd(o,e),o=Id(o,e),a=Ld(a),o=Ld(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+g+a,E=x+m+o,b=Ad(i,i.VERTEX_SHADER,v),T=Ad(i,i.FRAGMENT_SHADER,E);i.attachShader(p,b),i.attachShader(p,T),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(y){if(s.debug.checkShaderErrors){let w=i.getProgramInfoLog(p)||"",A=i.getShaderInfoLog(b)||"",P=i.getShaderInfoLog(T)||"",L=w.trim(),D=A.trim(),B=P.trim(),O=!0,V=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,b,T);else{let H=Cd(i,b,"vertex"),q=Cd(i,T,"fragment");Yt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+L+`
`+H+`
`+q)}else L!==""?qt("WebGLProgram: Program Info Log:",L):(D===""||B==="")&&(V=!1);V&&(y.diagnostics={runnable:O,programLog:L,vertexShader:{log:D,prefix:g},fragmentShader:{log:B,prefix:m}})}i.deleteShader(b),i.deleteShader(T),_=new rr(i,p),M=Y_(i,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(p,O_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=T,this}var rv=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jh(t),e.set(t,n)),n}},jh=class{constructor(t){this.id=rv++,this.code=t,this.usedTimes=0}};function av(s){return s===Xi||s===ha||s===ua}function ov(s,t,e,n,i,r){let a=new Dr,o=new Qh,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,I,y,w,A){let P=y.fog,L=w.geometry,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?y.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||D,B),V=f[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&qt("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,j=q!==void 0?q.length:0,et=0;L.morphAttributes.position!==void 0&&(et=1),L.morphAttributes.normal!==void 0&&(et=2),L.morphAttributes.color!==void 0&&(et=3);let St,G,tt,at;if(V){let wt=fi[V];St=wt.vertexShader,G=wt.fragmentShader}else{St=_.vertexShader,G=_.fragmentShader;let wt=o.getVertexShaderStage(_),ae=o.getFragmentShaderStage(_);o.update(_,wt,ae),tt=wt.id,at=ae.id}let _t=s.getRenderTarget(),rt=s.state.buffers.depth.getReversed(),Dt=w.isInstancedMesh===!0,re=w.isBatchedMesh===!0,Ct=!!_.map,Xt=!!_.matcap,te=!!O,K=te&&O.isPMREMTexture===!0,ft=!!_.aoMap,it=!!_.lightMap,At=!!_.bumpMap&&_.wireframe===!1,pt=!!_.normalMap,Gt=!!_.displacementMap,Ut=!!_.emissiveMap,ee=!!_.metalnessMap,le=!!_.roughnessMap,ge=_.anisotropy>0,z=_.clearcoat>0,Ne=_.diffuseRoughness>0,ne=_.dispersion>0,Se=_.retroreflectivity>0,mt=_.iridescence>0,Ot=_.sheen>0,Bt=_.transmission>0,Vt=ge&&!!_.anisotropyMap,N=z&&!!_.clearcoatMap,R=z&&!!_.clearcoatNormalMap,W=z&&!!_.clearcoatRoughnessMap,ot=Ne&&!!_.diffuseRoughnessMap,nt=mt&&!!_.iridescenceMap,gt=mt&&!!_.iridescenceThicknessMap,vt=Ot&&!!_.sheenColorMap,J=Ot&&!!_.sheenRoughnessMap,Q=!!_.specularMap,xt=!!_.specularColorMap,It=!!_.specularIntensityMap,F=Bt&&!!_.transmissionMap,$=Bt&&!!_.thicknessMap,lt=!!_.gradientMap,dt=!!_.alphaMap,bt=_.alphaTest>0,Et=!!_.alphaHash,$t=!!_.extensions,ct=ci;_.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(ct=s.toneMapping);let ie=K?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,zt={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:St,fragmentShader:G,defines:_.defines,customVertexShaderID:tt,customFragmentShaderID:at,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:re,batchingColor:re&&w._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&w.instanceColor!==null,instancingMorph:Dt&&w.morphTexture!==null,outputColorSpace:_t===null?s.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ct,matcap:Xt,envMap:te,envMapMode:te&&O.mapping,envMapPMREM:K,envMapMaxLod:K?ie.length-1:null,envMapSize:K?ie[0].width:null,aoMap:ft,lightMap:it,bumpMap:At,normalMap:pt,displacementMap:Gt,emissiveMap:Ut,normalMapObjectSpace:pt&&_.normalMapType===Jf,normalMapTangentSpace:pt&&_.normalMapType===Ch,packedNormalMap:pt&&_.normalMapType===Ch&&av(_.normalMap.format),metalnessMap:ee,roughnessMap:le,anisotropy:ge,anisotropyMap:Vt,clearcoat:z,clearcoatMap:N,clearcoatNormalMap:R,clearcoatRoughnessMap:W,diffuseRoughness:Ne,diffuseRoughnessMap:ot,dispersion:ne,retroreflection:Se,iridescence:mt,iridescenceMap:nt,iridescenceThicknessMap:gt,sheen:Ot,sheenColorMap:vt,sheenRoughnessMap:J,specularMap:Q,specularColorMap:xt,specularIntensityMap:It,transmission:Bt,transmissionMap:F,thicknessMap:$,gradientMap:lt,opaque:_.transparent===!1&&_.blending===nr&&_.alphaToCoverage===!1,alphaMap:dt,alphaTest:bt,alphaHash:Et,combine:_.combine,mapUv:Ct&&h(_.map.channel),aoMapUv:ft&&h(_.aoMap.channel),lightMapUv:it&&h(_.lightMap.channel),bumpMapUv:At&&h(_.bumpMap.channel),normalMapUv:pt&&h(_.normalMap.channel),displacementMapUv:Gt&&h(_.displacementMap.channel),emissiveMapUv:Ut&&h(_.emissiveMap.channel),metalnessMapUv:ee&&h(_.metalnessMap.channel),roughnessMapUv:le&&h(_.roughnessMap.channel),anisotropyMapUv:Vt&&h(_.anisotropyMap.channel),clearcoatMapUv:N&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:R&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&h(_.sheenRoughnessMap.channel),specularMapUv:Q&&h(_.specularMap.channel),specularColorMapUv:xt&&h(_.specularColorMap.channel),specularIntensityMapUv:It&&h(_.specularIntensityMap.channel),transmissionMapUv:F&&h(_.transmissionMap.channel),thicknessMapUv:$&&h(_.thicknessMap.channel),alphaMapUv:dt&&h(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(pt||ge),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!L.attributes.uv&&(Ct||dt),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:rt,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:et,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:A.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ct&&_.map.isVideoTexture===!0&&he.getTransfer(_.map.colorSpace)===Ee,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&he.getTransfer(_.emissiveMap.colorSpace)===Ee,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===pe,flipSided:_.side===sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$t&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&_.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function g(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)M.push(I),M.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(M,_),x(M,_)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function x(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let M=f[_.type],I;if(M){let y=fi[M];I=pd.clone(y.uniforms)}else I=_.uniforms;return I}function E(_,M){let I=u.get(M);return I!==void 0?++I.usedTimes:(I=new sv(s,M,_,i),c.push(I),u.set(M,I)),I}function b(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:E,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:S}}function lv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function cv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Dd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ud(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,p,g,m,x){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:h,material:p,materialVariant:a(f),groupOrder:g,renderOrder:f.renderOrder,z:m,group:x},s[t]=v):(v.id=f.id,v.object=f,v.geometry=h,v.material=p,v.materialVariant=a(f),v.groupOrder=g,v.renderOrder=f.renderOrder,v.z=m,v.group=x),t++,v}function l(f,h,p,g,m,x,v){v.reversedDepth===!0&&(m=-m);let E=o(f,h,p,g,m,x);p.transmission>0?n.push(E):p.transparent===!0?i.push(E):e.push(E)}function c(f,h,p,g,m,x){let v=o(f,h,p,g,m,x);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function u(f,h){e.length>1&&e.sort(f||cv),n.length>1&&n.sort(h||Dd),i.length>1&&i.sort(h||Dd)}function d(){for(let f=t,h=s.length;f<h;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function hv(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Ud,s.set(n,[a])):i>=r.length?(a=new Ud,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function uv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Zt};break;case"SpotLight":e={position:new U,direction:new U,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function fv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var dv=0;function pv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function mv(s){let t=new uv,e=fv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,r=new Pt,a=new Pt;function o(c){let u=0,d=0,f=0,h=0,p=0,g=0,m=0,x=0,v=0,E=0,b=0,T=0,S=0,_=0,M=0,I=0;c.sort(pv);for(let w=0,A=c.length;w<A;w++){let P=c[w],L=P.color,D=P.intensity,B=P.distance,O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Xi?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=L.r*D,d+=L.g*D,f+=L.b*D;else if(P.isSunLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,q=e.get(P);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=O;let j=H.getViewportCount();for(let et=0;et<j;et++)n.sunShadowMatrix[g+et]=H.getMatrix(et),n.sunShadowCascade[g+et]=H._cascadeData[et];g+=j,p++}n.sun[h]=V,h++}else if(P.isDirectionalLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,q=e.get(P);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=P.shadow.matrix,T++}n.directional[m]=V,m++}else if(P.isSpotLight){let V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(L).multiplyScalar(D),V.distance=B,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[v]=V;let H=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,H.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[v]=H.matrix,P.castShadow){let q=e.get(P);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=O,_++}v++}else if(P.isRectAreaLight){let V=t.get(P);V.color.copy(L).multiplyScalar(D),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[E]=V,E++}else if(P.isPointLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let H=P.shadow,q=e.get(P);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,n.pointShadow[x]=q,n.pointShadowMap[x]=O,n.pointShadowMatrix[x]=P.shadow.matrix,S++}n.point[x]=V,x++}else if(P.isHemisphereLight){let V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(D),V.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[b]=V,b++}}E>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let y=n.hash;(y.sunLength!==h||y.directionalLength!==m||y.pointLength!==x||y.spotLength!==v||y.rectAreaLength!==E||y.hemiLength!==b||y.numSunShadows!==p||y.numDirectionalShadows!==T||y.numPointShadows!==S||y.numSpotShadows!==_||y.numSpotMaps!==M)&&(n.sun.length=h,n.directional.length=m,n.spot.length=v,n.rectArea.length=E,n.point.length=x,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,y.sunLength=h,y.directionalLength=m,y.pointLength=x,y.spotLength=v,y.rectAreaLength=E,y.hemiLength=b,y.numSunShadows=p,y.numDirectionalShadows=T,y.numPointShadows=S,y.numSpotShadows=_,y.numSpotMaps=M,n.version=dv++)}function l(c,u){let d=0,f=0,h=0,p=0,g=0,m=0,x=u.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let b=c[v];if(b.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(x),d++}else if(b.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(x),f++}else if(b.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(x),p++}else if(b.isRectAreaLight){let T=n.rectArea[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(b.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let T=n.point[h];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),h++}else if(b.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function Fd(s){let t=new mv(s),e=[],n=[],i=[];function r(d){u.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function gv(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Fd(s),t.set(i,[o])):r>=a.length?(o=new Fd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],yv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Od=new Pt,pa=new U,qh=new U;function Mv(s,t,e){let n=new ds,i=new ut,r=new ut,a=new Ae,o=new Fo,l=new Oo,c={},u=e.maxTextureSize,d={[Vi]:sn,[sn]:Vi,[pe]:pe},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:xv,fragmentShader:_v}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new de;p.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new jt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ia;let x=this.type;this.render=function(S,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Af&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ia);let I=s.getRenderTarget(),y=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),A=s.state;A.setBlending(gs),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let P=x!==this.type;P&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(D=>D.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,D=S.length;L<D;L++){let B=S[L],O=B.shadow;if(O===void 0){qt("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let V=O.getFrameExtents();i.multiply(V),r.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/V.x),i.x=r.x*V.x,O.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/V.y),i.y=r.y*V.y,O.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||P===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===er){if(B.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new en(i.x,i.y,{format:Xi,type:$n,minFilter:je,magFilter:je,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new Ei(i.x,i.y,In),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=ri,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ue,O.map.depthTexture.magFilter=Ue}else B.isPointLight?(O.map=new ga(i.x),O.map.depthTexture=new Vr(i.x,Zn)):(O.map=new en(i.x,i.y),O.map.depthTexture=new Ei(i.x,i.y,Zn)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=ri,this.type===ia?(O.map.depthTexture.compareFunction=H?Ih:Ph,O.map.depthTexture.minFilter=je,O.map.depthTexture.magFilter=je):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ue,O.map.depthTexture.magFilter=Ue);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,M);let j=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let et=0;et<q;et++){let St=O.getCamera(et);if(B.isPointLight){let G=O.camera,tt=O.matrix,at=B.distance||G.far;at!==G.far&&(G.far=at,G.updateProjectionMatrix()),pa.setFromMatrixPosition(B.matrixWorld),G.position.copy(pa),qh.copy(G.position),qh.add(vv[et]),G.up.copy(yv[et]),G.lookAt(qh),G.updateMatrixWorld(),tt.makeTranslation(-pa.x,-pa.y,-pa.z),Od.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Od,G.coordinateSystem,G.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,et),s.clear();else{et===0&&(s.setRenderTarget(O.map),s.clear());let G=O.getViewport(et);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),A.viewport(a)}n=O.getFrustum(et),b(_,M,St,B,j,this.type)}O.isPointLightShadow!==!0&&this.type===er&&v(O,M),O.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(I,y,w)};function v(S,_){let M=t.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new en(i.x,i.y,{format:Xi,type:$n}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(_,null,M,f,g,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(_,null,M,h,g,null)}function E(S,_,M,I){let y=null,w=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)y=w;else if(y=M.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let A=y.uuid,P=_.uuid,L=c[A];L===void 0&&(L={},c[A]=L);let D=L[P];D===void 0&&(D=y.clone(),L[P]=D,_.addEventListener("dispose",T)),y=D}if(y.visible=_.visible,y.wireframe=_.wireframe,I===er?y.side=_.shadowSide!==null?_.shadowSide:_.side:y.side=_.shadowSide!==null?_.shadowSide:d[_.side],y.alphaMap=_.alphaMap,y.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,y.map=_.map,y.clipShadows=_.clipShadows,y.clippingPlanes=_.clippingPlanes,y.clipIntersection=_.clipIntersection,y.displacementMap=_.displacementMap,y.displacementScale=_.displacementScale,y.displacementBias=_.displacementBias,y.wireframeLinewidth=_.wireframeLinewidth,y.linewidth=_.linewidth,M.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let A=s.properties.get(y);A.light=M}return y}function b(S,_,M,I,y,w){if(S.visible===!1)return;if(S.layers.test(y)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===er)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let L=t.update(S),D=S.material;if(Array.isArray(D)){let B=L.groups;for(let O=0,V=B.length;O<V;O++){let H=B[O],q=D[H.materialIndex];if(q&&q.visible){let j=E(S,q,I,w);S.onBeforeShadow(s,S,_,M,L,j,H),s.renderBufferDirect(M,null,L,j,S,H),S.onAfterShadow(s,S,_,M,L,j,H)}}}else if(D.visible){let B=E(S,D,I,w);S.onBeforeShadow(s,S,_,M,L,B,null),s.renderBufferDirect(M,null,L,B,S,null),S.onAfterShadow(s,S,_,M,L,B,null)}}let P=S.children;for(let L=0,D=P.length;L<D;L++)b(P[L],_,M,I,y,w)}function T(S){S.target.removeEventListener("dispose",T);for(let M in c){let I=c[M],y=S.target.uuid;y in I&&(I[y].dispose(),delete I[y])}}}function bv(s,t){function e(){let F=!1,$=new Ae,lt=null,dt=new Ae(0,0,0,0);return{setMask:function(bt){lt!==bt&&!F&&(s.colorMask(bt,bt,bt,bt),lt=bt)},setLocked:function(bt){F=bt},setClear:function(bt,Et,$t,ct,ie){ie===!0&&(bt*=ct,Et*=ct,$t*=ct),$.set(bt,Et,$t,ct),dt.equals($)===!1&&(s.clearColor(bt,Et,$t,ct),dt.copy($))},reset:function(){F=!1,lt=null,dt.set(-1,0,0,0)}}}function n(){let F=!1,$=!1,lt=null,dt=null,bt=null;return{setReversed:function(Et){if($!==Et){let $t=t.get("EXT_clip_control");Et?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),$=Et;let ct=bt;bt=null,this.setClear(ct)}},getReversed:function(){return $},setTest:function(Et){Et?rt(s.DEPTH_TEST):Dt(s.DEPTH_TEST)},setMask:function(Et){lt!==Et&&!F&&(s.depthMask(Et),lt=Et)},setFunc:function(Et){if($&&(Et=ad[Et]),dt!==Et){switch(Et){case lo:s.depthFunc(s.NEVER);break;case co:s.depthFunc(s.ALWAYS);break;case ho:s.depthFunc(s.LESS);break;case Ws:s.depthFunc(s.LEQUAL);break;case uo:s.depthFunc(s.EQUAL);break;case fo:s.depthFunc(s.GEQUAL);break;case po:s.depthFunc(s.GREATER);break;case mo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}dt=Et}},setLocked:function(Et){F=Et},setClear:function(Et){bt!==Et&&(bt=Et,$&&(Et=1-Et),s.clearDepth(Et))},reset:function(){F=!1,lt=null,dt=null,bt=null,$=!1}}}function i(){let F=!1,$=null,lt=null,dt=null,bt=null,Et=null,$t=null,ct=null,ie=null;return{setTest:function(zt){F||(zt?rt(s.STENCIL_TEST):Dt(s.STENCIL_TEST))},setMask:function(zt){$!==zt&&!F&&(s.stencilMask(zt),$=zt)},setFunc:function(zt,wt,ae){(lt!==zt||dt!==wt||bt!==ae)&&(s.stencilFunc(zt,wt,ae),lt=zt,dt=wt,bt=ae)},setOp:function(zt,wt,ae){(Et!==zt||$t!==wt||ct!==ae)&&(s.stencilOp(zt,wt,ae),Et=zt,$t=wt,ct=ae)},setLocked:function(zt){F=zt},setClear:function(zt){ie!==zt&&(s.clearStencil(zt),ie=zt)},reset:function(){F=!1,$=null,lt=null,dt=null,bt=null,Et=null,$t=null,ct=null,ie=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,u={},d={},f={},h=new WeakMap,p=[],g=null,m=!1,x=null,v=null,E=null,b=null,T=null,S=null,_=null,M=new Zt(0,0,0),I=0,y=!1,w=null,A=null,P=null,L=null,D=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=V>=2);let q=null,j={},et=s.getParameter(s.SCISSOR_BOX),St=s.getParameter(s.VIEWPORT),G=new Ae().fromArray(et),tt=new Ae().fromArray(St);function at(F,$,lt,dt){let bt=new Uint8Array(4),Et=s.createTexture();s.bindTexture(F,Et),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<lt;$t++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,dt,0,s.RGBA,s.UNSIGNED_BYTE,bt):s.texImage2D($+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,bt);return Et}let _t={};_t[s.TEXTURE_2D]=at(s.TEXTURE_2D,s.TEXTURE_2D,1),_t[s.TEXTURE_CUBE_MAP]=at(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[s.TEXTURE_2D_ARRAY]=at(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_t[s.TEXTURE_3D]=at(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),a.setFunc(Ws),pt(!1),Gt(lh),rt(s.CULL_FACE),it(gs);function rt(F){u[F]!==!0&&(s.enable(F),u[F]=!0)}function Dt(F){u[F]!==!1&&(s.disable(F),u[F]=!1)}function re(F,$){return F===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===$&&f[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),f[s.DRAW_FRAMEBUFFER]=$,f[s.READ_FRAMEBUFFER]=$,!0):f[F]===$?!1:(s.bindFramebuffer(F,$),f[F]=$,!0)}function Ct(F){return F===s.FRAMEBUFFER&&(F=s.DRAW_FRAMEBUFFER),f[F]||null}function Xt(F,$){let lt=p,dt=!1;if(F){lt=h.get($),lt===void 0&&(lt=[],h.set($,lt));let bt=F.textures;if(lt.length!==bt.length||lt[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,$t=bt.length;Et<$t;Et++)lt[Et]=s.COLOR_ATTACHMENT0+Et;lt.length=bt.length,dt=!0}}else lt[0]!==s.BACK&&(lt[0]=s.BACK,dt=!0);dt&&s.drawBuffers(lt)}function te(F){return g!==F?(s.useProgram(F),g=F,!0):!1}let K={[xs]:s.FUNC_ADD,[Cf]:s.FUNC_SUBTRACT,[Pf]:s.FUNC_REVERSE_SUBTRACT};K[If]=s.MIN,K[Lf]=s.MAX;let ft={[Nf]:s.ZERO,[Df]:s.ONE,[Uf]:s.SRC_COLOR,[uh]:s.SRC_ALPHA,[Hf]:s.SRC_ALPHA_SATURATE,[zf]:s.DST_COLOR,[Of]:s.DST_ALPHA,[Ff]:s.ONE_MINUS_SRC_COLOR,[fh]:s.ONE_MINUS_SRC_ALPHA,[kf]:s.ONE_MINUS_DST_COLOR,[Bf]:s.ONE_MINUS_DST_ALPHA,[Gf]:s.CONSTANT_COLOR,[Vf]:s.ONE_MINUS_CONSTANT_COLOR,[Wf]:s.CONSTANT_ALPHA,[Xf]:s.ONE_MINUS_CONSTANT_ALPHA};function it(F,$,lt,dt,bt,Et,$t,ct,ie,zt){if(F===gs){m===!0&&(Dt(s.BLEND),m=!1);return}if(m===!1&&(rt(s.BLEND),m=!0),F!==Rf){if(F!==x||zt!==y){if((v!==xs||T!==xs)&&(s.blendEquation(s.FUNC_ADD),v=xs,T=xs),zt)switch(F){case nr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ir:s.blendFunc(s.ONE,s.ONE);break;case ch:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Yt("WebGLState: Invalid blending: ",F);break}else switch(F){case nr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ir:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ch:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",F);break}E=null,b=null,S=null,_=null,M.set(0,0,0),I=0,x=F,y=zt}return}bt=bt||$,Et=Et||lt,$t=$t||dt,($!==v||bt!==T)&&(s.blendEquationSeparate(K[$],K[bt]),v=$,T=bt),(lt!==E||dt!==b||Et!==S||$t!==_)&&(s.blendFuncSeparate(ft[lt],ft[dt],ft[Et],ft[$t]),E=lt,b=dt,S=Et,_=$t),(ct.equals(M)===!1||ie!==I)&&(s.blendColor(ct.r,ct.g,ct.b,ie),M.copy(ct),I=ie),x=F,y=!1}function At(F,$){F.side===pe?Dt(s.CULL_FACE):rt(s.CULL_FACE);let lt=F.side===sn;$&&(lt=!lt),pt(lt),F.blending===nr&&F.transparent===!1?it(gs):it(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let dt=F.stencilWrite;o.setTest(dt),dt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ee(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):Dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function pt(F){w!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),w=F)}function Gt(F){F!==wf?(rt(s.CULL_FACE),F!==A&&(F===lh?s.cullFace(s.BACK):F===Tf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Dt(s.CULL_FACE),A=F}function Ut(F){F!==P&&(O&&s.lineWidth(F),P=F)}function ee(F,$,lt){F?(rt(s.POLYGON_OFFSET_FILL),(L!==$||D!==lt)&&(L=$,D=lt,a.getReversed()&&($=-$,lt=-lt),s.polygonOffset($,lt))):Dt(s.POLYGON_OFFSET_FILL)}function le(F){F?rt(s.SCISSOR_TEST):Dt(s.SCISSOR_TEST)}function ge(F){F===void 0&&(F=s.TEXTURE0+B-1),q!==F&&(s.activeTexture(F),q=F)}function z(F,$,lt){lt===void 0&&(q===null?lt=s.TEXTURE0+B-1:lt=q);let dt=j[lt];dt===void 0&&(dt={type:void 0,texture:void 0},j[lt]=dt),(dt.type!==F||dt.texture!==$)&&(q!==lt&&(s.activeTexture(lt),q=lt),s.bindTexture(F,$||_t[F]),dt.type=F,dt.texture=$)}function Ne(){let F=j[q];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ne(){try{s.compressedTexImage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function Se(){try{s.compressedTexImage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function mt(){try{s.texSubImage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function Ot(){try{s.texSubImage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function Bt(){try{s.compressedTexSubImage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function Vt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function N(){try{s.texStorage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function R(){try{s.texStorage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function W(){try{s.texImage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function ot(){try{s.texImage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function nt(F){return d[F]!==void 0?d[F]:s.getParameter(F)}function gt(F,$){d[F]!==$&&(s.pixelStorei(F,$),d[F]=$)}function vt(F){G.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),G.copy(F))}function J(F){tt.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),tt.copy(F))}function Q(F,$){let lt=c.get($);lt===void 0&&(lt=new WeakMap,c.set($,lt));let dt=lt.get(F);dt===void 0&&(dt=s.getUniformBlockIndex($,F.name),s.uniformBlockBinding($,dt,dt),lt.set(F,dt))}function xt(F,$,lt){let bt=c.get($).get(F);l[bt]!==lt&&(s.bindBufferBase(s.UNIFORM_BUFFER,bt,lt),l[bt]=lt)}function It(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},q=null,j={},f={},l={},h=new WeakMap,p=[],g=null,m=!1,x=null,v=null,E=null,b=null,T=null,S=null,_=null,M=new Zt(0,0,0),I=0,y=!1,w=null,A=null,P=null,L=null,D=null,G.set(0,0,s.canvas.width,s.canvas.height),tt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Dt,bindFramebuffer:re,getBoundFramebuffer:Ct,drawBuffers:Xt,useProgram:te,setBlending:it,setMaterial:At,setFlipSided:pt,setCullFace:Gt,setLineWidth:Ut,setPolygonOffset:ee,setScissorTest:le,activeTexture:ge,bindTexture:z,unbindTexture:Ne,compressedTexImage2D:ne,compressedTexImage3D:Se,texImage2D:W,texImage3D:ot,pixelStorei:gt,getParameter:nt,updateUBOMapping:Q,uniformBlockBinding:xt,texStorage2D:N,texStorage3D:R,texSubImage2D:mt,texSubImage3D:Ot,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Vt,scissor:vt,viewport:J,reset:It}}function Sv(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,u=new WeakMap,d=new Set,f,h=new WeakMap,p=new Set,g=new FinalizationRegistry(N=>p.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,R){return m?new OffscreenCanvas(N,R):Ir("canvas")}function v(N,R,W){let ot=1,nt=Vt(N);if((nt.width>W||nt.height>W)&&(ot=W/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let gt=Math.floor(ot*nt.width),vt=Math.floor(ot*nt.height);f===void 0&&(f=x(gt,vt));let J=R?x(gt,vt):f;return J.width=gt,J.height=vt,J.getContext("2d").drawImage(N,0,0,gt,vt),qt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+gt+"x"+vt+")."),J}else return"data"in N&&qt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),N;return N}function E(N){return N.type===In&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function b(N){s.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(N,R,W,ot,nt,gt=!1){if(N!==null){if(s[N]!==void 0)return s[N];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let vt;ot&&(vt=t.get("EXT_texture_norm16"),vt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=R;if(R===s.RED&&(W===s.FLOAT&&(J=s.R32F),W===s.HALF_FLOAT&&(J=s.R16F),W===s.UNSIGNED_BYTE&&(J=s.R8),W===s.UNSIGNED_SHORT&&vt&&(J=vt.R16_EXT),W===s.SHORT&&vt&&(J=vt.R16_SNORM_EXT)),R===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.R8UI),W===s.UNSIGNED_SHORT&&(J=s.R16UI),W===s.UNSIGNED_INT&&(J=s.R32UI),W===s.BYTE&&(J=s.R8I),W===s.SHORT&&(J=s.R16I),W===s.INT&&(J=s.R32I)),R===s.RG&&(W===s.FLOAT&&(J=s.RG32F),W===s.HALF_FLOAT&&(J=s.RG16F),W===s.UNSIGNED_BYTE&&(J=s.RG8),W===s.UNSIGNED_SHORT&&vt&&(J=vt.RG16_EXT),W===s.SHORT&&vt&&(J=vt.RG16_SNORM_EXT)),R===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RG8UI),W===s.UNSIGNED_SHORT&&(J=s.RG16UI),W===s.UNSIGNED_INT&&(J=s.RG32UI),W===s.BYTE&&(J=s.RG8I),W===s.SHORT&&(J=s.RG16I),W===s.INT&&(J=s.RG32I)),R===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGB8UI),W===s.UNSIGNED_SHORT&&(J=s.RGB16UI),W===s.UNSIGNED_INT&&(J=s.RGB32UI),W===s.BYTE&&(J=s.RGB8I),W===s.SHORT&&(J=s.RGB16I),W===s.INT&&(J=s.RGB32I)),R===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),W===s.UNSIGNED_INT&&(J=s.RGBA32UI),W===s.BYTE&&(J=s.RGBA8I),W===s.SHORT&&(J=s.RGBA16I),W===s.INT&&(J=s.RGBA32I)),R===s.RGB&&(W===s.UNSIGNED_SHORT&&vt&&(J=vt.RGB16_EXT),W===s.SHORT&&vt&&(J=vt.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),R===s.RGBA){let Q=gt?Cr:he.getTransfer(nt);W===s.FLOAT&&(J=s.RGBA32F),W===s.HALF_FLOAT&&(J=s.RGBA16F),W===s.UNSIGNED_BYTE&&(J=Q===Ee?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&vt&&(J=vt.RGBA16_EXT),W===s.SHORT&&vt&&(J=vt.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(N,R){let W;return N?R===null||R===Zn||R===vs?W=s.DEPTH24_STENCIL8:R===In?W=s.DEPTH32F_STENCIL8:R===sr&&(W=s.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Zn||R===vs?W=s.DEPTH_COMPONENT24:R===In?W=s.DEPTH_COMPONENT32F:R===sr&&(W=s.DEPTH_COMPONENT16),W}function M(N,R){return E(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ue&&N.minFilter!==je?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function I(N){let R=new WeakRef(N);n.get(N).__ref=R,p.add(R),g.register(N,R,R)}function y(N){let R=n.get(N).__ref;R!==void 0&&(p.delete(R),g.unregister(R))}function w(N){P(N.target)}function A(N){L(N.target)}function P(N){N.removeEventListener("dispose",w),y(N),B(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&d.delete(N)}function L(N){N.removeEventListener("dispose",A),y(N),V(N)}function D(){for(let N of p){let R=N.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):P(R))}p.clear(),d.clear()}function B(N){let R=n.get(N);if(R.__webglInit===void 0)return;let W=N.source,ot=h.get(W);if(ot){let nt=ot[R.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&O(N),Object.keys(ot).length===0&&h.delete(W)}n.remove(N)}function O(N){let R=n.get(N);s.deleteTexture(R.__webglTexture);let W=N.source,ot=h.get(W);delete ot[R.__cacheKey],a.memory.textures--}function V(N){let R=n.get(N);R.__depthDisposeCallback&&R.__depthDisposeCallback();let W=N.depthTexture;if(W&&W.renderTarget===N&&P(W),N.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(R.__webglFramebuffer[nt]))for(let gt=0;gt<R.__webglFramebuffer[nt].length;gt++)s.deleteFramebuffer(R.__webglFramebuffer[nt][gt]);else s.deleteFramebuffer(R.__webglFramebuffer[nt]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[nt])}else{if(Array.isArray(R.__webglFramebuffer))for(let nt=0;nt<R.__webglFramebuffer.length;nt++)s.deleteFramebuffer(R.__webglFramebuffer[nt]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let nt=0;nt<R.__webglColorRenderbuffer.length;nt++)R.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[nt]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ot=N.textures;for(let nt=0,gt=ot.length;nt<gt;nt++){let vt=n.get(ot[nt]);vt.__webglTexture&&(s.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(ot[nt])}n.remove(N)}let H=0;function q(){H=0}function j(){return H}function et(N){H=N}function St(){let N=H;return N>=i.maxTextures&&qt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),H+=1,N}function G(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.mipmapsAutoUpdate),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function tt(N,R){let W=n.get(N);if(N.isVideoTexture&&Ot(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){let ot=N.image;if(ot===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{it(W,N,R);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+R)}function at(N,R){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){it(W,N,R);return}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+R)}function _t(N,R){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){it(W,N,R);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+R)}function rt(N,R){let W=n.get(N);if(N.version>0&&W.__version!==N.version){At(W,N,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+R)}let Dt={[go]:s.REPEAT,[ii]:s.CLAMP_TO_EDGE,[xo]:s.MIRRORED_REPEAT},re={[Ue]:s.NEAREST,[Jo]:s.NEAREST_MIPMAP_NEAREST,[bh]:s.NEAREST_MIPMAP_LINEAR,[je]:s.LINEAR,[Zf]:s.LINEAR_MIPMAP_NEAREST,[_s]:s.LINEAR_MIPMAP_LINEAR},Ct={[Qf]:s.NEVER,[Lh]:s.ALWAYS,[jf]:s.LESS,[Ph]:s.LEQUAL,[td]:s.EQUAL,[Ih]:s.GEQUAL,[ed]:s.GREATER,[nd]:s.NOTEQUAL};function Xt(N,R){let W=R.magFilter,ot=R.minFilter;if(R.type===In&&R.format!==ri&&R.format!==hi&&t.has("OES_texture_float_linear")===!1&&((W!==Ue||ot!==Ue&&ot!==Jo)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ue,ot=ot!==Ue&&ot!==je&&R.mipmaps.length>0?Jo:Ue),s.texParameteri(N,s.TEXTURE_WRAP_S,Dt[R.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,Dt[R.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,Dt[R.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,re[W]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,re[ot]),R.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,Ct[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ue||R.minFilter!==bh&&R.minFilter!==_s||R.type===In&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function te(N,R){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",w),I(R));let ot=R.source,nt=h.get(ot);nt===void 0&&(nt={},h.set(ot,nt));let gt=G(R);if(gt!==N.__cacheKey){nt[gt]===void 0&&(nt[gt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),nt[gt].usedTimes++;let vt=nt[N.__cacheKey];vt!==void 0&&(nt[N.__cacheKey].usedTimes--,vt.usedTimes===0&&O(R)),N.__cacheKey=gt,N.__webglTexture=nt[gt].texture}return W}function K(N,R,W){return Math.floor(Math.floor(N/W)/R)}function ft(N,R,W,ot){let gt=N.updateRanges;if(gt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,W,ot,R.data);else{gt.sort((It,F)=>It.start-F.start);let vt=0;for(let It=1;It<gt.length;It++){let F=gt[vt],$=gt[It],lt=F.start+F.count,dt=K($.start,R.width,4),bt=K(F.start,R.width,4);$.start<=lt+1&&dt===bt&&K($.start+$.count-1,R.width,4)===dt?F.count=Math.max(F.count,$.start+$.count-F.start):(++vt,gt[vt]=$)}gt.length=vt+1;let J=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),xt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let It=0,F=gt.length;It<F;It++){let $=gt[It],lt=Math.floor($.start/4),dt=Math.ceil($.count/4),bt=lt%R.width,Et=Math.floor(lt/R.width),$t=dt,ct=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(s.TEXTURE_2D,0,bt,Et,$t,ct,W,ot,R.data)}N.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,xt)}}function it(N,R,W){let ot=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ot=s.TEXTURE_3D);let nt=te(N,R),gt=R.source;e.bindTexture(ot,N.__webglTexture,s.TEXTURE0+W);let vt=n.get(gt);if(gt.version!==vt.__version||nt===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ct=he.getPrimaries(he.workingColorSpace),ie=R.colorSpace===Ri?null:he.getPrimaries(R.colorSpace),zt=R.colorSpace===Ri||ct===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment);let Q=v(R.image,!1,i.maxTextureSize);Q=Bt(R,Q);let xt=r.convert(R.format,R.colorSpace),It=r.convert(R.type),F=S(R.internalFormat,xt,It,R.normalized,R.colorSpace,R.isVideoTexture);Xt(ot,R);let $,lt=R.mipmaps,dt=R.isVideoTexture!==!0,bt=vt.__version===void 0||nt===!0,Et=gt.dataReady,$t=M(R,Q);if(R.isDepthTexture)F=_(R.format===hi,R.type),bt&&(dt?e.texStorage2D(s.TEXTURE_2D,1,F,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,F,Q.width,Q.height,0,xt,It,null));else if(R.isDataTexture)if(lt.length>0){dt&&bt&&e.texStorage2D(s.TEXTURE_2D,$t,F,lt[0].width,lt[0].height);for(let ct=0,ie=lt.length;ct<ie;ct++)$=lt[ct],dt?Et&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,$.width,$.height,xt,It,$.data):e.texImage2D(s.TEXTURE_2D,ct,F,$.width,$.height,0,xt,It,$.data);R.generateMipmaps=!1}else dt?(bt&&e.texStorage2D(s.TEXTURE_2D,$t,F,Q.width,Q.height),Et&&ft(R,Q,xt,It)):e.texImage2D(s.TEXTURE_2D,0,F,Q.width,Q.height,0,xt,It,Q.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){dt&&bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,F,lt[0].width,lt[0].height,Q.depth);for(let ct=0,ie=lt.length;ct<ie;ct++)if($=lt[ct],R.format!==Jn)if(xt!==null)if(dt){if(Et)if(R.layerUpdates.size>0){let zt=zh($.width,$.height,R.format,R.type);for(let wt of R.layerUpdates){let ae=$.data.subarray(wt*zt/$.data.BYTES_PER_ELEMENT,(wt+1)*zt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,wt,$.width,$.height,1,xt,ae)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,Q.depth,xt,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,F,$.width,$.height,Q.depth,0,$.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Et&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,$.width,$.height,Q.depth,xt,It,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,F,$.width,$.height,Q.depth,0,xt,It,$.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{dt&&bt&&e.texStorage2D(s.TEXTURE_2D,$t,F,lt[0].width,lt[0].height);for(let ct=0,ie=lt.length;ct<ie;ct++)$=lt[ct],R.format!==Jn?xt!==null?dt?Et&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,$.width,$.height,xt,$.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,F,$.width,$.height,0,$.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Et&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,$.width,$.height,xt,It,$.data):e.texImage2D(s.TEXTURE_2D,ct,F,$.width,$.height,0,xt,It,$.data)}else if(R.isDataArrayTexture)if(dt){if(bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,F,Q.width,Q.height,Q.depth),Et)if(R.layerUpdates.size>0){let ct=zh(Q.width,Q.height,R.format,R.type);for(let ie of R.layerUpdates){let zt=Q.data.subarray(ie*ct/Q.data.BYTES_PER_ELEMENT,(ie+1)*ct/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ie,Q.width,Q.height,1,xt,It,zt)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,xt,It,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,F,Q.width,Q.height,Q.depth,0,xt,It,Q.data);else if(R.isData3DTexture)dt?(bt&&e.texStorage3D(s.TEXTURE_3D,$t,F,Q.width,Q.height,Q.depth),Et&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,xt,It,Q.data)):e.texImage3D(s.TEXTURE_3D,0,F,Q.width,Q.height,Q.depth,0,xt,It,Q.data);else if(R.isFramebufferTexture){if(bt)if(dt)e.texStorage2D(s.TEXTURE_2D,$t,F,Q.width,Q.height);else{let ct=Q.width,ie=Q.height;for(let zt=0;zt<$t;zt++)e.texImage2D(s.TEXTURE_2D,zt,F,ct,ie,0,xt,It,null),ct>>=1,ie>>=1}}else if(R.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ct=s.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ct){ct.appendChild(Q),d.add(R),ct.onpaint=ae=>{let ke=ae.changedElements;for(let kn of d)ke.includes(kn.image)&&(kn.needsUpdate=!0)},ct.requestPaint();return}let ie;try{ie=ct.getElementImageDefaultSize(Q)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;ct.requestPaint();return}let zt=Math.ceil(ie.width),wt=Math.ceil(ie.height);if(zt===0||wt===0)return;(bt||N.__width!==zt||N.__height!==wt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,zt,wt,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=zt,N.__height=wt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Q,{width:zt,height:wt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(lt.length>0){if(dt&&bt){let ct=Vt(lt[0]);e.texStorage2D(s.TEXTURE_2D,$t,F,ct.width,ct.height)}for(let ct=0,ie=lt.length;ct<ie;ct++)$=lt[ct],dt?Et&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,xt,It,$):e.texImage2D(s.TEXTURE_2D,ct,F,xt,It,$);R.generateMipmaps=!1}else if(dt){if(bt){let ct=Vt(Q);e.texStorage2D(s.TEXTURE_2D,$t,F,ct.width,ct.height)}Et&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,It,Q)}else e.texImage2D(s.TEXTURE_2D,0,F,xt,It,Q);E(R)&&R.mipmapsAutoUpdate===!0&&b(ot),vt.__version=gt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function At(N,R,W){if(R.image.length!==6)return;let ot=te(N,R),nt=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+W);let gt=n.get(nt);if(nt.version!==gt.__version||ot===!0){e.activeTexture(s.TEXTURE0+W);let vt=he.getPrimaries(he.workingColorSpace),J=R.colorSpace===Ri?null:he.getPrimaries(R.colorSpace),Q=R.colorSpace===Ri||vt===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let xt=R.isCompressedTexture||R.image[0].isCompressedTexture,It=R.image[0]&&R.image[0].isDataTexture,F=[];for(let wt=0;wt<6;wt++)!xt&&!It?F[wt]=v(R.image[wt],!0,i.maxCubemapSize):F[wt]=It?R.image[wt].image:R.image[wt],F[wt]=Bt(R,F[wt]);let $=F[0],lt=r.convert(R.format,R.colorSpace),dt=r.convert(R.type),bt=S(R.internalFormat,lt,dt,R.normalized,R.colorSpace),Et=R.isVideoTexture!==!0,$t=gt.__version===void 0||ot===!0,ct=nt.dataReady,ie=M(R,$);Xt(s.TEXTURE_CUBE_MAP,R);let zt;if(R.isDepthTexture){if(bt=_(R.format===hi,R.type),$t)if(Et)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,bt,$.width,$.height);else for(let wt=0;wt<6;wt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,$.width,$.height,0,lt,dt,null)}else if(xt){Et&&$t&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ie,bt,$.width,$.height);for(let wt=0;wt<6;wt++){zt=F[wt].mipmaps;for(let ae=0;ae<zt.length;ae++){let ke=zt[ae];R.format!==Jn?lt!==null?Et?ct&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae,0,0,ke.width,ke.height,lt,ke.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae,bt,ke.width,ke.height,0,ke.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae,0,0,ke.width,ke.height,lt,dt,ke.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae,bt,ke.width,ke.height,0,lt,dt,ke.data)}}}else{if(zt=R.mipmaps,Et&&$t){zt.length>0&&ie++;let wt=Vt(F[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ie,bt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(It){Et?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,F[wt].width,F[wt].height,lt,dt,F[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,F[wt].width,F[wt].height,0,lt,dt,F[wt].data);for(let ae=0;ae<zt.length;ae++){let kn=zt[ae].image[wt].image;Et?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae+1,0,0,kn.width,kn.height,lt,dt,kn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae+1,bt,kn.width,kn.height,0,lt,dt,kn.data)}}else{Et?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,lt,dt,F[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,lt,dt,F[wt]);for(let ae=0;ae<zt.length;ae++){let ke=zt[ae];Et?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae+1,0,0,lt,dt,ke.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae+1,bt,lt,dt,ke.image[wt])}}}E(R)&&R.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),gt.__version=nt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function pt(N,R,W,ot,nt,gt){let vt=r.convert(W.format,W.colorSpace),J=r.convert(W.type),Q=S(W.internalFormat,vt,J,W.normalized,W.colorSpace),xt=n.get(R),It=n.get(W);if(It.__renderTarget=R,!xt.__hasExternalTextures){let F=Math.max(1,R.width>>gt),$=Math.max(1,R.height>>gt);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,gt,Q,F,$,R.depth,0,vt,J,null):e.texImage2D(nt,gt,Q,F,$,0,vt,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),mt(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,nt,It.__webglTexture,0,Se(R)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,nt,It.__webglTexture,gt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Gt(N,R,W){if(s.bindRenderbuffer(s.RENDERBUFFER,N),R.depthBuffer){let ot=R.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,gt=_(R.stencilBuffer,nt),vt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;mt(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(R),gt,R.width,R.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(R),gt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,gt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,N)}else{let ot=R.textures;for(let nt=0;nt<ot.length;nt++){let gt=ot[nt],vt=r.convert(gt.format,gt.colorSpace),J=r.convert(gt.type),Q=S(gt.internalFormat,vt,J,gt.normalized,gt.colorSpace);mt(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(R),Q,R.width,R.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(R),Q,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Q,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(N,R,W){let ot=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(R.depthTexture);nt.__renderTarget=R;let gt=ot?R.depthTexture.image[0]:R.depthTexture.image;(!nt.__webglTexture||gt.width!==R.width||gt.height!==R.height)&&(gt.width=R.width,gt.height=R.height,R.depthTexture.needsUpdate=!0),ot?rt(R.depthTexture,0):tt(R.depthTexture,0);let vt=nt.__webglTexture,J=Se(R),Q=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,xt=R.depthTexture.format===hi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===ri)mt(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,Q,vt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,xt,Q,vt,0);else if(R.depthTexture.format===hi)mt(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,Q,vt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,xt,Q,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(N){let R=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let ot=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ot){let nt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),R.__depthDisposeCallback=nt}R.__boundDepthTexture=ot}if(N.depthTexture&&!R.__autoAllocateDepthBuffer)if(W)for(let ot=0;ot<6;ot++)Ut(R.__webglFramebuffer[ot],N,ot);else N.texture.mipmaps.length>0?Ut(R.__webglFramebuffer[0],N,0):Ut(R.__webglFramebuffer,N,0);else if(W){R.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[ot]),R.__webglDepthbuffer[ot]===void 0)R.__webglDepthbuffer[ot]=s.createRenderbuffer(),Gt(R.__webglDepthbuffer[ot],N,!1);else{let nt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=R.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,gt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,gt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),Gt(R.__webglDepthbuffer,N,!1);else{let nt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,gt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,gt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function le(N,R,W){let ot=n.get(N);R!==void 0&&pt(ot.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&ee(N)}function ge(N){let R=N.texture,W=n.get(N),ot=n.get(R);N.addEventListener("dispose",A),I(N);let nt=N.textures,gt=N.isWebGLCubeRenderTarget===!0,vt=nt.length>1;if(vt||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=R.version,a.memory.textures++),gt){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(R.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let Q=0;Q<R.mipmaps.length;Q++)W.__webglFramebuffer[J][Q]=s.createFramebuffer()}else W.__webglFramebuffer[J]=s.createFramebuffer()}else{if(R.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<R.mipmaps.length;J++)W.__webglFramebuffer[J]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(vt)for(let J=0,Q=nt.length;J<Q;J++){let xt=n.get(nt[J]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),a.memory.textures++)}if(N.samples>0&&mt(N)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<nt.length;J++){let Q=nt[J];W.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let xt=r.convert(Q.format,Q.colorSpace),It=r.convert(Q.type),F=S(Q.internalFormat,xt,It,Q.normalized,Q.colorSpace,N.isXRRenderTarget===!0),$=Se(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,F,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,W.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Gt(W.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(gt){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),Xt(s.TEXTURE_CUBE_MAP,R);for(let J=0;J<6;J++)if(R.mipmaps.length>0)for(let Q=0;Q<R.mipmaps.length;Q++)pt(W.__webglFramebuffer[J][Q],N,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else pt(W.__webglFramebuffer[J],N,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);E(R)?b(s.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let J=0,Q=nt.length;J<Q;J++){let xt=nt[J],It=n.get(xt),F=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(F=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(F,It.__webglTexture),Xt(F,xt),pt(W.__webglFramebuffer,N,xt,s.COLOR_ATTACHMENT0+J,F,0),E(xt)&&b(F)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(J=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,ot.__webglTexture),Xt(J,R),R.mipmaps.length>0)for(let Q=0;Q<R.mipmaps.length;Q++)pt(W.__webglFramebuffer[Q],N,R,s.COLOR_ATTACHMENT0,J,Q);else pt(W.__webglFramebuffer,N,R,s.COLOR_ATTACHMENT0,J,0);E(R)?b(J):R.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&ee(N)}function z(N){let R=N.textures;for(let W=0,ot=R.length;W<ot;W++){let nt=R[W];if(E(nt)&&nt.mipmapsAutoUpdate===!0){let gt=T(N),vt=n.get(nt).__webglTexture;e.bindTexture(gt,vt),b(gt),e.unbindTexture()}}}let Ne=[];function ne(N){if(N.samples>0){if(mt(N)===!1){let R=N.textures,W=N.width,ot=N.height,nt=s.COLOR_BUFFER_BIT,gt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=n.get(N),J=R.length>1;if(J)for(let xt=0;xt<R.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let xt=0;xt<R.length;xt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let It=n.get(R[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,It,0)}s.blitFramebuffer(0,0,W,ot,0,0,W,ot,nt,s.NEAREST),l===!0&&(Ne.length=0,Ne.push(s.COLOR_ATTACHMENT0+xt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Ne.push(gt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let xt=0;xt<R.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let It=n.get(R[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,It,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let R=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Se(N){return Math.min(i.maxSamples,N.samples)}function mt(N){let R=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ot(N){let R=a.render.frame;u.get(N)!==R&&(u.set(N,R),N.update())}function Bt(N,R){let W=N.colorSpace,ot=N.format,nt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==us&&W!==Ri&&(he.getTransfer(W)===Ee?(ot!==Jn||nt!==Pn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",W)),R}function Vt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=q,this.getTextureUnits=j,this.setTextureUnits=et,this.setTexture2D=tt,this.setTexture2DArray=at,this.setTexture3D=_t,this.setTextureCube=rt,this.rebindTextures=le,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=mt,this.dispose=D}function Ev(s,t){function e(n,i=Ri){let r,a=he.getTransfer(i);if(n===Pn)return s.UNSIGNED_BYTE;if(n===Qo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sh)return s.BYTE;if(n===Eh)return s.SHORT;if(n===sr)return s.UNSIGNED_SHORT;if(n===Ko)return s.INT;if(n===Zn)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===$n)return s.HALF_FLOAT;if(n===Ah)return s.ALPHA;if(n===Rh)return s.RGB;if(n===Jn)return s.RGBA;if(n===ri)return s.DEPTH_COMPONENT;if(n===hi)return s.DEPTH_STENCIL;if(n===tl)return s.RED;if(n===el)return s.RED_INTEGER;if(n===Xi)return s.RG;if(n===nl)return s.RG_INTEGER;if(n===il)return s.RGBA_INTEGER;if(n===aa||n===oa||n===la||n===ca)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===al||n===ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===ha||n===dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===cl)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ul)return r.COMPRESSED_R11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ha)return r.COMPRESSED_RG11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===El||n===wl||n===Tl||n===Al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Cl||n===Pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Il||n===Ll||n===ua||n===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new nn({vertexShader:wv,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends ai{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null,g=typeof XRWebGLBinding<"u",m=new tu,x={},v=e.getContextAttributes(),E=null,b=null,T=[],S=[],_=new ut,M=null,I=null,y=new ze;y.viewport=new Ae;let w=new ze;w.viewport=new Ae;let A=[y,w],P=new Zo,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let tt=T[G];return tt===void 0&&(tt=new Ys,T[G]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(G){let tt=T[G];return tt===void 0&&(tt=new Ys,T[G]=tt),tt.getGripSpace()},this.getHand=function(G){let tt=T[G];return tt===void 0&&(tt=new Ys,T[G]=tt),tt.getHandSpace()};function B(G){let tt=S.indexOf(G.inputSource);if(tt===-1)return;let at=T[tt];at!==void 0&&(at.update(G.inputSource,G.frame,c||a),at.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",V);for(let G=0;G<T.length;G++){let tt=S[G];tt!==null&&(S[G]=null,T[G].disconnect(tt))}L=null,D=null,m.reset();for(let G in x)delete x[G];if(t.setRenderTarget(E),h=null,f=null,d=null,i=null,b=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),I!==null){let G=I.camera;G.fov=I.fov,G.zoom=I.zoom,G.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(E=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",O),i.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,_t=null,rt=null;v.depth&&(rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=v.stencil?hi:ri,_t=v.stencil?vs:Zn);let Dt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Dt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new en(f.textureWidth,f.textureHeight,{format:Jn,type:Pn,depthTexture:new Ei(f.textureWidth,f.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let at={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(i,e,at),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new en(h.framebufferWidth,h.framebufferHeight,{format:Jn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),St.setContext(i),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(G){for(let tt=0;tt<G.removed.length;tt++){let at=G.removed[tt],_t=S.indexOf(at);_t>=0&&(S[_t]=null,T[_t].disconnect(at))}for(let tt=0;tt<G.added.length;tt++){let at=G.added[tt],_t=S.indexOf(at);if(_t===-1){for(let Dt=0;Dt<T.length;Dt++)if(Dt>=S.length){S.push(at),_t=Dt;break}else if(S[Dt]===null){S[Dt]=at,_t=Dt;break}if(_t===-1)break}let rt=T[_t];rt&&rt.connect(at)}}function H(G,tt){tt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(tt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let tt=G.near,at=G.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(at=m.depthFar)),P.near=w.near=y.near=tt,P.far=w.far=y.far=at,(L!==P.near||D!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,D=P.far),P.layers.mask=G.layers.mask|6,y.layers.mask=P.layers.mask&-5,w.layers.mask=P.layers.mask&-3;let _t=G.parent,rt=P.cameras;H(P,_t);for(let Dt=0;Dt<rt.length;Dt++)H(rt[Dt],_t);P.projectionMatrix.copy(y.projectionMatrix),P.projectionMatrixInverse.copy(y.projectionMatrixInverse),I===null&&G.isPerspectiveCamera&&(I={camera:G,fov:G.fov,zoom:G.zoom}),q(G,P,_t)};function q(G,tt,at){at===null?G.matrix.copy(tt.matrixWorld):(G.matrix.copy(at.matrixWorld),G.matrix.invert(),G.matrix.multiply(tt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(tt.projectionMatrix),G.projectionMatrixInverse.copy(tt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=vo*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(G){return x[G]};let j=null;function et(G,tt){if(u=tt.getViewerPose(c||a),p=tt,u!==null){let at=u.views;h!==null&&(t.setRenderTargetFramebuffer(b,h.framebuffer),t.setRenderTarget(b));let _t=!1;at.length!==P.cameras.length&&(P.cameras.length=0,_t=!0);for(let Ct=0;Ct<at.length;Ct++){let Xt=at[Ct],te=null;if(h!==null)te=h.getViewport(Xt);else{let ft=d.getViewSubImage(f,Xt);te=ft.viewport,Ct===0&&(t.setRenderTargetTextures(b,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(b))}let K=A[Ct];K===void 0&&(K=new ze,K.layers.enable(Ct),K.viewport=new Ae,A[Ct]=K),K.matrix.fromArray(Xt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Xt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(te.x,te.y,te.width,te.height),Ct===0&&(P.matrix.copy(K.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),_t===!0&&P.cameras.push(K)}let rt=i.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let Ct=d.getDepthInformation(at[0]);Ct&&Ct.isValid&&Ct.texture&&m.init(Ct,i.renderState)}if(rt&&rt.includes("camera-access")&&g){t.state.unbindTexture(),d=n.getBinding();for(let Ct=0;Ct<at.length;Ct++){let Xt=at[Ct].camera;if(Xt){let te=x[Xt];te||(te=new Wr,x[Xt]=te);let K=d.getCameraImage(Xt);te.sourceTexture=K}}}}for(let at=0;at<T.length;at++){let _t=S[at],rt=T[at];_t!==null&&rt!==void 0&&rt.update(_t,tt,c||a)}j&&j(G,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),p=null}let St=new Bd;St.setAnimationLoop(et),this.setAnimationLoop=function(G){j=G},this.dispose=function(){}}},Av=new Pt,Zd=new Qt;Zd.set(-1,0,0,0,1,0,0,0,1);function Rv(s,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Fh(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,v,E,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&h(m,x,b)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,v,E):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===sn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===sn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=t.get(x),E=v.envMap,b=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Zd),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,E){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=E*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function h(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===sn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let v=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Cv(s,t,e,n){let i={},r={};function a(v,E){let b=E.program;n.uniformBlockBinding(v,b,i[v.id])}function o(v,E){let b=i[v.id];b===void 0&&(p(v),b=l(v),i[v.id]=b,v.addEventListener("dispose",m));let T=E.program;n.updateUBOMapping(v,T);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let E=s.createBuffer(),b=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,b,T),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(v){let E=i[v.id],b=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let S=0,_=b.length;S<_;S++){let M=b[S];if(Array.isArray(M))for(let I=0,y=M.length;I<y;I++)u(M[I],S,I,T);else u(M,S,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,E,b,T){if(f(v,E,b,T)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let I=0;I<_.length;I++){let y=_[I],w=g(y,!0);d(y,v.__data,M),M+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function d(v,E,b){typeof v=="number"||typeof v=="boolean"?E[b]=v:v.isMatrix3?(E[b]=v.elements[0],E[b+1]=v.elements[1],E[b+2]=v.elements[2],E[b+3]=0,E[b+4]=v.elements[3],E[b+5]=v.elements[4],E[b+6]=v.elements[5],E[b+7]=0,E[b+8]=v.elements[6],E[b+9]=v.elements[7],E[b+10]=v.elements[8],E[b+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-b),b):v.toArray(E,b)}function f(v,E,b,T){let S=v.value,_=E+"_"+b;if(Array.isArray(S)){T[_]===void 0&&(T[_]=[]);let M=T[_],I=!1;for(let y=0;y<S.length;y++)h(S[y],M,y)===!0&&(I=!0);return I}return h(S,T,_)}function h(v,E,b){if(E[b]===void 0)return typeof v=="number"||typeof v=="boolean"?E[b]=v:ArrayBuffer.isView(v)?E[b]=v.slice():E[b]=v.clone(),!0;{let T=E[b];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return E[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let E=v.uniforms,b=0,T=16;for(let _=0,M=E.length;_<M;_++){let I=Array.isArray(E[_])?E[_]:[E[_]];for(let y=0,w=I.length;y<w;y++){let A=I[y],P=Array.isArray(A.value)?A.value:[A.value],L=Array.isArray(E[_])||Array.isArray(A.value),D=b;for(let O=0,V=P.length;O<V;O++){let H=P[O],q=g(H,L),j=b%T,et=j%q.boundary,St=j+et;b+=et,St!==0&&T-St<q.storage&&(b+=T-St),O===0&&(D=b),b+=q.storage}let B=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new B((b-D)/Float32Array.BYTES_PER_ELEMENT),A.__offset=D}}let S=b%T;return S>0&&(b+=T-S),v.__size=b,v.__cache={},this}function g(v,E){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let E=v.target;E.removeEventListener("dispose",m),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function x(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:x}}var Pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function Iv(){return ui===null&&(ui=new Br(Pv,16,16,Xi,$n),ui.name="DFG_LUT",ui.minFilter=je,ui.magFilter=je,ui.wrapS=ii,ui.wrapT=ii,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var Hl=class{constructor(t={}){let{canvas:e=id(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Pn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=h,m=new Set([il,nl,el]),x=new Set([Pn,Zn,sr,vs,Qo,jo]),v=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,_=[],M=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1,A=null,P=null,L=null,D=null;this._outputColorSpace=An;let B=0,O=0,V=null,H=-1,q=null,j=new Ae,et=new Ae,St=null,G=new Zt(0),tt=0,at=e.width,_t=e.height,rt=1,Dt=null,re=null,Ct=new Ae(0,0,at,_t),Xt=new Ae(0,0,at,_t),te=!1,K=new ds,ft=new So,it=!1,At=!1,pt=new Pt,Gt=new U,Ut=new Ae,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function ge(){return V===null?rt:1}let z=n;function Ne(C,k){return e.getContext(C,k)}let ne,Se,mt,Ot,Bt,Vt,N,R,W,ot,nt,gt,vt,J,Q,xt,It,F,$,lt,dt,bt,Et;try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),z===null){let k="webgl2";if(z=Ne(k,C),z===null)throw Ne(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(C){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Yt("WebGLRenderer: "+C.message),C}function $t(){ne=new Gx(z),ne.init(),dt=new Ev(z,ne),Se=new Ix(z,ne,t,dt),mt=new bv(z,ne),Se.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),P=z.createFramebuffer(),L=z.createFramebuffer(),D=z.createFramebuffer(),Ot=new Xx(z),Bt=new lv,Vt=new Sv(z,ne,mt,Bt,Se,dt,Ot),N=new Hx(y),R=new Wm(z),bt=new Cx(z,R),W=new Vx(z,R,Ot,bt),ot=new Yx(z,W,R,bt,Ot),F=new qx(z,Se,Vt),Q=new Lx(Bt),nt=new ov(y,N,ne,Se,bt,Q),gt=new Rv(y,Bt),vt=new hv,J=new gv(ne),It=new Rx(y,N,mt,ot,p,l),xt=new Mv(y,ot,Se),Et=new Cv(z,Ot,Se,mt),$=new Px(z,ne,Ot),lt=new Wx(z,ne,Ot),Ot.programs=nt.programs,y.capabilities=Se,y.extensions=ne,y.properties=Bt,y.renderLists=vt,y.shadowMap=xt,y.state=mt,y.info=Ot}g!==Pn&&(I=new $x(g,e.width,e.height,o,i,r));let ct=new eu(y,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=ne.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ne.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(C){C===void 0||C===rt||(rt=C,this.setSize(at,_t,!1))},this.getSize=function(C){return C.set(at,_t)},this.setSize=function(C,k,Z=!0){if(ct.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=C,_t=k,e.width=Math.floor(C*rt),e.height=Math.floor(k*rt),Z===!0&&(e.style.width=C+"px",e.style.height=k+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(at*rt,_t*rt).floor()},this.setDrawingBufferSize=function(C,k,Z){at=C,_t=k,rt=Z,e.width=Math.floor(C*Z),e.height=Math.floor(k*Z),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,k)},this.setEffects=function(C){if(g===Pn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let k=0;k<C.length;k++)if(C[k].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(j)},this.getViewport=function(C){return C.copy(Ct)},this.setViewport=function(C,k,Z,X){C.isVector4?Ct.set(C.x,C.y,C.z,C.w):Ct.set(C,k,Z,X),mt.viewport(j.copy(Ct).multiplyScalar(ge()).round())},this.getScissor=function(C){return C.copy(Xt)},this.setScissor=function(C,k,Z,X){C.isVector4?Xt.set(C.x,C.y,C.z,C.w):Xt.set(C,k,Z,X),mt.scissor(et.copy(Xt).multiplyScalar(ge()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(C){mt.setScissorTest(te=C)},this.setOpaqueSort=function(C){Dt=C},this.setTransparentSort=function(C){re=C},this.getClearColor=function(C){return C.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,Z=!0){let X=0;if(C){let Y=!1;if(V!==null){let yt=V.texture.format;Y=m.has(yt)}if(Y){let yt=V.texture.type,Lt=x.has(yt),Mt=It.getClearColor(),Rt=It.getClearAlpha(),Ht=Mt.r,Jt=Mt.g,fe=Mt.b;Lt?(v[0]=Ht,v[1]=Jt,v[2]=fe,v[3]=Rt,z.clearBufferuiv(z.COLOR,0,v)):(E[0]=Ht,E[1]=Jt,E[2]=fe,E[3]=Rt,z.clearBufferiv(z.COLOR,0,E))}else X|=z.COLOR_BUFFER_BIT}k&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),A=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),I!==null&&I.dispose(),It.dispose(),vt.dispose(),J.dispose(),Vt.dispose(),Bt.dispose(),N.dispose(),ot.dispose(),W.dispose(),bt.dispose(),Et.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Cu),ct.removeEventListener("sessionend",Pu),is.stop()};function ie(C){C.preventDefault(),Lr("WebGLRenderer: Context Lost."),w=!0}function zt(){Lr("WebGLRenderer: Context Restored."),w=!1;let C=Ot.autoReset,k=xt.enabled,Z=xt.autoUpdate,X=xt.needsUpdate,Y=xt.type;$t(),Ot.autoReset=C,xt.enabled=k,xt.autoUpdate=Z,xt.needsUpdate=X,xt.type=Y}function wt(C){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ae(C){let k=C.target;k.removeEventListener("dispose",ae),ke(k)}function ke(C){kn(C),Bt.remove(C)}function kn(C){let k=Bt.get(C).programs;k!==void 0&&(k.forEach(function(Z){nt.releaseProgram(Z)}),(C.isShaderMaterial||C.isNodeMaterial)&&nt.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,Z,X,Y,yt){k===null&&(k=ee);let Lt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Mt=Cp(C,k,Z,X,Y);mt.setMaterial(X,Lt);let Rt=Z.index,Ht=1;if(X.wireframe===!0){if(Rt=W.getWireframeAttribute(Z),Rt===void 0)return;Ht=2}let Jt=Z.drawRange,fe=Z.attributes.position,Ft=Jt.start*Ht,ce=(Jt.start+Jt.count)*Ht;yt!==null&&(Ft=Math.max(Ft,yt.start*Ht),ce=Math.min(ce,(yt.start+yt.count)*Ht)),Rt!==null?(Ft=Math.max(Ft,0),ce=Math.min(ce,Rt.count)):fe!=null&&(Ft=Math.max(Ft,0),ce=Math.min(ce,fe.count));let Oe=ce-Ft;if(Oe<0||Oe===1/0)return;bt.setup(Y,X,Mt,Z,Rt);let Re,Te=$;if(Rt!==null&&(Re=R.get(Rt),Te=lt,Te.setIndex(Re)),Y.isMesh)X.wireframe===!0?(mt.setLineWidth(X.wireframeLinewidth*ge()),Te.setMode(z.LINES)):Te.setMode(z.TRIANGLES);else if(Y.isLine){let on=X.linewidth;on===void 0&&(on=1),mt.setLineWidth(on*ge()),Y.isLineSegments?Te.setMode(z.LINES):Y.isLineLoop?Te.setMode(z.LINE_LOOP):Te.setMode(z.LINE_STRIP)}else Y.isPoints?Te.setMode(z.POINTS):Y.isSprite&&Te.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Te.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let on=Y._multiDrawStarts,Nt=Y._multiDrawCounts,pn=Y._multiDrawCount,Me=Rt?R.get(Rt).bytesPerElement:1,ss=Bt.get(X).currentProgram.getUniforms();for(let ln=0;ln<pn;ln++)ss.setValue(z,"_gl_DrawID",ln),Te.render(on[ln]/Me,Nt[ln])}else if(Y.isInstancedMesh)Te.renderInstances(Ft,Oe,Y.count);else if(Z.isInstancedBufferGeometry){let on=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Nt=Math.min(Z.instanceCount,on);Te.renderInstances(Ft,Oe,Nt)}else Te.render(Ft,Oe)};function Ru(C,k,Z,X){A!==null&&C.isNodeMaterial&&A.setObject(X,C),it===!0&&Q.setState(C,Z,!1),C.transparent===!0&&C.side===pe&&C.forceSinglePass===!1?(C.side=sn,C.needsUpdate=!0,xr(C,k,X),C.side=Vi,C.needsUpdate=!0,xr(C,k,X),C.side=pe):xr(C,k,X)}this.compile=function(C,k,Z=null){Z===null&&(Z=C),A!==null&&A.renderStart(C,k,Z),S=J.get(Z),S.init(k),M.push(S),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),C!==Z&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),A!==null&&A.updateLights(S.state.lightsArray),At=this.localClippingEnabled,it=Q.init(this.clippingPlanes,At),it===!0&&Q.setGlobalState(this.clippingPlanes,k),A!==null&&xt.render(S.state.shadowsArray,Z,k);let X=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let yt=Y.material;if(yt)if(Array.isArray(yt))for(let Lt=0;Lt<yt.length;Lt++){let Mt=yt[Lt];Ru(Mt,Z,k,Y),X.add(Mt)}else Ru(yt,Z,k,Y),X.add(yt)}),S=M.pop(),A!==null&&A.renderEnd(),X},this.compileAsync=function(C,k,Z=null){let X=this.compile(C,k,Z);return new Promise(Y=>{function yt(){if(X.forEach(function(Lt){let Rt=Bt.get(Lt).currentProgram;(Rt===void 0||Rt.isReady())&&X.delete(Lt)}),X.size===0){Y(C);return}setTimeout(yt,10)}ne.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let bc=null;function Ap(C){bc&&bc(C)}function Cu(){is.stop()}function Pu(){is.start()}let is=new Bd;is.setAnimationLoop(Ap),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(C){bc=C,ct.setAnimationLoop(C),C===null?is.stop():is.start()},ct.addEventListener("sessionstart",Cu),ct.addEventListener("sessionend",Pu),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;A!==null&&A.renderStart(C,k);let Z=ct.enabled===!0&&ct.isPresenting===!0,X=I!==null&&(V===null||Z)&&I.begin(y,V);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(k),k=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,k,V),S=J.get(C,M.length),S.init(k),S.state.textureUnits=Vt.getTextureUnits(),M.push(S),pt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ft.setFromArrayCamera(k):K.setFromProjectionMatrix(pt,Fn,k.reversedDepth),At=this.localClippingEnabled,it=Q.init(this.clippingPlanes,At),T=vt.get(C,_.length),T.init(),_.push(T),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Lt=y.xr.getDepthSensingMesh();Lt!==null&&Sc(Lt,k,-1/0,y.sortObjects)}Sc(C,k,0,y.sortObjects),T.finish(),A!==null&&A.updateLights(S.state.lightsArray),y.sortObjects===!0&&T.sort(Dt,re),le=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,le&&It.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),it===!0&&Q.beginShadows();let Y=S.state.shadowsArray;if(xt.render(Y,C,k),it===!0&&Q.endShadows(),(X&&I.hasRenderPass())===!1){let Lt=T.opaque,Mt=T.transmissive;if(S.setupLights(),k.isArrayCamera){let Rt=k.cameras;if(Mt.length>0)for(let Ht=0,Jt=Rt.length;Ht<Jt;Ht++){let fe=Rt[Ht];Lu(Lt,Mt,C,fe)}le&&It.render(C);for(let Ht=0,Jt=Rt.length;Ht<Jt;Ht++){let fe=Rt[Ht];Iu(T,C,fe,fe.viewport)}}else Mt.length>0&&Lu(Lt,Mt,C,k),le&&It.render(C),Iu(T,C,k)}V!==null&&O===0&&(Vt.updateMultisampleRenderTarget(V),Vt.updateRenderTargetMipmap(V)),X&&I.end(y),C.isScene===!0&&C.onAfterRender(y,C,k),bt.resetDefaultState(),H=-1,q=null,M.pop(),M.length>0?(S=M[M.length-1],Vt.setTextureUnits(S.state.textureUnits),it===!0&&Q.setGlobalState(y.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,A!==null&&A.renderEnd()};function Sc(C,k,Z,X){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let Lt=k.isArrayCamera?ft:K;if(!C.frustumCulled||C.intersectsFrustum(Lt)){X&&Ut.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pt);let Mt=ot.update(C),Rt=C.material;Rt.visible&&T.push(C,Mt,Rt,Z,Ut.z,null,k)}}else if(C.isMesh||C.isLine||C.isPoints){let Lt=k.isArrayCamera?ft:K;if(!C.frustumCulled||C.intersectsFrustum(Lt)){let Mt=ot.update(C),Rt=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ut.copy(C.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ut.copy(Mt.boundingSphere.center)),Ut.applyMatrix4(C.matrixWorld).applyMatrix4(pt)),Array.isArray(Rt)){let Ht=Mt.groups;for(let Jt=0,fe=Ht.length;Jt<fe;Jt++){let Ft=Ht[Jt],ce=Rt[Ft.materialIndex];ce&&ce.visible&&T.push(C,Mt,ce,Z,Ut.z,Ft,k)}}else Rt.visible&&T.push(C,Mt,Rt,Z,Ut.z,null,k)}}}let yt=C.children;for(let Lt=0,Mt=yt.length;Lt<Mt;Lt++)Sc(yt[Lt],k,Z,X)}function Iu(C,k,Z,X){let{opaque:Y,transmissive:yt,transparent:Lt}=C;S.setupLightsView(Z),it===!0&&Q.setGlobalState(y.clippingPlanes,Z),X&&mt.viewport(j.copy(X)),Y.length>0&&Ta(Y,k,Z),yt.length>0&&Ta(yt,k,Z),Lt.length>0&&Ta(Lt,k,Z),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Lu(C,k,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Ft=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new en(1,1,{generateMipmaps:!0,type:Ft?$n:Pn,minFilter:_s,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let yt=S.state.transmissionRenderTarget[X.id],Lt=X.viewport||j;yt.setSize(Lt.z*y.transmissionResolutionScale,Lt.w*y.transmissionResolutionScale);let Mt=y.getRenderTarget(),Rt=y.getActiveCubeFace(),Ht=y.getActiveMipmapLevel();y.setRenderTarget(yt),y.getClearColor(G),tt=y.getClearAlpha(),tt<1&&y.setClearColor(16777215,.5),y.clear(),le&&It.render(Z);let Jt=y.toneMapping;y.toneMapping=ci;let fe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),it===!0&&Q.setGlobalState(y.clippingPlanes,X),Ta(C,Z,X),Vt.updateMultisampleRenderTarget(yt),Vt.updateRenderTargetMipmap(yt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ce=0,Oe=k.length;ce<Oe;ce++){let Re=k[ce],{object:Te,geometry:on,material:Nt,group:pn}=Re;if(Nt.side===pe&&Te.layers.test(X.layers)){let Me=Nt.side;Nt.side=sn,Nt.needsUpdate=!0,Nu(Te,Z,X,on,Nt,pn),Nt.side=Me,Nt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Vt.updateMultisampleRenderTarget(yt),Vt.updateRenderTargetMipmap(yt))}y.setRenderTarget(Mt,Rt,Ht),y.setClearColor(G,tt),fe!==void 0&&(X.viewport=fe),y.toneMapping=Jt}function Ta(C,k,Z){let X=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,yt=C.length;Y<yt;Y++){let Lt=C[Y],{object:Mt,geometry:Rt,group:Ht}=Lt,Jt=Lt.material;Jt.allowOverride===!0&&X!==null&&(Jt=X),Mt.layers.test(Z.layers)&&Nu(Mt,k,Z,Rt,Jt,Ht)}}function Nu(C,k,Z,X,Y,yt){A!==null&&Y.isNodeMaterial&&A.setObject(C,Y),C.onBeforeRender(y,k,Z,X,Y,yt),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(y,k,Z,X,C,yt),Y.transparent===!0&&Y.side===pe&&Y.forceSinglePass===!1?(Y.side=sn,Y.needsUpdate=!0,y.renderBufferDirect(Z,k,X,Y,C,yt),Y.side=Vi,Y.needsUpdate=!0,y.renderBufferDirect(Z,k,X,Y,C,yt),Y.side=pe):y.renderBufferDirect(Z,k,X,Y,C,yt),C.onAfterRender(y,k,Z,X,Y,yt)}function Du(C){let k=0;for(let Z of C)Z.texture!==null&&k++;return k}function xr(C,k,Z){k.isScene!==!0&&(k=ee);let X=Bt.get(C),Y=S.state.lights,yt=S.state.shadowsArray,Lt=Y.state.version,Mt=nt.getParameters(C,Y.state,yt,k,Z,S.state.lightProbeGridArray),Rt=nt.getProgramCacheKey(Mt),Ht=X.programs;X.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;let Jt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;X.envMap=N.get(C.envMap||X.environment,Jt),X.envMapRotation=X.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Ht===void 0&&(C.addEventListener("dispose",ae),Ht=new Map,X.programs=Ht,X.programVariants=new Map);let fe=Ht.get(Rt);if(fe!==void 0){if(X.currentProgram===fe&&X.lightsStateVersion===Lt)return Fu(C,Mt),fe}else Mt.uniforms=nt.getUniforms(C),A!==null&&C.isNodeMaterial&&A.build(C,Z,Mt),C.onBeforeCompile(Mt,y),fe=nt.acquireProgram(Mt,Rt),Ht.set(Rt,fe),X.uniforms=Mt.uniforms;let Ft=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ft.clippingPlanes=Q.uniform),Fu(C,Mt),X.needsLights=Ip(C),X.lightsStateVersion=Lt,X.needsLights&&(Ft.ambientLightColor.value=Y.state.ambient,Ft.sunLights.value=Y.state.sun,Ft.sunLightShadows.value=Y.state.sunShadow,Ft.directionalLights.value=Y.state.directional,Ft.directionalLightShadows.value=Y.state.directionalShadow,Ft.spotLights.value=Y.state.spot,Ft.spotLightShadows.value=Y.state.spotShadow,Ft.rectAreaLights.value=Y.state.rectArea,Ft.ltc_1.value=Y.state.rectAreaLTC1,Ft.ltc_2.value=Y.state.rectAreaLTC2,Ft.pointLights.value=Y.state.point,Ft.pointLightShadows.value=Y.state.pointShadow,Ft.hemisphereLights.value=Y.state.hemi,Ft.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ft.sunShadowCascade.value=Y.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Y.state.spotLightMatrix,Ft.spotLightMap.value=Y.state.spotLightMap,Ft.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Du(S.state.lightProbeGridArray),X.currentProgram=fe,X.uniformsList=null,fe}function Rp(C,k,Z,X,Y){let yt=Bt.get(C),Lt=yt.currentProgram.id+","+X+","+Y,Mt=yt.programVariants.get(Lt);return Mt===void 0?(Mt=xr(C,k,Z),yt.programVariants.set(Lt,Mt)):(yt.currentProgram=Mt,yt.uniformsList=null,yt.outputColorSpace=X,yt.toneMapping=Y),Mt}function Uu(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=rr.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function Fu(C,k){let Z=Bt.get(C);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function Cp(C,k,Z,X,Y){k.isScene!==!0&&(k=ee),Vt.resetTextureUnits();let yt=k.fog,Lt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,Mt=V===null?y.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:he.workingColorSpace,Rt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ht=N.get(X.envMap||Lt,Rt),Jt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,fe=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ft=!!Z.morphAttributes.position,ce=!!Z.morphAttributes.normal,Oe=!!Z.morphAttributes.color,Re=ci;X.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Re=y.toneMapping);let Te=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,on=Te!==void 0?Te.length:0,Nt=Bt.get(X),pn=S.state.lights;if(it===!0&&(At===!0||C!==q)){let Pe=C===q&&X.id===H;Q.setState(X,C,Pe)}let Me=!1,ss=!1;X.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==pn.state.version||Y.isBatchedMesh&&Nt.batching===!1||!Y.isBatchedMesh&&Nt.batching===!0||Y.isBatchedMesh&&Nt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Nt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Nt.instancing===!1||!Y.isInstancedMesh&&Nt.instancing===!0||Y.isSkinnedMesh&&Nt.skinning===!1||!Y.isSkinnedMesh&&Nt.skinning===!0||Y.isInstancedMesh&&Nt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Nt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Nt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Nt.instancingMorph===!1&&Y.morphTexture!==null||Nt.envMap!==Ht||X.fog===!0&&Nt.fog!==yt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Q.numPlanes||Nt.numIntersection!==Q.numIntersection)||Nt.vertexAlphas!==Jt||Nt.vertexTangents!==fe||Nt.morphTargets!==Ft||Nt.morphNormals!==ce||Nt.morphColors!==Oe||Nt.morphTargetsCount!==on||Nt.numLightProbeGrids!==Du(S.state.lightProbeGridArray)?Me=!0:(Nt.outputColorSpace!==Mt||Nt.toneMapping!==Re)&&(ss=!0):(Me=!0,Nt.__version=X.version);let ln=Nt.currentProgram;(Me===!0||ss===!0)&&(ln=ss===!0?Rp(X,k,Y,Mt,Re):xr(X,k,Y),A&&X.isNodeMaterial&&A.onUpdateProgram(X,ln,Nt));let Aa=!1,Ni=!1,rs=!1,xe=ln.getUniforms(),Qe=Nt.uniforms;if(mt.useProgram(ln.program)&&(Aa=!0,Ni=!0,rs=!0),X.id!==H&&(H=X.id,Ni=!0),Aa||q!==C){mt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),xe.setValue(z,"projectionMatrix",C.projectionMatrix),xe.setValue(z,"viewMatrix",C.matrixWorldInverse);let qe=xe.map.cameraPosition;qe!==void 0&&qe.setValue(z,Gt.setFromMatrixPosition(C.matrixWorld)),Se.logarithmicDepthBuffer&&xe.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&xe.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),q!==C&&(q=C,Ni=!0,rs=!0)}if(Nt.needsLights&&(pn.state.sunShadowMap.length>0&&xe.setValue(z,"sunShadowMap",pn.state.sunShadowMap,Vt),pn.state.directionalShadowMap.length>0&&xe.setValue(z,"directionalShadowMap",pn.state.directionalShadowMap,Vt),pn.state.spotShadowMap.length>0&&xe.setValue(z,"spotShadowMap",pn.state.spotShadowMap,Vt),pn.state.pointShadowMap.length>0&&xe.setValue(z,"pointShadowMap",pn.state.pointShadowMap,Vt)),Y.isSkinnedMesh){xe.setOptional(z,Y,"bindMatrix"),xe.setOptional(z,Y,"bindMatrixInverse");let Pe=Y.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),xe.setValue(z,"boneTexture",Pe.boneTexture,Vt))}Y.isBatchedMesh&&(xe.setOptional(z,Y,"batchingTexture"),xe.setValue(z,"batchingTexture",Y._matricesTexture,Vt),xe.setOptional(z,Y,"batchingIdTexture"),xe.setValue(z,"batchingIdTexture",Y._indirectTexture,Vt),xe.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&xe.setValue(z,"batchingColorTexture",Y._colorsTexture,Vt));let Hn=Z.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&F.update(Y,Z,ln),(Ni||Nt.receiveShadow!==Y.receiveShadow)&&(Nt.receiveShadow=Y.receiveShadow,xe.setValue(z,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&(Qe.envMapIntensity.value=k.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=Iv()),Ni){if(xe.setValue(z,"toneMappingExposure",y.toneMappingExposure),Nt.needsLights&&Pp(Qe,rs),yt&&X.fog===!0&&gt.refreshFogUniforms(Qe,yt),gt.refreshMaterialUniforms(Qe,X,rt,_t,S.state.transmissionRenderTarget[C.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Pe=b,qe=0;for(let ti of S.state.lightProbeGridArray)ti.texture!==null&&(Pe.textures[qe]=ti.texture,Pe.min[qe]=ti.boundingBox.min,Pe.max[qe]=ti.boundingBox.max,Pe.resolution[qe]=ti.resolution,Pe.intensity[qe]=ti.intensity,qe++);for(let ti in Pe)Pe[ti].length=qe;Qe.probesSH.value=Pe.textures,Qe.probesMin.value=Pe.min,Qe.probesMax.value=Pe.max,Qe.probesResolution.value=Pe.resolution,Qe.probesIntensity.value=Pe.intensity}rr.upload(z,Uu(Nt),Qe,Vt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(rr.upload(z,Uu(Nt),Qe,Vt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&xe.setValue(z,"center",Y.center),xe.setValue(z,"modelViewMatrix",Y.modelViewMatrix),xe.setValue(z,"normalMatrix",Y.normalMatrix),xe.setValue(z,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Pe=X.uniformsGroups;for(let qe=0,ti=Pe.length;qe<ti;qe++){let Bu=Pe[qe];Et.update(Bu,ln),Et.bind(Bu,ln)}}return ln}function Pp(C,k){C.ambientLightColor.needsUpdate=k,C.sunLights.needsUpdate=k,C.sunLightShadows.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function Ip(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(C,k,Z){let X=Bt.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Bt.get(C.texture).__webglTexture=k,Bt.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){let Z=Bt.get(C);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,Z=0){V=C,B=k,O=Z;let X=null,Y=!1,yt=!1;if(C){let Mt=Bt.get(C);if(Mt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(z.FRAMEBUFFER,Mt.__webglFramebuffer),j.copy(C.viewport),et.copy(C.scissor),St=C.scissorTest,mt.viewport(j),mt.scissor(et),mt.setScissorTest(St),H=-1;return}else if(Mt.__webglFramebuffer===void 0)Vt.setupRenderTarget(C);else if(Mt.__hasExternalTextures)Vt.rebindTextures(C,Bt.get(C.texture).__webglTexture,Bt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Jt=C.depthTexture;if(Mt.__boundDepthTexture!==Jt){if(Jt!==null&&Bt.has(Jt)&&(C.width!==Jt.image.width||C.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(C)}}let Rt=C.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(yt=!0);let Ht=Bt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ht[k])?X=Ht[k][Z]:X=Ht[k],Y=!0):C.samples>0&&Vt.useMultisampledRTT(C)===!1?X=Bt.get(C).__webglMultisampledFramebuffer:Array.isArray(Ht)?X=Ht[Z]:X=Ht,j.copy(C.viewport),et.copy(C.scissor),St=C.scissorTest}else j.copy(Ct).multiplyScalar(rt).round(),et.copy(Xt).multiplyScalar(rt).round(),St=te;if(Z!==0&&(X=P),mt.bindFramebuffer(z.FRAMEBUFFER,X)&&mt.drawBuffers(C,X),mt.viewport(j),mt.scissor(et),mt.setScissorTest(St),Y){let Mt=Bt.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Mt.__webglTexture,Z)}else if(yt){let Mt=k;for(let Rt=0;Rt<C.textures.length;Rt++){let Ht=Bt.get(C.textures[Rt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Rt,Ht.__webglTexture,Z,Mt)}}else if(C!==null&&Z!==0){let Mt=Bt.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mt.__webglTexture,Z)}H=-1};function Ou(C){let k=Bt.get(C);return(k.__readFormat!==C.format||k.__readType!==C.type)&&(k.__readFormat=C.format,k.__readType=C.type,k.__formatReadable=Se.textureFormatReadable(C.format),k.__typeReadable=Se.textureTypeReadable(C.type)),k}this.readRenderTargetPixels=function(C,k,Z,X,Y,yt,Lt,Mt=0){if(!(C&&C.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Ht=mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);mt.bindFramebuffer(z.READ_FRAMEBUFFER,Rt);try{let Jt=C.textures[Mt],fe=Jt.format,Ft=Jt.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);let ce=Ou(Jt);if(ce.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-X&&Z>=0&&Z<=C.height-Y&&z.readPixels(k,Z,X,Y,dt.convert(fe),dt.convert(Ft),yt)}finally{mt.bindFramebuffer(z.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(C,k,Z,X,Y,yt,Lt,Mt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(k>=0&&k<=C.width-X&&Z>=0&&Z<=C.height-Y){let Ht=mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);mt.bindFramebuffer(z.READ_FRAMEBUFFER,Rt);let Jt=C.textures[Mt],fe=Jt.format,Ft=Jt.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);let ce=Ou(Jt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Oe),z.bufferData(z.PIXEL_PACK_BUFFER,yt.byteLength,z.STREAM_READ),z.readPixels(k,Z,X,Y,dt.convert(fe),dt.convert(Ft),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(z.READ_FRAMEBUFFER,Ht);let Re=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await rd(z,Re,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Oe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,yt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Oe),z.deleteSync(Re),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,Z=0){let X=Math.pow(2,-Z),Y=Math.floor(C.image.width*X),yt=Math.floor(C.image.height*X),Lt=k!==null?k.x:0,Mt=k!==null?k.y:0;Vt.setTexture2D(C,0),mt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,Lt,Mt,Y,yt),mt.unbindTexture()},this.copyTextureToTexture=function(C,k,Z=null,X=null,Y=0,yt=0){let Lt,Mt,Rt,Ht,Jt,fe,Ft,ce,Oe,Re=C.isCompressedTexture?C.mipmaps[yt]:C.image;if(Z!==null)Lt=Z.max.x-Z.min.x,Mt=Z.max.y-Z.min.y,Rt=Z.isBox3?Z.max.z-Z.min.z:1,Ht=Z.min.x,Jt=Z.min.y,fe=Z.isBox3?Z.min.z:0;else{let xe=Math.pow(2,-Y);Lt=Math.floor(C.width*xe),Mt=Math.floor(C.height*xe),C.isDataArrayTexture?Rt=Re.depth:C.isData3DTexture?Rt=Math.floor(Re.depth*xe):Rt=1,Ht=0,Jt=0,fe=0}X!==null?(Ft=X.x,ce=X.y,Oe=X.z):(Ft=0,ce=0,Oe=0);let Te=dt.convert(k.format),on=dt.convert(k.type),Nt;k.isData3DTexture?(Vt.setTexture3D(k,0),Nt=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Vt.setTexture2DArray(k,0),Nt=z.TEXTURE_2D_ARRAY):(Vt.setTexture2D(k,0),Nt=z.TEXTURE_2D),mt.activeTexture(z.TEXTURE0),mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),mt.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let pn=mt.getParameter(z.UNPACK_ROW_LENGTH),Me=mt.getParameter(z.UNPACK_IMAGE_HEIGHT),ss=mt.getParameter(z.UNPACK_SKIP_PIXELS),ln=mt.getParameter(z.UNPACK_SKIP_ROWS),Aa=mt.getParameter(z.UNPACK_SKIP_IMAGES);mt.pixelStorei(z.UNPACK_ROW_LENGTH,Re.width),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Re.height),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ht),mt.pixelStorei(z.UNPACK_SKIP_ROWS,Jt),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,fe);let Ni=C.isDataArrayTexture||C.isData3DTexture,rs=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){let xe=Bt.get(C),Qe=Bt.get(k),Hn=Bt.get(xe.__renderTarget),Pe=Bt.get(Qe.__renderTarget);mt.bindFramebuffer(z.READ_FRAMEBUFFER,Hn.__webglFramebuffer),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let qe=0;qe<Rt;qe++)Ni&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.get(C).__webglTexture,Y,fe+qe),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.get(k).__webglTexture,yt,Oe+qe)),z.blitFramebuffer(Ht,Jt,Ht+Lt,Jt+Mt,Ft,ce,Ft+Lt,ce+Mt,z.DEPTH_BUFFER_BIT,z.NEAREST);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||C.isRenderTargetTexture||Bt.has(C)){let xe=Bt.get(C),Qe=Bt.get(k);mt.bindFramebuffer(z.READ_FRAMEBUFFER,L),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,D);for(let Hn=0;Hn<Rt;Hn++)Ni?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xe.__webglTexture,Y,fe+Hn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xe.__webglTexture,Y),rs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qe.__webglTexture,yt,Oe+Hn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Qe.__webglTexture,yt),Y!==0?z.blitFramebuffer(Ht,Jt,Ht+Lt,Jt+Mt,Ft,ce,Ft+Lt,ce+Mt,z.COLOR_BUFFER_BIT,z.NEAREST):rs?z.copyTexSubImage3D(Nt,yt,Ft,ce,Oe+Hn,Ht,Jt,Lt,Mt):z.copyTexSubImage2D(Nt,yt,Ft,ce,Ht,Jt,Lt,Mt);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else rs?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(Nt,yt,Ft,ce,Oe,Lt,Mt,Rt,Te,on,Re.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,yt,Ft,ce,Oe,Re.width,Re.height,Rt,Te,Re.data):z.texSubImage3D(Nt,yt,Ft,ce,Oe,Lt,Mt,Rt,Te,on,Re):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,yt,Ft,ce,Lt,Mt,Te,on,Re.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,yt,Ft,ce,Re.width,Re.height,Te,Re.data):z.texSubImage2D(z.TEXTURE_2D,yt,Ft,ce,Lt,Mt,Te,on,Re);mt.pixelStorei(z.UNPACK_ROW_LENGTH,pn),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,ss),mt.pixelStorei(z.UNPACK_SKIP_ROWS,ln),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,Aa),yt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Nt),mt.unbindTexture()},this.initRenderTarget=function(C){Bt.get(C).__webglFramebuffer===void 0&&Vt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Vt.setTextureCube(C,0):C.isData3DTexture?Vt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Vt.setTexture2DArray(C,0):Vt.setTexture2D(C,0),mt.unbindTexture()},this.resetState=function(){B=0,O=0,V=null,mt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};he.enabled=!1;var Lv={u2:Uint16Array,i2:Int16Array,u1:Uint8Array,f4:Float32Array,u4:Uint32Array,i4:Int32Array};async function $d(s,t){let e=await fetch(s);if(!e.ok)throw new Error("\uB9F5 \uD30C\uC77C\uC744 \uBC1B\uC9C0 \uBABB\uD588\uC5B4\uC694 ("+e.status+")");let n=+e.headers.get("content-length")||17e5,i=[],r=0,a=e.body.getReader();for(;;){let{done:p,value:g}=await a.read();if(p)break;i.push(g),r+=g.length,t(Math.min(1,r/n))}let o=new Blob(i),l=new Uint8Array(await o.slice(0,2).arrayBuffer()),c;l[0]===31&&l[1]===139?c=await new Response(o.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():c=await o.arrayBuffer();let u=new DataView(c).getUint32(0,!0),d=JSON.parse(new TextDecoder().decode(new Uint8Array(c,4,u))),f=4+u;f+=(4-f%4)%4;let h={meta:d.meta};for(let p in d)if(p!=="meta"){let[g,m,x]=d[p];h[p]=new Lv[x](c,f+g,m)}return h}var Wl=class{constructor(t){var u;this.D=t;let e=t.eh,n=t.ep;this.p=n,this.edges=[];let i=this.out=Array.from({length:t.meta.nodes},()=>[]);this.grid=new Map;for(let d=0,f=0;f<e.length;d++,f+=12){let h={i:d,a:e[f],b:e[f+1],o:e[f+2],n:e[f+3],dir:e[f+4],lanes:e[f+5],w:e[f+6]/100,lw:e[f+7]/100,name:t.meta.names[e[f+8]],spd:e[f+9],cls:e[f+10],link:e[f+11],sig:[],cum:null,len:0,hi:0};h.cum=new Float32Array(h.n);for(let g=0;g<h.n;g++){let m=(h.o+g)*3;h.hi=Math.max(h.hi,n[m+1]),g&&(h.len+=Math.hypot(n[m]-n[m-3],n[m+2]-n[m-1]),h.cum[g]=h.len,this.addCell(h,g-1))}let p=h.tg=new Float32Array(h.n*2);for(let g=0;g<h.n;g++){let m=0,x=0;for(let E of[g-1,g])if(E>=0&&E<h.n-1){let b=(h.o+E)*3,T=n[b+3]-n[b],S=n[b+5]-n[b+2],_=Math.hypot(T,S)||1;m+=T/_,x+=S/_}let v=Math.hypot(m,x)||1;p[g*2]=m/v,p[g*2+1]=x/v}if(h.hi>0){h.sl=new Float32Array(h.n);for(let g=0;g<h.n;g++){let m=Math.max(0,g-1),x=Math.min(h.n-1,g+1),v=(E,b)=>(n[(h.o+b)*3+1]-n[(h.o+E)*3+1])/(h.cum[b]-h.cum[E]||1);if(g&&g<h.n-1){let E=h.cum[g]-h.cum[m],b=h.cum[x]-h.cum[g];h.sl[g]=(v(m,g)*b+v(g,x)*E)/(E+b||1)}else h.sl[g]=v(m,x)}}this.edges.push(h),i[h.a].push([h,1]),h.dir||i[h.b].push([h,-1])}let[r,a,o,l,c]=t.meta.mask;Object.assign(this,{mx:r,mz:a,ms:o,mw:l,mh:c});for(let d=0;d<t.by.length;d+=5)((u=this.edges[t.by[d]]).bay||(u.bay=[])).push({b:t.by[d+1],off:t.by[d+2],lb:t.by[d+3],lt:t.by[d+4]});for(let d of this.edges)d.bay?.length>1&&(d.wide=d.len-d.bay.reduce((f,h)=>f+h.off+h.lb,0)<110);this.signals=[];for(let d=0;d<t.sg.length;d+=4){let f={id:d/4,x:t.sg[d],z:t.sg[d+1],ap:[],xw:[]};for(let h=0;h<t.sg[d+3];h++){let p=(t.sg[d+2]+h)*8,g=this.edges[t.sa[p]],m=g.lanes+t.sa[p+6],x=[];for(let E=0;E<m;E++)x.push(t.sa[p+5]>>3*E&7);let v={e:g,dir:t.sa[p+1]?1:-1,ph:t.sa[p+2],off:t.sa[p+3],mv:t.sa[p+4],lanes:x,bay:t.sa[p+6],s:f};f.ap.push(v),g.sig.push(v)}this.signals.push(f)}for(let d=0;d<t.xw.length;d+=4)this.signals[t.xw[d]].xw.push({e:this.edges[t.xw[d+1]],b:t.xw[d+2],off:t.xw[d+3]});for(let d of this.signals)this.plan(d)}legAng(t,e){let n={},i=Math.min(25,t.len*.8);this.at(t,e?t.len:0,n);let r=n.x,a=n.z;return this.at(t,e?t.len-i:i,n),Math.atan2(n.z-a,n.x-r)}turn(t,e){let n=e-this.legAng(t.e,t.dir>0)-Math.PI;return n=Math.atan2(Math.sin(n),Math.cos(n)),Math.abs(n)<.7?2:n>=.7&&n<2.6?4:n<=-.7&&n>-2.6?1:0}routes(t){let e={},n={};for(let i of t.s.xw){if(i.e===t.e||i.b&&i.e.dir)continue;let r=this.turn(t,i.ang);if(!r||!(t.mv&r))continue;let a=Math.abs(Math.cos(i.ang-this.legAng(t.e,t.dir>0))),o=(r===2?1-a:a)+(i.e.link?1:0);o>=n[r]||(n[r]=o,e[r]={e:i.e,dir:i.b?-1:1,s0:Math.min(Math.max(2,i.off-3),i.e.len*.7)})}return e}plan(t){for(let r of t.xw)r.ang=this.legAng(r.e,r.b);for(let r of t.ap)r.rt=this.routes(r);let e=t.phases=[],n=(r,a,o)=>{(r.length||a.length)&&e.push({S:new Set(r),L:new Set(a),d:o})};for(let r of[0,1]){let a=t.ap.filter(f=>f.ph===r),o=a.filter(f=>!(f.mv&2)),l=a.filter(f=>f.mv&2),c=l.filter(f=>f.mv&1),d=(l.some(f=>f.e.cls===1)?24:18)+t.id%4*2;if(l.length)if(!c.length)n(l,[],d);else if(c.every(f=>f.lanes[0]===1)){let f=c.length===1&&l.length>1?c:[];l.length===1?n(l,c,d):t.id%3?(n(l,[],d),n(f,c,11)):(n(f,c,11),n(l,[],d))}else if(l.every(f=>f.lanes.length===1)&&l.length>1)n(l,[],d),c.forEach(f=>f.perm=!0);else for(let f of l)n([f],f.mv&1?[f]:[],17);for(let f of o)n([],[f],14)}e.length===1&&e.push({S:new Set,L:new Set,d:14});for(let r of e)r.R=new Set;let i=0;for(let r of e)r.t=i,i+=r.d+4;t.cy=i,t.of=t.id*17.3%i;for(let r of t.xw)r.on=e.map(a=>!t.ap.some(o=>{let l=a.S.has(o),c=a.L.has(o);if(!l&&!c)return!1;if(Math.cos(this.legAng(o.e,o.dir>0)-r.ang)>.8)return!0;let u=this.turn(o,r.ang);return u===2&&l||u===1&&c}));for(let r of t.ap){if(r.rs=!1,r.lanes[r.lanes.length-1]!==4||!(r.mv&2)||!r.rt[4])continue;let a=t.xw.find(o=>o.e===r.rt[4].e);a&&(e.forEach((o,l)=>{!a.on[l]&&!t.ap.some(c=>c!==r&&(this.turn(c,a.ang)===2&&o.S.has(c)||this.turn(c,a.ang)===1&&(o.L.has(c)||c.perm&&o.S.has(c))))&&o.R.add(r)}),r.rs=e.some(o=>o.R.has(r)))}}inBay(t,e){return!!t.bay?.some(n=>(n.b?t.len-e:e)<n.off+n.lb+n.lt*.4)}bayAt(t,e){if(!t.bay)return 0;if(t.wide)return 1;let n=0;for(let i of t.bay){let r=i.b?t.len-e:e,a=(i.off+i.lb+i.lt-r)/i.lt;n=Math.max(n,a<0?0:a>1?1:a)}return n*n*(3-2*n)}hAt(t,e,n,i){let r=this.p,a=(t.o+e)*3+1,o=r[a],l=r[a+3];if(!t.sl)return o+(l-o)*n;let c=n*n,u=c*n;return o*(2*u-3*c+1)+l*(3*c-2*u)+i*(t.sl[e]*(u-2*c+n)+t.sl[e+1]*(u-c))}addCell(t,e){let n=this.p,i=(t.o+e)*3,r=t.w/2+2,a=Math.min(n[i],n[i+3])-r,o=Math.max(n[i],n[i+3])+r,l=Math.min(n[i+2],n[i+5])-r,c=Math.max(n[i+2],n[i+5])+r;for(let u=Math.floor(a/32);u<=Math.floor(o/32);u++)for(let d=Math.floor(l/32);d<=Math.floor(c/32);d++){let f=u*4096+d,h=this.grid.get(f);h||this.grid.set(f,h=[]),h.push(t,e)}}each(t,e,n){let i=this.grid.get(Math.floor(t/32)*4096+Math.floor(e/32));if(!i)return;let r=this.p;for(let a=0;a<i.length;a+=2){let o=i[a],l=i[a+1],c=(o.o+l)*3,u=r[c+3]-r[c],d=r[c+5]-r[c+2],f=u*u+d*d||1,h=((t-r[c])*u+(e-r[c+2])*d)/f,p=h;h=h<0?0:h>1?1:h;let g=t-r[c]-u*h,m=e-r[c+2]-d*h,x=Math.sqrt(f),v=Math.hypot(g,m),E=-d*g+u*m>=0?1:-1;n(o,o.cum[l]+x*h,v*E,this.hAt(o,l,h,x),u/x,d/x,l===0&&p<0||l===o.n-2&&p>1?Math.abs(p-h)*x:0)}}nearest(t,e,n,i=1.2,r=0,a=0){let o=null,l=1e9;return this.each(t,e,(c,u,d,f,h,p)=>{if(Math.abs(f-n)>i)return;let g=Math.max(0,Math.abs(d)-c.w/2)*3+Math.abs(d)*.3+c.cls*.4;if(r||a){let m=h*r+p*a;g+=(1-(c.dir?m:Math.abs(m)))*4}g<l&&(l=g,o={e:c,s:u,lat:d,h:f,dx:h,dz:p})}),o}surface(t,e,n,i=0,r=0,a=null){let o=null,l=null,c=1e9,u=null,d=1e9,f=!1,h=0,p=0,g=null,m=null,x=0,v=0,E=0,b=0,T=0,S=0,_=()=>{if(!m)return;let M=m,I=E,y=Math.abs(x)-(M.w/2+(M.bay?1.5*this.bayAt(M,v):0)+(I>.5?-.15:.3)),w=Math.abs(I-n),A={e:M,h:I,lat:x,over:y,dx:b,dz:T};if(M===a&&y<=.5&&S<=.25&&w<1&&(o=A),y<=0)if(w<.75)if(S>.25||M.dir&&I>.3&&b*i+T*r<-.6)(!g||w<Math.abs(g.h-n))&&(g=A);else{let P=Math.min(1.5,.02-y)**2;h+=I*P,p+=P,w<c&&(c=w,l=A)}else I>n&&I<n+2.4&&(f=!0);w<1.4&&y<d&&(d=y,u=A)};if(this.each(t,e,(M,I,y,w,A,P,L)=>{M!==m&&(_(),m=null),(!m||Math.abs(y)<Math.abs(x))&&(m=M,x=y,v=I,E=w,b=A,T=P,S=L)}),_(),o&&a.hi>.06&&(o.over<=0||l))return{ok:!0,h:o.h,road:o};if(l){if(l.e.hi>.06||n>.4)return{ok:!0,h:h/p,road:l};let M=l.over<-.3?0:this.raised(t,e);return{ok:!0,h:M*.14,road:l,raised:M>.02&&M<.98}}return g?{ok:!0,h:g.h,road:g}:n>.8?{ok:!1,rail:u,h:n}:f?{ok:!1,rail:null,h:n}:this.blocked(t,e)?{ok:!1,rail:null,h:0}:this.flat(t,e)}flat(t,e){let n=this.raised(t,e);return{ok:!0,h:n*.14,road:null,raised:n>.02&&n<.98,pave:n>.5}}raised(t,e){let[n,i,r,a]=this.D.meta.rz,o=this.D.rz,l=r+7>>3,c=(g,m)=>g<0||m<0||g>=r||m>=a?0:o[m*l+(g>>3)]>>7-(g&7)&1;t-=n+.5,e-=i+.5;let u=Math.floor(t),d=Math.floor(e),f=t-u,h=e-d,p=((c(u,d)*(1-f)+c(u+1,d)*f)*(1-h)+(c(u,d+1)*(1-f)+c(u+1,d+1)*f)*h-.5)/.4;return p<=0?0:p>=1?1:p}blocked(t,e){let n=Math.floor((t-this.mx)/this.ms),i=Math.floor((e-this.mz)/this.ms);if(n<0||i<0||n>=this.mw||i>=this.mh)return!0;let r=i*this.mw+n;return(this.D.mask[r>>3]>>7-(r&7)&1)===1}at(t,e,n){let i=this.p,r=t.cum;e=e<0?0:e>t.len?t.len:e;let a=0,o=t.n-1;for(;o-a>1;){let m=a+o>>1;r[m]<=e?a=m:o=m}let l=(t.o+a)*3,c=r[a+1]-r[a]||1,u=(e-r[a])/c;n.x=i[l]+(i[l+3]-i[l])*u,n.y=this.hAt(t,a,u,c),n.z=i[l+2]+(i[l+5]-i[l+2])*u;let d=t.tg,f=a*2,h=d[f]+(d[f+2]-d[f])*u,p=d[f+1]+(d[f+3]-d[f+1])*u,g=Math.sqrt(h*h+p*p)||1;return n.dx=h/g,n.dz=p/g,n}laneOff(t,e,n){let i=t.bay&&n!==void 0?1.5*this.bayAt(t,n):0;return e<0?this.inBay(t,n)?.1:.2+.5*t.lw+i:t.dir?-t.w/2+.4+(e+.5)*t.lw:t.lanes>1||t.cls<3?.2+(e+.5)*t.lw+i:t.w/4}},Nv={s:0,l:0,left:0};function Ms(s,t,e=Nv){let n=s.s,i=n.phases,r=(t+n.of)%n.cy,a=i.length-1;for(;a&&r<i[a].t;)a--;let o=i[a],l=i[(a+1)%i.length],c=r-o.t-o.d,u=d=>o[d].has(s)?c<0||l[d].has(s)?2:c<3?1:0:0;return e.s=u("S"),e.l=u("L"),e.r=s.rs?u("R"):0,e.left=-c,e}function Jd(s,t,e,n){let i=s.phases,r=(e+s.of)%s.cy,a=i.length-1;for(;a&&r<i[a].t;)a--;let o=i[a],l=o.d-(r-o.t);return n.s=!t.on[a]||l<1||r-o.t<1?0:l>o.d*.55?2:1,n.left=Math.ceil(l-1),n}var Ce=s=>new Zt(s),Dv={day:{top:Ce("#3f86cf"),hor:Ce("#c9dfe9"),fog:Ce("#bcd3df"),sun:Ce("#fff4dc"),sunD:new U(.5,.75,.45).normalize(),sh:[.5/.75,.45/.75,.34],amb:.62,dif:.5,tint:Ce("#ffffff"),night:0,sea:Ce("#2f6f93")},dusk:{top:Ce("#2b3a78"),hor:Ce("#f59a62"),fog:Ce("#b0849a"),sun:Ce("#ffb27a"),sunD:new U(-.85,.16,.3).normalize(),sh:[-1.7,.6,.24],amb:.5,dif:.5,tint:Ce("#e6cfd8"),night:.55,sea:Ce("#3c4a7a")},night:{top:Ce("#060a1e"),hor:Ce("#232c5c"),fog:Ce("#151c40"),sun:Ce("#8fa4e0"),sunD:new U(.4,.7,-.5).normalize(),sh:[0,0,0],amb:.27,dif:.13,tint:Ce("#aab6ec"),night:1,sea:Ce("#0c1534")}},ve={uTop:{value:Ce("#000")},uHor:{value:Ce("#000")},uFog:{value:Ce("#000")},uSun:{value:Ce("#fff")},uSunD:{value:new U(0,1,0)},uAmb:{value:1},uDif:{value:1},uTint:{value:Ce("#fff")},uNight:{value:0},uSea:{value:Ce("#000")},uTime:{value:0},uFogD:{value:1500},uCar:{value:new Ae},uCarY:{value:0},uBeam:{value:0},uSh:{value:new U}};function jd(s){let t=Dv[s];ve.uTop.value.copy(t.top),ve.uHor.value.copy(t.hor),ve.uFog.value.copy(t.fog),ve.uSun.value.copy(t.sun),ve.uSunD.value.copy(t.sunD),ve.uAmb.value=t.amb,ve.uDif.value=t.dif,ve.uTint.value.copy(t.tint),ve.uNight.value=t.night,ve.uSea.value.copy(t.sea),ve.uSh.value.set(...t.sh)}var Kd=`
uniform vec3 uTop,uHor,uFog,uSun,uSunD,uTint,uSea,uSh; uniform float uAmb,uDif,uNight,uTime,uFogD,uCarY,uBeam; uniform vec4 uCar;
vec3 fogit(vec3 c,vec3 w){ float d=distance(w,cameraPosition); float f=1.-exp(-d/uFogD*sqrt(d/uFogD)); return mix(c,uFog,min(f,.9)); }
vec3 lit(vec3 c,vec3 n){ return c*(uTint*uAmb*(.8+.2*n.y)+uSun*uDif*max(dot(n,uSunD),0.))*1.25; }
float beam(vec3 w){ if(uBeam<.5) return 0.; vec2 d=w.xz-uCar.xy; float f=dot(d,uCar.zw); float s=abs(d.x*uCar.w-d.y*uCar.z);
  float b=smoothstep(1.5,7.,f)*(1.-smoothstep(22.,60.,f))*(1.-smoothstep(.35,1.,s/(2.2+f*.33))); return b*(1.-smoothstep(1.5,4.,abs(w.y-uCarY))); }`,Je=(s,t,e={})=>new nn({uniforms:{...ve,...e.uniforms||{}},vertexShader:Kd+s,fragmentShader:Kd+t,...e,...e.uniforms?{uniforms:{...ve,...e.uniforms}}:{}}),iu=`
#ifdef USE_INSTANCING_COLOR
#define HASC
#endif
attribute vec3 color; varying vec3 vC,vN,vW;
void main(){ vC=color; vec4 p=vec4(position,1.); vec3 n=normal;
#ifdef USE_INSTANCING
 p=instanceMatrix*p; n=mat3(instanceMatrix)*n;
#endif
#ifdef USE_INSTANCING_COLOR
 vC*=instanceColor;
#endif
 p=modelMatrix*p; vW=p.xyz; vN=mat3(modelMatrix)*n; gl_Position=projectionMatrix*viewMatrix*p; }`,tn=(s={})=>Je(iu,"varying vec3 vC,vN,vW; void main(){ vec3 n=normalize(vN); vec3 c=lit(vC,n)+vC*beam(vW)*uNight*.8; gl_FragColor=vec4(fogit(c,vW),1.); }",s),vn=(s={})=>Je(iu,"varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(mix(vC,fogit(vC,vW),.45),1.); }",s),ye=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}add(t,e,n){let i=t,r=this.p.length/3,a=Ce(n),o=new U,l=new Qt().getNormalMatrix(e),c=i.attributes.position,u=i.attributes.normal;for(let d=0;d<c.count;d++)o.fromBufferAttribute(c,d).applyMatrix4(e),this.p.push(o.x,o.y,o.z),o.fromBufferAttribute(u,d).applyMatrix3(l).normalize(),this.n.push(o.x,o.y,o.z),this.c.push(a.r,a.g,a.b);if(i.index)for(let d of i.index.array)this.i.push(r+d);else for(let d=0;d<c.count;d++)this.i.push(r+d);return this}box(t,e,n,i,r,a,o,l=0,c=0,u=0){return this.add(Qd,new Pt().compose(new U(t,e,n),new Mn().setFromEuler(new On(c,l,u,"YXZ")),new U(i,r,a)),o)}bar(t,e,n,i){let r=e.clone().sub(t),a=r.length(),o=new Mn().setFromUnitVectors(new U(0,1,0),r.normalize());return this.add(Qd,new Pt().compose(t.clone().add(e).multiplyScalar(.5),o,new U(n,a,n)),i)}geo(){let t=new de;return t.setAttribute("position",new Kt(this.p,3)),t.setAttribute("normal",new Kt(this.n,3)),t.setAttribute("color",new Kt(this.c,3)),t.setIndex(this.i),t}},Qd=new oi(1,1,1);function Xl(s,t,e,n,i,r=0){let a=t.attributes.position,o=t.index.array,l=new Map,c=new U;for(let p=0;p<o.length;p+=3){let g=Math.floor((a.getX(o[p])+a.getX(o[p+1])+a.getX(o[p+2]))/3/n)*1e3+Math.floor((a.getZ(o[p])+a.getZ(o[p+1])+a.getZ(o[p+2]))/3/n),m=l.get(g);m||l.set(g,m=[]),m.push(o[p],o[p+1],o[p+2])}let u=new(a.count<65536?Uint16Array:Uint32Array)(o.length),d=new we(u,1),f=[],h=0;for(let p of l.values()){u.set(p,h);let g=new de;for(let v in t.attributes)g.setAttribute(v,t.attributes[v]);g.setIndex(d),g.setDrawRange(h,p.length),h+=p.length;let m=new Bn;for(let v of p)m.expandByPoint(c.set(a.getX(v),a.getY(v),a.getZ(v)));g.boundingSphere=m.getBoundingSphere(new _n);let x=new jt(g,e);x.renderOrder=r,x.matrixAutoUpdate=!1,x.userData={c:g.boundingSphere.center,r:g.boundingSphere.radius,far:typeof i=="function"?i(m):i},s.add(x),f.push(x)}return f}var Uv={transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:0,stencilFunc:da,stencilZPass:fa,side:pe,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-6},cr=Je(`varying vec3 vW; void main(){ vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
 p=instanceMatrix*p;
#endif
 p=modelMatrix*p; p.xz-=uSh.xy*max(p.y,0.); p.y=.02; vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,"varying vec3 vW; void main(){ float f=1.-smoothstep(250.,520.,distance(vW,cameraPosition)); if(f<=0.) discard; gl_FragColor=vec4(.04,.06,.14,uSh.z*f); }",Uv);function ql(s,t,e,n){let i=e;if(e.isInstancedMesh)i=new Ge(e.geometry,cr,1),i.instanceMatrix=e.instanceMatrix,i.frustumCulled=!1,i.userData.of=e;else{let r=new de;r.setAttribute("position",e.geometry.attributes.position),r.setIndex(e.geometry.index),r.setDrawRange(e.geometry.drawRange.start,e.geometry.drawRange.count);let a=e.geometry.boundingSphere;r.boundingSphere=new _n(a.center,a.radius+130),i=new jt(r,cr),i.matrixAutoUpdate=!1,i.userData={c:a.center,r:a.radius,far:n},t.chunks.push(i)}return i.renderOrder=-4,i.layers.set(1),s.add(i),t.shadows.push(i),i}var nu=`
uniform vec3 uPal[22]; varying vec2 vU; varying float vK; varying vec3 vW;
void main(){ int k=int(vK+.5); float u=vU.x;
 if(k==8 && mod(u,8.)>3.2) discard;
 if(k==10 && mod(u,1.)>.5) discard;
 if(k>16&&k<19&&!gl_FrontFacing) discard;
 vec3 c=uPal[k]; if(k>19&&mod(u,6.)<.9) c=vec3(.92);
 vec3 n=vec3(0.,1.,0.); if(k==13) n=vec3(.3,.3,.3); if(k==14) n=vec3(0.,-1.,0.);
 float g=fract(sin(dot(floor(vW.xz*1.5),vec2(12.98,78.23)))*43758.5); float near=1.-smoothstep(20.,90.,distance(vW,cameraPosition));
 if(k<4||k==5||k==11||k==16) c*=1.-.07*g*near; if(k==4||k==19){ vec2 q=abs(fract(vW.xz/1.2)-.5); c*=1.-.13*step(.46,max(q.x,q.y))*(1.-smoothstep(10.,45.,distance(vW,cameraPosition))); }
 vec3 o=lit(c,n);
 o+=c*uNight*vec3(.30,.22,.13)*(k==5||k==4||k>14||k==6||k==7||k==8||k==10?1.:.25);
 o+=c*vec3(1.35,1.25,1.05)*beam(vW)*(.12+uNight*.75)*(k>11&&k<15?.3:1.);
 gl_FragColor=vec4(fogit(o,vW),1.); }`,Fv=["#a2a78f","#7fa468","#e6d3a0","#b9b2a6","#aeaaa1","#3b3d42","#eef0ee","#f2b632","#eef0ee","#4a86a8","#eef0ee","#5f8a55","#c7ccd0","#a4a8ac","#6d7278","#d9d6ce","#6f9a58","#a9a69d","#a9a69d","#bdbab2","#d9637e","#1f9a63"].map(Ce);function tp(s,t,e){let n={tiles:[],chunks:[],shadows:[]},i=s.meta,r=new jt(new jr(4e3,24,12),Je("varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=vec4(p.xy,p.w*.99999,p.w); }",`varying vec3 vD; float hh(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1.,0.)),f.x),mix(hh(i+vec2(0.,1.)),hh(i+1.),f.x),f.y); } void main(){ vec3 d=normalize(vD); float h=max(d.y,0.); vec3 c=mix(uHor,uTop,pow(min(h*1.9,1.),.55)); float s=max(dot(d,uSunD),0.); c+=uSun*(pow(s,350.)*.9+pow(s,9.)*.16)*(1.-uNight*.35);
     if(d.y>.03){ vec2 q=d.xz/(d.y+.12)*1.15+uTime*.004; float n=vn(q)*.55+vn(q*2.3+3.)*.28+vn(q*5.1)*.17; float k=smoothstep(.52,.8,n)*smoothstep(.03,.2,d.y); vec3 cc=mix(uFog*1.08,uSun*uTint,.55)*(1.-uNight*.62); c=mix(c,cc,k*(.75-.35*uNight)); }
     c=mix(uFog,c,smoothstep(-.01,.09,d.y)); vec3 q=floor(d*170.); float r=fract(sin(dot(q,vec3(12.98,78.2,37.7)))*43758.5); c+=step(.9975,r)*step(.9,uNight)*smoothstep(.08,.4,d.y)*.7; gl_FragColor=vec4(c,1.); }`,{side:sn,depthWrite:!1}));r.frustumCulled=!1,r.renderOrder=6,e.add(r);let a=new jt(new Ve(16e3,16e3).rotateX(-Math.PI/2),Je("varying vec3 vW; void main(){ vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",`varying vec3 vW; void main(){ vec3 v=normalize(cameraPosition-vW); float d=distance(vW,cameraPosition); float a=1.-smoothstep(60.,900.,d); vec2 p=vW.xz;
     vec3 n=normalize(vec3((sin(p.x*.21+uTime*.9)+sin(p.y*.33+p.x*.1+uTime*1.3))*.05*a,1.,(sin(p.y*.27-uTime*1.1)+sin(p.x*.4-p.y*.17+uTime))*.05*a));
     float f=pow(1.-max(dot(n,v),0.),4.); vec3 c=mix(uSea,mix(uHor,uTop,.35),f*.75); float s=max(dot(reflect(-v,n),uSunD),0.); c+=uSun*pow(s,90.)*.5; gl_FragColor=vec4(fogit(c,vW),1.); }`));a.position.y=-3,a.renderOrder=5,e.add(a),n.sea=a;{let p=[],g=s.coast;for(let v=0;v<g.length;v+=4){let E=g[v],b=g[v+1],T=g[v+2],S=g[v+3];p.push(E,0,b,E,-3.2,b,T,0,S,T,0,S,E,-3.2,b,T,-3.2,S)}let m=new de;m.setAttribute("position",new Kt(p,3));let x=new jt(m,Je("varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }","varying vec3 vW; void main(){ gl_FragColor=vec4(fogit(lit(vec3(.52,.52,.5),vec3(0.,.6,.3)),vW),1.); }",{side:pe}));x.renderOrder=4,e.add(x)}let o={uPal:{value:Fv}},l="attribute vec4 a; varying vec2 vU; varying float vK; varying vec3 vW; void main(){ vec4 p=modelMatrix*vec4(a.x/80.,a.w>14.5&&a.w<19.5&&a.w!=17.?.14:0.,a.y/80.,1.); vW=p.xyz; vU=vec2(a.z/50.,0.); vK=a.w; gl_Position=projectionMatrix*viewMatrix*p; }",c=Je(l,nu,{uniforms:o,side:pe,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:16}),u=Je(l,nu,{uniforms:o,side:pe,depthWrite:!1}),d=new Map;for(let[p,g,m,x,v,E]of i.tiles){let b=new we(s.tv.subarray(m*4,(m+x)*4),4),T=s.ti.subarray(v,v+E),S=new we(x<65536?new Uint16Array(T):T,1),_=0;for(;_<E&&s.tv[(m+T[_])*4+3]===0;)_+=3;if(_){let M=Math.floor(p/2500)*100+Math.floor(g/2500),I=d.get(M);I||d.set(M,I={a:[],i:[],x0:p,x1:p,z0:g,z1:g}),I.x0=Math.min(I.x0,p),I.x1=Math.max(I.x1,p),I.z0=Math.min(I.z0,g),I.z1=Math.max(I.z1,g);let y=new Map;for(let w=0;w<_;w++){let A=T[w],P=y.get(A);if(P===void 0){y.set(A,P=I.a.length/4);let L=(m+A)*4;I.a.push(s.tv[L]+p*80,s.tv[L+1]+g*80,s.tv[L+2],s.tv[L+3])}I.i.push(P)}}for(let[M,I,y,w]of[[u,_,E-_,-5]]){if(!y)continue;let A=new de;A.setAttribute("a",b),A.setIndex(S),A.setDrawRange(I,y),A.boundingSphere=new _n(new U(330,0,330),440);let P=new jt(A,M);P.position.set(p,0,g),P.renderOrder=w,P.matrixAutoUpdate=!1,P.updateMatrix(),P.userData={c:new U(p+330,0,g+330),r:440,far:1300},e.add(P),n.chunks.push(P)}}for(let p of d.values()){let g=new de;g.setAttribute("a",new Kt(p.a,4)),g.setIndex(p.i);let m=p.x1-p.x0+660,x=p.z1-p.z0+660;g.boundingSphere=new _n(new U(p.x0+m/2,0,p.z0+x/2),Math.hypot(m,x)/2);let v=new jt(g,c);v.renderOrder=-6,v.matrixAutoUpdate=!1,e.add(v)}let f=p=>Je(`attribute vec2 b; varying vec2 vU; varying float vK; varying vec3 vW; void main(){ vW=position+vec3(0.,${p?".03":"0."},0.); vU=vec2(b.x,0.); vK=b.y; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,nu,{uniforms:o,side:pe,...p?{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}:{}});for(let[p,g,m]of[[s.ev,s.ei,0],[s.mv,s.mi,1]]){let x=new fs(p,5),v=new de;v.setAttribute("position",new bi(x,3,0)),v.setAttribute("b",new bi(x,2,3)),v.setIndex(new we(g,1));let E=Xl(e,v,f(m),600,m?1100:b=>b.max.y>32?0:1800,m);n.chunks.push(...E),m||E.forEach(b=>ql(e,n,b,420))}let h=new ye;for(let p=0;p<s.pill.length;p+=5){let[g,m,x,v,E]=s.pill.subarray(p,p+5);h.box(g,(m-4)/2,x,2,m+4,2,"#9a9ea2",-v),h.box(g,m-.5,x,2,1.1,E*.9,"#9a9ea2",-v)}{let[p,g,m,x,v]=i.hm,E=[],b=[],T=[],S=new Int32Array(x*v).fill(-1),_=(y,w)=>s.hm[w*x+y]/10;n.hill=(y,w)=>{let A=(y-p)/m,P=(w-g)/m,L=Math.floor(A),D=Math.floor(P);return L<0||D<0||L>=x-1||D>=v-1?0:(A-=L,P-=D,(_(L,D)*(1-A)+_(L+1,D)*A)*(1-P)+(_(L,D+1)*(1-A)+_(L+1,D+1)*A)*P)};let M=(y,w)=>{let A=w*x+y;if(S[A]<0){S[A]=E.length/3;let P=_(y,w);E.push(p+y*m,P>0?P:-.6,g+w*m);let L=_(Math.max(y-1,0),w)-_(Math.min(y+1,x-1),w),D=_(y,Math.max(w-1,0))-_(y,Math.min(w+1,v-1)),B=Math.hypot(L,2*m,D);T.push(L/B,2*m/B,D/B)}return S[A]};for(let y=0;y<v-1;y++)for(let w=0;w<x-1;w++)if(Math.max(_(w,y),_(w+1,y),_(w,y+1),_(w+1,y+1))>.4){let A=M(w,y),P=M(w+1,y),L=M(w,y+1),D=M(w+1,y+1);b.push(A,L,P,P,L,D)}let I=new de;I.setAttribute("position",new Kt(E,3)),I.setAttribute("normal",new Kt(T,3)),I.setIndex(b),Xl(e,I,Je("varying vec3 vW,vN; void main(){ vW=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }","varying vec3 vW,vN; void main(){ vec3 n=normalize(vN); vec2 q=floor(vW.xz/9.); float r=fract(sin(dot(q,vec2(12.98,78.23)))*43758.5); vec3 c=mix(vec3(.30,.45,.27),vec3(.40,.53,.31),r*.6+.2*n.y); gl_FragColor=vec4(fogit(lit(c,normalize(n*vec3(2.2,1.,2.2))),vW),1.); }"),1500,0)}Ov(s,e,n),Bv(s,t,e,h,n),zv(t,e,h,n);{let p=new Map,g={};for(let m of t.edges)for(let x of[m.a,m.b])p.set(x,(p.get(x)||0)+1);for(let m of t.edges)if(m.hi>3&&m.len>25){for(let[x,v]of[[m.a,1.5],[m.b,m.len-1.5]])if(p.get(x)===1){if(t.at(m,v,g),g.y<3)continue;let E=Math.atan2(g.dx,g.dz),b=Math.round(m.w/1.2),T=Math.cos(E),S=-Math.sin(E);for(let _=0;_<b;_++){let M=(_+.5-b/2)*m.w/b;h.box(g.x+T*M,g.y+.55,g.z+S*M,m.w/b,1.1,.5,_%2?"#f4f1ea":"#e2622b",E)}}}}{let p=Xl(e,h.geo(),tn(),500,g=>g.max.y>32?0:900);n.chunks.push(...p),p.forEach(g=>ql(e,n,g,420))}return kv(s,e,n),n.cull=(p,g,m=1)=>{for(let v of n.chunks){let E=v.userData;E.far&&(v.visible=Math.hypot(E.c.x-p,E.c.z-g)-E.r<E.far*m)}let x=ve.uSh.value.z>0&&n.shadowOn!==!1;for(let v of n.shadows)x?v.userData.of&&(v.visible=!0,v.count=v.userData.of.count):v.visible=!1},n}function Ov(s,t,e){let n=s.bh,i=s.bp,r=n.length/4,a=0;for(let b=0;b<n.length;b+=4)a+=n[b+3]*(n[b+2]===4?6:5);let o=new Float32Array(a*3),l=new Int8Array(a*4),c=new Uint8Array(a*4),u=new Uint16Array(a*4),d=[[],[]],f=0,h=0,p=[[.86,.83,.77],[.78,.8,.82],[.9,.88,.84],[.72,.7,.68],[.83,.77,.71]],g=[[.66,.42,.34],[.72,.5,.4],[.84,.8,.73],[.76,.75,.73],[.89,.87,.82],[.62,.6,.58],[.8,.7,.58],[.58,.38,.33]],m=[[.36,.56,.42],[.4,.6,.47],[.62,.62,.6],[.55,.54,.53],[.48,.4,.37]],x=(b,T,S,_,M,I,y,w,A,P,L)=>(o[f*3]=b,o[f*3+1]=T,o[f*3+2]=S,l[f*4]=_*127,l[f*4+1]=M*127,l[f*4+2]=I*127,c[f*4]=y[0]*255,c[f*4+1]=y[1]*255,c[f*4+2]=y[2]*255,u[f*4]=Math.min(65535,w*32),u[f*4+1]=Math.min(65535,A*32),u[f*4+2]=P,u[f*4+3]=L,f++);for(let b=0;b<r;b++){let T=b*4,S=n[T],_=n[T+1],M=n[T+2],I=n[T+3],y=[];for(let et=0;et<I;et++)y.push(new ut(i[h+et*2]/8,i[h+et*2+1]/8));h+=I*2;let w=Math.abs(Math.sin(b*127.1)*43758.5%1),A=w*97%1,P=p[Math.floor(w*5)],L=S,D=S+_,B=P,O=d[M===6?1:0];M===1&&(P=w<.5?[.36,.5,.62]:[.45,.56,.62]),M===2&&(P=[.8,.84,.88]),M===3&&(P=[.88,.87,.85]),M===5&&(P=[.75,.83,.84]),B=P.map(et=>et*.82),M===4&&(L=24,D=30,P=B=[.92,.93,.95]),M===6&&(P=g[Math.floor(w*8)],B=m[Math.floor(A*5)]),gn.area(y)<0&&y.reverse();let V=L-(S>0?12:0),H=0;for(let et=0;et<I;et++){let St=y[et],G=y[(et+1)%I],tt=St.distanceTo(G)||1,at=(G.y-St.y)/tt,_t=-(G.x-St.x)/tt,rt=x(St.x,V,St.y,at,0,_t,P,H,0,M,b);x(G.x,V,G.y,at,0,_t,P,H+tt,0,M,b),x(St.x,D,St.y,at,0,_t,P,H,D-L,M,b),x(G.x,D,G.y,at,0,_t,P,H+tt,D-L,M,b),O.push(rt,rt+2,rt+1,rt+1,rt+2,rt+3),H+=tt}let q=I===4?[[0,1,2],[0,2,3]]:gn.triangulateShape(y,[]),j=f;for(let et of y)x(et.x,D,et.y,0,1,0,B,0,0,M===4?14:10,b);for(let[et,St,G]of q)O.push(j+et,j+St,j+G);if(M===4){j=f;for(let et of y)x(et.x,L,et.y,0,-1,0,P,et.x+500,et.y+2500,15,b);for(let[et,St,G]of q)O.push(j+et,j+St,j+G)}}let v={position:new we(o,3),normal:new we(l,4,!0),color:new we(c,4,!0),a:new we(u,4)},E=Je("attribute vec4 a; attribute vec3 color; varying vec4 vA; varying vec3 vC,vN,vW; void main(){ vA=vec4(a.xy/32.,a.zw); vC=color; vN=normal; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",`varying vec4 vA; varying vec3 vC,vN,vW; float h2(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); }
    void main(){ vec3 n=normalize(vN); vec3 c=vC; float ty=vA.z, id=floor(vA.w+.5); vec3 e=vec3(0.); float dist=distance(vW,cameraPosition);
     if(ty<7. && ty!=4.){ bool gl=ty>.5&&ty<1.5, lo6=ty>5.5; vec2 s=gl?vec2(1./2.4,1./3.8):lo6?vec2(1./2.9,1./3.1):vec2(1./3.4,1./3.); if(ty>1.5&&ty<5.5) s=vec2(1./7.,1./6.); vec2 q=vA.xy*s, f=fract(q), i=floor(q);
      vec2 lo=gl?vec2(.06,.14):lo6?vec2(.24,.32):vec2(.14,.3), hi=gl?vec2(.94,.95):lo6?vec2(.78,.8):vec2(.86,.82); vec2 w=fwidth(q); float aa=clamp(1.3-max(w.x,w.y)*1.6,0.,1.);
      bool shop=lo6&&vA.y<3.3&&h2(vec2(id,7.))<.62; float win,avg; float r=h2(i+id*3.);
      if(shop){ vec2 g=vec2(fract(vA.x/5.2),vA.y); float un=floor(vA.x/5.2); vec3 sg=.5+.42*cos(6.28*(h2(vec2(un,id))+vec3(0.,.33,.67))); sg=mix(sg,vec3(.93),step(.7,h2(vec2(id,un+3.))));
       float pane=step(.05,g.x)*step(g.x,.95)*step(.25,g.y)*step(g.y,2.35); float sign_=step(.03,g.x)*step(g.x,.97)*step(2.5,g.y)*step(g.y,3.2); float op=step(.3,h2(vec2(un+9.,id)));
       c=mix(c*.8,vec3(.16,.2,.24)+uHor*.12,pane); c=mix(c,sg,sign_); e+=(sg*sign_*.85+vec3(1.,.82,.55)*pane*.75)*op*uNight; }
      else { win=step(lo.x,f.x)*step(f.x,hi.x)*step(lo.y,f.y)*step(f.y,hi.y); avg=(hi.x-lo.x)*(hi.y-lo.y); float k=mix(avg,win,aa);
       float fr=(step(lo.x-.04,f.x)*step(f.x,hi.x+.04)*step(lo.y-.05,f.y)*step(f.y,hi.y+.05)-win)*aa; c*=1.+fr*.13; c*=1.-.1*aa*step(.94,f.y); if(!gl) c*=1.-.08*aa*step(hi.x,f.x)*step(.5,fract(q.x*.25));
       vec3 gc=mix(uTop,uHor,.35+.35*r*aa)*.55+vec3(.05,.07,.1); gc*=1.-.25*aa*step(.48,f.x)*step(f.x,.52); c=mix(c,gc,k*(gl?.66:.8)); float on=mix(.35,step(lo6?.7:.62,r),aa); e=mix(vec3(1.,.72,.38),vec3(.85,.9,1.),step(.88,r))*on*k*uNight*(lo6?.7:.85)*(.75+.25*h2(i.yx+id)); }
      c*=mix(.72,1.,smoothstep(0.,lo6?5.:16.,vA.y)); }
     else if(ty>9.5&&ty<10.5) c*=.93+.07*h2(floor(vW.xz*.7));
     vec3 o=lit(c,n); if(ty>.5&&ty<5.5) e+=vec3(.1,.13,.25)*uNight*.8;
     if(ty>3.5&&ty<4.5) e+=vec3(.3,.5,1.)*uNight;
     if(ty>14.5){ vec2 q=floor(vA.xy/2.); float t=floor(uTime*1.5); vec3 l=.5+.5*cos(6.28*(vec3(0.,.33,.67)+dot(q,vec2(.013,.021))+t*.03+h2(q)*.12)); e+=l*(.12+uNight*.9); }
     o+=c*uNight*vec3(.2,.14,.08)*(1.-smoothstep(0.,9.,vW.y))*step(ty,7.);
     gl_FragColor=vec4(fogit(o*(1.-uNight*.25*step(ty,5.5))+e,vW),1.); }`,{side:pe});d.forEach((b,T)=>{let S=new de;for(let M in v)S.setAttribute(M,v[M]);S.setIndex(new we(new Uint32Array(b),1));let _=Xl(t,S,E,T?350:700,T?750:0);e.chunks.push(..._),_.forEach(M=>ql(t,e,M,T?300:450))})}function Bv(s,t,e,n,i){let[r,a]=s.meta.dom,o=(w,A)=>[r+w*1.2195/.35,a+A*1.2195/.35],l=[[731,814],[695,861],[605,973],[569,1020]].map(w=>o(...w)),c={},u=l.map(([w,A])=>{let P=[];for(let L of t.edges)if(L.name==="\uAD11\uC548\uB300\uB85C"&&L.hi>15){let D=1e9,B=0;for(let O=0;O<L.len;O+=6){t.at(L,O,c);let V=Math.hypot(c.x-w,c.z-A);V<D&&(D=V,B=O)}D<60&&(t.at(L,B,c),P.push({...c,w:L.w}))}return P.sort((L,D)=>L.y-D.y),P});if(u.some(w=>w.length<2)){console.warn("bridge decks missing",u.map(w=>w.length));return}let d=(w,A,P)=>new U(w,A,P),f=u.map(w=>d((w[0].x+w[w.length-1].x)/2,0,(w[0].z+w[w.length-1].z)/2)),h=f[3].clone().sub(f[0]).normalize(),p=d(-h.z,0,h.x),g=-Math.atan2(h.z,h.x),m=Math.abs((u[1][0].x-u[1].at(-1).x)*p.x+(u[1][0].z-u[1].at(-1).z)*p.z),x=(m+11)/2+1.6,v="#dfe5ea",E=112,b=[];for(let w of[1,2]){let A=f[w];for(let P of[-1,1]){let L=A.clone().addScaledVector(p,P*x);n.box(L.x,E/2-2,L.z,5,E+4,3.6,v,g);for(let D=8;D<E;D+=9)b.push(L.x,D,L.z,0)}for(let P of[33,62,88,108])n.box(A.x,P,A.z,3.6,4.5,x*2,v,g);n.box(A.x,1,A.z,26,6,x*2+18,"#a8adb0",g)}for(let w of[0,3])n.box(f[w].x,7,f[w].z,34,17,x*2+4,"#b5b9bc",g);let T=(w,A,P,L,D,B)=>{for(let O of[-1,1]){let V=null;for(let H=0;H<=B;H++){let q=H/B,j=w.clone().lerp(A,q).addScaledVector(p,O*x);j.y=P+(L-P)*q-D*4*q*(1-q),V&&n.bar(V,j,.9,v),H&&H<B&&n.bar(j,d(j.x,25,j.z),.22,v),b.push(j.x,j.y+.8,j.z,1),V=j}}},S=(w,A)=>f[w].distanceTo(f[A]);T(f[1],f[2],E,E,E-32,Math.round(S(1,2)/14)),T(f[0],f[1],27,E,14,Math.round(S(0,1)/14)),T(f[2],f[3],E,27,14,Math.round(S(2,3)/14));let _=S(0,3),M=Math.round(_/13);for(let w of[-1,1])for(let A=0;A<M;A++){let P=f[0].clone().addScaledVector(h,A*_/M).addScaledVector(p,w*(x-.8)),L=P.clone().addScaledVector(h,_/M),D=A%2;n.bar(d(P.x,D?24:17,P.z),d(L.x,D?17:24,L.z),.5,v),A%2&&b.push(P.x,26,P.z,2)}for(let w of[-1,1])for(let A of[16.8,24]){let P=f[0].clone().addScaledVector(p,w*(x-.8)),L=f[3].clone().addScaledVector(p,w*(x-.8));n.bar(d(P.x,A,P.z),d(L.x,A,L.z),.8,v)}let I=new de;I.setAttribute("a",new Kt(b,4)),I.setAttribute("position",new Kt(b.filter((w,A)=>A%4<3),3));let y=new Hr(I,Je(`attribute vec4 a; varying vec3 vL; void main(){ vec4 p=viewMatrix*vec4(a.xyz,1.); gl_Position=projectionMatrix*p; gl_PointSize=clamp(900./-p.z,2.2,9.)*step(.3,uNight);
    float t=fract(uTime*.05+a.x*.0012+a.y*.002); vec3 r=.55+.45*cos(6.28*(t+vec3(0.,.33,.62))); vL=a.w<.5?mix(vec3(1.,.8,.5),r,.4):a.w<1.5?r:vec3(1.,.72,.35); }`,"varying vec3 vL; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vL*(1.2-d)*uNight,1.); }",{transparent:!0,blending:ir,depthWrite:!1}));y.frustumCulled=!1,e.add(y),i.bridge={c:f[1].clone().lerp(f[2],.5),ax:h,rt:p}}function zv(s,t,e,n){let i={},r=[],a="#8b9197",o="#15181b",l=[],c=[],u=[],d=[],f=(y,w)=>{let A=!1;return s.each(y,w,(P,L,D,B,O,V,H)=>{B<1&&H<.5&&Math.abs(D)<P.w/2+1.5*s.bayAt(P,L)+.5&&(A=!0)}),!A},h=(y,w,A,P,L,D,B,O)=>{let V=-D,H=L,q=Math.atan2(-L,-D),j=y.four&&!O,et=j?4:3,St=O?["r","y","R"]:j?["r","y","l","g"]:["r","y","g"],G=B?.36:.46,tt=B?.13:.17,at=et*G+.1,_t={};B?e.box(w,A,P,.42,at,.2,o,q):(e.box(w,A,P,at,.5,.22,o,q),e.box(w+L*.13,A,P+D*.13,at+.24,.74,.03,"#0c0e10",q)),St.forEach((rt,Dt)=>{let re=(Dt-(et-1)/2)*G,Ct=w+(B?0:V*re)-L*.125,Xt=P+(B?0:H*re)-D*.125,te=A-(B?re:0);e.box(Ct-L*.13,te+tt+.015,Xt-D*.13,tt*1.9,.02,.26,o,q);let K=rt==="l"||rt==="R"?u:c;_t[rt]=K.length,K.push([Ct,te,Xt,q,tt,rt==="R"])}),r.push({a:y,ids:_t,st:"",rs:O})};for(let y of s.signals){for(let w of y.ap){let A=w.e,P=w.dir>0?A.len-w.off:w.off;s.at(A,P,i);let L=i.dx*w.dir,D=i.dz*w.dir,B=i.x,O=i.z,V=w.bay?1.5:0;w.four=!!(w.mv&1)&&!w.perm;let H=w.lanes.length,q=s.laneOff(A,w.bay?-1:0,P),j=s.laneOff(A,A.lanes-1,P),et=A.w/2+V+1.1,St,G,tt,at=w.rt[2];if(at){s.at(at.e,at.dir>0?at.s0:at.e.len-at.s0,i),St=(i.x-B)*L+(i.z-O)*D+1.5;let it=-(i.x-B)*D+(i.z-O)*L;et=Math.max(j+2,it+at.e.w/2+1.5*s.bayAt(at.e,at.dir>0?at.s0:at.e.len-at.s0)+1.1)}else St=w.off*2+3;for(let it=0;it<14&&(G=B+L*St-D*et,tt=O+D*St+L*et,!f(G,tt));it++)it%3===2?St+=2.5:et+=1.2;let _t=Math.atan2(-L,-D),rt=5.7,Dt=Math.min(et-1.2,H>2?q+1:q-.2),re=et-Dt;e.box(G,3.3,tt,.24,6.6,.24,a),e.box(G+D*re/2,rt+.42,tt-L*re/2,re,.13,.13,a,_t),e.box(G+D*1.2,rt+.75,tt-L*1.2,2.5,.06,.06,a,_t,0,-.28);let Ct=it=>[G+D*(et-it),rt,tt-L*(et-it)],Xt=H>2&&j-q>5?[q+1.1,j-.3]:[(q+j)/2];for(let it of Xt){let[At,pt,Gt]=Ct(Math.min(it,et-1.4));h(w,At,pt,Gt,L,D,!1)}if(w.perm){let[it,At,pt]=Ct(Math.min(Xt[0]+1.35,et-.8));l.push([it-L*.1,At,pt-D*.1,_t,0]),e.box(it,At,pt,.74,.74,.05,"#dfe3e6",_t)}if(!w.rs)continue;let te=A.w/2+V+.8,K,ft;for(let it=0;it<8&&(K=B-L*.4-D*te,ft=O-D*.4+L*te,!f(K,ft));it++)te+=.9;e.box(K,1.9,ft,.13,3.8,.13,a),h(w,K-L*.18,3.1,ft-D*.18,L,D,!0,!0),l.push([K-L*.24,3.95,ft-D*.24,_t,1]),e.box(K-L*.1,3.95,ft-D*.1,1.04,.4,.05,"#dfe3e6",_t)}for(let w of y.xw){let A=w.e,P=w.b?A.len-w.off+4.2:w.off-4.2;if(P<0||P>A.len)continue;s.at(A,P,i);let L=A.w/2+1.5*s.bayAt(A,P)+.9,D=-i.dz,B=i.dx,O=i.x,V=i.z;for(let H of[-1,1]){let q=O+D*L*H,j=V+B*L*H;if(!f(q,j))continue;let et=D*H,St=B*H,G=Math.atan2(-et,-St);e.box(q,1.5,j,.1,3,.1,a),e.box(q,2.75,j,.34,.7,.18,o,G);let tt=[c.length,c.length+1];for(let at of[0,1])c.push([q-et*.1,2.91-at*.32,j-St*.1,G,.11]);d.push({s:y,x:w,ids:tt,st:-1})}}}let p=y=>(y.setAttribute("color",new Kt(new Array(y.attributes.position.count*3).fill(1),3)),y),g=new Pt,m=new Zt,x=new U,v=(y,w)=>{let A=new Ge(p(y),vn(),Math.max(1,w.length));return A.frustumCulled=!1,w.forEach(([P,L,D,B,O,V],H)=>{g.makeRotationY(B),V&&g.multiply(new Pt().makeRotationZ(Math.PI)),g.scale(x.set(O,O,O)).setPosition(P,L,D),A.setMatrixAt(H,g),A.setColorAt(H,m.set("#1a1a1a"))}),t.add(A),A},E=new Qr(new li([[-1,0],[-.15,.8],[-.15,.32],[.95,.32],[.95,-.32],[-.15,-.32],[-.15,-.8]].map(([y,w])=>new ut(y,w)))),b=v(new ps(1,12),c),T=v(E,u);{let y=document.createElement("canvas");y.width=y.height=128;let w=y.getContext("2d");w.fillStyle="#1c58b8",w.fillRect(0,0,128,128),w.strokeStyle="#fff",w.lineWidth=5,w.strokeRect(6,6,116,116),w.lineWidth=11,w.beginPath(),w.moveTo(86,74),w.lineTo(86,40),w.lineTo(48,40),w.stroke(),w.fillStyle="#fff",w.beginPath(),w.moveTo(26,40),w.lineTo(52,20),w.lineTo(52,60),w.fill(),w.font="bold 34px PlexKR, sans-serif",w.textAlign="center",w.fillText("\uBE44\uBCF4\uD638",64,110);let A=new Yn(y),P=new Ge(new Ve(.7,.7),new Sn({map:A}),Math.max(1,l.length)),L=l.filter(H=>!H[4]);P.count=L.length,L.forEach(([H,q,j,et],St)=>P.setMatrixAt(St,g.makeRotationY(et).setPosition(H,q,j))),P.frustumCulled=!1,t.add(P);let D=l.filter(H=>H[4]),B=document.createElement("canvas");B.width=256,B.height=96;let O=B.getContext("2d");O.fillStyle="#fff",O.fillRect(0,0,256,96),O.strokeStyle="#111",O.lineWidth=5,O.strokeRect(5,5,246,86),O.fillStyle="#111",O.font="bold 42px PlexKR, sans-serif",O.textAlign="center",O.fillText("\uC6B0\uD68C\uC804 \uC2E0\uD638",128,63);let V=new Ge(new Ve(1,.37),new Sn({map:new Yn(B)}),Math.max(1,D.length));V.count=D.length,D.forEach(([H,q,j,et],St)=>V.setMatrixAt(St,g.makeRotationY(et).setPosition(H,q,j))),V.frustumCulled=!1,t.add(V)}let S={r:"#ff3020",y:"#ffb31c",g:"#1fff8a",l:"#1fff8a"},_={r:"#34100e",y:"#33260d",g:"#0c2a1c",l:"#0c2a1c"},M={},I=0;n.heads=r,n.updateSignals=y=>{if(I++%5)return;let w=!1;for(let A of r){if(Ms(A.a,y,M),A.rs){let V="R"+M.r;V!==A.st&&(A.st=V,w=!0,b.setColorAt(A.ids.r,m.set(M.r?_.r:S.r)),b.setColorAt(A.ids.y,m.set(M.r===1?S.y:_.y)),T.setColorAt(A.ids.R,m.set(M.r===2?S.l:_.l)));continue}let P=A.a.mv&2?M.s===2:M.l===2,L=M.s===1||M.l===1&&M.s!==2,D=A.a.four&&M.l===2,B={g:P&&!(D&&!(A.a.mv&2)),l:D,y:L,r:!P&&!L||D&&M.s!==2&&!L},O=(B.r?"r":"")+(B.y?"y":"")+(B.l?"l":"")+(B.g?"g":"");if(O!==A.st){A.st=O,w=!0;for(let V in A.ids)(V==="l"?T:b).setColorAt(A.ids[V],m.set(B[V]?S[V]:_[V]))}}for(let A of d){Jd(A.s,A.x,y,M);let P=M.s===1?y*2%2<1?1:3:M.s;P!==A.st&&(A.st=P,w=!0,b.setColorAt(A.ids[0],m.set(P?"#34100e":"#ff3020")),b.setColorAt(A.ids[1],m.set(P===1||P===2?"#1fff8a":"#0c2a1c")))}w&&(b.instanceColor.needsUpdate=!0,T.instanceColor&&(T.instanceColor.needsUpdate=!0))},n.updateSignals(0)}function kv(s,t,e){let n=(M,I,y,w)=>new wi(M,I,y,w),i=(M,I,y)=>new Pt().makeTranslation(M,I,y),r=new ye().add(n(.12,.17,2.6,5),i(0,1.3,0),"#6b543f").add(new zi(1.75,0),i(0,3.9,0),"#5f8f4c").add(new zi(1.1,0),i(.5,5,.3),"#6d9d55").geo(),a=new ye().add(n(.13,.2,6.4,5),i(0,3.2,0),"#8a7356");for(let M=0;M<7;M++)a.add(new Ti(.42,2.6,3),new Pt().makeRotationY(M*.9).multiply(new Pt().makeTranslation(1.15,6.15,0)).multiply(new Pt().makeRotationZ(-1.95)),"#4f8a45");let o=new ye().add(n(.15,.2,2,5),i(0,1,0),"#5d4736").add(new Ti(2.1,4.4,6),i(0,4,0),"#3f6d3f").add(new Ti(1.5,3,6),i(0,6.2,0),"#4a7a45"),l=new ye().box(0,3.7,0,.14,7.4,.14,"#7f868d").box(0,7.4,-1,.1,.1,2.1,"#7f868d").geo(),c=new ye().box(0,7.32,-1.8,.3,.1,.75,"#ffffff").geo(),u=(M,I,y)=>{let w=new Ge(M,I,y);return w.count=0,w.frustumCulled=!1,t.add(w),w},d=tn(),f=420,h=[u(r,d,f),u(a.geo(),d,f),u(o.geo(),d,f)],p=u(l,d,260),g=u(c,Je(iu,"varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(fogit(mix(lit(vec3(.8),vec3(0.,1.,0.)),vec3(1.,.86,.6),uNight),vW),1.); }"),260),m=u(new Ve(19,19).rotateX(-Math.PI/2).translate(0,.06,-2.6),Je("varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vec4 p=instanceMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }","varying vec2 vU; varying vec3 vW; void main(){ float d=length(vU-.5)*2.; float a=max(1.-d,0.); a*=a; float f=1.-smoothstep(120.,260.,distance(vW,cameraPosition)); gl_FragColor=vec4(vec3(1.,.72,.38)*a*.42*uNight*f,1.); }",{transparent:!0,blending:ir,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-12}),260);e.pool=m;let x=new Pt,v=new Mn,E=new U,b=new U,T=new U(0,1,0);for(let M of[...h,p])ql(t,e,M);let S=1e9,_=1e9;e.updateProps=(M,I,y)=>{if(Math.hypot(M-S,I-_)<25)return;S=M,_=I;let w=[0,0,0],A=s.trees;for(let D=0;D<A.length;D+=3){let B=A[D]-M,O=A[D+1]-I;if(B*B+O*O>y*y)continue;let V=A[D+2];if(w[V]>=f)continue;let H=Math.abs(Math.sin(D*7.7)),q=.8+H*.5;x.compose(b.set(A[D],e.hill(A[D],A[D+1]),A[D+1]),v.setFromAxisAngle(T,H*40),E.set(q,q,q)),h[V].setMatrixAt(w[V]++,x)}h.forEach((D,B)=>{D.count=w[B],D.instanceMatrix.needsUpdate=!0});let P=0,L=s.lamps;for(let D=0;D<L.length&&P<260;D+=4){let B=L[D]-M,O=L[D+2]-I;B*B+O*O>y*y||(x.makeRotationY(Math.atan2(-Math.cos(L[D+3]),-Math.sin(L[D+3]))).setPosition(L[D],L[D+1],L[D+2]),p.setMatrixAt(P,x),g.setMatrixAt(P,x),m.setMatrixAt(P,x),P++)}for(let D of[p,g,m])D.count=P,D.instanceMatrix.needsUpdate=!0}}var $l=1.4800000000000002,ep=.52,Hv=.16,hr=[1.38,1.38,-1.32,-1.32],ur=[-.79,.79,-.79,.79],Gv=[24e3,24e3,21500,21500],Vv=[2150,2150,2e3,2e3],Wv=[16e3,9500],su=1470*9.81*$l/2.7/2,ru=1470*9.81*1.22/2.7/2,au=.32,fr=[4.212,2.637,1.8,1.386,1,.772],Xv=3.385,np=3.195,ip=.17,Yl=[[0,90],[800,122],[1500,158],[2500,180],[3500,191],[4500,195],[5500,184],[6200,168],[6450,0],[9e3,0]],qv=.6,Yi=(s,t,e)=>s<t?t:s>e?e:s,ou=(s,t,e)=>s+(t-s)*e,sp=(s,t,e)=>(e=Yi((e-s)/(t-s),0,1),e*e*(3-2*e)),Yv=s=>{for(let t=1;t<Yl.length;t++)if(s<=Yl[t][0]){let[e,n]=Yl[t-1],[i,r]=Yl[t];return n+(r-n)*(s-e)/(i-e)}return 0},Zl=(s,t,e,n)=>{let i=n*t*(1.04-22e-6*t);return i>1?-i*Math.sin(1.35*Math.atan(e*t/(1.35*i)*s)):0},xa=class{constructor(t){this.roads=t,this.reset(0,0,0,0),this.engine=!1,this.gear="P",this.cond=100,this.odo=0}get v(){return this.u}set v(t){if(this.u){let e=t/this.u;Math.abs(e)<3&&(this.w*=Math.min(1,Math.abs(e)),this.r*=Math.min(1,Math.abs(e)))}this.u=t}reset(t,e,n,i){Object.assign(this,{x:t,y:e,z:n,th:i,u:0,w:0,r:0,vy:0,pitch:0,pr:0,roll:0,rr:0,steer:0,wa:0,rpm:this.rpm>0&&this.engine?700:0,we:this.engine?74:0,g:0,ax:0,lat:0,hit:0,slip:0,thr:0,brk:0,te:0,pb:0,lock:0,sh:1,r0:fr[0],hold:0,af:0,ar:0,spin:0,surf:null,tcs:!1,abs:!1,pf:null}),this.gh=[e,e,e,e],this.gf=[e,e,e,e],this.wy=[0,0,0,0],this.fz=[su,su,ru,ru],this.fresh=!0}start(){return this.engine?(this.engine=!1,"\uC2DC\uB3D9\uC744 \uAED0\uC5B4\uC694"):this.gear!=="P"&&this.gear!=="N"?"\uAE30\uC5B4\uB97C P\uC5D0 \uB450\uACE0 \uC2DC\uB3D9\uC744 \uAC70\uC138\uC694":this.cond<=0?"\uCC28\uAC00 \uACE0\uC7A5 \uB0AC\uC5B4\uC694. \uBA54\uB274\uC5D0\uC11C \uC218\uB9AC\uD558\uC138\uC694":(this.engine=!0,this.we=135,this.rpm=1290,"")}setGear(t,e){return t===this.gear?"":this.gear==="P"&&e<.2?"\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uC740 \uCC44\uB85C \uAE30\uC5B4\uB97C \uBC14\uAFB8\uC138\uC694":(t==="P"||t==="R"&&this.u>1||t==="D"&&this.u<-1)&&Math.abs(this.u)>1?"\uCC28\uB97C \uBA48\uCD98 \uB4A4\uC5D0 \uBC14\uAFB8\uC138\uC694":(this.gear=t,this.g=0,this.sh=1,this.r0=fr[0],this.lock=0,this.eng=0,"")}shift(t){this.r0=this.ratio(),this.g=t,this.sh=0,this.hold=.75}ratio(){return this.gear==="R"?Xv:ou(this.r0,fr[this.g],sp(0,1,this.sh))}drive(t,e){let n=this.engine,i=this.gear==="D"||this.gear==="R",r=this.we;this.te+=((n?e.thr:0)-this.te)*Math.min(1,t/.1);let a=r*9.549,o=1-Math.pow(1-this.te,1.5),l=-(14+r*.055)*(1-o);if(n?(l+=o*Yv(a)*(this.cond>30?1:.55),a<760&&(l+=Math.min(90,(760-a)*.9))):l-=25,!i)return l-=r*.01,this.we=Math.max(0,r+l/ip*t),a>4200&&o>.1&&(this.we=Math.min(this.we,440)),this.rpm=this.we*9.549,0;this.eng=Math.min(1,(this.eng||0)+t/.45);let c=this.gear==="R"?-1:1,u=this.ratio(),d=Math.max(0,this.u*c)/au*u*np;this.sh<1&&(this.sh=Math.min(1,this.sh+t/.34),l*=1-.45*Math.sin(Math.PI*this.sh)*(fr[this.g]<this.r0?1:.5));let f=r>5?d/r:1,h,p=1;f<=1?(h=.00305*r*r*(f<.86?1-.22*f:.811*(1-f)/.14),p=1.95-.95*Math.min(1,f/.86)):h=-.0022*r*r*Math.min(1,(f-1)*3.5),n||(h*=.3);let g=this.gear==="D"&&this.g>=2&&this.u>11&&this.te<.85&&this.sh>=1?1:0;this.lock+=Yi(g-this.lock,-t/.12,t/.5);let m=Yi((r-d)*7,-260,260)*this.lock;if(this.we=Yi(r+(l-h*this.eng-m)/ip*t,n?45:0,690),this.rpm=this.we*9.549,this.gear==="D"){this.hold-=t;let x=d*9.549,v=this.te;if(this.sh>=1&&this.hold<=0){let E=1750+v*1050+v*v*v*3050,b=1050+v*700+v*v*900;if(this.g<5&&x>E&&!(e.brk>.1))this.shift(this.g+1);else if(this.g>0){let T=x*fr[this.g-1]/fr[this.g];(x<b&&T<E*.9||v>.88&&T<5e3)&&this.shift(this.g-1)}}}else if(this.u<-9)return 0;return c*(p*h*this.eng+m)*u*np*.93/au}step(t,e,n){this.steer=e.steer;let i=this.wa=e.steer*qv,r=Math.sin(i),a=Math.cos(i),o=this.roads;this.thr=this.engine?e.thr:0,this.brk=e.brk,this.hit=0;let l=Math.sin(this.th),c=Math.cos(this.th),u=this.u,d=this.w,f=!this.surf?.road&&!this.surf?.pave,h=f?.72:1.02,p=Math.max(1,Math.ceil(t/.0034)),g=t/p,m=0,x=0;for(let T=0;T<p;T++){let S=0,_=0,M=0,I=this.wy,y=this.fz,w=this.cr||(this.cr=[0,0,0,0]);for(let Ot=0;Ot<4;Ot++){let Bt=this.gf[Ot];this.gf[Ot]+=(this.gh[Ot]-Bt)*Math.min(1,g*38);let Vt=this.y+this.pitch*hr[Ot]-this.roll*ur[Ot],N=this.vy+this.pr*hr[Ot]-this.rr*ur[Ot];I[Ot]=this.gf[Ot]-Vt,w[Ot]=(this.gf[Ot]-Bt)/g-N}for(let Ot=0;Ot<4;Ot++){let Bt=Ot^1,Vt=Ot<2?su:ru;y[Ot]=Math.max(0,Vt+Gv[Ot]*I[Ot]+Vv[Ot]*w[Ot]+Wv[Ot>>1]*(I[Ot]-I[Bt])+(Math.abs(I[Ot])>.085?9e4*(I[Ot]-Math.sign(I[Ot])*.085):0));let N=y[Ot]-Vt;S+=N,_+=N*hr[Ot],M-=N*ur[Ot]}m=(this.gf[0]+this.gf[1]-(this.gf[2]+this.gf[3]))/2/2.7,x=(this.gf[1]+this.gf[3]-(this.gf[0]+this.gf[2]))/2/1.58;let A=y[0]+y[1],P=y[2]+y[3],L=this.u,D=this.w,B=this.r,O=Math.abs(L),V=D+1.22*B,H=D-$l*B,q=Math.atan2(V*a-L*r,Math.max(.6,Math.abs(L*a+V*r))),j=Math.atan2(H,Math.max(.6,O)),et=Math.min(1,g*(O+1.5)/.45);this.af+=(q-this.af)*et,this.ar+=(j-this.ar)*et;let St=e.hand&&O>.5,G=Zl(this.af,y[0],11.2,h)+Zl(this.af,y[1],11.2,h),tt=(Zl(this.ar,y[2],15,h)+Zl(this.ar,y[3],15,h))*(St?.42:1),at=this.drive(g,e),_t=(Ot,Bt)=>h*Bt*Math.sqrt(Math.max(.05,1-(Ot/Math.max(1,h*1.06*Bt))**2)),rt=_t(G,A),Dt=_t(tt,P);this.tcs=Math.abs(at)>rt*.98&&O>.3,at=Yi(at,-rt,rt),this.pb+=(e.brk-this.pb)*Math.min(1,g/.07);let re=Math.pow(this.pb,1.25)*1470*10.2,Ct=Math.min(re*.66,rt*.97),Xt=Math.min(re*.34,Dt*.95);this.abs=re*.66>rt*.97&&O>2,e.hand&&(Xt=Math.max(Xt,P*.62*h)),this.gear==="P"&&(Ct=Math.max(Ct,A*.7));let te=.39*L*O+Math.sign(L)*1470*9.81*(f?.06:.012)*Math.min(1,O*3),K=at*a-G*r+0-te-1470*9.81*m,ft=G*a+at*r+tt-1470*9.81*x,it=L+(K/1470+B*D)*g,At=(Ct+Xt)/1470*g;it=Math.abs(it)<=At?0:it-Math.sign(it)*At;let pt=-Math.sign(L)*Ct,Gt=D+(ft/1470-B*L)*g,Ut=B+(1.22*(G*a+(at+pt)*r)-$l*tt)/2450*g,ee=1-sp(1.6,4.5,O);if(ee>0){let Ot=it*Math.tan(i)/2.7;Ut=ou(Ut,Ot,ee),Gt=ou(Gt,Ot*$l,ee)}it===0&&(Ut=Gt=0);let le=(it-L)/g-B*D,ge=(Gt-D)/g+B*L;this.u=it,this.w=Gt,this.r=Ut;let z=1470*ep*.78;this.vy+=S/1470*g,this.pr+=(_+z*le)/2300*g,this.rr+=(M-1470*ep*ge)/560*g,this.y+=this.vy*g,this.pitch+=this.pr*g,this.roll+=this.rr*g;let Ne=this.r*g/2,ne=Math.sin(this.th+Ne),Se=Math.cos(this.th+Ne),mt=this.w-this.r*Hv;this.x+=(ne*this.u+Se*mt)*g,this.z+=(-Se*this.u+ne*mt)*g,this.th+=this.r*g,this.spin+=this.u*g/au}this.odo+=Math.abs(this.u)*t,this.ax+=((this.u-u)/t-this.ax)*Math.min(1,t*9),this.lat+=(this.r*this.u-this.lat)*Math.min(1,t*9),this.slip=Math.max(0,(Math.max(Math.abs(this.af),Math.abs(this.ar))-.09)*5)*(Math.abs(this.u)>3?1:0)+(this.tcs||this.abs?.25:0)+(e.hand&&Math.abs(this.u)>3?.4:0);{let T=this.surf?.road?.e;if(T&&(T.hi>.06||this.pf)){let S=o.nearest(this.x,this.z,this.y,1.2,Math.sin(this.th),-Math.cos(this.th)),_=!1;this.pf&&S&&S.e!==this.pf&&o.each(this.x,this.z,(M,I,y,w,A,P,L)=>{M===this.pf&&L<.05&&Math.abs(y)<M.w/2-.3&&(_=!0)}),_||(this.pf=S&&S.e.hi>.06?S.e:null)}}l=Math.sin(this.th),c=Math.cos(this.th);let v=null,E=0,b=null;for(let T=0;T<4;T++){let S=this.x+l*hr[T]*1.18+c*ur[T],_=this.z-c*hr[T]*1.18+l*ur[T],M=o.surface(S,_,this.gh[T],l,-c,this.pf);if(M.ok){let I=Math.abs(this.u),y=this.go||(this.go=[0,0,0,0]),w=this.hb||(this.hb=[0,0,0,0]);if(this.fresh)y[T]=0;else if(M.road?.e?.hi>.06&&!M.raised){let A=w[T]-M.h;Math.abs(A)>.012+I*t*.2&&Math.abs(A)<.4&&(y[T]+=A)}y[T]*=Math.exp(-I*t/4),w[T]=M.h,this.gh[T]=M.h+y[T]+(I>1&&!M.raised?.0012*Math.sin(S*1.7+_*.9)+8e-4*Math.sin(S*3.1-_*3.7):0),(!b||M.road&&!b.road)&&(b=M)}else(!v||M.rail&&!v.rail)&&(v=M,E=T)}if(b&&(this.surf=b),this.fresh){this.fresh=!1;for(let T=0;T<4;T++)this.gf[T]=this.gh[T];this.pitch=(this.gh[0]-this.gh[2])/2.7,this.y=(this.gh[0]+this.gh[2])/2-this.pitch*.03}v&&this.bump(v,E,l,c),n&&this.hit>2.5&&(this.cond=Math.max(0,this.cond-(this.hit-2)*1.6),this.cond<=0&&(this.engine=!1))}knock(t,e,n,i){let r=Math.sin(this.th),a=Math.cos(this.th),o=t*r-e*a,l=t*a+e*r,c=this.u*o+this.w*l-n;if(c>=0)return 0;let u=-c*.62;return this.u+=u*o,this.w+=u*l,this.r=Yi(this.r+i*l*u*1470/2450*.6,-2.5,2.5),-c}bump(t,e,n,i){let r=hr[e]*1.18,a=ur[e],o=this.x+n*r+i*a,l=this.z-i*r+n*a,c=0,u=0,d=.06,f=t.rail;if(f&&f.over<3){let m=-Math.sign(f.lat);c=-f.dz*m,u=f.dx*m,d=Yi(f.over+.02,.02,.35)}else{for(let v=0;v<12;v++){let E=v*Math.PI/6;this.roads.surface(o+Math.cos(E)*2.6,l+Math.sin(E)*2.6,this.gh[e],n,-i).ok&&(c+=Math.cos(E),u+=Math.sin(E))}Math.hypot(c,u)<.3&&(c=this.x-o,u=this.z-l);let x=Math.hypot(c,u)||1;c/=x,u/=x}this.x+=c*d,this.z+=u*d;let h=c*n-u*i,p=c*i+u*n,g=(this.u-this.r*a)*h+(this.w+this.r*r)*p;if(g<0){this.hit=-g;let m=r*p-a*h,x=-g*1.12/(1/1470+m*m/2450),v=1-Math.min(.5,-g*.035+.004);this.u+=x*h/1470,this.w+=x*p/1470,this.r=Yi(this.r+m*x/2450,-2.5,2.5),this.u*=v,this.w*=v}}};var bs=450;function _a(s,t=!0){let e=new ye,n=new ye,i=(d,f,h,p)=>{let g=d.length,m=[];for(let I of[-1,1])for(let[y,w]of d)m.push(new U(I*f(w,y),w,y));let x=[],v=(I,y,w)=>x.push(m[I],m[y],m[w]);for(let I=0;I<g;I++){let y=(I+1)%g;v(I,y,g+I),v(y,g+y,g+I)}for(let[I,y,w]of gn.triangulateShape(d.map(([A,P])=>new ut(A,P)),[]))v(I,y,w),v(g+I,g+w,g+y);let E=new de().setFromPoints(x);E.computeVertexNormals();let b=new U(0,.8,0),T=E.attributes.normal,S=E.attributes.position,_=new U,M=new U;for(let I=0;I<S.count;I+=3)if(_.fromBufferAttribute(S,I),M.fromBufferAttribute(T,I),_.sub(b),Math.abs(M.x)>.6?M.x*_.x<0:Math.abs(M.y)>.5?M.y*_.y<0&&_.y>.2:M.z*_.z<0)for(let y=0;y<3;y++)T.setXYZ(I+y,-M.x,-M.y,-M.z);p.add(E,new Pt,h)},r=d=>(f,h)=>d-Math.max(0,Math.abs(h)-1.75)**2*.42-Math.max(0,.5-f)*.16-Math.max(0,f-.72)*.1,a=(d=0)=>f=>.875-Math.max(0,f-.93)*.46+d,o=d=>{let f=[];for(let h=0;h<=6;h++){let p=Math.PI*h/6;f.push([d-Math.cos(p)*.4,.33+Math.sin(p)*.39])}return f};i([[-2.24,.3],...o(-1.38),...o(1.32),[2.22,.32],[2.3,.5],[2.29,.8],[2.2,.95],[1.6,1],[-.98,.97],[-1.6,.9],[-2.1,.77],[-2.27,.62],[-2.3,.45]],r(.91),s,e),i([[1.78,.97],[1.2,1.27],[.8,1.42],[.2,1.475],[-.25,1.45],[-.6,1.27],[-1.12,.95]],a(),s,e);let l="#18222d",c="#15181c",u="#24282e";i([[1.3,1],[.98,1.25],[.72,1.36],[.36,1.4],[.34,1]],a(.012),l,n),i([[.27,1],[.28,1.405],[-.2,1.39],[-.52,1.24],[-.86,1]],a(.012),l,n),i([[1.7,1.03],[1.2,1.29],[.86,1.415],[.84,1.38],[1.62,1]],d=>.8-Math.max(0,d-.93)*.5,l,n),i([[-1.05,1.005],[-.62,1.28],[-.32,1.435],[-.3,1.39],[-1,.98]],d=>.8-Math.max(0,d-.93)*.5,l,n),n.box(0,.36,0,1.5,.2,4.1,c).box(0,.4,-2.29,1.3,.17,.06,c).box(0,.62,-2.29,.84,.13,.05,u).box(0,.42,2.29,1.3,.16,.06,c).box(0,.67,2.31,.52,.12,.02,"#f1f3f2").box(0,.45,-2.325,.5,.11,.02,"#f1f3f2");for(let d of[-1,1])n.box(d*.905,.82,.62,.02,.03,.17,u).box(d*.905,.82,-.32,.02,.03,.17,u).box(d*.9,.62,.32,.012,.6,.014,"#50555c").box(d*.9,.36,-.03,.04,.1,1.95,c),e.box(d*.99,1,-.8,.2,.14,.13,s).box(d*.9,.96,-.8,.08,.04,.08,s);if(t)for(let d of[-.79,.79])for(let f of[-1.38,1.32])Ql(n,d,.32,f);return{body:e.geo(),glass:n.geo()}}function Ql(s,t,e,n,i=16){let r=(a=0)=>new Pt().makeTranslation(t+a,e,n);s.add(new wi(.32,.32,.21,i).rotateZ(Math.PI/2),r(),"#17181b"),s.add(new wi(.21,.21,.216,i).rotateZ(Math.PI/2),r(),"#7d848b");for(let a=0;a<5;a++)s.add(new oi(.222,.19,.055),r().multiply(new Pt().makeRotationX(a*Math.PI*.4)).multiply(new Pt().makeTranslation(0,.1,0)),"#c9ced3");return s}function lu(){let s=new ye,t=new ye;for(let e of[-1,1])s.box(e*.62,.69,-2.21,.34,.1,.12,"#fff6dc"),t.box(e*.6,.82,2.25,.44,.1,.1,"#ff2a1c");return{head:s.geo(),tail:t.geo()}}var Jl=class{constructor(t,e){let n=this.group=new Ye,{body:i,glass:r}=_a("#ffffff",!1),a=lu();this.paint=tn({side:pe}),this.body=new Ge(i,this.paint,1),this.body.setMatrixAt(0,new Pt),this.setColor(e),this.head=new jt(a.head,vn()),this.tail=new Ge(a.tail,vn(),1),this.tail.setMatrixAt(0,new Pt),this.tail.setColorAt(0,new Zt("#555"));let o=u=>{let d=new ye;d.box(u*.86,.7,-2.14,.12,.13,.16,"#ffa21f").box(u*.88,.8,2.2,.08,.13,.1,"#ffa21f").box(u*1.05,1,-.82,.06,.05,.06,"#ffa21f");let f=new jt(d.geo(),vn());return f.visible=!1,f};this.bl=[o(-1),o(1)];let l=tn();this.wheels=[[-.79,-1.38],[.79,-1.38],[-.79,1.32],[.79,1.32]].map(([u,d])=>{let f=new Ye,h=new jt(Ql(new ye,0,0,0).geo(),l);return f.position.set(u,.32,d),f.add(h),n.add(f),[f,h]}),n.add(this.body,new jt(r,tn({side:pe})),this.head,this.tail,...this.bl),n.traverse(u=>{u.frustumCulled=!1});let c=this.shadow=new jt(new Ve(2.6,5.2).rotateX(-Math.PI/2).translate(0,.04,0),cu);n.add(c),n.rotation.order="YXZ",t.add(n)}setColor(t){this.body.setColorAt(0,new Zt(t)),this.body.instanceColor.needsUpdate=!0}update(t,e){let n=this.group;n.position.set(t.x,t.y,t.z),n.rotation.set(t.pitch,-t.th,-t.roll),this.wheels.forEach(([i,r],a)=>{a<2&&(i.rotation.y=-(t.wa||0)),i.position.y=.32+Math.max(-.08,Math.min(.08,t.wy[a])),r.rotation.x=-(t.spin||0)%(Math.PI*2)}),this.head.visible=e.lights,this.bl[0].visible=e.blinkL,this.bl[1].visible=e.blinkR,this.tail.setColorAt(0,Zv.set(t.brk>.05?"#ffffff":e.lights?"#b0b0b0":"#5a5a5a")),this.tail.instanceColor.needsUpdate=!0}},Zv=new Zt,cu=new nn({vertexShader:`varying vec2 v; void main(){ v=uv*2.-1.; vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
p=instanceMatrix*p;
#endif
gl_Position=projectionMatrix*modelViewMatrix*p; }`,fragmentShader:"varying vec2 v; void main(){ float d=max(abs(v.x),abs(v.y)); gl_FragColor=vec4(0.,0.,0.,.5*(1.-smoothstep(.62,1.,d))); }",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-10}),Kl=class{constructor(t,e){this.scene=new Mi;let n=this.g=new Ye;this.scene.add(n),this.cam=new ze(62,1,.05,12);let i=new nn({uniforms:ve,vertexShader:"attribute vec3 color; varying vec3 c; uniform float uAmb,uDif,uNight; uniform vec3 uTint,uSun; void main(){ vec3 n=normalize(mat3(modelMatrix)*normal); c=color*(uTint*uAmb*(.75+.25*n.y)+uSun*uDif*max(n.y*.8+n.z*.35,0.))*1.25+color*uNight*vec3(.25,.16,.1)*max(-n.z*-1.,0.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 c; void main(){ gl_FragColor=vec4(c,1.); }",side:pe}),r=new ye,a="#3b4154",o="#2a2e3d",l="#4a5063";this.paintB=null,r.box(0,.68,-.98,1.7,.46,.5,a).box(0,.9,-1.03,1.72,.05,.58,o,0,.05).box(.36,.845,-.725,.92,.014,.012,"#ff7a1a").box(-.74,.845,-.725,.18,.014,.012,"#ff7a1a"),r.box(-.37,1.022,-.7,.54,.018,.16,o,0,-.05).box(-.63,.925,-.69,.018,.2,.14,o).box(-.11,.925,-.69,.018,.2,.14,o),r.box(.12,.9,-.725,.33,.19,.03,"#0a0d18").box(.12,.755,-.728,.3,.05,.02,"#15181f").box(.04,.755,-.715,.02,.025,.02,"#ff7a1a").box(.12,.755,-.715,.06,.02,.02,"#7d8598").box(.2,.755,-.715,.02,.025,.02,"#7d8598").box(.55,.875,-.728,.26,.045,.02,"#15181f").box(.55,.865,-.72,.25,.006,.02,"#59617a").box(.55,.88,-.72,.25,.006,.02,"#59617a").box(-.75,.875,-.728,.12,.045,.02,"#15181f").box(.55,.7,-.728,.5,.16,.012,"#343a4c").box(.55,.765,-.72,.09,.015,.015,"#7d8598").box(.06,.56,-.5,.24,.3,.7,l).box(.06,.74,-.42,.03,.1,.03,o).box(.06,.8,-.42,.05,.05,.06,"#8a909c");for(let g of[-1,1])r.bar(new U(g*.82,.92,-1.2),new U(g*.64,1.47,-.38),.055,o),r.box(g*.87,.74,-.1,.08,.42,1.6,a).box(g*.85,.96,-.05,.1,.035,1.6,l),r.box(g*.68,1.45,.3,.06,.06,1.4,o),r.box(g*.9,.955,-.86,.16,.04,.08,o);r.box(0,1.49,-.3,1.36,.04,.2,o).box(0,1.52,.4,1.4,.03,1.4,"#4a4e59"),n.add(new jt(r.geo(),i));let c=new ye;c.box(0,.86,-1.75,1.66,.06,1.05,"#ffffff",0,-.075),this.hoodCol=new Zt,this.hood=new jt(c.geo(),i),n.add(this.hood);let u=new ye,d=new ta(.185,.017,7,28);u.add(d,new Pt,"#15171d").box(0,0,0,.13,.09,.035,o).box(.105,0,0,.12,.03,.02,"#5a606c").box(-.105,0,0,.12,.03,.02,"#5a606c").box(0,-.1,0,.03,.13,.02,"#5a606c").box(0,.185,0,.016,.036,.036,"#ff7a1a"),this.wheel=new Ye;let f=new Ye;f.position.set(-.37,.738,-.46),f.rotation.x=-.38,f.add(this.wheel),u.box(0,.01,.022,.075,.05,.02,"#3a4050").box(.075,.012,.014,.035,.03,.02,"#8a92a5").box(-.075,.012,.014,.035,.03,.02,"#8a92a5"),this.wheel.add(new jt(u.geo(),i)),n.add(f),this.gt=new Yn(t),this.gt.minFilter=je,this.gt.generateMipmaps=!1;let h=new jt(new Ve(.49,.18375),new Sn({map:this.gt}));if(h.position.set(-.37,.925,-.655),h.rotation.x=-.25,n.add(h),e){this.mt=new Yn(e),this.mt.minFilter=je,this.mt.generateMipmaps=!1,this.mt.repeat.set(1,.56),this.mt.offset.set(0,.16);let g=new jt(new Ve(.305,.168),new Sn({map:this.mt}));g.position.set(.12,.9,-.708),n.add(g)}this.mirrors=[{n:"\uC67C\uCABD",p:[-.98,1,-.86],s:[.25,.165],ry:.42,yaw:-.2,pitch:-.05,cp:[-1,1.02,-.8],fov:26,a:1.5},{n:"\uC624\uB978\uCABD",p:[.83,1.01,-1.42],s:[.31,.19],ry:-.58,yaw:.2,pitch:-.05,cp:[1,1.02,-.8],fov:27,a:1.5},{n:"\uB8F8",p:[0,1.38,-.6],s:[.3,.085],ry:-.42,yaw:0,pitch:-.03,cp:[0,1.3,.9],fov:15,a:3.4}];let p=new ze;for(let g of this.mirrors){g.cam=new ze(g.fov,g.a,.4,450),g.cam.rotation.order="YXZ",g.dy=0,g.dp=0,g.rt=null,g.mesh=new jt(new Ve(...g.s),new Sn({color:16777215})),g.mesh.position.set(...g.p),g.mesh.rotation.order="YXZ",g.mesh.rotation.y=g.ry;let m=g.mesh.geometry.attributes.uv;for(let E=0;E<4;E++)m.setX(E,1-m.getX(E));n.add(g.mesh);let x=new ye().box(0,0,-.035,g.s[0]+.028,g.s[1]+.026,.05,o).geo(),v=new jt(x,i);v.position.copy(g.mesh.position),v.rotation.copy(g.mesh.rotation),n.add(v),g.frame=new jt(new Ve(g.s[0]+.03,g.s[1]+.03),new Sn({color:"#ff7a1a"})),g.frame.position.z=-.003,g.frame.visible=!1,g.mesh.add(g.frame)}this.setRes(256),this.turn=0}setRes(t){for(let e of this.mirrors)e.rt?.dispose(),e.rt=t?new en(e.a>2?t*1.25|0:t,e.a>2?t*1.25/e.a|0:t/e.a|0,{depthBuffer:!0}):null,e.mesh.material.map=e.rt?.texture||null,e.mesh.material.color.set(t?"#ffffff":"#30384a"),e.mesh.material.needsUpdate=!0}setColor(t){let e=this.hood.geometry.attributes.color,n=new Zt(t);for(let i=0;i<e.count;i++)e.setXYZ(i,n.r,n.g,n.b);e.needsUpdate=!0}renderMirrors(t,e,n,i,r,a){let o=Math.cos(n.th),l=Math.sin(n.th);for(let c=0;c<i;c++){let u=this.mirrors[this.turn=(this.turn+1)%3];if(!u.rt)return;let[d,f,h]=u.cp;u.cam.position.set(n.x+o*d-l*h,n.y+f-n.pitch*h,n.z+l*d+o*h),u.cam.rotation.set(u.pitch+u.dp-n.pitch,-n.th+Math.PI+(u.yaw>0?-1:u.yaw<0?1:0)*-.1+u.dy,0),u.cam.updateMatrixWorld(),r.group.visible=u!==this.mirrors[2],t.setRenderTarget(u.rt),t.clear(),t.render(e,u.cam)}t.setRenderTarget(null)}};var $v=["#eef0f1","#e9ebec","#1b1d20","#7f858b","#b9bec3","#2b3c58","#e4e6e8","#3a3d42","#7d2a28","#53605a"],jl=46,rp={side:pe},Ss=(s,t,e)=>s<t?t:s>e?e:s,Jv=[{n:"\uC2B9\uC6A9",wb:2.7,f:.9,len:4.6,rc:1.32,sc:[1,1,1],ax:[-1.38,1.32],tw:.79,wr:.32,a:1.7},{n:"SUV",wb:2.75,f:.92,len:4.7,rc:1.35,sc:[1.03,1.17,1.02],ax:[-1.38,1.32],tw:.79,wr:.37,a:1.6},{n:"\uACBD\uCC28",wb:2.4,f:.65,len:3.9,rc:1.15,sc:[.92,1.03,.86],ax:[-1.38,1.32],tw:.79,wr:.29,a:1.5},{n:"\uD2B8\uB7ED",wb:2.75,f:.85,len:5.2,rc:1.15,sc:[1,1,1],ax:[-1.6,1.15],tw:.74,wr:.33,a:1.2},{n:"\uBC84\uC2A4",wb:5.6,f:2.6,len:11,rc:2.6,sc:[1,1,1],ax:[-3,2.6],tw:1.02,wr:.48,a:.95}];function Kv(){let s=new ye;return s.box(0,1.15,-1.72,1.66,1.15,1.35,"#dfe3e6").box(0,1.75,-1.55,1.6,.3,1,"#dfe3e6").box(0,1.48,-2.36,1.45,.55,.12,"#17202a").box(0,1.5,-1.75,1.7,.45,.75,"#17202a").box(0,.55,-2.38,1.66,.3,.12,"#4a4f55").box(0,1.72,.75,1.74,1.86,3.4,"#f1f2f2").box(0,.7,.75,.9,.16,3.5,"#2b2e32").box(0,.52,2.42,1.6,.16,.08,"#3a3e43").box(0,1.7,2.46,.03,1.75,.02,"#b8bcbf").box(0,.72,2.46,.5,.12,.02,"#f0e9c0"),s.geo()}function Qv(){let s=new ye,t="#2c6fb7";s.box(0,1.72,0,2.46,2.5,10.9,t).box(0,3.05,.4,2.2,.3,8.4,"#e8ebee").box(0,.55,0,2.48,.35,10.92,"#2a2d33").box(0,1.95,-5.46,2.2,1.45,.06,"#141b24").box(0,2.82,-5.47,1.7,.22,.05,"#1c1510").box(0,2.82,-5.5,1.3,.13,.03,"#ffb24a").box(0,2.05,5.46,1.9,.9,.06,"#141b24").box(0,1,5.47,.55,.16,.03,"#f2c230");for(let e of[-1,1]){s.box(e*1.235,2.02,.1,.03,.95,9.9,"#141b24"),s.box(e*1.24,.95,0,.03,.14,10.8,"#e8ebee");for(let n=0;n<6;n++)s.box(e*1.245,2.02,-4+n*1.7,.03,.95,.09,t)}for(let e of[-4.35,.4])s.box(1.25,1.55,e,.03,1.95,1.15,"#1a222c");return s.geo()}var tc=class{constructor(t,e){this.r=t,this.cars=[],this.n=0,this.tick=0;let{body:n,glass:i}=_a("#ffffff",!1),r=lu(),a=(l,c,u=jl)=>{let d=new Ge(l,c,u);return d.frustumCulled=!1,d.count=0,e.add(d),d};this.body=a(n,tn(rp)),this.glass=a(i,tn(rp)),this.head=a(r.head,vn()),this.tail=a(r.tail,vn()),this.sh=a(new Ve(2.6,5.2).rotateX(-Math.PI/2).translate(0,.04,0),cu),this.wh=a(Ql(new ye,0,0,0,10).geo(),tn(),jl*4),this.trk=a(Kv(),tn(),8),this.bus=a(Qv(),tn(),6);let o=new ye;o.box(0,0,0,.16,.14,.12,"#ffa21f"),this.bl=a(o.geo(),vn(),jl*2),this.main=t.edges.filter(l=>l.cls<3&&l.len>40&&!l.link),this.o={},this.c=new Zt,this.e=new On(0,0,0,"YXZ"),this.pt=Array.from({length:15},()=>({})),this.sg={},this.zero=new Pt().makeScale(0,0,0),this.m=new Pt,this.m2=new Pt,this.m3=new Pt,this.v=new U}setCount(t){for(this.n=Math.min(t,jl);this.cars.length>this.n;)this.cars.pop();for(;this.cars.length<this.n;){let i=this.cars.length,r=i%9===4?3:i%12===7?4:i%4===1?1:i%7===5?2:0;this.cars.push({dead:!0,i,t:r,K:Jv[r],k:0}),this.body.setColorAt(i,this.c.set($v[i*7%10]))}let e=0,n=0;for(let i of this.cars)i.vi=i.t===3?e++:i.t===4?n++:0,this.tail.setColorAt(i.i,this.c.set("#7a7a7a")),i.b=null;this.trk.count=e,this.bus.count=n,this.n&&(this.body.instanceColor.needsUpdate=!0,this.tail.instanceColor.needsUpdate=!0);for(let i of[this.body,this.glass,this.head,this.tail,this.sh])i.count=this.n;this.wh.count=this.n*4,this.bl.count=this.n*2}laneAt(t,e){let n=t.e;return this.r.laneOff(n,Math.min(t.lane,n.lanes-1),t.dir>0?e:n.len-e)}pose(t,e,n,i){if(t.cv){let a=t.cv,o=1;for(;o<a.length-1&&a[o][4]<e;)o++;let l=a[o-1],c=a[o],u=Ss((e-l[4])/(c[4]-l[4]||1),0,1),d=l[2]+(c[2]-l[2])*u,f=l[3]+(c[3]-l[3])*u,h=Math.hypot(d,f)||1;i.dx=d/h,i.dz=f/h,i.x=l[0]+(c[0]-l[0])*u-i.dz*n,i.z=l[1]+(c[1]-l[1])*u+i.dx*n;let p=e/t.len;return i.y=t.y0+(t.y1-t.y0)*p*p*(3-2*p),i}let r=t.e;return this.r.at(r,t.dir>0?e:r.len-e,i),i.dx*=t.dir,i.dz*=t.dir,i.x-=i.dz*n,i.z+=i.dx*n,i}curve(t,e){let n=this.pose(t,t.s1,this.laneAt(t,t.s1),{}),i=this.pose(e,e.s0,this.laneAt(e,e.s0),{}),r=[],a=0,o=n.dx*i.dz-n.dz*i.dx,l=i.x-n.x,c=i.z-n.z,u=(l*i.dz-c*i.dx)/(o||1),d=-(l*n.dz-c*n.dx)/(o||1),f=Math.abs(o)>.3&&u>1.5&&d>1.5,h=Math.atan2(Math.abs(o),n.dx*i.dx+n.dz*i.dz),p=f?Math.min(u,d,30*Math.tan(h/2)):0;f&&(u-p>.02&&(r.push([n.x,n.z,n.dx,n.dz,0]),a=u-p,n.x+=n.dx*a,n.z+=n.dz*a),d-=p,i.x-=i.dx*d,i.z-=i.dz*d);let g=Math.hypot(i.x-n.x,i.z-n.z),m=f?p*.57:g*.39,x=r.length;for(let v=0;v<=12;v++){let E=v/12,b=1-E,T=b*b*b,S=3*b*b*E,_=3*b*E*E,M=E*E*E,I=T*n.x+S*(n.x+n.dx*m)+_*(i.x-i.dx*m)+M*i.x,y=T*n.z+S*(n.z+n.dz*m)+_*(i.z-i.dz*m)+M*i.z,w=b*b*n.dx*m+2*b*E*(i.x-i.dx*m-n.x-n.dx*m)+E*E*i.dx*m,A=b*b*n.dz*m+2*b*E*(i.z-i.dz*m-n.z-n.dz*m)+E*E*i.dz*m,P=Math.hypot(w,A)||1;v&&(a+=Math.hypot(I-r[v+x-1][0],y-r[v+x-1][1])),r.push([I,y,w/P,A/P,a])}return f&&d>.02&&(a+=d,r.push([i.x+i.dx*d,i.z+i.dz*d,i.dx,i.dz,a])),{cv:r,len:a,s0:0,s1:a,y0:n.y,y1:i.y,v:Math.min(t.e.spd,e.e.spd)/3.6,m:t.m}}choose(t,e){let n=t.e,i=n.sig.find(S=>S.dir===t.dir&&Object.keys(S.rt).length);if(t.s1=n.len,i){let S={1:1,2:e?6:3,4:e?.4:1},_=[1,2,4].filter(w=>i.rt[w]),M=0;for(let w of _)M+=S[w];M*=Math.random();let I=_[0];for(let w of _)if(M-=S[w],M<=0){I=w;break}let y=null;i.lanes.forEach((w,A)=>{if(w&I){let P=A-i.bay,L=Math.abs(P-t.lane);(!y||L<y[1])&&(y=[P,L])}}),t.want=y?y[0]:t.lane,t.m=I,t.a=i,t.s1=Math.min(n.len,Math.max(t.s0+1,n.len-i.off)),t.nx=i.rt[I];return}let r=t.dir>0?n.b:n.a,a=this.o;this.r.at(n,t.dir>0?n.len:0,a);let o=a.dx*t.dir,l=a.dz*t.dir,c=a.x,u=a.z,d=null,f=-1e9;for(let[S,_]of this.r.out[r]){if(S===n||(this.r.at(S,_>0?0:S.len,a),Math.hypot(a.x-c,a.z-u)>30))continue;let M=a.dx*_,I=a.dz*_,y=M*o+I*l;if(y<-.55)continue;let w=y*1.4+(S.cls<3?2:S.cls*-.6)+(S.name===n.name?.7:0)+Math.random()*1.7-(e&&S.cls>2?6:0);w>f&&(f=w,d=[S,_,y,o*I-l*M])}if(!d){t.nx=null,t.want=t.lane;return}let[h,p,g,m]=d,x=g>.75?2:m>0?4:1,v=Math.min(n.len*.42,x===2?5:x===4?h.w/2+3:h.w/2+1.5),E=Math.min(h.len*.42,x===2?5:x===4?n.w/2+3:n.w/2+4);t.m=x,t.s1=Math.min(n.len,Math.max(t.s0+.5,n.len-v)),t.nx={e:h,dir:p,s0:E},t.want=x===1?0:x===4?n.lanes-1:Math.min(t.lane,n.lanes-1);let b=9,T=-1;for(let[S]of this.r.out[r])S!==n&&S!==h&&(T=Math.max(T,9-S.cls)),b=Math.min(b,S.cls);t.yield=x!==2&&h.cls<=n.cls&&n.cls>0||n.cls>b,n.hi>1&&(t.yield=!1)}extend(t){for(;t.q.length<5;){let e=t.q[t.q.length-1];if(!e.nx)return;let n=e.nx,i=Math.max(0,e.want),r={e:n.e,dir:n.dir,s0:n.s0,lane:e.m===1?Math.min(Math.max(0,e.want+(e.a?.bay||0)),n.e.lanes-1):e.m===4?n.e.lanes-1:Math.min(i,n.e.lanes-1)};this.choose(r,t.t===4);let a={...e,lane:e.want};t.q.push(this.curve(a,r),r)}}ahead(t,e,n){let i=0,r=t.s+e,a=t.q;for(;i<a.length-1&&r>a[i].s1;)r-=a[i].s1,i++,r+=a[i].s0;let o=a[i];return this.pose(o,Math.min(r,o.s1),i?o.cv?0:this.laneAt(o,r):t.lat,n)}spawn(t,e,n,i,r,a){let o=this.o;for(let l=0;l<24;l++){let c=this.main[Math.random()*this.main.length|0],u=5+Math.random()*(c.len-10),d=c.dir||(Math.random()<.5?1:-1);this.r.at(c,u,o);let f=Math.hypot(o.x-e,o.z-n);if(f>480||f<(i?210:42)||i&&f<330&&((o.x-e)*r+(o.z-n)*a)/f>.4||t.t>2&&c.cls>1)continue;let h={e:c,dir:d,s0:0,lane:t.t===4?c.lanes-1:Math.random()*c.lanes|0},p=d>0?u:c.len-u;if(this.choose(h,t.t===4),!(p>h.s1-8)&&(Object.assign(t,{q:[h],s:p,v:c.spd/3.6*.75,a:0,stuck:0,go:0,wait:0,k:.86+Math.random()*.2,T:1.05+Math.random()*.6,spin:0,st:0,p:0,pp:0,ro:0,gp:0,gap:99,gv:0,vc:99,bk:0}),t.lat=this.laneAt(h,p),this.extend(t),this.pose(h,p,t.lat,o),!this.cars.some(g=>g!==t&&!g.dead&&Math.hypot(g.x-o.x,g.z-o.z)<9+(g.K.len+t.K.len)/2))){t.dead=!1,t.hx=o.dx,t.hz=o.dz,t.fx=o.x,t.fz=o.z,t.y=o.y,this.body3(t);return}}t.dead=!0}body3(t){let e=t.K.wb-t.K.rc;t.x=t.fx-t.hx*e,t.z=t.fz-t.hz*e}look(t,e){let i=t.v>11?4:3,r=this.pt;for(let l=0;l<14;l++)this.ahead(t,1.5+l*i,r[l]);let a=99,o=Math.atan2(t.hx,-t.hz);for(let l=1;l<14;l++){let c=Math.atan2(r[l].dx*r[l-1].dz-r[l].dz*r[l-1].dx,r[l].dx*r[l-1].dx+r[l].dz*r[l-1].dz),u=Math.abs(c)/Math.hypot(r[l].x-r[l-1].x,r[l].z-r[l-1].z);if(u>.004){let d=Math.sqrt(2.1/u);a=Math.min(a,Math.sqrt(d*d+2*1.4*Math.max(0,(l-1)*i)))}}t.vc=Math.max(a,2.4),t.gap=99,t.gv=0,t.by=null;for(let l of e){if(l===t||l.dead)continue;let c=l.x-t.fx,u=l.z-t.fz;if(Math.abs(c)>64||Math.abs(u)>64||Math.abs(l.y-t.y)>2.6||c*t.hx+u*t.hz<-2&&Math.hypot(c,u)>9)continue;let d=(l.K?l.K.len:4.6)/2;{let f=l.x-t.x,h=l.z-t.z,p=f*t.hx+h*t.hz,g=Math.abs(-f*t.hz+h*t.hx);if(!l.me&&g<1.8&&Math.abs(p)<(d+t.K.len/2)*.9&&l.hx*t.hx+l.hz*t.hz>.3&&(p>.8||Math.abs(p)<=.8&&t.i>l.i)){t.gap=.3,t.gv=0,t.by=l;continue}}for(let f=0;f<14;f++){let h=r[f],p=l.x-h.x,g=l.z-h.z,m=p*h.dx+g*h.dz,x=Math.abs(-p*h.dz+g*h.dx),v=l.hx*h.dx+l.hz*h.dz,E=Math.abs(v),b=E*d+(1-E)*.95,T=E*.92+Math.sqrt(1-E*E)*d;if(m>b+i||m<-b-1||x>T+.95||v<-.6&&!l.me)continue;let S=1.5+f*i+m-b-t.K.f;S>-2&&S<t.gap&&(t.gap=Math.max(.1,S),t.gv=Math.max(0,l.v*v),t.by=l);break}}}coming(t,e,n,i,r,a){for(let o of i){if(o===t||o.dead||Math.abs(o.y-t.y)>3||o.v<1)continue;let l=e-o.x,c=n-o.z,u=Math.hypot(l,c);if(u>r+o.v*2.2||u<3||(l*o.hx+c*o.hz)/u<.8)continue;let d=o.hx*t.hx+o.hz*t.hz;if(!(a?d>.8:d>-.6)&&!(d>.8))return!0}return!1}update(t,e,n){let i=this.m,r=Math.sin(n.th),a=-Math.cos(n.th),o=this.me||(this.me={me:!0});o.x=n.x,o.y=n.y,o.z=n.z,o.hx=r,o.hz=a,o.v=n.v;let l=this.all||(this.all=[]);l.length=0,l.push(o,...this.cars);let c=!1;this.tick++;let u=this.o,d=this.sg,f=e*1.45%1<.5;for(let h of this.cars){if(h.dead&&((Math.random()<t*3||e<1)&&this.spawn(h,n.x,n.z,e>1.5,r,a),h.dead)){this.hide(h);continue}((this.tick+h.i)%3===0||h.gap===99&&h.vc===99)&&this.look(h,l);let p=h.q[0],g=h.K,m=(p.cv?Math.min(p.v,p.m===2?99:9):p.e.spd/3.6)*h.k,x=Math.min(m*(h.t>2?.9:1),h.vc),v=h.gap,E=h.gv;h.gap-=Math.max(0,h.v-h.gv)*t;let b=!1;if(!p.cv&&p.a){let G=p.s1-h.s-g.f-.6;if(G>-1.2&&G<90){Ms(p.a,e,d);let tt,at=!1;if(p.m===1)tt=d.l===2||p.a.perm&&d.s===2,at=d.l===1,tt&&d.l!==2&&G<6&&(this.r.at(p.a.e,p.dir>0?p.a.e.len:0,u),this.coming(h,u.x,u.z,l,26,!1)&&(tt=!1));else if(p.m===2)tt=d.s===2,at=d.s===1;else if(p.a.rs)tt=d.r===2,at=d.r===1;else if(tt=d.s===2||d.s===1,!tt&&h.v<.3&&G<2.5&&(h.wait+=t),!tt&&h.wait>1.2){let _t=p.nx;this.r.at(_t.e,_t.dir>0?_t.s0:_t.e.len-_t.s0,u),tt=!this.coming(h,u.x,u.z,l,14,!0)}at&&h.v*h.v/5.6>G-.3&&(tt=!0),!tt&&G>-.8&&G<v&&(v=Math.max(.1,G+1.7),E=0,b=!0)}}else if(!p.cv&&p.yield){let G=p.s1-h.s-g.f;if(G<24&&(x=Math.min(x,3+Math.max(0,G)*.32),G<5&&h.wait<9)){let tt=p.dir>0?p.e.len:0;this.r.at(p.e,tt,u),this.coming(h,u.x,u.z,l,12,!0)&&(h.wait+=t,G>-.5&&G<v&&(v=Math.max(.1,G+1.7),E=0,b=!0))}}if(h.stuck>6&&Math.hypot(h.x-n.x,h.z-n.z)>70){h.dead=!0,this.hide(h);continue}h.stuck>14&&h.by&&!h.by.me&&!b&&(v=99,h.stuck>16&&(h.stuck=0));let T=2.1,S=2+Math.max(0,h.v*h.T+h.v*(h.v-E)/(2*Math.sqrt(g.a*T))),_=g.a*(1-Math.pow(h.v/Math.max(x,.5),h.v>x?2:4)-(v<90?(S/Math.max(v,.3))**2:0));_=Ss(_,v<3?-8:-5.5,g.a),h.a+=Ss(_-h.a,-14*t,3.2*t),h.v<.4&&_<0&&(h.a=Math.min(h.a,_));let M=Math.max(0,h.v+h.a*t);M===0&&h.a<0&&(h.a=0);let I=M-h.v;if(h.v=M,h.ok=b||!!h.by&&v<6&&(h.by.me||h.by.ok),M<.3&&v<6&&!h.ok?h.stuck+=t:M>2&&(h.stuck=0),M>5&&(h.wait=0),h.s+=M*t,!p.cv){let G=Math.min(p.want??p.lane,p.e.lanes-1);if(p.lane!==G&&h.s>p.s0+12&&(p.m===2||p.s1-h.s<170)&&(this.tick+h.i)%9===0){let tt=p.lane+Math.sign(G-p.lane),at=Math.sign(tt-p.lane)*p.e.lw,_t=!0;if(p.lane>=0&&tt>=0)for(let rt of l){if(rt===h||rt.dead)continue;let Dt=rt.x-h.x,re=rt.z-h.z,Ct=Dt*h.hx+re*h.hz,Xt=-Dt*h.hz+re*h.hx;if(Math.abs(Xt-at)<1.7&&Ct>-9-rt.v*.6&&Ct<8){_t=!1;break}}tt<0&&_t&&(_t=this.r.inBay(p.e,p.dir>0?h.s:p.e.len-h.s)),(_t||tt>=0&&p.s1-h.s<22)&&(p.lane=tt)}}let y=p.cv?0:this.laneAt(p,h.s),w=y-h.lat,A=Ss(w*1.1,-.16*M,.16*M);for(h.lv=(h.lv||0)+(A-(h.lv||0))*Math.min(1,t*3),h.lat+=h.lv*t,Math.abs(w)<.02&&Math.abs(h.lv)<.05&&(h.lat=y);h.s>p.s1;){if(h.q.length<2){h.dead=!0;break}let G=h.lat-(p.cv?0:this.laneAt({...p,lane:p.want??p.lane},p.s1));h.s-=p.s1,h.q.shift(),p=h.q[0],h.s+=p.s0,h.lat=G+(p.cv?0:this.laneAt(p,h.s)),this.extend(h)}if(h.dead){this.hide(h);continue}this.pose(p,h.s,h.lat,u),h.fx=u.x,h.fz=u.z,h.y+=(u.y-h.y)*Math.min(1,t*12);let P=h.fx-(h.x+h.hx*(g.wb-g.rc)-h.hx*g.wb),L=h.fz-(h.z+h.hz*(g.wb-g.rc)-h.hz*g.wb),D=Math.hypot(P,L)||1,B=P/D,O=L/D,V=h.hx*O-h.hz*B;h.hx=B,h.hz=O,this.body3(h);let H=Math.atan2(h.hx*u.dz-h.hz*u.dx,h.hx*u.dx+h.hz*u.dz);if(h.st+=(Ss(H,-.6,.6)-h.st)*Math.min(1,t*8),Math.hypot(h.x-n.x,h.z-n.z)>540){h.dead=!0,this.hide(h);continue}let q=0;if(u.y>.05||Math.abs(h.gp)>.001){let G=u.y;this.pose(p,Math.max(p.s0,h.s-g.wb),h.lat,u),q=Math.atan2(G-u.y,Math.min(g.wb,Math.max(.5,h.s-p.s0))),h.s-p.s0<g.wb&&(q=h.gp)}h.gp+=(q-h.gp)*Math.min(1,t*6);let j=8.2,et=Ss(t>0?I/t:0,-6,3)*.0062;h.pp+=((et-h.p)*j*j-2*.45*j*h.pp)*t,h.p+=h.pp*t,h.ro+=(-Ss(t>0?V/t*M:0,-4,4)*(h.t===4?.013:.0085)-h.ro)*Math.min(1,t*5),h.spin+=M*t/g.wr,i.makeRotationFromEuler(this.e.set(h.gp+h.p,Math.atan2(-h.hx,-h.hz),-h.ro)).setPosition(h.x,h.y,h.z),this.put(h,i,f);let St=h.a<-.5||M<.15;St!==h.b&&(h.b=St,this.tail.setColorAt(h.i,this.c.set(St?"#ffffff":"#6a6a6a")),c=!0)}if(this.n){for(let h of[this.body,this.glass,this.head,this.tail,this.sh,this.wh,this.trk,this.bus,this.bl])h.instanceMatrix.needsUpdate=!0;c&&(this.tail.instanceColor.needsUpdate=!0)}}hide(t){let e=this.zero,n=t.i;for(let i of[this.body,this.glass,this.head,this.tail,this.sh])i.setMatrixAt(n,e);for(let i=0;i<4;i++)this.wh.setMatrixAt(n*4+i,e);this.bl.setMatrixAt(n*2,e),this.bl.setMatrixAt(n*2+1,e),t.t===3&&this.trk.setMatrixAt(t.vi,e),t.t===4&&this.bus.setMatrixAt(t.vi,e)}put(t,e,n){let i=t.K,r=t.i,a=this.m2,o=this.m3,l=this.v,[c,u,d]=i.sc,f=t.t>2;f?(this.body.setMatrixAt(r,this.zero),this.glass.setMatrixAt(r,this.zero),(t.t===3?this.trk:this.bus).setMatrixAt(t.vi,e)):(a.copy(e).scale(l.set(c,u,d)),this.body.setMatrixAt(r,a),this.glass.setMatrixAt(r,a)),f&&a.copy(e).scale(l.set(t.t===4?1.45:.98,t.t===4?1.12:1,i.len/4.55)),this.head.setMatrixAt(r,a),this.tail.setMatrixAt(r,a),this.sh.setMatrixAt(r,a);let h=0,p=i.wr/.32;for(let v of i.ax)for(let E of[-1,1])o.makeRotationFromEuler(this.e.set(-t.spin%6.2832,h<2?-t.st:0,0)).scale(l.set(1,p,p)).setPosition(E*i.tw*c,i.wr,v*(f?1:d)),a.multiplyMatrices(e,o),this.wh.setMatrixAt(r*4+h++,a);let g=t.q[0],m=g.cv||t.s>g.s1-45?g:null,x=m?m.m===1?-1:m.m===4?1:0:Math.abs(t.lv||0)>.35?Math.sign(t.lv):0;for(let v of[0,1])x&&n?(o.makeTranslation(x*(i.len>9?1.1:.76)*c,.78*u,(v?1:-1)*(i.len/2-.06)),a.multiplyMatrices(e,o),this.bl.setMatrixAt(r*2+v,a)):this.bl.setMatrixAt(r*2+v,this.zero)}collide(t){let e=Math.sin(t.th),n=-Math.cos(t.th);for(let i of this.cars){if(i.dead||Math.abs(i.x-t.x)>10||Math.abs(i.z-t.z)>10||Math.abs(i.y-t.y)>2)continue;let r=i.K.len/2-.95,a=Math.max(1,Math.round(r/1.2));for(let o of[-1.35,0,1.35])for(let l=-a;l<=a;l++){let c=r*l/a,u=t.x+e*o-i.x-i.hx*c,d=t.z+n*o-i.z-i.hz*c,f=Math.hypot(u,d),h=i.t===4?2.1:1.82;if(f<h&&f>0)return{nx:u/f,nz:d/f,pen:h-f,ov:i.v*(i.hx*u+i.hz*d)/f,arm:o,c:i}}}return null}};function ap(s,t){let e=s.getContext("2d"),n=768,i=288;e.clearRect(0,0,n,i);let r=e.createLinearGradient(0,0,0,i);r.addColorStop(0,"#0b1130"),r.addColorStop(1,"#141c48"),e.fillStyle=r,e.fillRect(0,0,n,i);let a=(c,u,d,f,h,p,g,m,x)=>{let v=Math.PI*.78,E=Math.PI*2.22,b=S=>v+(E-v)*S/f;e.lineCap="butt",e.lineWidth=5,e.strokeStyle="#2f3c78",e.beginPath(),e.arc(c,u,d,v,E),e.stroke(),x&&(e.strokeStyle="#e03a26",e.beginPath(),e.arc(c,u,d,b(x),E),e.stroke()),t.on&&(e.strokeStyle="#ff7a1a",e.beginPath(),e.arc(c,u,d,v,b(Math.min(g,f))),e.stroke()),e.fillStyle="#dfe6ff",e.strokeStyle="#dfe6ff",e.textAlign="center",e.textBaseline="middle",e.font="500 21px PlexKR";for(let S=0;S<=f+1e-6;S+=h){let _=Math.abs(S/p-Math.round(S/p))<1e-6,M=b(S),I=_?15:8;e.lineWidth=_?3:1.5,e.beginPath(),e.moveTo(c+Math.cos(M)*(d-5),u+Math.sin(M)*(d-5)),e.lineTo(c+Math.cos(M)*(d-5-I),u+Math.sin(M)*(d-5-I)),e.stroke(),_&&e.fillText(Math.round(S),c+Math.cos(M)*(d-37),u+Math.sin(M)*(d-37))}e.fillStyle="#8f9cd4",e.font="500 16px PlexKR",e.fillText(m,c,u+48);let T=b(Math.min(Math.max(g,0),f));e.strokeStyle="#ff7a1a",e.lineWidth=6,e.lineCap="round",e.beginPath(),e.moveTo(c-Math.cos(T)*14,u-Math.sin(T)*14),e.lineTo(c+Math.cos(T)*(d-24),u+Math.sin(T)*(d-24)),e.stroke(),e.fillStyle="#28356f",e.beginPath(),e.arc(c,u,13,0,7),e.fill()};a(138,156,122,8,.5,1,t.rpm/1e3,"x1000 rpm",6.3),a(630,156,122,200,10,40,t.kmh,"km/h"),e.textAlign="center",e.textBaseline="alphabetic",e.font="64px DSEG",e.fillStyle="#1b2554",e.fillText("888",384,134),e.textAlign="right",e.fillStyle=t.on?"#ffc46b":"#46528c",e.fillText(String(Math.round(t.kmh)),384+e.measureText("888").width/2,134),e.textAlign="center","PRND".split("").forEach((c,u)=>{let d=318+u*44,f=c===t.gear;f&&(e.fillStyle="#ff7a1a",e.fillRect(d-18,148,36,38)),e.font="30px DoHyeonS",e.fillStyle=f?"#160a02":"#7f8cc6",e.fillText(c==="D"&&f?"D"+(t.g+1):c,d,177)});let o=(c,u,d)=>{e.fillStyle=d?"#3dff9a":"#222d60",e.beginPath(),e.moveTo(c+u*24,42),e.lineTo(c,24),e.lineTo(c,60),e.fill()};o(296,-1,t.L),o(472,1,t.R),e.font="500 17px PlexKR";let l=(c,u,d,f)=>{e.fillStyle=d?f:"#2b3770",e.fillText(u,c,48)};l(352,t.high?"\uC0C1\uD5A5\uB4F1":"\uC804\uC870\uB4F1",t.lights,t.high?"#4f8dff":"#7fd0ff"),l(422,"\uC0AC\uC774\uB4DC",t.hand,"#ff5a45"),e.fillStyle="#8f9cd4",e.font="500 17px PlexKR",e.fillText((t.odo/1e3).toFixed(1)+" km"+(t.dmg?"   \uCC28 \uC0C1\uD0DC "+Math.ceil(t.cond)+"%":""),384,214)}var ec=class{constructor(t,e,n){this.c=n,this.k=.35,this.d=e;let i=this.m=document.createElement("canvas"),r=this.k;i.width=(e[2]-e[0])*r,i.height=(e[3]-e[1])*r;let a=i.getContext("2d"),o=t.p;a.fillStyle="#17204d",a.fillRect(0,0,i.width,i.height);let{mw:l,mh:c,ms:u}=t;a.fillStyle="#0a0f2a";for(let d=0;d<c;d+=2)for(let f=0;f<l;f+=2){let h=d*l+f;t.D.mask[h>>3]>>7-(h&7)&1&&a.fillRect(f*u*r,d*u*r,u*2*r+.5,u*2*r+.5)}a.lineCap=a.lineJoin="round";for(let d of[0,1,2])for(let f of t.edges){let h=f.cls>=3?0:f.cls?1:2;if(h===d){a.strokeStyle=["#46528f","#c3cdf5","#ffb45c"][h],a.lineWidth=[1.6,4,4.4][h],a.beginPath();for(let p=0;p<f.n;p++){let g=(f.o+p)*3;a[p?"lineTo":"moveTo"]((o[g]-e[0])*r,(o[g+2]-e[1])*r)}a.stroke()}}}draw(t,e,n,i){let r=this.c.getContext("2d"),a=340,o=Math.max(1.1,2.3-Math.abs(i)*.045);r.setTransform(1,0,0,1,0,0),r.fillStyle="#0a0f2a",r.fillRect(0,0,a,a),r.translate(a/2,a*.62),r.rotate(-n),r.scale(o,o),r.drawImage(this.m,-(t-this.d[0])*this.k,-(e-this.d[1])*this.k),r.setTransform(1,0,0,1,a/2,a*.62),r.fillStyle="#ff7a1a",r.strokeStyle="#0a0f2a",r.lineWidth=3,r.beginPath(),r.moveTo(0,-17),r.lineTo(12,13),r.lineTo(0,6),r.lineTo(-12,13),r.closePath(),r.stroke(),r.fill()}},nc=class{init(){if(this.a){this.a.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.a=new t;this.m=e.createGain(),this.m.gain.value=.5,this.m.connect(e.destination);let n=this.f=e.createBiquadFilter();n.type="lowpass",n.frequency.value=300,this.eg=e.createGain(),this.eg.gain.value=0,n.connect(this.eg).connect(this.m),this.o=[["sawtooth",1,.3],["square",.5,.28],["sine",2,.18]].map(([l,c,u])=>{let d=e.createOscillator(),f=e.createGain();return d.type=l,f.gain.value=u,d.connect(f).connect(n),d.start(),[d,c]});let i=e.createBuffer(1,e.sampleRate,e.sampleRate),r=i.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=Math.random()*2-1;let a=e.createBufferSource();a.buffer=i,a.loop=!0;let o=this.nf=e.createBiquadFilter();o.type="bandpass",o.frequency.value=500,this.ng=e.createGain(),this.ng.gain.value=0,a.connect(o).connect(this.ng).connect(this.m),a.start(),this.hg=e.createGain(),this.hg.gain.value=0,this.hg.connect(this.m);for(let l of[415,523]){let c=e.createOscillator();c.type="square",c.frequency.value=l,c.connect(this.hg),c.start()}}up(t,e,n){if(!this.a)return;let i=this.a.currentTime,r=t.rpm;this.m.gain.setTargetAtTime(e?0:.5,i,.05);for(let[c,u]of this.o)c.frequency.setTargetAtTime(Math.max(12,r/30*u),i,.03);this.f.frequency.setTargetAtTime(150+r*.11+(t.te||0)*620,i,.05);let a=t.sh<1?.55:1;this.eg.gain.setTargetAtTime(r>200?(.055+(t.te||0)*.15+r*4e-6)*a:0,i,.05);let o=Math.min(1,Math.abs(t.vy||0)*3),l=Math.abs(t.v);this.ng.gain.setTargetAtTime(Math.min(.16,l*.0045)+o*Math.min(.2,l*.05)+Math.min(.25,(t.slip||0)*.6),i,.08),this.nf.frequency.setTargetAtTime(t.slip>.1?1300:350+l*14,i,.08),this.hg.gain.setTargetAtTime(n?.11:0,i,.01)}tick(t,e=.1,n=.03){if(!this.a)return;let i=this.a.createOscillator(),r=this.a.createGain(),a=this.a.currentTime;i.frequency.value=t,r.gain.setValueAtTime(e,a),r.gain.exponentialRampToValueAtTime(.001,a+n),i.connect(r).connect(this.m),i.start(a),i.stop(a+n)}};var $i=[-75,0,75],Ji=[-32,0,32],Be=3.6,We=1.625,Es=6,zn=.35,Ki=7.975,ws=-58,Zi=50,di=12.6,Kn=[-62,-22],rn=-38,pi={x0:rn-1.75,x1:rn+1.75,gx:rn+6.75,g0:-11.4,g1:-8.4,top:-16.2,line:rn+5.75},fn={x0:104,x1:166,z0:-14,z1:23},Qn=(s,t,e)=>s+(t-s)*e,op=s=>new Zt(s),Wt=(()=>{let t=[[1.7,0,.115],[7,.115,.115],[1.7,.115,0],[4,0,0],[1.2,0,-.08],[11.3,-.08,-.08],[1.2,-.08,0]],e=[[-46,0]],n=-46,i=0,r=[];for(let[a,o,l]of t){r.push(n);for(let c=1;c<=8;c++){let u=(c-1)/8,d=c/8;i+=a/8*Qn(o,l,(u+d)/2),e.push([n+a*d,Math.abs(i)<.004?0:i])}n+=a}return{x0:-46,x1:n,P:e,crest:r[2],top:r[3],down:r[4],z0:32-Be,z1:32+Be}})();function jv(s){let t=Wt.P;if(s<=Wt.x0||s>=Wt.x1)return 0;for(let e=1;e<t.length;e++)if(s<=t[e][0]){let[n,i]=t[e-1],[r,a]=t[e];return i+(a-i)*(s-n)/(r-n)}return 0}var mu=(s,t)=>t>Wt.z0-.5&&t<Wt.z1+.5?jv(s):0;function lc(s){let t=[],e=s.length;for(let n=0;n<e;n++){let[i,r,a]=s[n],[o,l]=s[(n+e-1)%e],[c,u]=s[(n+1)%e];if(!a){t.push([i,r]);continue}let d=Math.hypot(o-i,l-r),f=Math.hypot(c-i,u-r),h=(o-i)/d,p=(l-r)/d,g=(c-i)/f,m=(u-r)/f,x=i+(h+g)*a,v=r+(p+m)*a,E=Math.max(4,Math.round(a*1.6)),b=Math.atan2(-m,-g),T=Math.atan2(-p,-h),S=Math.atan2(Math.sin(T-b),Math.cos(T-b));for(let _=0;_<=E;_++){let M=b+S*_/E;t.push([x+Math.cos(M)*a,v+Math.sin(M)*a])}}return t}var gu=(s,t,e,n,i)=>lc([[s,t,i],[e,t,i],[e,n,i],[s,n,i]]);function Ts(s,t,e){let n=1e9,i=!1;for(let r=0,a=s.length-1;r<s.length;a=r++){let[o,l]=s[r],[c,u]=s[a],d=c-o,f=u-l,h=t-o,p=e-l,g=Math.max(0,Math.min(1,(h*d+p*f)/(d*d+f*f||1))),m=h-d*g,x=p-f*g;n=Math.min(n,m*m+x*x),l>e!=u>e&&t<(c-o)*(e-l)/(u-l)+o&&(i=!i)}return(i?-1:1)*Math.sqrt(n)}var Qi=[];for(let s=0;s<2;s++)for(let t=0;t<2;t++){let e=$i[s]+Be,n=$i[s+1]-Be,i=Ji[t]+Be,r=Ji[t+1]-Be,a=gu(e,i,n,r,Es),o=pi,l=.55,c=s||t?a:lc([[e,i,Es],[n,i,Es],[n,r,Es],[o.x1+1.2,r,.6],[o.x1+1.2,o.g1+l,.3],[o.gx+l,o.g1+l,.3],[o.gx+l,o.g0-l,.3],[o.x1+l,o.g0-l,.3],[o.x1+l,o.top-l,.3],[o.x0-l,o.top-l,.3],[o.x0-l,r-2,.5],[o.x0-1.2,r,.6],[e,r,Es]]);Qi.push({full:a,poly:c})}var Pi=gu($i[0]-Be,Ji[0]-Be,$i[2]+Be,Ji[2]+Be,Es+2*Be),ya=gu(fn.x0,fn.z0,fn.x1,fn.z1,1),xu=(()=>{let s=pi,t=-Be+zn;return lc([[s.x0,s.top,0],[s.x1,s.top,0],[s.x1,s.g0,1],[s.gx,s.g0,0],[s.gx,s.g1,0],[s.x1,s.g1,1],[s.x1,t,0],[s.x1,0,0],[s.x0,0,0],[s.x0,t,0]])})(),_u=(()=>{let s=[];for(let n of Ji)for(let i=0;i<2;i++){let r=n===0;s.push([$i[i]+(i&&r?di:9.8),n,$i[i+1]-(!i&&r?di:9.8),n])}for(let n of $i)for(let i=0;i<2;i++){let r=n===0;s.push([n,Ji[i]+(i&&r?di:9.8),n,Ji[i+1]-(!i&&r?di:9.8)])}let e=Es+Be;for(let[n,i]of[[0,0],[2,0],[0,2],[2,2]]){let r=n?-1:1,a=i?-1:1,o=$i[n]+r*e,l=Ji[i]+a*e,c=null;for(let u=0;u<=8;u++){let d=Math.PI/2*u/8,f=[o-r*Math.cos(d)*e,l-a*Math.sin(d)*e];c&&s.push([...c,...f]),c=f}}return s})(),Ln=(()=>{let s=We,t=[[-62,32+s],[s,32+s],[s,-s],[-75+s,-s],[-75+s,-32+s],[-s,-32+s],[-s,32+s],[66,32+s]],e=[[...t[0],0]],n=[];for(let o=1;o<t.length-1;o++){let[l,c]=t[o],[u,d]=t[o-1],[f,h]=t[o+1],p=Math.hypot(u-l,d-c),g=Math.hypot(f-l,h-c),m=(u-l)/p,x=(d-c)/p,v=(f-l)/g,E=(h-c)/g,b=l+(m+v)*Ki,T=c+(x+E)*Ki,S=Math.atan2(-E,-v),_=Math.atan2(Math.sin(Math.atan2(-x,-m)-S),Math.cos(Math.atan2(-x,-m)-S));for(let M=0;M<=26;M++){let I=S+_*M/26;e.push([b+Math.cos(I)*Ki,T+Math.sin(I)*Ki,M?o-.5:o])}}e.push([...t.at(-1),t.length-1]);let i=[],r=0,a=0;for(let o=1;o<e.length;o++){let[l,c]=e[o-1],[u,d,f]=e[o],h=Math.hypot(u-l,d-c);for(;a<=r+h;){let p=(a-r)/h;i.push([Qn(l,u,p),Qn(c,d,p),f%1?f:f-1]),a+=.5}r+=h}return{P:i,len:r,leg:o=>i.findIndex(l=>l[2]===o),turn:o=>i.findIndex(l=>l[2]===o-.5)}})(),ic={cy:45,on:12,ye:3};function rc(s,t){let e=(s%ic.cy+ic.cy)%ic.cy,n=Math.floor(e/15),i=e%15;return n!==t?0:i<ic.on?2:1}var du=class{constructor(){this.obs=[]}curb(t,e){if(t>fn.x0-12)return-Ts(ya,t,e);let n=-Ts(Pi,t,e);for(let i of Qi)n=Math.min(n,Ts(i.poly,t,e));return n}surface(t,e){if(t<-110||t>200||e<-75||e>75)return{ok:!1,rail:null,h:0};if(t>Wt.x0&&t<Wt.x1&&(Math.abs(e-Wt.z0+.1)<.22||Math.abs(e-Wt.z1-.1)<.22))return{ok:!1,rail:null,h:0};let n=this.curb(t,e);if(n>.1)return{ok:!0,h:mu(t,e),road:{e:{hi:0}}};let i=Math.min(1,(.1-n)/.1);return{ok:!0,h:i*.1,road:null,raised:i<1,pave:!1}}nearest(){return null}each(){}},sc=["#0a0f2a","#46528f","#17204d"],ac=class{constructor(t){this.c=t;let e=this.m=document.createElement("canvas"),n=this.k=4;this.o=[-100,-50],e.width=275*n,e.height=100*n;let i=e.getContext("2d");i.fillStyle=sc[0],i.fillRect(0,0,e.width,e.height);let r=a=>{i.beginPath(),a.forEach(([o,l],c)=>i[c?"lineTo":"moveTo"]((o+100)*n,(l+50)*n)),i.closePath()};i.fillStyle=sc[1],r(Pi),i.fill(),r(ya),i.fill(),i.fillStyle=sc[2];for(let a of Qi)r(a.poly),i.fill();i.strokeStyle="#ffb45c",i.lineWidth=5,i.lineJoin="round",i.setLineDash([9,7]),i.beginPath(),Ln.P.forEach(([a,o],l)=>i[l?"lineTo":"moveTo"]((a+100)*n,(o+50)*n)),i.stroke()}draw(t,e,n){let i=this.c.getContext("2d"),r=340;i.setTransform(1,0,0,1,0,0),i.fillStyle=sc[0],i.fillRect(0,0,r,r),i.translate(r/2,r*.62),i.rotate(-n),i.scale(1.35,1.35),i.drawImage(this.m,-(t-this.o[0])*this.k,-(e-this.o[1])*this.k),i.setTransform(1,0,0,1,r/2,r*.62),i.fillStyle="#ff7a1a",i.strokeStyle="#0a0f2a",i.lineWidth=3,i.beginPath(),i.moveTo(0,-17),i.lineTo(12,13),i.lineTo(0,6),i.lineTo(-12,13),i.closePath(),i.stroke(),i.fill()}},hu="attribute vec3 color; varying vec3 vC,vW; void main(){ vC=color; vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",uu=`varying vec3 vC,vW; void main(){ float d=distance(vW,cameraPosition), g=fract(sin(dot(floor(vW.xz*3.),vec2(12.98,78.23)))*43758.5), g2=fract(sin(dot(floor(vW.xz*.6),vec2(12.98,78.23)))*43758.5);
 vec3 c=vC*(1.-.08*g*(1.-smoothstep(12.,50.,d))-.05*g2*(1.-smoothstep(60.,160.,d))); vec3 o=lit(c,vec3(0.,1.,0.))+c*uNight*vec3(.42,.36,.26)+c*vec3(1.35,1.25,1.05)*beam(vW)*(.12+uNight*.75); gl_FragColor=vec4(fogit(o,vW),1.); }`,fu="#f2b632",Ci="#eef0ee",va="#4a4c50",Ma=class{constructor(){this.p=[],this.c=[]}tri(t,e,n,i){for(let[r,a]of[t,e,n])this.p.push(r,mu(r,a),a),this.c.push(i.r,i.g,i.b)}quad(t,e,n,i,r){this.tri(t,e,n,r),this.tri(t,n,i,r)}rect(t,e,n,i,r){r=op(r);let a=n>Wt.x0&&t<Wt.x1&&i>Wt.z0&&e<Wt.z1,o=a?Math.max(1,Math.ceil((n-t)/.4)):1;for(let l=0;l<o;l++){let c=Qn(t,n,l/o),u=Qn(t,n,(l+1)/o);this.quad([c,e],[u,e],[u,i],[c,i],r)}return this}line(t,e,n,i,r=!1){i=op(i);let a=t.length,o=t.map((l,c)=>{let u=t[r?(c+a-1)%a:Math.max(0,c-1)],d=t[r?(c+1)%a:Math.min(a-1,c+1)],f=d[0]-u[0],h=d[1]-u[1],p=Math.hypot(f,h)||1;return[-h/p,f/p]});for(let l=0;l<(r?a:a-1);l++){let c=(l+1)%a,u=t[l],d=t[c],f=Math.hypot(d[0]-u[0],d[1]-u[1]),h=Math.max(1,u[1]>Wt.z0&&u[1]<Wt.z1+1?Math.ceil(f/.4):1);for(let p=0;p<h;p++){let g=(m,x)=>[Qn(u[0]+o[l][0]*x,d[0]+o[c][0]*x,m),Qn(u[1]+o[l][1]*x,d[1]+o[c][1]*x,m)];this.quad(g(p/h,e),g((p+1)/h,e),g((p+1)/h,n),g(p/h,n),i)}}return this}mesh(t,e){let n=new de;n.setAttribute("position",new Kt(this.p,3)),n.setAttribute("color",new Kt(this.c,3));let i=new jt(n,t);return i.renderOrder=e,i.frustumCulled=!1,i}},pu=class{constructor(){this.c=document.createElement("canvas"),this.c.width=this.c.height=1024,this.g=this.c.getContext("2d"),this.x=this.y=this.h=0,this.p={g:[],v:[]}}cell(t,e,n){this.x+t>1024&&(this.x=0,this.y+=this.h+2,this.h=0);let i=this.g;i.save(),i.translate(this.x,this.y),i.beginPath(),i.rect(0,0,t,e),i.clip(),i.textAlign="center",i.textBaseline="middle",n(i,t,e),i.restore();let r=[this.x/1024,1-(this.y+e)/1024,(this.x+t)/1024,1-this.y/1024];return this.x+=t+2,this.h=Math.max(this.h,e),r}put(t,e,n){let i=new U;for(let[r,a]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])i.set(r-.5,a-.5,0).applyMatrix4(n),this.p[t].push(i.x,i.y,i.z,Qn(e[0],e[2],r),Qn(e[1],e[3],a))}floor(t,e,n,i,r,a){this.put("g",t,new Pt().makeTranslation(e,mu(e,n)+.012,n).multiply(new Pt().makeRotationY(-a)).multiply(new Pt().makeRotationX(-Math.PI/2)).scale(new U(i,r,1)))}sign(t,e,n,i,r,a,o){this.put("v",t,new Pt().makeTranslation(e,n,i).multiply(new Pt().makeRotationY(-o)).scale(new U(r,a,1)))}build(t){let e=new Yn(this.c);e.anisotropy=4;for(let n of["g","v"]){let i=new fs(new Float32Array(this.p[n]),5),r=new de;r.setAttribute("position",new bi(i,3,0)),r.setAttribute("uv",new bi(i,2,3));let a=new jt(r,Je("varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",`uniform sampler2D uT; varying vec2 vU; varying vec3 vW; void main(){ vec4 t=texture2D(uT,vU); if(t.a<.02||!gl_FrontFacing) discard; vec3 c=t.rgb/max(t.a,.001); vec3 o=lit(c,vec3(0.,1.,0.))*${n==="v"?".95":"1."}+c*uNight*.35+c*beam(vW)*uNight*.6; gl_FragColor=vec4(fogit(o,vW),t.a); }`,{uniforms:{uT:{value:e}},transparent:!0,depthWrite:!1,side:pe,...n==="g"?{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}:{}}));a.frustumCulled=!1,a.renderOrder=n==="g"?-6:3,t.add(a)}}},lp=(s,t,e)=>{let n=new Qs(s,{depth:t,bevelEnabled:!1,curveSegments:1});return n.rotateX(Math.PI/2),n.translate(0,t,0),n},cp=s=>new li(s.map(([t,e])=>new ut(t,e))),oc=class{constructor(t){let e=this.scene=new Mi;e.matrixWorldAutoUpdate=!0,this.roads=new du;let n=7,i=this.rnd=()=>(n=n*16807%2147483647)/2147483647;t.traverse(g=>{!this.sky&&g.isMesh&&g.renderOrder===6&&g.geometry.type==="SphereGeometry"&&(this.sky=new jt(g.geometry,g.material),this.sky.renderOrder=6,this.sky.frustumCulled=!1,e.add(this.sky))});let r=Je(hu,uu,{side:pe,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:16}),a=Je(hu,uu,{side:pe,depthWrite:!1}),o=new Ma;o.rect(-100,-60,Wt.x0,60,va).rect(Wt.x0,-60,Wt.x1,Wt.z0,va).rect(Wt.x0,Wt.z0,Wt.x1,Wt.z1,va).rect(Wt.x0,Wt.z1,Wt.x1,60,va).rect(Wt.x1,-60,180,60,va),e.add(o.mesh(r,-8));let l=new ye,c=new Pt,u=cp([[-900,-900],[900,-900],[900,900],[-900,900]]);u.holes.push(new Bi(Pi.map(([g,m])=>new ut(g,m))),new Bi(ya.map(([g,m])=>new ut(g,m)))),l.add(lp(u,.1),c,"#7f9f63");for(let g of Qi)l.add(lp(cp(g.poly),.1),c,"#7ba561");let d=new jt(l.geo(),Je(hu,uu,{side:pe}));d.frustumCulled=!1,d.renderOrder=-7,e.add(d);let f=new ye,h=(g,m)=>{for(let x=0;x<g.length;x++){let[v,E]=g[x],[b,T]=g[(x+1)%g.length],S=Math.hypot(b-v,T-E);if(S<.01)continue;let _=-(T-E)/S*m,M=(b-v)/S*m;f.box((v+b)/2+_*.075,.06,(E+T)/2+M*.075,S+.04,.13,.15,"#c9c7c0",-Math.atan2(T-E,b-v))}},p=g=>{let m=0;return g.forEach(([x,v],E)=>{let[b,T]=g[(E+1)%g.length];m+=x*T-b*v}),m>0?1:-1};for(let g of Qi)h(g.poly,p(g.poly));h(Pi,-p(Pi)),h(ya,-p(ya)),this.lines(e,a),this.props(e,f,i),this.signals(e),this.lotG=new Ye,e.add(this.lotG),this.pm=a,this.carG=_a("#ffffff"),this.cars=[],this.tcar={x:20,z:-32+We,th:Math.PI/2,s:0,v:0},this.tpath=this.loop(),e.updateMatrixWorld(!0)}lines(t,e){let n=new Ma,i=zn-.06,r=zn+.06,a=pi,o=(h,p)=>{let g=(()=>{let m=0;return h.forEach(([x,v],E)=>{let[b,T]=h[(E+1)%h.length];m+=x*T-b*v}),m>0?-1:1})();return[g*p-.06,g*p+.06]};Qi.forEach((h,p)=>{let[g,m]=o(h.full,zn);if(p)n.line(h.full,g,m,Ci,!0);else{let x=h.full,v=x.findIndex(([_,M],I)=>M>-5&&x[(I+1)%x.length][1]>-5&&Math.abs(_-x[(I+1)%x.length][0])>20),E=x[v],b=x[(v+1)%x.length],T=[...x.slice(v+1),...x.slice(0,v+1)],S=Math.sign(b[0]-E[0]);n.line([[rn+S*2.75,E[1]],...T,[rn-S*2.75,E[1]]],g,m,Ci)}});{let[h,p]=o(Pi,-zn);n.line(Pi,h,p,Ci,!0)}for(let[h,p,g,m]of _u)n.line([[h,p],[g,m]],-.065,.065,fu);let l=xu.slice(0,-4),c=l.length;n.line([[a.x0,-Be+zn],...l.slice(0),[a.x1,-Be+zn]],-.07,.07,fu),n.rect(a.line-.075,a.g0+.15,a.line+.075,a.g1-.15,Ci);let d=32+.07,f=32+Be-zn-.06;n.rect(ws-.25,d,ws+.25,f,Ci).rect(Zi-.25,d,Zi+.25,f,Ci).rect(Wt.x0+.85,d,Wt.x0+1.15,f,Ci).rect(Wt.crest-1.15,d,Wt.crest-.85,f,Ci);for(let h of Kn)n.rect(h-.15,-32+.07,h+.15,-32+Be-zn-.06,fu);for(let h=0;h<4;h++){let p=h*Math.PI/2,g=Math.round(Math.cos(p)),m=Math.round(Math.sin(p)),x=(v,E,b,T)=>{let S=(I,y)=>[I*g-y*m,I*m+y*g],_=S(v,E),M=S(b,T);n.rect(Math.min(_[0],M[0]),Math.min(_[1],M[1]),Math.max(_[0],M[0]),Math.max(_[1],M[1]),Ci)};x(di,-Be+zn+.06,di+.3,-.07);for(let v=-3;v<3;v+=.9)x(8.6,v+.1,10.6,v+.55)}n.rect(fn.x0+4,-.05,fn.x1-4,.05,"#8a8d92"),t.add(n.mesh(e,-5))}props(t,e,n){let i=this.at=new pu,r=new ye,a=e,o="DoHyeonS, sans-serif",l=Math.PI/2,c=0,u=-l,d=Math.PI,f=(y,w=256,A=128,P="#fff",L=null,D=100)=>i.cell(w,A,B=>{L&&(B.fillStyle=L,B.fillRect(0,0,w,A)),B.fillStyle=P,B.font=`400 ${D}px ${o}`,B.fillText(y,w/2,A/2+D*.05)}),h=y=>i.cell(124,124,w=>{w.translate(62,62),y(w)}),p=(y,w,A)=>{y.fillStyle=A,y.beginPath(),y.arc(0,0,w,0,7),y.fill()},g=(y,w,A,P=62)=>{y.fillStyle=A,y.font=`700 ${P}px PlexKR, sans-serif`,y.fillText(w,0,4)},m={start:f("\uCD9C\uBC1C"),end:f("\uC885\uB8CC"),stop:f("\uC815\uC9C0"),accT:f("\uAC00\uC18D"),s20:h(y=>{p(y,60,"#d92b20"),p(y,47,"#fff"),g(y,"20","#15181c")}),m20:h(y=>{p(y,60,"#fff"),p(y,57,"#1c57b5"),g(y,"20","#fff",58),y.fillRect(-32,32,64,6)}),slow:h(y=>{y.fillStyle="#d92b20",y.beginPath(),y.moveTo(-60,-50),y.lineTo(60,-50),y.lineTo(0,56),y.fill(),y.fillStyle="#fff",y.beginPath(),y.moveTo(-42,-40),y.lineTo(42,-40),y.lineTo(0,34),y.fill(),y.fillStyle="#15181c",y.font="700 25px PlexKR, sans-serif",y.fillText("\uCC9C\uCC9C\uD788",0,-22)}),up:h(y=>{y.fillStyle="#d92b20",y.beginPath(),y.moveTo(-60,52),y.lineTo(60,52),y.lineTo(0,-56),y.fill(),y.fillStyle="#f7d038",y.beginPath(),y.moveTo(-43,42),y.lineTo(43,42),y.lineTo(0,-34),y.fill(),y.fillStyle="#15181c",y.beginPath(),y.moveTo(-28,36),y.lineTo(28,36),y.lineTo(28,12),y.fill()}),park:h(y=>{y.fillStyle="#1c57b5",y.fillRect(-58,-58,116,116),g(y,"P","#fff",92)}),arr:["l","r","s"].reduce((y,w)=>(y[w]=i.cell(100,200,A=>{A.translate(50,100),w==="r"&&A.scale(-1,1),A.fillStyle=A.strokeStyle="#fff",A.lineWidth=15,A.beginPath(),w==="s"?(A.moveTo(0,95),A.lineTo(0,-40),A.stroke(),A.beginPath(),A.moveTo(-27,-30),A.lineTo(27,-30),A.lineTo(0,-96),A.fill()):(A.moveTo(14,95),A.lineTo(14,-25),A.lineTo(-14,-25),A.stroke(),A.beginPath(),A.moveTo(-10,-62),A.lineTo(-10,12),A.lineTo(-48,-25),A.fill())}),y),{})};i.floor(m.start,ws+2.2,33.62,2.2,1.9,l),i.floor(m.end,Zi-2.6,33.62,2.2,1.9,l),i.floor(m.stop,Wt.x0+3.6,33.62,2,1.8,l),i.floor(m.accT,Kn[0]+5,-32+We,2.2,2.2,l),i.floor(m.s20,Zi-24,33.62,1.5,2.6,l),i.floor(m.arr.l,We,16.8,1.1,3.4,c),i.floor(m.arr.s,-We,-16.8,1.1,3.4,d),i.floor(m.arr.s,17,We*-1,1.1,3.4,u),i.floor(m.arr.r,22,We*-1,1.1,3.4,u),i.floor(m.arr.s,-17,We,1.1,3.4,l),i.floor(m.arr.r,rn+7,-We,1.1,3.4,u);let x=(y,w,A)=>a.box(y,A/2+.05,w,.07,A,.07,"#8d9297"),v=(y,w,A,P,L=2.1,D=.62)=>{x(w,A,L+.25),i.sign(y,w-Math.sin(P)*.06,L,A+Math.cos(P)*.06,D,D,P)},E=Be+.7;v(m.s20,ws-5,32+E,l),v(m.up,Wt.x0-3,32+E,l),v(m.park,rn+4.4,-E,u),v(m.m20,Kn[0]-1.5,-32+E,l),v(m.s20,Kn[1]-8,-32+E,l),v(m.slow,Zi-7,32+E,l);let b=(y,w,A,P)=>{let L=f(y,360,74,"#15181c","#f7c62f",52),D=Math.round(Math.abs(Math.cos(P))),B=Math.round(Math.abs(Math.sin(P))),O=Be+.5;for(let j of[-1,1])a.box(w+D*j*O,2.25,A+B*j*O,.14,4.5,.14,"#8d9297");a.box(w,4.42,A,D?2*O:.12,.12,B?2*O:.12,"#8d9297");let V=1.7,H=w+Math.cos(P)*V,q=A+Math.sin(P)*V;a.box(H,3.98,q,D?3.4:.07,.7,B?3.4:.07,"#5c6167"),i.sign(L,H-Math.sin(P)*.06,3.98,q+Math.cos(P)*.06,3.4,.7,P)};b("\uCD9C\uBC1C \uCF54\uC2A4",ws+.2,32,l),b("\uACBD\uC0AC\uB85C \uCF54\uC2A4",Wt.x0-4.4,32,l),b("\uC2E0\uD638\uAD50\uCC28\uB85C",0,19.6,c),b("\uC9C1\uAC01\uC8FC\uCC28 \uCF54\uC2A4",rn+9,0,u),b("\uAC00\uC18D \uCF54\uC2A4",Kn[0]-.6,-32,l),b("\uC2E0\uD638\uAD50\uCC28\uB85C",0,-19.6,d),b("\uC885\uB8CC \uCF54\uC2A4",Zi,32,l);{let y=[[Wt.x0,0],...Wt.P.map(([A,P])=>[A,P+.5]),[Wt.x1,0]],w=()=>new Qs(new li(y.map(([A,P])=>new ut(A,P))),{depth:.2,bevelEnabled:!1});for(let A of[Wt.z0-.2,Wt.z1]){a.add(w(),new Pt().makeTranslation(0,0,A),"#c5c2ba");for(let P=0;P<Wt.P.length-1;P+=2){let[L,D]=Wt.P[P],[B,O]=Wt.P[Math.min(P+2,Wt.P.length-1)];B-L>.01&&a.bar(new U(L,D+.53,A+.1),new U(B,O+.53,A+.1),.1,P%4?"#24282e":"#f2b632")}}}this.heads=[],[[0,-1,c],[0,1,d],[-1,0,u],[1,0,l]].forEach(([y,w,A],P)=>{let L=Math.round(Math.cos(A)),D=Math.round(Math.sin(A)),B=11.4,O=y*B+L*4.3,V=w*B+D*4.3;a.box(O,2.1,V,.16,4.2,.16,"#6f757b"),a.box(O-L*1.4,3.95,V-D*1.4,Math.abs(L)*2.8+.1,.1,Math.abs(D)*2.8+.1,"#6f757b");let H=O-L*2.1,q=V-D*2.1;a.box(H,3.62,q,Math.abs(L)*1.62+.16,.46,Math.abs(D)*1.62+.16,"#22262b"),this.heads.push({x:H-y*.13,z:q-w*.13,rx:L,rz:D,th:A,ap:P<2?P:2})});let T="#d9d8d2",S="#4d6474";a.box(-42,5.4,54,46,10.8,12,T).box(-42,11,54,47,.5,13,"#8c9197").box(-42,.9,47.7,46.2,1.8,.4,"#8b7a6a");for(let y=0;y<3;y++)for(let w=0;w<14;w++)(y||Math.abs(w-6.5)>1.5)&&(a.box(-62.8+w*3.2,2.9+y*3.2,47.96,2.2,1.5,.1,S),n()<.55&&r.box(-62.8+w*3.2,2.9+y*3.2,47.9,2.1,1.4,.02,"#ffdf9a"));a.box(-42,3.2,46.6,9,.3,3,"#7b8086").box(-45.8,1.6,45.4,.25,3.2,.25,"#8c9197").box(-38.2,1.6,45.4,.25,3.2,.25,"#8c9197").box(-42,1.4,47.8,6,2.7,.1,"#2d3a46"),i.sign(f("\uAD11\uC548 \uC6B4\uC804\uBA74\uD5C8\uC2DC\uD5D8\uC7A5",620,90,"#13204d","#eef0ee",66),-42,11.9,47.6,13,1.9,d),a.box(12,3.2,44,3.4,6.4,3.4,T).box(12,7.4,44,5.6,2.2,5.6,"#3f5361").box(12,8.7,44,6.2,.35,6.2,"#8c9197").box(12,6.25,44,6,.25,6,"#8c9197"),r.box(12,7.3,41.16,5,1.3,.02,"#ffdf9a"),a.box(44,3,47,34,.25,6,"#5d7f9c");for(let y=0;y<6;y++)a.box(28+y*6.4,1.5,49.6,.16,3,.16,"#8c9197").box(28+y*6.4,1.5,44.4,.16,3,.16,"#8c9197");a.box(135,4.2,-26,58,8.4,18,"#e4e1da").box(135,7.4,-16.9,58.2,1.6,.3,"#2a6d4b").box(135,1.7,-16.9,26,3.2,.1,"#3a4d5a"),r.box(135,1.9,-16.82,25.6,2.6,.02,"#ffe7b0"),i.sign(f("\uAD11\uC548\uB9C8\uD2B8",300,90,"#fff","#2a6d4b",74),135,7.45,-16.68,5.2,1.5,c);for(let y of[108,135,162])a.box(y,3,13,.14,6,.14,"#6f757b").box(y,6,13,1.6,.1,.3,"#8d9297"),r.box(y,5.93,13,1.4,.04,.24,"#fff1c8");for(let[y,w]of[[-60,-38.5],[-30,-38.5],[20,-38.5],[55,-38.5],[-81.5,-12],[-81.5,16],[81.5,-12],[81.5,16],[-6,14],[6,-14],[30,5],[-55,5]])a.box(y,3.6,w,.13,7.2,.13,"#6f757b").box(y,7.2,w,1.4,.1,.24,"#8d9297"),r.box(y,7.13,w,1.2,.04,.2,"#fff1c8");let _=(y,w,A)=>{a.box(y,A*.7,w,.22*A,1.5*A,.22*A,"#6b5642");let P=new zi(1.15*A,0),L=["#4f8447","#5c9150","#46793f","#6a9a52"][n()*4|0];a.add(P,new Pt().makeRotationY(n()*6).setPosition(y,2.3*A,w),L),a.add(P,new Pt().makeRotationY(n()*6).scale(new U(.7,.7,.7)).setPosition(y+.4*A,3.2*A,w),L)};for(let y=0;y<46;y++){let w=-110+y*6.8+n()*3;_(w,-42-n()*6,.9+n()*.5),(w<-70||w>66&&w<98)&&_(w,44+n()*8,.9+n()*.5)}for(let y=0;y<16;y++)_(-84-n()*7,-38+y*5,.9+n()*.5),_(87+n()*9,-38+y*5,.9+n()*.5);for(let[y,w]of[[-60,-22],[-52,-14],[-22,-22],[-16,-12],[-50,14],[-28,12],[-14,20],[18,-20],[38,-14],[58,-22],[22,12],[44,18],[60,12]])_(y,w,.6+n()*.25);for(let y=0;y<70;y++){let w=y/70*Math.PI*2;a.box(40+Math.cos(w)*178,1,Math.sin(w)*76,.1,2,.1,"#aab0b5")}for(let y=0;y<44;y++){let w=y/44*Math.PI*2+n()*.08,A=230+n()*330,P=36+n()*62,L=20+Math.cos(w)*A,D=Math.sin(w)*A,B=24+n()*22,O=-w+l+(n()-.5)*.5;a.box(L,P/2,D,B,P,12,["#d8d6cf","#cfd3d6","#e0dbd0","#c9ccd2"][y%4],O);for(let V=4;V<P-3;V+=3.2)if(a.box(L,V,D,B*.92,1.3,12.2,"#74889a",O),n()<.8)for(let H=0;H<3;H++){let q=(n()-.5)*B*.8;r.box(L+Math.cos(O)*q,V,D-Math.sin(O)*q,2,1.1,12.5,"#ffd98c",O)}a.box(L,P+1.4,D,B*.3,2.8,6,"#aeb1b4",O)}for(let y=0;y<16;y++){let w=y/16*Math.PI*2+n()*.2,A=900+n()*500,P=260+n()*240;a.add(new Ti(P,110+n()*150,9,1),new Pt().makeRotationY(n()*3).setPosition(Math.cos(w)*A,50,Math.sin(w)*A),["#55784f","#4d7049","#5d8056"][y%3])}let M=new jt(a.geo(),tn({side:pe}));M.frustumCulled=!1,t.add(M),this.shm=new nn({uniforms:cr.uniforms,vertexShader:cr.vertexShader.replace("p.y=.02","p.y=.115"),fragmentShader:cr.fragmentShader,transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:0,stencilFunc:da,stencilZPass:fa,side:pe,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-6});let I=this.sh=new jt(M.geometry,this.shm);I.frustumCulled=!1,I.renderOrder=-4,I.layers.set(1),t.add(I),this.glow=new jt(r.geo(),vn()),this.glow.frustumCulled=!1,t.add(this.glow),i.build(t)}signals(t){let e=new ps(.155,14),n=new Float32Array([-.13,0,0,0,-.12,0,0,.12,0,0,-.045,0,.13,-.045,0,.13,.045,0,0,-.045,0,.13,.045,0,0,.045,0]),i=new de;i.setAttribute("position",new we(n,3)),i.setAttribute("normal",new we(new Float32Array(27),3));for(let a of[e,i])a.setAttribute("color",new we(new Float32Array(a.attributes.position.count*3).fill(1),3));this.lamp=new Ge(e,vn({side:pe}),12),this.arrow=new Ge(i,vn({side:pe}),4);let r=new Pt;this.heads.forEach((a,o)=>{let l=c=>r.makeRotationY(-a.th).setPosition(a.x+a.rx*(c-1.5)*.4,3.62,a.z+a.rz*(c-1.5)*.4);this.lamp.setMatrixAt(o*3,l(0)),this.lamp.setMatrixAt(o*3+1,l(1)),this.arrow.setMatrixAt(o,l(2)),this.lamp.setMatrixAt(o*3+2,l(3))}),this.sk="";for(let a of[this.lamp,this.arrow])a.frustumCulled=!1,t.add(a);this.setSignals(0)}setSignals(t){let e=[0,1,2].map(r=>rc(t,r)),n=e.join();if(n===this.sk)return;this.sk=n;let i=new Zt;this.heads.forEach((r,a)=>{let o=e[r.ap];this.lamp.setColorAt(a*3,i.set(o?"#3a1512":"#ff3524")),this.lamp.setColorAt(a*3+1,i.set(o===1?"#ffc21f":"#3a2f10")),this.arrow.setColorAt(a,i.set(o===2?"#35ff9a":"#0f2a1e")),this.lamp.setColorAt(a*3+2,i.set(o===2?"#35ff9a":"#0f2a1e"))}),this.lamp.instanceColor.needsUpdate=this.arrow.instanceColor.needsUpdate=!0}loop(){let t=lc([[We,-32+We,Ki],[75-We,-32+We,Ki],[75-We,-We,Ki],[We,-We,Ki]]).reverse(),e=0,n=t.map((i,r)=>{let a=t[(r+1)%t.length],o=e;return e+=Math.hypot(a[0]-i[0],a[1]-i[1]),o});return{P:t,cum:n,len:e}}setLot(t,e,n){for(let f of[...this.lotG.children])this.lotG.remove(f),f.userData.keep||f.geometry.dispose();let i=new Ma;for(let f of e)i.rect(...f);if(n){let[f,h,p,g]=n;i.line([[f,h],[p,h],[p,g],[f,g]],.1,.18,"#ff7a1a",!0)}i.p.length&&this.lotG.add(i.mesh(this.pm,-5));let r=[[33,47],[39,47],[52,47],[58,47]].map(([f,h])=>({x:f,z:h,th:0,c:"#f4c430"}));t=[...t,...r],this.roads.obs=t.map(f=>({x:f.x,z:f.z,th:f.th,hl:2.3,hw:.91})),this.mb||(this.mb=[tn({side:pe}),tn({side:pe})]);let a=t.length+1,o=new Ge(this.carG.body,this.mb[0],a),l=new Ge(this.carG.glass,this.mb[1],a),c=new Ge(this.carG.body,this.shm,a),u=new Pt,d=new Zt;t.forEach((f,h)=>{u.makeRotationY(-f.th).setPosition(f.x,0,f.z);for(let p of[o,l,c])p.setMatrixAt(h,u);o.setColorAt(h,d.set(f.c))}),o.setColorAt(a-1,d.set("#f4c430")),this.inst=[o,l,c],this.ti=a-1;for(let f of this.inst)f.frustumCulled=!1,f.userData.keep=!0,this.lotG.add(f);c.layers.set(1),c.renderOrder=-4,this.moveCar(0,null),this.lotG.updateMatrixWorld(!0)}moveCar(t,e){let n=this.tcar,{P:i,cum:r,len:a}=this.tpath,o=h=>{h=(h%a+a)%a;let p=r.length-1;for(;p&&r[p]>h;)p--;let g=i[p],m=i[(p+1)%i.length],x=Math.hypot(m[0]-g[0],m[1]-g[1])||1;return[Qn(g[0],m[0],(h-r[p])/x),Qn(g[1],m[1],(h-r[p])/x)]},l=4.6,c=!rc(this.time||0,2);if(n.x>14&&n.x<24&&Math.abs(n.z+We)<1&&c&&(l=Math.min(l,Math.max(0,(n.x-di-3)*.6))),e){let h=e.x-n.x,p=e.z-n.z,g=h*Math.sin(n.th)-p*Math.cos(n.th),m=Math.abs(h*Math.cos(n.th)+p*Math.sin(n.th));g>0&&g<14&&m<2.4&&(l=Math.min(l,Math.max(0,(g-6.5)*.6)))}n.v+=Math.max(-4*t,Math.min(1.2*t,l-n.v)),n.s+=n.v*t;let u=o(n.s-1.3),d=o(n.s+1.3);n.x=(u[0]+d[0])/2,n.z=(u[1]+d[1])/2,n.th=Math.atan2(d[0]-u[0],-(d[1]-u[1]));let f=new Pt().makeRotationY(-n.th).setPosition(n.x,0,n.z);for(let h of this.inst)h.setMatrixAt(this.ti,f),h.instanceMatrix.needsUpdate=!0}update(t,e,n){this.time=e,this.setSignals(e),this.moveCar(t,n),this.glow.visible=ve.uNight.value>.2,this.sh.visible=this.inst[2].visible=ve.uSh.value.z>0}collide(t){let e=this.tcar,n=a=>{let o=Math.sin(a.th),l=Math.cos(a.th);return{x:a.x,z:a.z,f:[o,-l],r:[l,o],hl:2.3,hw:.91}},i=n(t),r=null;for(let a of[...this.roads.obs,e]){if(Math.hypot(a.x-t.x,a.z-t.z)>5.2)continue;let o=n(a),l=t.x-a.x,c=t.z-a.z,u=1e9,d=0,f=0;for(let[h,p]of[i.f,i.r,o.f,o.r]){let g=v=>v.hl*Math.abs(v.f[0]*h+v.f[1]*p)+v.hw*Math.abs(v.r[0]*h+v.r[1]*p),m=l*h+c*p,x=g(i)+g(o)-Math.abs(m);if(x<u){u=x;let v=Math.sign(m)||1;d=h*v,f=p*v}}if(u>0&&(!r||u>r.pen)){let h=-(d*i.f[0]+f*i.f[1]);r={nx:d,nz:f,pen:u,arm:Math.abs(h)>.7?Math.sign(h)*2.2:Math.max(-2,Math.min(2,(a.x-t.x)*i.f[0]+(a.z-t.z)*i.f[1])),ov:0}}}return r}};var Ii=Math.PI/2,vu=2.29,ty=[1.38,1.38,-1.32,-1.32],hp=[-.84,.84,-.84,.84],up=s=>Math.atan2(Math.sin(s),Math.cos(s)),Gb=Ln.P.map((s,t)=>t/2),cc=[0,1,2,3,4,5,6,7].map(s=>Ln.leg(s)/2),ey=[0,1,2,3,4,5,6].map(s=>s?Ln.turn(s)/2:0),hc={1:-1,2:-1,3:1,5:1,6:-1},ny={1:"\uB2E4\uC74C \uC0BC\uAC70\uB9AC\uC5D0\uC11C \uC88C\uD68C\uC804",2:"\uC2E0\uD638\uB97C \uBCF4\uACE0 \uC88C\uD68C\uC804",3:"\uAE38 \uB05D\uC5D0\uC11C \uC6B0\uD68C\uC804",5:"\uB2E4\uC74C \uC0BC\uAC70\uB9AC\uC5D0\uC11C \uC6B0\uD68C\uC804",6:"\uAE38 \uB05D\uC5D0\uC11C \uC88C\uD68C\uC804"},ba=[{n:"\uC9C1\uAC01\uC8FC\uCC28",d:"\uC2DC\uD5D8\uACFC \uB611\uAC19\uC740 T\uC790 \uCF54\uC2A4",h:"\uD655\uC778\uC120\uC5D0 \uB4B7\uBC14\uD034 \uB2FF\uAE30"},{n:"\uD6C4\uBA74\uC8FC\uCC28",d:"\uB9C8\uD2B8\uC5D0\uC11C \uB4A4\uB85C \uB123\uAE30"},{n:"\uC804\uBA74\uC8FC\uCC28",d:"\uB9C8\uD2B8\uC5D0\uC11C \uC55E\uC73C\uB85C \uB123\uAE30"},{n:"\uD3C9\uD589\uC8FC\uCC28",d:"\uAE38\uAC00\uC5D0 \uC120 \uCC28 \uC0AC\uC774\uC5D0 \uB123\uAE30"}],yu=["\uC26C\uC6C0","\uBCF4\uD1B5","\uC5B4\uB824\uC6C0"],Mu=Math.round(Ln.len/(15/3.6)+40+120+300),iy=(s,t,[e,n,i,r])=>{let a=i-e,o=r-n,l=Math.max(0,Math.min(1,((s-e)*a+(t-n)*o)/(a*a+o*o)));return Math.hypot(s-e-a*l,t-n-o*l)},As=s=>`${Math.floor(Math.max(0,s)/60)}:${String(Math.floor(Math.max(0,s)%60)).padStart(2,"0")}`,uc=class{constructor(t,e){this.c=t,this.k=e,this.guide=this.title="",this.limit=20}get test(){return this.kind==="exam"}get route(){return this.kind!=="park"}begin(t,e,n,i={}){Object.assign(this,{kind:t,type:i.type||0,level:i.level??1,car:e,st:n,ph:"ready",t:0,wait:0,score:100,log:[],s:0,over:null,belt:!1,wip:!1,high:!1,lampOn:!1,arm:{},cd:{},turned:{},sigT:{"-1":-9,1:-9},ops:null,op:null,hill:{t:0,ok:!1,max:-1e9,back:0},acc:0,sig:{},bay:{n:0},sd:{on:!1,done:!1},off:0,hits:0,moves:0,lastG:"",parkT:0,overT:0,tip:0}),n.sig=0,n.haz=!1,n.lights=!!i.dark,e.engine=!1,e.rpm=0,e.gear="P",e.cond=100,e.odo=0,this.route?(this.c.setLot(this.scenery(),this.stalls(2.5).lines),this.put(Ln.P[0][0],Ln.P[0][1],Ii),this.sdAt=[cc[2]+52,cc[5]+40,cc[6]+18][Math.random()*3|0]):this.setPark(),this.title=t==="exam"?"\uAE30\uB2A5\uC2DC\uD5D8":t==="course"?"\uCF54\uC2A4 \uC5F0\uC2B5":ba[this.type].n}put(t,e,n){let i=this.c.roads.surface(t,e);this.car.reset(t,i.h,e,n)}say(t){this.k.say(t)}stalls(t){let e=[],n=[],i="#eef0ee",a=Math.floor(54/t);for(let o=0;o<=a;o++){let l=108+o*t;e.push([l-.06,3.25,l+.06,8.25,i],[l-.06,-8.25,l+.06,-3.25,i]),o<a&&n.push(l+t/2)}return e.push([108,8.19,108+a*t,8.31,i],[108,-8.31,108+a*t,-8.19,i]),{lines:e,xs:n}}scenery(t=-1,e=2.5){let{xs:n}=this.stalls(e),i=["#e8ebee","#23262b","#8a9098","#c9ccd0","#2456a6","#b3202a","#dcd7ca"],r=o=>{let l=Math.sin(o*12.98+this.type*3+this.level)*43758.5;return l-Math.floor(l)},a=[];return n.forEach((o,l)=>{for(let c of[0,1]){let u=c&&Math.abs(l-t)===1;c&&l===t||!u&&r(l*2+c)>.72||a.push({x:o+(r(l+c*50)-.5)*.16,z:(c?5.75:-5.75)+(r(l+9+c)-.5)*.3,th:(r(l+c*31)>.35?c?0:Math.PI:c?Math.PI:0)+(r(l+77)-.5)*.03,c:i[r(l*3+c)*i.length|0]})}}),a}setPark(){let t=this.type,e=this.level,n=[2.8,2.5,2.35][e],i,r,a=null;if(t===0)i=this.scenery(),r=this.stalls(2.5).lines,this.put(-22,-We,-Ii),this.goal=null;else if(t<3){let o=this.stalls(n),l=Math.floor(o.xs.length*.5),c=o.xs[l];i=this.scenery(l,n),r=o.lines,a=[c-n/2,3.25,c+n/2,8.25],this.put(c-15,t===1?.3:-1,Ii)}else{let o=[8,7,6.2][e],l=136,c=fn.z1-1.12;i=[...this.scenery(),{x:l+o/2+2.5,z:c,th:Ii,c:"#c9ccd0"},{x:l-o/2-2.5,z:c,th:Ii+.02,c:"#2456a6"},{x:l+o/2+8.4,z:c,th:Ii,c:"#23262b"}],r=[...this.stalls(2.5).lines];for(let u of[l-o/2,l+o/2])r.push([u-.06,fn.z1-2.2,u+.06,fn.z1-.1,"#eef0ee"]);r.push([l-o/2-6,fn.z1-2.26,l+o/2+12,fn.z1-2.14,"#eef0ee"]),a=[l-o/2,fn.z1-2.2,l+o/2,fn.z1],this.put(l-15,fn.z1-3.6,Ii)}this.goal=a,this.c.setLot(i,r,a)}minus(t,e){this.score=Math.max(0,this.score-t),this.log.push({n:t,m:e,t:this.t}),this.k.toast(`${e}  -${t}\uC810`,!0),this.k.tone("bad")}fail(t){this.over||(this.test?(this.over="fail",this.log.push({n:0,m:t,t:this.t,dq:!0}),this.k.tone("fail"),this.say(`${t}. \uC2E4\uACA9\uC785\uB2C8\uB2E4.`),this.end(t)):this.t-(this.cd["f"+t]??-99)>6&&(this.cd["f"+t]=this.t,this.log.push({n:0,m:t,t:this.t,dq:!0}),this.k.toast(`\uC2DC\uD5D8\uC774\uB77C\uBA74 \uC2E4\uACA9: ${t}`,!0),this.k.tone("bad")))}end(t){let e=!t&&this.score>=80;this.over=e?"pass":"fail",t||(this.k.tone(e?"pass":"fail"),this.say(this.test?e?`${this.score}\uC810, \uD569\uACA9\uC785\uB2C8\uB2E4.`:`${this.score}\uC810, \uBD88\uD569\uACA9\uC785\uB2C8\uB2E4.`:"\uCF54\uC2A4 \uC5F0\uC2B5\uC744 \uB9C8\uCCE4\uC2B5\uB2C8\uB2E4.")),this.k.done({kind:this.kind,ok:e,why:t,score:this.score,log:this.log,t:this.t})}once(t,e){let n=this.arm;if(e){let i=!n[t];return n[t]=1,n[t+"t"]=this.t,i}return n[t]&&this.t-n[t+"t"]>1&&(n[t]=0),!1}hit(t){if(!this.over){if(this.route){this.fail("\uCDA9\uB3CC");return}this.t-(this.cd.hit??-9)>1&&(this.cd.hit=this.t,this.hits++,this.k.toast("\uBD80\uB52A\uD614\uC5B4\uC694",!0),this.k.tone("bad"))}}key(t,e){return this.touch?`'${e}' \uBC84\uD2BC\uC73C\uB85C`:`${t} \uD0A4\uB85C`}setBelt(){this.belt=!this.belt,this.k.toast(this.belt?"\uC548\uC804\uB760\uB97C \uB9F8\uC5B4\uC694":"\uC548\uC804\uB760\uB97C \uD480\uC5C8\uC5B4\uC694")}update(t,e,n){if(this.over)return;this.touch=n,this.t+=t;let{car:i,st:r}=this,a=Math.sin(i.th),o=Math.cos(i.th);this.v=Math.abs(i.v)*3.6,this.bx=i.x+a*vu,this.bz=i.z-o*vu,this.inp=e,this.wh=ty.map((l,c)=>[i.x+a*l+o*hp[c],i.z-o*l+a*hp[c]]),this.rearX=i.x-a*1.32,this.rearZ=i.z+o*1.32,r.sig&&(this.sigT[r.sig]=this.t),e.hand&&this.v<.3?this.handT=(this.handT||0)+t:e.hand||(this.handT=0),this.route?this.runExam(t):this.runPark(t)}sign(t,e=2){return this.t-this.sigT[t]<e}runExam(t){let{car:e,st:n}=this;if(this.ph==="ready"){if(this.guide=this.belt?e.engine?"":`${this.key("F","\uC2DC\uB3D9")} \uC2DC\uB3D9\uC744 \uAC70\uC138\uC694`:`${this.key("B","\uC548\uC804\uB760")} \uC548\uC804\uB760\uB97C \uB9E4\uC138\uC694`,this.t=0,!this.guide){this.ph="ops",this.wait=2.6,this.say("\uC2DC\uD5D8\uC744 \uC2DC\uC791\uD569\uB2C8\uB2E4. \uC548\uB0B4\uC5D0 \uB530\uB77C \uC870\uC791\uD558\uC138\uC694."),this.guide="\uC548\uB0B4\uC5D0 \uB530\uB77C \uC870\uC791\uD558\uC138\uC694";let r=["light","sig","wiper","gear"];for(let a=3;a;a--){let o=Math.random()*(a+1)|0;[r[a],r[o]]=[r[o],r[a]]}this.ops=r.slice(0,3)}return}if(this.test&&!this.belt)return this.fail("\uC548\uC804\uB760 \uBBF8\uCC29\uC6A9");if(this.ph!=="end"&&this.once("stall",!e.engine)&&this.ph!=="ready"&&this.minus(5,"\uC2DC\uB3D9 \uAEBC\uC9D0"),this.once("rpm",e.rpm>4e3)&&this.minus(5,"\uC5D4\uC9C4 \uD68C\uC804\uC218 4,000 \uCD08\uACFC"),this.ph==="ops"){this.runOps(t);return}if(this.t>Mu+this.overT+5&&(this.overT+=5,this.minus(3,"\uC9C0\uC815 \uC2DC\uAC04 \uCD08\uACFC")),this.lines(),this.over)return;if(this.ph==="go"){this.wait-=t,this.guide=this.v<1?`\uC67C\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uACE0 \uCD9C\uBC1C\uD558\uC138\uC694  ${Math.ceil(Math.max(0,this.wait))}`:"\uCD9C\uBC1C\uC120\uC744 \uC9C0\uB098\uC138\uC694",this.wait<0&&(this.wait=1e9,this.fail("30\uCD08 \uC548\uC5D0 \uCD9C\uBC1C\uD558\uC9C0 \uBABB\uD568")),this.bx>ws&&(this.ph="run",this.sign(-1,5)||this.minus(5,"\uCD9C\uBC1C\uD560 \uB54C \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C"));return}if(this.progress(t),this.over)return;let i=this.s;this.guide="",this.hillStep(t),this.turns(),this.signal(t),this.bayStep(t),this.accel(),this.sudden(t),!this.over&&(this.once("spd",this.v>20.6&&!this.inAcc)&&this.minus(3,"\uC2DC\uC18D 20 km \uCD08\uACFC"),i>cc[6]+4&&(this.title="\uC885\uB8CC \uCF54\uC2A4",this.guide||(this.guide=this.sign(1,1)?"\uC885\uB8CC\uC120\uC744 \uC9C0\uB098\uC138\uC694":"\uC624\uB978\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uACE0 \uC885\uB8CC\uC120\uC744 \uC9C0\uB098\uC138\uC694"),this.once("fin",!0)&&this.say("\uC885\uB8CC \uC9C0\uC810\uC785\uB2C8\uB2E4. \uC6B0\uCE21 \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uC138\uC694."),this.bx>Zi&&(this.sign(1,3)||this.minus(5,"\uC885\uB8CC\uD560 \uB54C \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C"),this.sd.on&&!this.sd.done&&!this.sd.failed&&this.minus(10,"\uB3CC\uBC1C\uC0C1\uD669 \uB300\uCC98"),this.ph="end",this.end())))}runOps(t){let{car:e,st:n}=this;if(Math.abs(e.v)>.6&&this.once("roll",!0)&&this.k.toast("\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uACE0 \uC788\uC73C\uC138\uC694"),!this.op){if((this.wait-=t)>0)return;let a=this.ops.shift();if(!a){this.ph="go",this.wait=30,n.sig=0,this.say("\uCD9C\uBC1C\uD558\uC138\uC694.");return}let o=Math.random()<.5?-1:1,l={light:["\uC804\uC870\uB4F1\uC744 \uCF1C\uACE0 \uC0C1\uD5A5\uB4F1\uC744 \uCF30\uB2E4\uAC00 \uB044\uC138\uC694","L \uC804\uC870\uB4F1, U \uC0C1\uD5A5\uB4F1"],sig:[`${o<0?"\uC67C\uCABD":"\uC624\uB978\uCABD"} \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uC138\uC694`,o<0?"Q":"E"],wiper:["\uC640\uC774\uD37C\uB97C \uCF1C\uC138\uC694","V"],gear:["\uAE30\uC5B4\uB97C D\uB85C \uBC14\uAFE8\uB2E4\uAC00 \uB2E4\uC2DC P\uB85C \uBC14\uAFB8\uC138\uC694","\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uACE0 4, \uADF8\uB2E4\uC74C 1"]}[a];this.op={id:a,d:o,t:12,a:0,m:l[0],key:l[1]},n.sig=0,this.wip=!1,this.high=!1,this.say(l[0]+".")}let i=this.op;i.t-=t,this.guide=`${i.m}${this.touch?"":` (${i.key})`}  ${Math.ceil(Math.max(0,i.t))}`;let r=!1;i.id==="light"?(n.lights&&this.high&&(i.a=1),r=i.a&&!this.high):i.id==="sig"?r=n.sig===i.d:i.id==="wiper"?r=this.wip:(e.gear==="D"&&(i.a=1),r=i.a&&e.gear==="P"),(r||i.t<0)&&(r?this.k.tone("ok"):this.minus(5,{light:"\uC804\uC870\uB4F1 \uC870\uC791",sig:"\uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC870\uC791",wiper:"\uC640\uC774\uD37C \uC870\uC791",gear:"\uAE30\uC5B4 \uC870\uC791"}[i.id]+" \uBABB \uD568"),this.op=null,this.wait=1.6,this.guide=r?"\uC88B\uC544\uC694":"",this.opEnd=!0),this.opEnd&&!this.op&&(this.opEnd=!1,i.id==="wiper"&&setTimeout(()=>this.wip=!1,1500))}progress(t){if(this.bay.in)return;let{car:e}=this,n=Ln.P,i=Math.round(this.s*2),r=i,a=1e9;for(let l=Math.max(0,i-16);l<Math.min(n.length,i+24);l++){let c=Math.hypot(n[l][0]-e.x,n[l][1]-e.z)+Math.abs(l-i)*.002;c<a&&(a=c,r=l)}this.s=r/2,this.k0=n[r][2];let o=Math.abs(e.x-rn)<9&&e.z<2&&e.z>-20&&this.k0===2;a>4.5&&!o?(this.off+=t,this.off>.5&&(this.off=-4,this.test?this.fail("\uCF54\uC2A4 \uC774\uD0C8"):this.k.toast(this.touch?"\uCF54\uC2A4\uB97C \uBC97\uC5B4\uB0AC\uC5B4\uC694":"\uCF54\uC2A4\uB97C \uBC97\uC5B4\uB0AC\uC5B4\uC694. R \uD0A4\uB97C \uB204\uB974\uBA74 \uB3CC\uC544\uAC00\uC694",!0))):this.off>0&&(this.off=0)}back(){let{car:t}=this;if(!this.route){this.setPark();return}if(this.test||this.ph!=="run")return;let e=Math.max(4,Math.round(this.s*2)-6),n=Ln.P[e],i=Ln.P[Math.min(e+1,Ln.P.length-1)];this.put(n[0],n[1],Math.atan2(i[0]-n[0],-(i[1]-n[1]))),this.bay.in=!1,this.s=e/2,this.hill.max=-1e9}lines(){let t=!1,e=!1,n=!1,i=(r,a)=>Math.abs(r-rn)<3.4&&a<-2.4&&a>-8||r>pi.x0-1.4&&r<pi.gx+1.4&&a<=-5&&a>pi.top-1.4;for(let[r,a]of this.wh){if(this.c.roads.curb(r,a)<.03&&(n=!0),i(r,a)){a<-Be+.1&&Ts(xu,r,a)>-.1&&(e=!0);continue}let o=-Ts(Pi,r,a);for(let l of Qi)o=Math.min(o,Ts(l.full,r,a));if(o<zn+.13)t=!0;else for(let l of _u)if(iy(r,a,l)<.14){t=!0;break}}n&&!this.onHill()?this.once("curb",!0)&&this.fail("\uBC14\uD034\uAC00 \uC5F0\uC11D\uC5D0 \uB2FF\uC74C"):this.once("curb",!1),!this.over&&(this.once("lane",t)&&this.minus(15,"\uCC28\uB85C \uC774\uD0C8(\uC120 \uBC1F\uC74C)"),this.once("bayl",e)&&(this.kind==="park"?(this.hits++,this.k.toast("\uAC80\uC9C0\uC120\uC744 \uBC1F\uC558\uC5B4\uC694",!0),this.k.tone("bad")):this.minus(10,"\uC9C1\uAC01\uC8FC\uCC28 \uAC80\uC9C0\uC120 \uC811\uCD09")))}onHill(){return this.car.x>Wt.x0&&this.car.x<Wt.x1&&this.car.z>28}hillStep(t){if(this.k0!==0)return;let e=this.hill,n=this.bx,i=Wt.x0+1,r=Wt.crest-1;if(!(n<Wt.x0-9)&&!(n>Wt.x1+vu)){if(this.title="\uACBD\uC0AC\uB85C \uCF54\uC2A4",this.once("hs",!0)&&this.say("\uACBD\uC0AC\uB85C \uAD6C\uAC04\uC785\uB2C8\uB2E4. \uC815\uC9C0 \uAD6C\uAC04\uC5D0 \uBA48\uCD94\uC138\uC694."),!e.ok){let a=n>i&&n<r;a&&this.v<.25?(e.t+=t,e.max=Math.max(e.max,n),this.guide=`\uBA48\uCD98 \uCC44\uB85C \uAE30\uB2E4\uB9AC\uC138\uC694  ${Math.max(1,Math.ceil(3-e.t))}`,e.t>=3&&(e.ok=!0,e.go=30,e.max=n,this.k.tone("ok"),this.say("\uCD9C\uBC1C\uD558\uC138\uC694."))):(this.guide=n<i?"\uC624\uB974\uB9C9 \uD770 \uC120 \uB450 \uC904 \uC0AC\uC774\uC5D0 \uBA48\uCD94\uC138\uC694":"\uC9C0\uAE08 \uBA48\uCD94\uC138\uC694",(!a||e.max<-1e8)&&(e.t=0)),n>r+.4&&(e.ok=!0,e.go=1e9,e.miss=!0,this.fail("\uACBD\uC0AC\uB85C\uC5D0\uC11C \uBA48\uCD94\uC9C0 \uC54A\uC74C"))}if(e.max>-1e8&&!e.miss){e.max=Math.max(e.max,n);let a=e.max-n;a>1&&!e.dq?(e.dq=!0,this.fail("\uACBD\uC0AC\uB85C\uC5D0\uC11C 1 m \uB118\uAC8C \uBC00\uB9BC")):a>.5&&!e.back&&(e.back=1,this.minus(10,"\uACBD\uC0AC\uB85C\uC5D0\uC11C 50 cm \uB118\uAC8C \uBC00\uB9BC"))}e.ok&&!e.miss&&n<Wt.down&&(e.go-=t,this.guide=`\uB4A4\uB85C \uBC00\uB9AC\uC9C0 \uC54A\uAC8C \uCD9C\uBC1C\uD558\uC138\uC694  ${Math.max(0,Math.ceil(e.go))}`,e.go<0&&(e.go=1e9,this.fail("\uACBD\uC0AC\uB85C\uC5D0\uC11C 30\uCD08 \uC548\uC5D0 \uCD9C\uBC1C\uD558\uC9C0 \uBABB\uD568")))}}turns(){let t=this.s;for(let e in hc){let n=ey[e]-(e==2?5:1);if(!(this.turned[e]||t<n-24)){if(t<n){if(e==3&&!this.bay.done&&this.bay.n<1||this.k0===0&&this.bx<Wt.down)break;let i=hc[e];this.title=e==2?"\uC2E0\uD638\uAD50\uCC28\uB85C":"\uCF54\uC2A4 \uC8FC\uD589",this.guide=`${i<0?"\u25C0 ":""}${ny[e]}${this.sign(i,1)?"":", \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uCF1C\uAE30"}${i>0?" \u25B6":""}`,this.arm["say"+e]||(this.arm["say"+e]=1,this.say(i<0?"\uC88C\uD68C\uC804\uD558\uC138\uC694.":"\uC6B0\uD68C\uC804\uD558\uC138\uC694."))}else this.turned[e]=1,this.sign(hc[e],3)||this.minus(5,hc[e]<0?"\uC88C\uD68C\uC804 \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C":"\uC6B0\uD68C\uC804 \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C");break}}}signal(t){var n;let e=this.st.time;for(let[i,r,a,o]of[[0,1,di,-1],[1,5,-di,1]]){let l=(n=this.sig)[i]||(n[i]={t:0});if(l.done||this.k0!==r)continue;let c=(a-this.bz)*o,u=rc(e,i);c>24||(this.title="\uC2E0\uD638\uAD50\uCC28\uB85C",c>-.05?(u!==2?(this.guide="\uC815\uC9C0\uC120 \uC55E\uC5D0\uC11C \uC2E0\uD638\uB97C \uAE30\uB2E4\uB9AC\uC138\uC694",this.v<.5&&c<10&&(this.overT+=t),l.t=0):(this.guide=i?"\uCD08\uB85D\uBD88\uC774\uC5D0\uC694. \uC9C1\uC9C4\uD558\uC138\uC694":"\uCD08\uB85D\uBD88\uC774\uC5D0\uC694. \uC88C\uD68C\uC804\uD558\uC138\uC694"+(this.sign(-1,1)?"":", \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uCF1C\uAE30"),this.v<.5&&(l.t+=t,l.t>20&&(l.t=-1e9,this.minus(5,"\uC2E0\uD638\uAD50\uCC28\uB85C\uC5D0\uC11C 20\uCD08 \uB118\uAC8C \uC815\uCC28")))),l.c=u,l.y=u===1?(l.y||0)+t:0):(l.done=!0,(u===0||u===1&&l.y>1.2)&&this.fail("\uC2E0\uD638 \uC704\uBC18(\uC815\uC9C0\uC120 \uB118\uC74C)")))}}bayStep(t){let e=this.bay,{car:n}=this;if(!(this.kind!=="park"&&this.k0!==2&&!e.in))if(!e.in&&!e.done&&n.x<rn+26&&n.x>rn-4&&n.z>-5&&(this.title="\uC9C1\uAC01\uC8FC\uCC28 \uCF54\uC2A4",this.guide="\uC624\uB978\uCABD \uB178\uB780 \uC120 \uC548\uC73C\uB85C \uB4E4\uC5B4\uAC00\uC138\uC694",this.once("bs",!0)&&this.say("\uC9C1\uAC01\uC8FC\uCC28 \uAD6C\uAC04\uC785\uB2C8\uB2E4.")),!e.in&&!e.done&&!e.n&&n.z<-4.6&&Math.abs(n.x-rn)<4&&(e.in=!0,e.n=1,e.t=0,e.over=0),e.in){this.title="\uC9C1\uAC01\uC8FC\uCC28 \uCF54\uC2A4",e.t+=t;let i=this.rearZ>pi.g0&&this.rearZ<pi.g1&&Math.abs(up(n.th+Ii))<.5;if(!e.touch&&i&&this.rearX>pi.line-.16&&(e.touch=!0,this.k.tone("ok"),this.say("\uD655\uC778\uB418\uC5C8\uC2B5\uB2C8\uB2E4.")),e.touch&&!e.hand&&this.handT>.4&&(e.hand=!0,this.k.tone("ok")),this.guide=(e.touch?e.hand?this.inp.hand?"\uC8FC\uCC28\uBE0C\uB808\uC774\uD06C\uB97C \uD478\uC138\uC694":"\uC67C\uCABD\uC73C\uB85C \uB098\uAC00 \uB3C4\uB85C\uC5D0\uC11C \uC6B0\uD68C\uC804\uD558\uC138\uC694":this.touch?"\uBA48\uCD94\uACE0 '\uC0AC\uC774\uB4DC' \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694":"\uBA48\uCD94\uACE0 Space\uB85C \uC8FC\uCC28\uBE0C\uB808\uC774\uD06C\uB97C \uAC70\uC138\uC694":i||n.x>rn+1.2?"\uD770 \uD655\uC778\uC120\uC5D0 \uB4B7\uBC14\uD034\uAC00 \uB2FF\uC744 \uB54C\uAE4C\uC9C0 \uD6C4\uC9C4\uD558\uC138\uC694":n.z<-8.5?"\uD578\uB4E4\uC744 \uB3CC\uB824 \uC624\uB978\uCABD \uCC28\uACE0\uB85C \uD6C4\uC9C4\uD558\uC138\uC694":"\uCC28\uACE0\uB97C \uC9C0\uB098 \uC55E\uC73C\uB85C \uAC00\uC138\uC694")+`  ${As(e.t)}`,e.t>120+e.over&&(e.over+=120,this.kind==="park"?this.k.toast("\uC2DC\uD5D8\uC774\uB77C\uBA74 \uC2DC\uAC04 \uCD08\uACFC -10\uC810",!0):this.minus(10,"\uC9C1\uAC01\uC8FC\uCC28 120\uCD08 \uCD08\uACFC")),n.z>-3.6&&(e.in=!1,e.done=!0,e.touch?e.hand||(this.kind==="park"?this.hits++:this.minus(10,"\uC8FC\uCC28\uBE0C\uB808\uC774\uD06C \uC548 \uAC78\uC74C")):this.fail("\uD655\uC778\uC120\uC5D0 \uB2FF\uC9C0 \uC54A\uACE0 \uB098\uC634"),!this.over&&this.kind!=="park")){this.k.toast(`\uC9C1\uAC01\uC8FC\uCC28 ${As(e.t)}`);let r=0;Ln.P.forEach((a,o)=>{a[2]===2&&Math.abs(a[0]-n.x)<.3&&(r=o)}),r&&(this.s=r/2)}}else!e.done&&this.kind!=="park"&&n.x<rn-8&&(e.done=!0,this.fail("\uC9C1\uAC01\uC8FC\uCC28\uB97C \uD558\uC9C0 \uC54A\uC74C"))}accel(){let t=this.bx;if(this.inAcc=this.k0===4&&t>Kn[0]&&this.car.x<Kn[1]+6,!(this.k0!==4||t>Kn[1]+4)){if(t<Kn[0]){this.title="\uAC00\uC18D \uCF54\uC2A4",this.guide="\uB178\uB780 \uC120\uBD80\uD130 \uC2DC\uC18D 20 km\uB97C \uB118\uAE30\uC138\uC694",this.once("as",!0)&&this.say("\uAC00\uC18D \uAD6C\uAC04\uC785\uB2C8\uB2E4. \uC18D\uB3C4\uB97C \uB192\uC774\uC138\uC694.");return}this.title="\uAC00\uC18D \uCF54\uC2A4",this.acc=Math.max(this.acc,this.v),t<Kn[1]?this.guide=this.acc>20?"\uC88B\uC544\uC694. \uAD6C\uAC04 \uB05D\uC5D0\uC11C \uB2E4\uC2DC 20 km \uC544\uB798\uB85C \uC904\uC774\uC138\uC694":`\uB354 \uBC1F\uC73C\uC138\uC694  ${Math.round(this.v)} km/h`:this.arm.accd||(this.arm.accd=1,this.acc<=20&&this.minus(10,"\uAC00\uC18D \uAD6C\uAC04\uC5D0\uC11C \uC2DC\uC18D 20 km\uB97C \uB118\uC9C0 \uBABB\uD568"))}}sudden(t){let e=this.sd,{st:n,car:i}=this;if(e.done)return;if(!e.on){if(this.s>=this.sdAt&&this.s<this.sdAt+8&&this.v>5&&!this.bay.in)Object.assign(e,{on:!0,t:0,st:0,step:0});else return;this.k.tone("siren")}e.t+=t,this.lampOn=e.step<2,this.title="\uB3CC\uBC1C";let r=a=>{e.failed||(e.failed=!0,this.minus(10,a))};e.step===0?(this.guide="\uB3CC\uBC1C! \uBC14\uB85C \uBA48\uCD94\uC138\uC694",(e.b=(e.b||0)-t)<0&&(e.b=.5,this.k.tone("siren")),this.v<.4?e.step=1:e.t>2&&r("\uB3CC\uBC1C\uC0C1\uD669\uC5D0 2\uCD08 \uC548\uC5D0 \uBA48\uCD94\uC9C0 \uBABB\uD568"),e.t>8&&(e.done=!(this.lampOn=!1))):e.step===1?(e.st+=t,this.guide=`${this.key("T","\uBE44\uC0C1\uB4F1")} \uBE44\uC0C1\uB4F1\uC744 \uCF1C\uC138\uC694`,n.haz?(e.step=2,e.st=0,e.odo=i.odo,this.k.tone("ok")):e.st>3&&(r("3\uCD08 \uC548\uC5D0 \uBE44\uC0C1\uB4F1\uC744 \uCF1C\uC9C0 \uC54A\uC74C"),(e.st>8||this.v>3)&&(e.done=!(this.lampOn=!1)))):(this.guide=n.haz?"\uBE44\uC0C1\uB4F1\uC744 \uB044\uACE0 \uCD9C\uBC1C\uD558\uC138\uC694":"\uCD9C\uBC1C\uD558\uC138\uC694",n.haz&&i.odo-e.odo>1&&r("\uBE44\uC0C1\uB4F1\uC744 \uB044\uC9C0 \uC54A\uACE0 \uCD9C\uBC1C"),i.odo-e.odo>1.5&&(e.done=!0))}runPark(t){let{car:e,st:n}=this,i=this.type;if(this.ph==="ready"){if(this.guide=e.engine?"":`${this.key("F","\uC2DC\uB3D9")} \uC2DC\uB3D9\uC744 \uAC70\uC138\uC694`,this.t=0,this.guide)return;this.ph="run"}let r=e.v>.15?1:e.v<-.15?-1:0;if(r&&r!==this.lastG&&(this.lastG&&this.moves++,this.lastG=r),i===0){this.lines(),this.k0=2,this.guide="",this.bayStep(t),this.bay.done&&this.parkEnd();return}let{x0:a,z0:o,x1:l,z1:c}={x0:this.goal[0],z0:this.goal[1],x1:this.goal[2],z1:this.goal[3]},u=(a+l)/2,d=Math.sin(e.th),f=Math.cos(e.th),h=[[2.29,-.9],[2.29,.9],[-2.29,-.9],[-2.29,.9]].map(([b,T])=>[e.x+d*b+f*T,e.z-f*b+d*T]),p=0;for(let[b,T]of h)p=Math.max(p,a-b,b-l,o-T,i===3?0:T-c);let g=i===1?0:i===2?Math.PI:Ii,m=up(e.th-g),x=i===3?c-Math.max(...h.map(b=>b[1])):e.x-u;this.m={out:p,da:m,lat:x},i===3&&this.once("cb",this.wh.some(([b,T])=>this.c.roads.curb(b,T)<.02))&&this.hit(1);let v=Math.abs(m)*180/Math.PI,E=e.x-u;this.guide=p<.04&&v<12?this.v<.3?this.touch?"P\uB97C \uB20C\uB7EC \uC8FC\uCC28\uB97C \uB05D\uB0B4\uC138\uC694":"1\uC744 \uB20C\uB7EC \uAE30\uC5B4\uB97C P\uB85C \uBC14\uAFB8\uC138\uC694":"\uC88B\uC544\uC694. \uCC9C\uCC9C\uD788 \uBA48\uCD94\uC138\uC694":i===1?v>50?E<3.2&&e.v>=0&&e.gear!=="R"?"\uC8FC\uD669 \uCE78\uC744 \uC9C0\uB098 \uC55E\uC73C\uB85C \uAC00\uC138\uC694":"R\uB85C \uBC14\uAFB8\uACE0 \uD578\uB4E4\uC744 \uC624\uB978\uCABD\uC73C\uB85C \uB3CC\uB824 \uD6C4\uC9C4\uD558\uC138\uC694":"\uAC70\uC6B8\uB85C \uC606 \uCC28 \uAC04\uACA9\uC744 \uBCF4\uBA70 \uB611\uBC14\uB85C \uD6C4\uC9C4\uD558\uC138\uC694":i===2?v>50?"\uBA40\uB9AC \uBD99\uC5B4\uC11C \uC624\uB978\uCABD\uC73C\uB85C \uD06C\uAC8C \uB3C4\uC138\uC694":"\uCC28\uB97C \uB611\uBC14\uB85C \uC138\uC6B0\uACE0 \uB4E4\uC5B4\uAC00\uC138\uC694":e.gear!=="R"&&v<8&&E<this.goal[2]-u+1.6?"\uC55E\uCC28 \uC606\uAE4C\uC9C0 \uB098\uB780\uD788 \uAC00\uC138\uC694":v<12&&x>1.2?"\uC624\uB978\uCABD\uC73C\uB85C \uB3CC\uB9AC\uBA70 \uD6C4\uC9C4\uD558\uC138\uC694":"\uB4A4\uAC00 \uB4E4\uC5B4\uAC00\uBA74 \uD578\uB4E4\uC744 \uC67C\uCABD\uC73C\uB85C \uB3CC\uB9AC\uC138\uC694",e.gear==="P"&&this.v<.2&&e.odo>3?(this.parkT+=t,this.parkT>.6&&(p<.04&&v<12?this.parkEnd():this.arm.po||(this.arm.po=1,this.k.toast(v>=12&&v<90&&p<.3?`\uCC28\uAC00 ${Math.round(v)}\xB0 \uAE30\uC6B8\uC5C8\uC5B4\uC694`:v>=90&&p<.04?i===1?"\uD6C4\uBA74\uC8FC\uCC28\uB294 \uB4A4\uB85C \uB123\uC5B4\uC57C \uD574\uC694":"\uC804\uBA74\uC8FC\uCC28\uB294 \uC55E\uC73C\uB85C \uB123\uC5B4\uC57C \uD574\uC694":p>2?"\uC8FC\uD669 \uCE78 \uC548\uC5D0 \uC138\uC6B0\uC138\uC694":`\uCE78 \uBC16\uC73C\uB85C ${Math.max(1,Math.round(p*100))} cm \uB098\uAC14\uC5B4\uC694`,!0)))):(this.parkT=0,this.arm.po=0)}parkEnd(){let t=this.type,e={kind:"park",type:t,level:this.level,hits:this.hits,moves:this.moves,t:this.t};t?(e.ang=Math.abs(this.m.da)*180/Math.PI,e.lat=t===3?Math.max(0,this.m.lat):Math.abs(this.m.lat)):(e.ok=!!this.bay.touch,e.bt=this.bay.t),e.stars=t?this.hits===0&&e.ang<3&&e.lat<(t===3?.35:.2)?3:this.hits<=1&&e.ang<7?2:1:e.ok?this.hits===0&&e.bt<=120?3:this.hits<=1?2:1:0,this.over="done",this.k.tone(e.stars?"pass":"fail"),this.say(e.stars?"\uC8FC\uCC28\uB97C \uB9C8\uCCE4\uC2B5\uB2C8\uB2E4.":"\uD655\uC778\uC120\uC5D0 \uB2FF\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4."),this.k.done(e)}};var Le=s=>document.querySelector(s),fp=s=>[...document.querySelectorAll(s)],sy=[{n:"\uAE30\uB2A5\uC2DC\uD5D8 \uBCF4\uAE30",d:"2\uC885 \uBCF4\uD1B5 \uC790\uB3D9, 80\uC810 \uC774\uC0C1\uC774\uBA74 \uD569\uACA9"},{n:"\uCF54\uC2A4 \uC5F0\uC2B5",d:"\uC2E4\uACA9 \uC5C6\uC774 \uAC10\uC810 \uC774\uC720\uB97C \uBCF4\uBA70 \uB3CC\uAE30"}],fc=class{constructor(t){this.g=t,this.on=!1,this.hand=!1,this.top=!0;try{this.rec=JSON.parse(localStorage.getItem("busan-drive-exam")||"{}")}catch{this.rec={}}let{act:e,st:n,S:i}=t;Object.assign(e,{belt:()=>this.on&&this.x.setBelt(),haz:()=>{this.on&&(n.haz=!n.haz)},wiper:()=>{this.on&&(this.x.wip=!this.x.wip)},high:()=>{this.on&&(this.x.high=!this.x.high)},pbrake:()=>{this.hand=this.on&&!this.hand}});for(let r of fp("#tabs button"))r.onclick=()=>{i.tab=r.dataset.t,t.save(),t.syncMenu()}}sync(){Le("#result").hidden=!0;let{S:t,save:e,syncMenu:n}=this.g,i=t.tab,r=Le("#spots2");if(fp("#tabs button").forEach(l=>l.setAttribute("aria-pressed",l.dataset.t===i)),Le("#spots").hidden=i!=="free",r.hidden=i==="free",Le("#startt").textContent=i==="free"?Le("#resume").hidden?"\uCD9C\uBC1C\uD558\uAE30":"\uC0C8\uB85C \uCD9C\uBC1C":i==="exam"&&!t.exam?"\uC2DC\uD5D8 \uC2DC\uC791":"\uC5F0\uC2B5 \uC2DC\uC791",i==="free")return;let a=i==="exam"?sy:ba,o=i==="exam"?"exam":"park";if(r.replaceChildren(),a.forEach((l,c)=>{let u=document.createElement("li"),d=document.createElement("button"),f=document.createElement("small"),h=l.d;if(i==="exam"&&!c&&this.rec.best!==void 0&&(h+=` \xB7 \uCD5C\uACE0 ${this.rec.best}\uC810${this.rec.pass?" \uD569\uACA9":""}`),i==="park"){let p=this.rec["p"+c+(c?"-"+t.plevel:"")];p&&(h+=" \xB7 "+"\u2605".repeat(p))}d.textContent=l.n,f.textContent=h,d.append(f),d.setAttribute("aria-pressed",t[o]===c),d.onclick=()=>{t[o]=c,e(),n()},u.append(d),r.append(u)}),i==="park"&&t.park){let l=document.createElement("li");l.className="lvl",yu.forEach((c,u)=>{let d=document.createElement("button");d.textContent=c,d.setAttribute("aria-pressed",t.plevel===u),d.onclick=()=>{t.plevel=u,e(),n()},l.append(d)}),r.append(l)}}build(){let{scene:t,cock:e,st:n}=this.g;this.course=new oc(t),this.map=new ac(Le("#map")),this.x=new uc(this.course,{toast:this.g.toast,say:u=>this.say(u),tone:u=>this.tone(u),done:u=>{clearTimeout(this.rt),this.rt=setTimeout(()=>this.on&&this.result(u),u.kind==="park"?900:1800)}});let i=tn({side:pe}),r=this.dash=new Ye;this.arms=[[-.58,.6],[.12,.56]].map(([u,d])=>{let f=new Ye,h=new Ye;return f.position.set(u,.93,-1.19),f.rotation.x=.98,h.add(new jt(new ye().box(0,d/2,0,.012,d,.012,"#0b0d12").box(0,d*.62,-.006,.02,d*.72,.01,"#14171d").geo(),i)),f.add(h),r.add(f),h}),this.lampM=new jt(new ye().box(0,.975,-.8,.16,.07,.06,"#ff2a1c").geo(),vn()),r.add(this.lampM,new jt(new ye().box(0,.935,-.8,.19,.02,.08,"#14171d").geo(),i)),this.rrt=new en(320,176,{depthBuffer:!0,stencilBuffer:!0});let a=this.rearQ=new jt(new Ve(.305,.168),new Sn({map:this.rrt.texture}));a.position.set(.12,.9,-.7065);let o=a.geometry.attributes.uv;for(let u=0;u<4;u++)o.setX(u,1-o.getX(u));r.add(a),this.rcam=new ze(82,320/176,.1,200),this.rcam.rotation.order="YXZ",this.rcam.layers.enable(1),e.g.add(r);let l=14,c=this.guideL=new kr(new de,new $s({vertexColors:!0,depthTest:!1}));c.geometry.setAttribute("position",new we(new Float32Array(l*4*3+36),3)),c.geometry.setAttribute("color",new we(new Float32Array(l*4*3+36),3)),c.frustumCulled=!1,c.renderOrder=20,c.visible=!1,this.course.scene.add(c),this.gn=l,this.ocam=new js(-9,9,9,-9,1,60),this.ocam.layers.enable(1)}enter(){let{S:t,st:e,car:n,cock:i,model:r}=this.g;this.course||this.build(),this.on=!0,this.hand=!1,this.g.clear(),this.hist=[],n.roads=this.course.roads,this.home||(this.home=r.group.parent),this.course.scene.add(r.group),document.body.classList.add("examing"),this.dash.visible=!0,Le("#result").hidden=!0,this.top=t.tab==="park",e.time=this.g.time(),this.x.begin(t.tab==="park"?"park":t.exam?"course":"exam",n,e,{type:t.park,level:t.park?t.plevel:1,dark:t.time!=="day"}),this.course.update(0,e.time,null),Le("#guide").textContent=""}leave(){if(clearTimeout(this.rt),Le("#result").hidden=!0,!this.on)return;let{car:t,model:e,roads:n,st:i}=this.g;this.on=!1,this.hand=!1,Le("#limit").style.display="",i.haz=i.high=!1,i.sig=0,t.roads=n,t.pf=null,t.surf=null,this.home.add(e.group),document.body.classList.remove("examing"),this.dash.visible=!1,Le("#topv").style.display="none",Le("#guide").textContent="";try{speechSynthesis.cancel()}catch{}}get frozen(){return this.on&&!!this.x.over}back(){this.x.back(),this.g.clear()}key(t){if(!this.on)return!1;let{act:e}=this.g;if(this.x.over)return!0;let n={KeyB:"belt",KeyV:"wiper",KeyU:"high",KeyT:"haz"}[t];return n?(e[n](),!0):t==="KeyY"?(this.top=!this.top,!0):!1}say(t){let{S:e}=this.g;if(!(!e.sound||!e.voice||!window.speechSynthesis))try{let n=new SpeechSynthesisUtterance(t);n.lang="ko-KR",n.rate=1.05;let i=speechSynthesis.getVoices().find(r=>r.lang.replace("_","-").startsWith("ko"));i&&(n.voice=i),speechSynthesis.pending&&speechSynthesis.cancel(),speechSynthesis.speak(n)}catch{}}tone(t){if(!this.g.S.sound)return;let e={ok:[[880,.12,.12],[1320,.12,.18,120]],bad:[[330,.2,.16],[247,.2,.3,150]],siren:[[960,.2,.22],[720,.2,.24,230]],pass:[[660,.16,.15],[880,.16,.15,150],[1320,.16,.4,300]],fail:[[392,.2,.25],[262,.2,.5,240]]}[t]||[];for(let[n,i,r,a]of e)a?setTimeout(()=>this.g.snd.tick(n,i,r),a):this.g.snd.tick(n,i,r)}update(t){let{car:e,st:n,inp:i}=this.g;n.time=this.g.time(),this.x.update(t,i,!Le("#touch").hidden),n.high=n.lights&&this.x.high,this.course.update(t,n.time,e),this.wt=this.x.wip||this.wt%1>.02?(this.wt||0)+t*.85:0;let r=(1-Math.cos(this.wt%1*Math.PI*2))/2;for(let a of this.arms)a.rotation.z=-1.5+r*1.75;this.lampM.visible=this.x.lampOn&&n.time*4%1<.6}ui(){let{x:t}=this,{car:e,S:n}=this.g;this.map.draw(e.x,e.z,e.th),Le("#rname").textContent=t.title;let i=Le("#limit");i.textContent=20,i.style.display=t.kind==="park"?"none":"",i.classList.toggle("over",Math.abs(e.v)*3.6>20.6&&!t.inAcc),Le("#score").textContent=t.kind==="park"?`${As(t.t)} \xB7 ${t.type?"\uBD80\uB52A\uD798":"\uC2E4\uC218"} ${t.hits}`:t.ph==="ready"?"100\uC810\uC5D0\uC11C \uC2DC\uC791\uD574\uC694":`${t.score}\uC810 \xB7 \uB0A8\uC740 \uC2DC\uAC04 ${As(Mu+t.overT-t.t)}`;let r=Le("#guide");r.textContent!==t.guide&&(r.textContent=t.guide);for(let[a,o]of[["belt",t.belt],["haz",this.g.st.haz],["wiper",t.wip],["high",t.high],["pbrake",this.hand]])Le(`#tb3 [data-a=${a}]`).classList.toggle("on",!!o)}render(){let{r:t,cam:e,cock:n,car:i,st:r,S:a,model:o,inp:l}=this.g,c=this.course.scene,u=a.view==="cockpit",d=t.getContext();if(this.f=(this.f||0)+1,o.update(i,r),o.group.visible=!0,u){n.renderMirrors(t,c,i,a.quality==="low"?this.f&1:a.quality==="high"?2:1,o);let p=i.gear==="R";this.rearQ.visible=p,p&&(a.quality==="high"||this.f&1)&&this.rear(t,c,i,l,o)}o.group.visible=a.view==="chase",t.clear(),u&&(d.depthRange(0,.02),t.render(n.scene,n.cam),d.depthRange(.02,1)),t.render(c,e),u&&d.depthRange(0,1);let f=Le("#topv"),h=this.top&&!this.x.over;if(f.style.display=h?"block":"none",h){let p=innerWidth,g=innerHeight,m=Math.round(Math.min(236,p*.27,g*.36)),x=p-16-m,v;this.tz!==m&&(this.tz=m,f.style.width=f.style.height=m+"px");let E=u&&g>520,b=E?Le("#touch").hidden?14:122:66,T=E?16:x;f.style.left=T+"px",f.style.top=b+"px",v=g-b-m;let S=this.ocam,_=Math.sin(i.th),M=-Math.cos(i.th);S.position.set(i.x,40,i.z),S.up.set(_,0,M),S.lookAt(i.x,0,i.z),S.updateMatrixWorld(),o.group.visible=!0;let I=this.course.sky;I&&(I.visible=!1);let y=ve.uFogD.value;ve.uFogD.value=1e6,t.setViewport(T,v,m,m),t.setScissor(T,v,m,m),t.setScissorTest(!0),t.clear(!0,!0,!0),t.render(c,S),t.setScissorTest(!1),t.setViewport(0,0,p,g),I&&(I.visible=!0),ve.uFogD.value=y,o.group.visible=a.view==="chase"}}rear(t,e,n,i,r){let a=this.rcam,o=Math.sin(n.th),l=Math.cos(n.th),c=(S,_)=>[n.x+o*_+l*S,n.z-l*_+o*S],[u,d]=c(0,-2.34);a.position.set(u,n.y+.98,d),a.rotation.set(-.62,-n.th+Math.PI,0),a.updateMatrixWorld();let f=this.guideL.geometry.attributes.position,h=this.guideL.geometry.attributes.color,p=i.steer*.6,g=Math.tan(p)/2.7,m=0,x=(S,_,M)=>{for(let I of[S,_])f.setXYZ(m,I[0],n.y+.03,I[1]),h.setXYZ(m++,...M)},v=(S,_)=>{let M=1.02+_,I=-g*M,y=Math.abs(g)<.001?[0,-M]:[(1-Math.cos(I))/g,Math.sin(I)/g];return c(y[0]+S*Math.cos(I),-1.32+y[1]+S*Math.sin(I)*1)},E=[1,.2,.15],b=[1,.8,.2],T=[.3,1,.5];for(let S of[-.95,.95])for(let _=0;_<this.gn;_++){let M=.1+_*.28,I=M+.28;x(v(S,M),v(S,I),M<.6?E:M<1.7?b:T)}for(let[S,_]of[[.5,E],[1.5,b],[3,T]])x(v(-.95,S),v(.95,S),_);for(;m<f.count;)x([0,0],[0,0],E);f.needsUpdate=h.needsUpdate=!0,r.group.visible=!1,this.guideL.visible=!0,t.setRenderTarget(this.rrt),t.clear(),t.render(e,a),t.setRenderTarget(null),this.guideL.visible=!1}result(t){let{S:e,start:n,menu:i}=this.g,r=Le("#result .sheet"),a=(d,f,h)=>{let p=document.createElement(d);return f&&(p.className=f),h!==void 0&&(p.textContent=h),p};r.replaceChildren();let o=a("div","top"),l=a("div"),c=a("div","bt"),u=(d,f)=>{let h=a("button","",d);return h.onclick=f,c.append(h),h};if(t.kind==="park"){let d="p"+t.type+(t.type?"-"+t.level:""),f=t.type<3?t.type+1:0;this.rec[d]=Math.max(this.rec[d]||0,t.stars),r.className="sheet"+(t.stars?"":" bad"),l.append(a("h3","",t.stars===3?"\uC644\uBCBD\uD574\uC694":t.stars===2?"\uC798\uD588\uC5B4\uC694":t.stars?"\uC8FC\uCC28 \uC644\uB8CC":"\uB2E4\uC2DC \uD574 \uBD10\uC694"),a("p","",ba[t.type].n+(t.type?" \xB7 "+yu[t.level]:"")));let h=a("div","stars","\u2605".repeat(t.stars));h.append(a("i","","\u2605".repeat(3-t.stars))),h.setAttribute("aria-label",`\uBCC4 ${t.stars}\uAC1C`),o.append(l,h);let p=a("ol"),g=(m,x)=>{let v=a("li");v.style.gridTemplateColumns="1fr auto",v.append(a("span","",m),a("span","",x)),p.append(v)};g("\uAC78\uB9B0 \uC2DC\uAC04",As(t.t)),t.type?(g("\uAE30\uC6B8\uAE30",t.ang.toFixed(1)+"\xB0"),g(t.type===3?"\uC5F0\uC11D\uACFC \uAC70\uB9AC":"\uAC00\uC6B4\uB370\uC5D0\uC11C \uBC97\uC5B4\uB0A8",Math.round(t.lat*100)+" cm"),g("\uBD80\uB52A\uD798",t.hits+"\uBC88")):(g("\uD655\uC778\uC120",t.ok?"\uB2FF\uC74C":"\uC548 \uB2FF\uC74C"),g("\uAC80\uC9C0\uC120 \uC811\uCD09 \uB4F1 \uC2E4\uC218",t.hits+"\uBC88")),g("\uC55E\uB4A4\uB85C \uBC14\uAFBC \uD69F\uC218",t.moves+"\uBC88"),r.append(o,p,c),u("\uB2E4\uC2DC \uD558\uAE30",()=>n(!0)),u("\uB2E4\uC74C: "+ba[f].n,()=>{e.park=f,this.g.save(),this.g.syncMenu(),n(!0)})}else{let d=t.kind==="exam";d&&(t.why||(this.rec.best=Math.max(this.rec.best||0,t.score)),t.ok&&(this.rec.pass=1)),r.className="sheet"+(t.ok?"":" bad"),l.append(a("h3","",d?t.ok?"\uD569\uACA9":t.why?"\uC2E4\uACA9":"\uBD88\uD569\uACA9":"\uC5F0\uC2B5 \uB05D"),a("p","",t.why||(d?"2\uC885 \uBCF4\uD1B5 \uC7A5\uB0B4 \uAE30\uB2A5\uC2DC\uD5D8":t.log.some(p=>p.dq)?"\uC2DC\uD5D8\uC774\uB77C\uBA74 \uC2E4\uACA9\uC774\uC5D0\uC694":t.ok?"\uC2DC\uD5D8\uC774\uB77C\uBA74 \uD569\uACA9\uC774\uC5D0\uC694":"\uC2DC\uD5D8\uC774\uB77C\uBA74 \uBD88\uD569\uACA9\uC774\uC5D0\uC694")));let f=a("div","big",String(t.score));f.append(a("small","","\uC810")),o.append(l,f);let h=a("ol");for(let p of t.log){let g=a("li");g.append(a("time","",As(p.t)),a("span","",p.m),a("b","",p.dq?"\uC2E4\uACA9":`-${p.n}`)),h.append(g)}r.append(o),t.log.length?r.append(h):r.append(a("p","","\uAC10\uC810\uC774 \uD558\uB098\uB3C4 \uC5C6\uC5B4\uC694.")),r.append(c),u(d?"\uB2E4\uC2DC \uC2DC\uD5D8 \uBCF4\uAE30":"\uB2E4\uC2DC \uC5F0\uC2B5\uD558\uAE30",()=>n(!0)),d&&u(t.ok?"\uC8FC\uCC28 \uC5F0\uC2B5 \uD558\uAE30":"\uCF54\uC2A4 \uC5F0\uC2B5 \uD558\uAE30",()=>{t.ok?e.tab="park":e.exam=1,this.g.save(),this.g.syncMenu(),n(!0)})}u("\uBA54\uB274",()=>{Le("#result").hidden=!0,i()});try{localStorage.setItem("busan-drive-exam",JSON.stringify(this.rec))}catch{}Le("#result").hidden=!1,Le("#guide").textContent="",c.firstChild.focus()}};var me=s=>document.querySelector(s),pr=s=>[...document.querySelectorAll(s)],ry=129.1415,xp=35.1535,ay=111320*Math.cos(xp*Math.PI/180)*1.0012,oy=110950,_p=[{n:"\uAD11\uC548\uB9AC \uD574\uBCC0",d:"\uAD11\uC548\uB300\uAD50\uB97C \uBCF4\uBA70 \uD574\uBCC0\uB85C \uB2EC\uB9AC\uAE30",at:[129.1176,35.1518],road:"\uAD11\uC548\uD574\uBCC0\uB85C",h:30},{n:"\uAD11\uC548\uB300\uAD50",d:"\uBC14\uB2E4 \uC704 \uBCF5\uCE35 \uB2E4\uB9AC, \uD574\uC6B4\uB300 \uBC29\uD5A5",at:[129.1215,35.1405],road:"\uAD11\uC548\uB300\uB85C",h:40},{n:"\uD574\uC6B4\uB300 \uD574\uC218\uC695\uC7A5",d:"\uBC31\uC0AC\uC7A5 \uC606 \uD574\uC6B4\uB300\uD574\uBCC0\uB85C",at:[129.159,35.16],road:"\uD574\uC6B4\uB300\uD574\uBCC0\uB85C",h:80},{n:"\uB9C8\uB9B0\uC2DC\uD2F0",d:"\uCD08\uACE0\uCE35 \uBE4C\uB529 \uC0AC\uC774 \uBC14\uB451\uD310 \uAE38",at:[129.1435,35.158],road:"",h:120},{n:"\uC13C\uD140\uC2DC\uD2F0",d:"\uBCA1\uC2A4\uCF54\uC640 \uC601\uD654\uC758\uC804\uB2F9 \uC55E \uD070\uAE38",at:[129.13,35.17],road:"\uC13C\uD140\uB0A8\uB300\uB85C",h:60}],vp=["#e8ebee","#23262b","#ff7a1a","#2456a6","#b3202a","#8fa39a"],ly=[["time","\uC2DC\uAC04",[["day","\uB0AE"],["dusk","\uB178\uC744"],["night","\uBC24"]]],["traffic","\uB2E4\uB978 \uCC28",[[0,"\uC5C6\uC74C"],[16,"\uC801\uAC8C"],[30,"\uBCF4\uD1B5"],[46,"\uB9CE\uC774"]]],["view","\uC2DC\uC810",[["cockpit","\uC6B4\uC804\uC11D"],["chase","\uB4A4\uC5D0\uC11C"],["hood","\uC55E"]]],["color","\uCC28 \uC0C9\uC0C1",vp.map(s=>[s,s])],["rules","\uC704\uBC18 \uAC10\uC810",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["damage","\uCDA9\uB3CC \uD30C\uC190",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["touch","\uD130\uCE58 \uC870\uC791",[["auto","\uC790\uB3D9"],["on","\uCF1C\uAE30"],["off","\uB044\uAE30"]]],["pedal","\uD130\uCE58 \uD398\uB2EC",[["slide","\uC2AC\uB77C\uC774\uB4DC"],["button","\uBC84\uD2BC"]]],["quality","\uD654\uC9C8",[["auto","\uC790\uB3D9"],["low","\uB0AE\uC74C"],["mid","\uBCF4\uD1B5"],["high","\uB192\uC74C"]]],["mirror","\uAC70\uC6B8 \uD654\uC9C8",[[128,"\uB0AE\uC74C"],[256,"\uBCF4\uD1B5"],[384,"\uB192\uC74C"]]],["sound","\uC18C\uB9AC",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["turnlook","\uD68C\uC804\uD560 \uB54C \uC2DC\uC810",[[1,"\uB530\uB77C \uB3CC\uAE30"],[0,"\uACE0\uC815"]]],["fps","\uD504\uB808\uC784 \uD45C\uC2DC",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["voice","\uC548\uB0B4 \uC74C\uC131",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]]],kt={time:"dusk",traffic:16,view:"cockpit",color:vp[0],rules:1,damage:0,touch:"auto",pedal:"slide",quality:"auto",mirror:256,sound:1,turnlook:0,fps:0,spot:0,res:.95,tab:"free",exam:0,park:0,plevel:1,voice:1};try{let s=JSON.parse(localStorage.getItem("busan-drive")||"{}");for(let t in kt)t in s&&(kt[t]=s[t])}catch{}var Ea=()=>{try{localStorage.setItem("busan-drive",JSON.stringify(kt))}catch{}},ns=me("#view"),dn;try{dn=new Hl({canvas:ns,antialias:kt.quality!=="low"&&!new URLSearchParams(location.search).has("noaa"),powerPreference:"high-performance",stencil:!0})}catch{throw me("#err").textContent="\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C 3D \uD654\uBA74(WebGL)\uC744 \uCF24 \uC218 \uC5C6\uC5B4\uC694. \uD06C\uB86C \uC124\uC815\uC5D0\uC11C \uADF8\uB798\uD53D \uAC00\uC18D\uC744 \uCF1C \uC8FC\uC138\uC694.",new Error("no webgl")}dn.outputColorSpace=us;dn.autoClear=!1;dn.info.autoReset=!1;var ts=new Mi,Fe=new ze(62,1,.4,9e3),Sa=new bn;Sa.rotation.order="YXZ";Fe.rotation.order="YXZ";Fe.layers.enable(1);ts.matrixWorldAutoUpdate=!0;var yp=me("#gauge"),jn=new nc,_e={thr:0,brk:0,steer:0,hand:!1},dc,an,yn,ht,es,Ke,mr,Mp,Xe="load",Dn=0,ji=1,mc=0,xc=!1,st={lights:!1,sig:0,blinkL:!1,blinkR:!1,horn:!1,look:0,lookT:0,pitch:0,mir:-1,score:100,spdT:0,spdCd:0,hitCd:0,blinkOn:!1,turned:0},gr=new Set;_p.forEach((s,t)=>{let e=document.createElement("li"),n=document.createElement("button");n.innerHTML=`${s.n}<small>${s.d}</small>`,n.onclick=()=>{kt.spot=t,Ea(),wa()},e.append(n),me("#spots").append(e)});for(let[s,t,e]of ly){let n=document.createElement("div");n.className="opt",n.innerHTML=`<span>${t}</span><div class="seg" role="group" aria-label="${t}"></div>`,e.forEach(([i,r],a)=>{let o=document.createElement("button");s==="color"?(o.className="sw",o.style.background=i,o.setAttribute("aria-label","\uC0C9\uC0C1 "+["\uD770\uC0C9","\uAC80\uC815","\uC8FC\uD669","\uD30C\uB791","\uBE68\uAC15","\uC5F0\uB179\uC0C9"][a])):o.textContent=r,o.dataset.v=i,o.onclick=()=>{kt[s]=i,Ea(),wa(),vc(s)},n.lastChild.append(o)}),n.dataset.k=s,me("#opts").append(n)}function wa(){pr("#spots button").forEach((s,t)=>s.setAttribute("aria-pressed",t===kt.spot)),be?.sync(),pr(".opt").forEach(s=>s.querySelectorAll("button").forEach(t=>t.setAttribute("aria-pressed",t.dataset.v===String(kt[s.dataset.k]))))}var be=null;wa();me("#menu").classList.add("in");function vc(s){if(!yn)return;let t=!s;(t||s==="time")&&(jd(kt.time),(Xe==="drive"||t)&&(st.lights=kt.time!=="day")),(t||s==="traffic")&&mr.setCount(be?.on?0:kt.traffic),(t||s==="color")&&(es.setColor(kt.color),Ke.setColor(kt.color)),(t||s==="mirror"||s==="quality")&&Ke.setRes(kt.quality==="low"?Math.min(kt.mirror,192):kt.mirror),(t||s==="quality")&&(ji=kt.quality==="auto"?kt.res:1,ve.uFogD.value={low:1100,mid:1700,high:2400,auto:1700}[kt.quality],Au()),(s==="view"||t)&&me("#hud").classList.toggle("cock",kt.view==="cockpit"),(t||s==="touch")&&bp(kt.touch==="on"||kt.touch==="auto"&&xc),me("#score").hidden=!kt.rules&&!be?.on,me("#fps").hidden=!kt.fps}function bp(s){me("#touch").hidden=!s||Xe!=="drive",document.body.classList.toggle("touching",s)}function Au(){let s=innerWidth,t=innerHeight,e={low:.75,mid:1,high:Math.min(devicePixelRatio,1.5),auto:1}[kt.quality];dn.setPixelRatio(e*ji),dn.setSize(s,t,!1);let n=s/t,i=n>=1.7?62:Math.min(82,2*Math.atan(Math.tan(31*Math.PI/180)*1.7/n)*180/Math.PI);for(let r of[Fe,Ke?.cam])r&&(r.aspect=n,r.fov=i,r.updateProjectionMatrix())}addEventListener("resize",Au);var dp=0;function Rs(s,t){if(!s)return;let e=me("#toast");e.textContent=s,e.className="on"+(t?" bad":""),clearTimeout(dp),dp=setTimeout(()=>e.className="",2600)}function wu(s,t,e,n,i){let r=null,a=1e9,o={};for(let d of an.edges)if(!(e?d.name!==e:d.cls>2)&&!(d.len<25||i!==void 0&&Math.abs(d.hi-i)>6))for(let f=12;f<d.len-8;f+=8){an.at(d,f,o);let h=Math.hypot(o.x-s,o.z-t);for(let p of d.dir?[1]:[1,-1]){let g=Math.atan2(o.dx*p,-o.dz*p),m=n===void 0?0:(1-Math.cos(g-n))*80;h+m<a&&(a=h+m,r={e:d,s:f,dir:p,th:g})}}if(!r)return!1;an.at(r.e,r.s,o);let l=an.laneOff(r.e,r.e.lanes-1),c=o.dx*r.dir,u=o.dz*r.dir;return ht.reset(o.x-u*l,o.y,o.z+c*l,r.th),!0}function Sp(){let s=_p[kt.spot],t=(s.at[0]-ry)*ay,e=-(s.at[1]-xp)*oy;wu(t,e,s.road,s.h*Math.PI/180)||wu(t,e,"",s.h*Math.PI/180)}function cy(){if(be.on)return be.back();let s=ht.y,t=null,e=1e9,n={};for(let l of an.edges)if(!(l.cls>5))for(let c=4;c<l.len;c+=10){an.at(l,c,n);let u=Math.hypot(n.x-ht.x,n.z-ht.z)+Math.abs(n.y-s)*6+l.cls;u<e&&(e=u,t={e:l,s:c,dir:l.dir||(n.dx*Math.sin(ht.th)-n.dz*Math.cos(ht.th)>=0?1:-1)})}let i=t.e;an.at(i,t.s,n);let r=n.dx*t.dir,a=n.dz*t.dir,o=an.laneOff(i,i.lanes-1);ht.reset(n.x-a*o,n.y,n.z+r*o,Math.atan2(r,-a)),Rs("\uAC00\uAE4C\uC6B4 \uB3C4\uB85C\uB85C \uC62E\uACBC\uC5B4\uC694")}function yc(s){jn.init(),s&&be.leave(),s&&kt.tab!=="free"?(st.guide=3,be.enter()):s&&(Sp(),ht.engine=!1,ht.rpm=0,ht.gear="P",ht.cond=100,ht.odo=0,st.score=100,st.sig=0,mr.cars.forEach(t=>t.dead=!0),Dn=0,st.guide=0),Xe="drive",me("#menu").hidden=!0,me("#hud").hidden=!1,vc(),ns.focus(),mc=0}function Mc(){Xe="menu",gr.clear(),st.horn=!1,me("#menu").hidden=!1,me("#hud").hidden=!0,me("#touch").hidden=!0,me("#resume").hidden=be.on&&!!be.x.over,be.sync()}me("#start").onclick=()=>yc(!0);me("#resume").onclick=()=>yc(!1);var En={engine(){let s=ht.start(_e.brk);Rs(s||"\uC2DC\uB3D9\uC744 \uAC78\uC5C8\uC5B4\uC694"),jn.tick(90,.25,.3)},gear(s){let t=ht.setGear(s,_e.brk);Rs(t),t||jn.tick(220,.12,.05)},left(){st.sig=st.sig===-1?0:-1,st.turned=0},right(){st.sig=st.sig===1?0:1,st.turned=0},light(){st.lights=!st.lights},cam(){let s=["cockpit","chase","hood"];kt.view=s[(s.indexOf(kt.view)+1)%3],Ea(),wa(),vc("view")},menu:Mc,mirror(){st.mir=st.mir>=2?-1:st.mir+1,Ke.mirrors.forEach((s,t)=>s.frame.visible=t===st.mir),Rs(st.mir<0?"\uAC70\uC6B8 \uC870\uC808 \uB05D":Ke.mirrors[st.mir].n+" \uAC70\uC6B8: I J K L\uB85C \uAC01\uB3C4 \uC870\uC808")}},Ep={ArrowUp:"up",KeyW:"up",ArrowDown:"dn",KeyS:"dn",ArrowLeft:"lt",KeyA:"lt",ArrowRight:"rt",KeyD:"rt",Space:"hand",KeyZ:"ll",KeyX:"lr",KeyI:"mi",KeyK:"mk",KeyJ:"mj",KeyL:"ml",KeyH:"horn"};addEventListener("keydown",s=>{if(s.ctrlKey||s.metaKey||s.altKey)return;if(s.code==="Escape"){Xe==="drive"?Mc():Xe==="menu"&&!me("#resume").hidden&&yc(!1);return}if(Xe!=="drive")return;let t=Ep[s.code];if(t&&(gr.add(t),s.preventDefault()),!s.repeat&&!be.key(s.code))switch(s.code){case"KeyF":En.engine();break;case"Digit1":En.gear("P");break;case"Digit2":En.gear("R");break;case"Digit3":En.gear("N");break;case"Digit4":En.gear("D");break;case"KeyQ":En.left();break;case"KeyE":En.right();break;case"KeyL":st.mir<0&&En.light();break;case"KeyC":En.cam();break;case"KeyG":En.mirror();break;case"KeyR":cy();break}});addEventListener("keyup",s=>{let t=Ep[s.code];t&&gr.delete(t)});addEventListener("blur",()=>{gr.clear()});document.addEventListener("visibilitychange",()=>{document.hidden&&Xe==="drive"&&Mc(),document.hidden?jn.a?.suspend():jn.a?.resume()});addEventListener("pointerdown",s=>{s.pointerType==="touch"&&!xc&&(xc=!0,kt.touch==="auto"&&Xe==="drive"&&bp(!0))},!0);document.addEventListener("contextmenu",s=>{s.target.closest("#touch,#view")&&s.preventDefault()});for(let s of pr("#touch button,#tools button")){let t=s.dataset;t.a==="horn"?(s.onpointerdown=()=>st.horn=!0,s.onpointerup=s.onpointercancel=s.onpointerleave=()=>st.horn=!1):s.onclick=()=>{t.g?En.gear(t.g):En[t.a](),ns.focus()}}var Li=null;ns.addEventListener("pointerdown",s=>{Li=[s.clientX,s.clientY,st.look,st.pitch,s.pointerId],ns.setPointerCapture(s.pointerId)});ns.addEventListener("pointermove",s=>{Li&&s.pointerId===Li[4]&&(st.look=Math.max(-2.6,Math.min(2.6,Li[2]-(s.clientX-Li[0])*.005)),st.pitch=Math.max(-.6,Math.min(.5,Li[3]+(s.clientY-Li[1])*.003)))});var wp=()=>Li=null;ns.addEventListener("pointerup",wp);ns.addEventListener("pointercancel",wp);var Nn={id:null,a:0,ang:0};{let s=me("#wheel"),t=e=>{let n=s.getBoundingClientRect();return Math.atan2(e.clientY-n.top-n.height/2,e.clientX-n.left-n.width/2)};s.onpointerdown=e=>{Nn.id=e.pointerId,Nn.a=t(e),s.setPointerCapture(e.pointerId)},s.onpointermove=e=>{if(e.pointerId!==Nn.id)return;let n=t(e),i=n-Nn.a;i=Math.atan2(Math.sin(i),Math.cos(i)),Nn.a=n,Nn.ang=Math.max(-bs,Math.min(bs,Nn.ang+i*180/Math.PI))},s.onpointerup=s.onpointercancel=()=>Nn.id=null}var _c={thr:0,brk:0};for(let s of pr(".ped")){let t=s.dataset.p,e=i=>{let r=s.getBoundingClientRect();_c[t]=kt.pedal==="button"?1:Math.max(0,Math.min(1,(r.bottom-i.clientY)/r.height*1.15-.05))},n=null;s.onpointerdown=i=>{n=i.pointerId,s.setPointerCapture(n),e(i)},s.onpointermove=i=>{i.pointerId===n&&e(i)},s.onpointerup=s.onpointercancel=()=>{n=null,_c[t]=0}}function hy(s){let t=o=>gr.has(o),e=(o,l,c)=>o+Math.max(-c,Math.min(c,l-o)),n=Math.abs(ht.v),i=t("up")?1:0,r=t("dn")?1:0;_e.kt=e(_e.kt||0,i,s*(i?_e.kt<.4?2.4:.42:5)),_e.kb=e(_e.kb||0,r,s*(r?_e.kb<.3?3:.75:6)),_e.thr=Math.max(_e.kt,_c.thr),_e.brk=Math.max(_e.kb,_c.brk),_e.hand=t("hand")||be.on&&be.hand;let a=(t("rt")?1:0)-(t("lt")?1:0);if(Nn.id!==null)_e.steer=Nn.ang/bs;else{let o=1/(1+Math.pow(n/10,1.7)),l=Math.min(1,(Math.atan(2.7*5/Math.max(1,n*n))+Math.min(.02,n*.001))/.6),c=(Math.max(.045,o)+l)/2,u=a*c,d=a===0||a*_e.steer<0,f=d?Math.max(1.1,Math.abs(_e.steer)*3)*(n<.5&&!a?.25:1):.35+o*.95,h=d?a?.95:Math.min(.85,n*.11):.22+l*.55,p=(f+h)/2,g=u-_e.steer,m=Math.max(-p,Math.min(p,g*10));_e.sv=e(_e.sv||0,m,s*(p*14+1.2)),_e.steer=Math.max(-1,Math.min(1,_e.steer+_e.sv*s)),Nn.ang=_e.steer*bs}if(st.horn=t("horn")||st.horn&&xc,st.lookT=t("ll")?1.05:t("lr")?-1.05:0,st.mir>=0){let o=Ke.mirrors[st.mir];o.dy=Math.max(-.5,Math.min(.5,o.dy+((t("mj")?1:0)-(t("ml")?1:0))*s*.25)),o.dp=Math.max(-.3,Math.min(.3,o.dp+((t("mi")?1:0)-(t("mk")?1:0))*s*.2))}}function gc(s,t){kt.rules&&(st.score=Math.max(0,st.score-s),Rs(`${t}  -${s}\uC810`,!0),jn.tick(160,.3,.35))}var pc=null;function uy(s){let t=Math.sin(ht.th),e=-Math.cos(ht.th),n=an.nearest(ht.x,ht.z,ht.y,1.5,t,e);if(st.road=n,!n)return;let i=n.e,r=Math.abs(ht.v)*3.6;st.spdCd-=s,r>i.spd+10?(st.spdT+=s,st.spdT>2.5&&st.spdCd<=0&&(gc(5,`\uACFC\uC18D: \uC81C\uD55C\uC18D\uB3C4 ${i.spd}`),st.spdCd=12)):st.spdT=0;let a=n.dx*t+n.dz*e,o=a>=0?1:-1,l=null;for(let c of i.sig)if(c.dir===o&&Math.abs(a)>.7){let u=(o>0?i.len-n.s:n.s)-c.off-2.2;l={a:c,rem:u}}if(Math.abs(ht.v)<.8&&(st.halt=Dn),st.next=l&&l.rem>-2&&l.rem<150?l:null,l&&pc&&pc.a===l.a&&pc.rem>0&&l.rem<=0&&ht.v>.5){let c=Ms(l.a,Dn,{});st.cross={a:l.a,s:c.s,l:c.l,r:c.r,th:ht.th,d:ht.odo,halt:Dn-(st.halt??-9)<6}}if(pc=l,st.cross){let c=st.cross,u=ht.th-c.th;u=Math.atan2(Math.sin(u),Math.cos(u));let d=ht.odo-c.d,f="";u>.6?(c.a.rs?c.r||(f="\uC6B0\uD68C\uC804 \uC2E0\uD638 \uC704\uBC18"):!c.s&&c.l!==2&&!c.halt&&(f="\uBE68\uAC04\uBD88 \uC6B0\uD68C\uC804\uC740 \uBA48\uCDC4\uB2E4\uAC00 \uAC00\uC57C \uD574\uC694"),st.cross=null):u<-.6?(c.l||c.a.perm&&c.s||(f=c.s?"\uC88C\uD68C\uC804 \uC2E0\uD638\uAC00 \uC544\uB2C8\uC5D0\uC694":"\uC2E0\uD638 \uC704\uBC18"),st.cross=null):d>24&&(!c.s&&c.a.mv&2&&(f="\uC2E0\uD638 \uC704\uBC18"),st.cross=null),f&&gc(10,f)}i.dir&&Math.abs(ht.v)>4&&a*Math.sign(ht.v)<-.7&&Math.abs(n.lat)<i.w/2?(st.wrong=(st.wrong||0)+s,st.wrong>2.5&&(st.wrong=-8,gc(10,"\uC5ED\uC8FC\uD589\uC774\uC5D0\uC694"))):st.wrong>0&&(st.wrong=0)}function fy(){let s=!me("#touch").hidden,t=me("#guide"),e="";if(st.guide>=3){t.textContent="";return}ht.engine?ht.gear!=="D"&&ht.gear!=="R"?e=s?"\uBE0C\uB808\uC774\uD06C\uB97C \uB204\uB978 \uCC44 D\uB97C \uB204\uB974\uC138\uC694":"\u2193 \uBE0C\uB808\uC774\uD06C\uB97C \uB204\uB978 \uCC44 4\uB97C \uB20C\uB7EC D\uB85C \uBC14\uAFB8\uC138\uC694":ht.odo<6?e=s?"\uC561\uC140\uC744 \uBC00\uC5B4 \uC62C\uB9AC\uBA74 \uCD9C\uBC1C\uD574\uC694":"\u2191 \uD0A4\uB85C \uCD9C\uBC1C\uD558\uC138\uC694":st.guide=3:e=s?"\uC2DC\uB3D9 \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694":"F \uD0A4\uB85C \uC2DC\uB3D9\uC744 \uAC70\uC138\uC694",t.textContent!==e&&(t.textContent=e)}var bu=new U,dy=new U,dr={x:0,y:0,z:0,th:0,on:!1};function py(s){Li||(st.lk=(st.lk??0)+(st.lookT-(st.lk??0))*Math.min(1,s*9),Math.abs(ht.v)>3&&(st.look*=1-Math.min(1,s*1.5),st.pitch*=1-Math.min(1,s*1.5)));let t=kt.turnlook&&kt.view==="cockpit"&&ht.u>.5?-Math.sign(ht.steer)*Math.min(.42,Math.max(0,Math.abs(ht.steer)-.12)*.75):0;st.auto=(st.auto||0)+(t-(st.auto||0))*Math.min(1,s*2.2);let e=Math.max(-5,Math.min(5,ht.lat)),n=Math.max(-7,Math.min(4,ht.ax)),i=Math.min(1,s*5);st.hx=(st.hx||0)+(-e*.007-(st.hx||0))*i,st.hz=(st.hz||0)+(n*.009-(st.hz||0))*i;let r=st.look+(st.lk||0)+st.auto;if(kt.view==="chase"){let a=ht.th-dr.th;a=Math.atan2(Math.sin(a),Math.cos(a)),dr.th+=dr.on?a*Math.min(1,s*3.2):a,dr.on=!0;let o=dr.th-r*1.2,l=6.4+Math.abs(ht.v)*.035,c=2.5-st.pitch*5;Fe.position.set(ht.x-Math.sin(o)*l,Math.max(ht.y+c,.5),ht.z+Math.cos(o)*l),Fe.lookAt(ht.x+Math.sin(o)*2,ht.y+1.15,ht.z-Math.cos(o)*2),Fe.updateMatrixWorld();return}dr.on=!1,Sa.position.set(ht.x,ht.y,ht.z),Sa.rotation.set(ht.pitch,-ht.th,-ht.roll),Sa.updateMatrixWorld(),kt.view==="hood"?bu.set(0,1.08,-1.2):bu.set(-.37-Math.sin(r)*.05+st.hx,1.235,.06+st.hz),Ke.cam.position.copy(bu),Ke.cam.rotation.set(st.pitch-.07,r,0,"YXZ"),Ke.cam.updateMatrixWorld(),Fe.matrixWorld.multiplyMatrices(Sa.matrixWorld,Ke.cam.matrixWorld),Fe.matrixWorld.decompose(Fe.position,Fe.quaternion,dy)}var se={n:0,t:0,fps:60,slow:0,good:0};var Su=0,pp=0;function Tp(s){requestAnimationFrame(Tp);let t=mc?(s-mc)/1e3:.016;mc=s;let e=Math.min(t,.06);if(dn.info.reset(),ve.uTime.value+=e,Xe==="drive"&&be.frozen)Dn+=e;else if(Xe==="drive"){Dn+=e,hy(e);let n=Math.max(1,Math.ceil(e/.0125)),i=0;for(let o=0;o<n;o++)ht.step(e/n,_e,kt.damage),i=Math.max(i,ht.hit);be.on||mr.update(e,Dn,ht,es);let r=be.on?be.course.collide(ht):mr.collide(ht);if(r){ht.x+=r.nx*r.pen,ht.z+=r.nz*r.pen,an.surface(ht.x,ht.z,ht.y).ok||(ht.x-=r.nx*r.pen,ht.z-=r.nz*r.pen);let l=ht.knock(r.nx,r.nz,r.ov,r.arm);l>.3&&(i=Math.max(i,l),be.on?be.x.hit(l):r.c.v=Math.max(0,r.c.v-l*.5),be.on||(r.c.a=0),kt.damage&&l>2.5&&(ht.cond=Math.max(0,ht.cond-l*1.6),ht.cond||(ht.engine=!1)))}st.hitCd-=e,i>2.5&&st.hitCd<=0&&(st.hitCd=1.5,jn.tick(60,.6,.25),be.on?be.x.hit(i):kt.rules&&gc(5,"\uCDA9\uB3CC")),kt.damage&&ht.cond<=0&&!st.dead&&(st.dead=!0,Rs("\uCC28\uAC00 \uACE0\uC7A5 \uB0AC\uC5B4\uC694. \uBA54\uB274\uC5D0\uC11C \uC0C8\uB85C \uCD9C\uBC1C\uD558\uC138\uC694",!0)),ht.cond>0&&(st.dead=!1),be.on?be.update(e):uy(e);let a=Dn*1.45%1<.5;(st.sig||st.haz)&&a!==st.blinkOn&&jn.tick(a?1500:1100,.05,.02),st.blinkOn=a,st.blinkL=(st.sig<0||st.haz)&&a,st.blinkR=(st.sig>0||st.haz)&&a,st.sig&&(_e.steer*st.sig>.12?st.turned=1:st.turned&&Math.abs(_e.steer)<.03&&(st.sig=0,st.turned=0)),py(e),Ke.wheel.rotation.z=-_e.steer*bs*Math.PI/180,jn.up(ht,!kt.sound,st.horn),ve.uCar.value.set(ht.x,ht.z,Math.sin(ht.th),-Math.cos(ht.th)),ve.uCarY.value=ht.y,ve.uBeam.value=st.lights?1:0}else if(yn){Dn+=e,pp+=e;let n=yn.bridge,i=pp*.035-.35;Fe.position.set(n.c.x-n.rt.x*-1*620*Math.cos(i)+n.ax.x*620*Math.sin(i),46,n.c.z+n.rt.z*620*Math.cos(i)+n.ax.z*620*Math.sin(i)),Fe.lookAt(n.c.x,58,n.c.z),Fe.rotateY(.3),Fe.updateMatrixWorld(),ve.uBeam.value=0,jn.up({rpm:0,thr:0,v:0},!0,!1)}if(yn&&Xe==="drive"&&be.on)be.render();else if(yn){yn.shadowOn=kt.quality!=="low",yn.cull(Fe.position.x,Fe.position.z,kt.quality==="auto"&&se.far||1),yn.updateSignals(Dn),yn.updateProps(Xe==="drive"?ht.x:Fe.position.x,Xe==="drive"?ht.z:Fe.position.z,330),yn.pool.visible=ve.uNight.value>.2,yn.sea.position.x=Math.round(Fe.position.x/100)*100,yn.sea.position.z=Math.round(Fe.position.z/100)*100,es.group.visible=Xe==="drive",Xe==="drive"&&es.update(ht,st);let n=Xe==="drive"&&kt.view==="cockpit",i=dn.getContext();n&&Ke.renderMirrors(dn,ts,ht,kt.quality==="low"||kt.quality==="auto"&&se.half?(se.odd=!se.odd)?1:0:kt.quality==="high"?2:1,es),es.group.visible=Xe==="drive"&&kt.view==="chase",dn.clear(),n&&(i.depthRange(0,.02),dn.render(Ke.scene,Ke.cam),i.depthRange(.02,1)),dn.render(ts,Fe),n&&i.depthRange(0,1)}Su+=e,Xe==="drive"&&Su>.05&&(Su=0,Tu()),(t>.3||Dn<3)&&(se.n=se.t=0),se.n++,se.t+=t,se.t>1&&(se.fps=se.n/se.t,se.n=se.t=0,kt.fps&&(me("#fps").textContent=`${Math.round(se.fps)} fps \xB7 \uD574\uC0C1\uB3C4 ${Math.round(dn.getPixelRatio()*100)}% \xB7 \uADF8\uB9AC\uAE30 ${dn.info.render.calls}`),kt.quality==="auto"&&yn&&!document.hidden&&my())}function my(){let s=t=>{kt.res=ji=t,Au(),Ea()};if(se.hold=Math.max(0,(se.hold||0)-1),se.fps<47){if(se.good=0,++se.slow<2)return;if(se.slow=0,!se.half){se.half=!0;return}if(se.was){let[t,e]=se.was;if(se.was=null,se.fps<e*1.06){s(t),se.far=.55,se.hold=30;return}}!se.hold&&ji>.6&&(se.was=[ji,se.fps],s(Math.max(.6,ji-.1)))}else se.slow=0,se.was=null,se.fps>57&&++se.good>10&&(se.good=0,ji<1?s(Math.min(1,ji+.05)):se.far?se.far=0:se.half=!1)}var mp="",Eu=0;function Tu(){if(ap(yp,{rpm:ht.rpm,kmh:Math.abs(ht.v)*3.6,gear:ht.gear,g:ht.g,L:st.blinkL,R:st.blinkR,lights:st.lights,high:st.high,hand:_e.hand||ht.gear==="P",odo:ht.odo,on:ht.engine,dmg:kt.damage,cond:ht.cond}),kt.view==="cockpit"&&(Ke.gt.needsUpdate=!0,(Tu.n=(Tu.n||0)+1)%3===0&&(Ke.mt.needsUpdate=!0)),be.on){be.ui(),gp();return}Mp.draw(ht.x,ht.z,ht.th,ht.v);let s=st.road?.e;if(s){let t=s.name||(s.link?"\uC5F0\uACB0\uB85C":"\uC774\uB984 \uC5C6\uB294 \uAE38");t!==mp?++Eu>4&&(mp=t,me("#rname").textContent=t,Eu=0):Eu=0;let e=me("#limit");e.textContent=s.spd,e.classList.toggle("over",Math.abs(ht.v)*3.6>s.spd+5)}kt.rules&&(me("#score").textContent=`\uC548\uC804 \uC810\uC218 ${st.score}`),fy(),gp()}function gp(){if(!me("#touch").hidden){me("#wheelg").setAttribute("transform",`rotate(${_e.steer*bs})`);for(let s of pr(".ped"))s.firstChild.style.height=_e[s.dataset.p]*100+"%";for(let s of pr("#tb [data-g]"))s.classList.toggle("on",s.dataset.g===ht.gear)}}(async()=>{try{dc=await $d("busan.bin?v=156f9536",s=>me("#bar").style.width=s*90+"%"),an=new Wl(dc),yn=tp(dc,an,ts),ht=new xa(an),es=new Jl(ts,kt.color),Ke=new Kl(yp,me("#map")),mr=new tc(an,ts),Mp=new ec(an,dc.meta.dom,me("#map")),be=new fc({S:kt,st,inp:_e,car:ht,cock:Ke,model:es,snd:jn,r:dn,cam:Fe,scene:ts,roads:an,act:En,toast:Rs,menu:Mc,start:yc,save:Ea,syncMenu:wa,clear:()=>{gr.clear(),Nn.ang=0,Nn.id=null,_e.steer=0},time:()=>Dn}),document.fonts&&await Promise.race([Promise.all([document.fonts.load("78px DSEG","8"),document.fonts.load("30px DoHyeonS","\uBD80"),document.fonts.load("500 20px PlexKR","\uBD80")]),new Promise(s=>setTimeout(s,2500))]).catch(()=>{}),Sp(),Xe="menu",vc(),me("#bar").style.width=0,me("#start").disabled=!1,be.sync(),window.__g={X:be,get car(){return ht},S:kt,st,inp:_e,roads:an,traffic:mr,r:dn,pf:se,place:wu,get time(){return Dn},cam:Fe,cock:Ke,W:yn,scene:ts,act:En,U:ve,sig:(s,t)=>Ms(s,t,{})}}catch(s){console.error(s),me("#err").textContent="\uB9F5\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694. "+(s.message||"")}})();requestAnimationFrame(Tp);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
