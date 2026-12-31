var Of=0,xh=1,Bf=2;var ha=1,zf=2,hr=3,Ki=0,an=1,de=2,ws=0,ur=1,fr=2,vh=3,_h=4,kf=5;var Es=100,Hf=101,Gf=102,Vf=103,Wf=104,Xf=200,qf=201,Yf=202,Zf=203,yh=204,Mh=205,$f=206,Kf=207,Jf=208,jf=209,Qf=210,td=211,ed=212,nd=213,id=214,xo=0,vo=1,_o=2,Qs=3,yo=4,Mo=5,bo=6,So=7,bh=0,sd=1,rd=2,mi=0,Sh=1,wh=2,Eh=3,Th=4,Ah=5,Rh=6,Ch=7;var Ph=300,Li=301,Ji=302,ua=303,fa=304,tr=1e3,hi=1001,wo=1002,Oe=1003,sl=1004;var Ih=1005;var Ye=1006,ad=1007;var Ni=1008;var Un=1009,Lh=1010,Nh=1011,dr=1012,rl=1013,ti=1014,Fn=1015,ei=1016,al=1017,ol=1018,Ts=1020,Dh=35902,Uh=35899,Fh=1021,Oh=1022,ni=1023,fi=1026,gi=1027,ll=1028,cl=1029,ji=1030,hl=1031;var ul=1033,da=33776,pa=33777,ma=33778,ga=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,xl=37492,vl=37496,_l=37488,yl=37489,xa=37490,Ml=37491,bl=37808,Sl=37809,wl=37810,El=37811,Tl=37812,Al=37813,Rl=37814,Cl=37815,Pl=37816,Il=37817,Ll=37818,Nl=37819,Dl=37820,Ul=37821,Fl=36492,Ol=36494,Bl=36495,zl=36283,kl=36284,va=36285,Hl=36286;var Or=2300,Eo=2301,mo=2302,ah=2303,oh=2400,lh=2401,ch=2402;var od=3200;var Bh=0,ld=1,Di="",In="srgb",xs="srgb-linear",Br="linear",we="srgb";var go=7680;var _a=7682;var ya=514;var cd=519,hd=512,ud=513,fd=514,zh=515,dd=516,pd=517,kh=518,Hh=519,Gh=35044;var Vh="300 es",Gn=2e3,zr=2001;function Zp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var $p={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($p.Float16Array=Float16Array);function Kp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function kr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function md(){let s=kr("canvas");return s.style.display="block",s}var Ju={},er=null;function Hr(...s){let t="THREE."+s.shift();er?er("log",t,...s):console.log(t,...s)}function gd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Kt(...s){s=gd(s);let t="THREE."+s.shift();if(er)er("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function jt(...s){s=gd(s);let t="THREE."+s.shift();if(er)er("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ui(...s){let t=s.join(" ");t in Ju||(Ju[t]=!0,Kt(...s))}function xd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vd={[xo]:xo,[_o]:bo,[yo]:yo,[Qs]:Mo,[vo]:vo,[bo]:_o,[So]:So,[Mo]:Qs},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nc=Math.PI/180,To=180/Math.PI;function Qi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[s&255]+hn[s>>8&255]+hn[s>>16&255]+hn[s>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function ge(s,t,e){return Math.max(t,Math.min(e,s))}function Jp(s,t){return(s%t+t)%t}function Dc(s,t,e){return(1-e)*s+e*t}function Gl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Vl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _d(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function yd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var $h=class $h{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$h.prototype.isVector2=!0;var yt=$h,fn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],f=n[i+2],h=n[i+3],d=r[a+0],u=r[a+1],p=r[a+2],g=r[a+3];if(h!==g||l!==d||c!==u||f!==p){let m=l*d+c*u+f*p+h*g;m<0&&(d=-d,u=-u,p=-p,g=-g,m=-m);let v=1-o;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);v=Math.sin(v*_)/w,o=Math.sin(o*_)/w,l=l*v+d*o,c=c*v+u*o,f=f*v+p*o,h=h*v+g*o}else{l=l*v+d*o,c=c*v+u*o,f=f*v+p*o,h=h*v+g*o;let _=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=_,c*=_,f*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],f=n[i+3],h=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+f*h+l*u-c*d,t[e+1]=l*p+f*d+c*h-o*u,t[e+2]=c*p+f*u+o*d-l*h,t[e+3]=f*p-o*h-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(i/2),h=o(r/2),d=l(n/2),u=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*f*h+c*u*p,this._y=c*u*h-d*f*p,this._z=c*f*p+d*u*h,this._w=c*f*h-d*u*p;break;case"YXZ":this._x=d*f*h+c*u*p,this._y=c*u*h-d*f*p,this._z=c*f*p-d*u*h,this._w=c*f*h+d*u*p;break;case"ZXY":this._x=d*f*h-c*u*p,this._y=c*u*h+d*f*p,this._z=c*f*p+d*u*h,this._w=c*f*h-d*u*p;break;case"ZYX":this._x=d*f*h-c*u*p,this._y=c*u*h+d*f*p,this._z=c*f*p-d*u*h,this._w=c*f*h+d*u*p;break;case"YZX":this._x=d*f*h+c*u*p,this._y=c*u*h+d*f*p,this._z=c*f*p-d*u*h,this._w=c*f*h-d*u*p;break;case"XZY":this._x=d*f*h-c*u*p,this._y=c*u*h-d*f*p,this._z=c*f*p+d*u*h,this._w=c*f*h+d*u*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],d=n+o+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>h){let u=2*Math.sqrt(1+n-o-h);this._w=(f-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>h){let u=2*Math.sqrt(1+o-n-h);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+h-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+i*c-r*l,this._y=i*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-i*o,this._w=a*f-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kh=class Kh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ju.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),f=2*(o*e-r*i),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*f,this.y=n+l*f+o*c-r*h,this.z=i+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uc.copy(this).projectOnVector(t),this.sub(Uc)}reflect(t){return this.sub(Uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kh.prototype.isVector3=!0;var B=Kh,Uc=new B,ju=new fn,Jh=class Jh{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=i,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],h=n[7],d=n[2],u=n[5],p=n[8],g=i[0],m=i[3],v=i[6],_=i[1],w=i[4],b=i[7],A=i[2],E=i[5],x=i[8];return r[0]=a*g+o*_+l*A,r[3]=a*m+o*w+l*E,r[6]=a*v+o*b+l*x,r[1]=c*g+f*_+h*A,r[4]=c*m+f*w+h*E,r[7]=c*v+f*b+h*x,r[2]=d*g+u*_+p*A,r[5]=d*m+u*w+p*E,r[8]=d*v+u*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,d=o*l-f*r,u=c*r-a*l,p=e*h+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=h*g,t[1]=(i*c-f*n)*g,t[2]=(o*n-i*a)*g,t[3]=d*g,t[4]=(f*e-i*l)*g,t[5]=(i*r-o*e)*g,t[6]=u*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fc.makeScale(t,e)),this}rotate(t){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fc.makeRotation(-t)),this}translate(t,e){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Jh.prototype.isMatrix3=!0;var ne=Jh,Fc=new ne,Qu=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tf=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jp(){let s={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(i.r=Ti(i.r),i.g=Ti(i.g),i.b=Ti(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(i.r=js(i.r),i.g=js(i.g),i.b=js(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Di?Br:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[xs]:{primaries:t,whitePoint:n,transfer:Br,toXYZ:Qu,fromXYZ:tf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Qu,fromXYZ:tf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),s}var me=jp();function Ti(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function js(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Bs,Ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bs===void 0&&(Bs=kr("canvas")),Bs.width=t.width,Bs.height=t.height;let i=Bs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ti(e[n]/255)*255):e[n]=Ti(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qp=0,nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Oc(i[a].image)):r.push(Oc(i[a]))}else r=Oc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ao.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var tm=0,Bc=new B,bn=class s extends di{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=hi,i=hi,r=Ye,a=Ni,o=ni,l=Un,c=s.DEFAULT_ANISOTROPY,f=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Qi(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bc).x}get height(){return this.source.getSize(Bc).y}get depth(){return this.source.getSize(Bc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Ph;bn.DEFAULT_ANISOTROPY=1;var jh=class jh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],f=l[4],h=l[8],d=l[1],u=l[5],p=l[9],g=l[2],m=l[6],v=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(u+1)/2,A=(v+1)/2,E=(f+d)/4,x=(h+g)/4,M=(p+m)/4;return w>b&&w>A?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=E/n,r=x/n):b>A?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=E/i,r=M/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=x/r,i=M/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(h-g)*(h-g)+(d-f)*(d-f));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-g)/_,this.z=(d-f)/_,this.w=Math.acos((c+u+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jh.prototype.isVector4=!0;var Ae=jh,Ro=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Ro{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Gr=class extends bn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends bn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var il=class il{constructor(t,e,n,i,r,a,o,l,c,f,h,d,u,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,f,h,d,u,p,g,m)}set(t,e,n,i,r,a,o,l,c,f,h,d,u,p,g,m){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=i,v[1]=r,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=f,v[10]=h,v[14]=d,v[3]=u,v[7]=p,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new il().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),a=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*f,u=a*h,p=o*f,g=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=u+p*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*f,u=l*h,p=c*f,g=c*h;e[0]=d+g*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=u*o-p,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*f,u=l*h,p=c*f,g=c*h;e[0]=d-g*o,e[4]=-a*h,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*f,e[9]=g-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*f,u=a*h,p=o*f,g=o*h;e[0]=l*f,e[4]=p*c-u,e[8]=d*c+g,e[1]=l*h,e[5]=g*c+d,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,p=o*l,g=o*c;e[0]=l*f,e[4]=g-d*h,e[8]=p*h+u,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=u*h+p,e[10]=d-g*h}else if(t.order==="XZY"){let d=a*l,u=a*c,p=o*l,g=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=d*h+g,e[5]=a*f,e[9]=u*h-p,e[2]=p*h-u,e[6]=o*f,e[10]=g*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(em,t,nm)}lookAt(t,e,n){let i=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Hi.crossVectors(n,Cn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Hi.crossVectors(n,Cn)),Hi.normalize(),Fa.crossVectors(Cn,Hi),i[0]=Hi.x,i[4]=Fa.x,i[8]=Cn.x,i[1]=Hi.y,i[5]=Fa.y,i[9]=Cn.y,i[2]=Hi.z,i[6]=Fa.z,i[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],h=n[5],d=n[9],u=n[13],p=n[2],g=n[6],m=n[10],v=n[14],_=n[3],w=n[7],b=n[11],A=n[15],E=i[0],x=i[4],M=i[8],I=i[12],y=i[1],S=i[5],T=i[9],R=i[13],L=i[2],D=i[6],O=i[10],F=i[14],q=i[3],W=i[7],$=i[11],st=i[15];return r[0]=a*E+o*y+l*L+c*q,r[4]=a*x+o*S+l*D+c*W,r[8]=a*M+o*T+l*O+c*$,r[12]=a*I+o*R+l*F+c*st,r[1]=f*E+h*y+d*L+u*q,r[5]=f*x+h*S+d*D+u*W,r[9]=f*M+h*T+d*O+u*$,r[13]=f*I+h*R+d*F+u*st,r[2]=p*E+g*y+m*L+v*q,r[6]=p*x+g*S+m*D+v*W,r[10]=p*M+g*T+m*O+v*$,r[14]=p*I+g*R+m*F+v*st,r[3]=_*E+w*y+b*L+A*q,r[7]=_*x+w*S+b*D+A*W,r[11]=_*M+w*T+b*O+A*$,r[15]=_*I+w*R+b*F+A*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],d=t[10],u=t[14],p=t[3],g=t[7],m=t[11],v=t[15],_=l*u-c*d,w=o*u-c*h,b=o*d-l*h,A=a*u-c*f,E=a*d-l*f,x=a*h-o*f;return e*(g*_-m*w+v*b)-n*(p*_-m*A+v*E)+i*(p*w-g*A+v*x)-r*(p*b-g*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],d=t[10],u=t[11],p=t[12],g=t[13],m=t[14],v=t[15],_=e*o-n*a,w=e*l-i*a,b=e*c-r*a,A=n*l-i*o,E=n*c-r*o,x=i*c-r*l,M=f*g-h*p,I=f*m-d*p,y=f*v-u*p,S=h*m-d*g,T=h*v-u*g,R=d*v-u*m,L=_*R-w*T+b*S+A*y-E*I+x*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return t[0]=(o*R-l*T+c*S)*D,t[1]=(i*T-n*R-r*S)*D,t[2]=(g*x-m*E+v*A)*D,t[3]=(d*E-h*x-u*A)*D,t[4]=(l*y-a*R-c*I)*D,t[5]=(e*R-i*y+r*I)*D,t[6]=(m*b-p*x-v*w)*D,t[7]=(f*x-d*b+u*w)*D,t[8]=(a*T-o*y+c*M)*D,t[9]=(n*y-e*T-r*M)*D,t[10]=(p*E-g*b+v*_)*D,t[11]=(h*b-f*E-u*_)*D,t[12]=(o*I-a*S-l*M)*D,t[13]=(e*S-n*I+i*M)*D,t[14]=(g*w-p*A-m*_)*D,t[15]=(f*A-h*w+d*_)*D,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,f*o+n,f*l-i*a,0,c*l-i*o,f*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,d=r*c,u=r*f,p=r*h,g=a*f,m=a*h,v=o*h,_=l*c,w=l*f,b=l*h,A=n.x,E=n.y,x=n.z;return i[0]=(1-(g+v))*A,i[1]=(u+b)*A,i[2]=(p-w)*A,i[3]=0,i[4]=(u-b)*E,i[5]=(1-(d+v))*E,i[6]=(m+_)*E,i[7]=0,i[8]=(p+w)*x,i[9]=(m-_)*x,i[10]=(1-(d+g))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=zs.set(i[0],i[1],i[2]).length(),o=zs.set(i[4],i[5],i[6]).length(),l=zs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),$n.copy(this);let c=1/a,f=1/o,h=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=f,$n.elements[5]*=f,$n.elements[6]*=f,$n.elements[8]*=h,$n.elements[9]*=h,$n.elements[10]*=h,e.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Gn,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),p,g;if(l)p=r/(a-r),g=a*r/(a-r);else if(o===Gn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===zr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Gn,l=!1){let c=this.elements,f=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),p,g;if(l)p=1/(a-r),g=a/(a-r);else if(o===Gn)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===zr)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};il.prototype.isMatrix4=!0;var Dt=il,zs=new B,$n=new Dt,em=new B(0,0,0),nm=new B(1,1,1),Hi=new B,Fa=new B,Cn=new B,ef=new Dt,nf=new fn,Vn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],f=i[9],h=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ef.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ef,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nf.setFromEuler(this),this.setFromQuaternion(nf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},im=0,sf=new B,ks=new fn,Mi=new Dt,Oa=new B,Ar=new B,sm=new B,rm=new fn,rf=new B(1,0,0),af=new B(0,1,0),of=new B(0,0,1),lf={type:"added"},am={type:"removed"},Hs={type:"childadded",child:null},zc={type:"childremoved",child:null},kc=!0,Hc=!0,An=class s extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new B,e=new Vn,n=new fn,i=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Dt},normalMatrix:{value:new ne}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=kc,this.matrixWorldAutoUpdate=Hc,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(rf,t)}rotateY(t){return this.rotateOnAxis(af,t)}rotateZ(t){return this.rotateOnAxis(of,t)}translateOnAxis(t,e){return sf.copy(t).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rf,t)}translateY(t){return this.translateOnAxis(af,t)}translateZ(t){return this.translateOnAxis(of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oa.copy(t):Oa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Ar,Oa,this.up):Mi.lookAt(Oa,Ar,this.up),this.quaternion.setFromRotationMatrix(Mi),i&&(Mi.extractRotation(i.matrixWorld),ks.setFromRotationMatrix(Mi),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lf),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(am),zc.child=t,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lf),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),d=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hc=t}};An.DEFAULT_UP=new B(0,1,0);var Ke=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},om={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),v=this._getHandJoint(c,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=f.position.distanceTo(h.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(om)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},fs={h:0,s:0,l:0};function Gc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=me.workingColorSpace){if(t=Jp(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Gc(a,r,t+1/3),this.g=Gc(a,r,t),this.b=Gc(a,r,t-1/3)}return me.colorSpaceToWorking(this,i),this}setStyle(t,e=In){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let n=Md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return me.workingToColorSpace(un.copy(this),t),Math.round(ge(un.r*255,0,255))*65536+Math.round(ge(un.g*255,0,255))*256+Math.round(ge(un.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(un.copy(this),e);let n=un.r,i=un.g,r=un.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=In){me.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,i=un.b;return t!==In?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(fs),Kn.s===0&&(Kn.h=fs.h),fs.s===0&&(fs.h=Kn.h);let n=Dc(Kn.h,fs.h,e),i=Dc(Kn.s,fs.s,e),r=Dc(Kn.l,fs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Yt;Yt.NAMES=Md;var Ai=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jn=new B,bi=new B,Vc=new B,Si=new B,Gs=new B,Vs=new B,cf=new B,Wc=new B,Xc=new B,qc=new B,Yc=new Ae,Zc=new Ae,$c=new Ae,Wr=class s{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Jn.subVectors(t,e),i.cross(Jn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Jn.subVectors(i,e),bi.subVectors(n,e),Vc.subVectors(t,e);let a=Jn.dot(Jn),o=Jn.dot(bi),l=Jn.dot(Vc),c=bi.dot(bi),f=bi.dot(Vc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(c*l-o*f)*d,p=(a*f-o*l)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(a,Si.y),l.addScaledVector(o,Si.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Yc.setScalar(0),Zc.setScalar(0),$c.setScalar(0),Yc.fromBufferAttribute(t,e),Zc.fromBufferAttribute(t,n),$c.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Yc,r.x),a.addScaledVector(Zc,r.y),a.addScaledVector($c,r.z),a}static isFrontFacing(t,e,n,i){return Jn.subVectors(n,e),bi.subVectors(t,e),Jn.cross(bi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Jn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Gs.subVectors(i,n),Vs.subVectors(r,n),Wc.subVectors(t,n);let l=Gs.dot(Wc),c=Vs.dot(Wc);if(l<=0&&c<=0)return e.copy(n);Xc.subVectors(t,i);let f=Gs.dot(Xc),h=Vs.dot(Xc);if(f>=0&&h<=f)return e.copy(i);let d=l*h-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(Gs,a);qc.subVectors(t,r);let u=Gs.dot(qc),p=Vs.dot(qc);if(p>=0&&u<=p)return e.copy(r);let g=u*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Vs,o);let m=f*p-u*h;if(m<=0&&h-f>=0&&u-p>=0)return cf.subVectors(r,i),o=(h-f)/(h-f+(u-p)),e.copy(i).addScaledVector(cf,o);let v=1/(m+g+d);return a=g*v,o=d*v,e.copy(n).addScaledVector(Gs,a).addScaledVector(Vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rr),za.subVectors(this.max,Rr),Ws.subVectors(t.a,Rr),Xs.subVectors(t.b,Rr),qs.subVectors(t.c,Rr),!Kc(lm,Ws,Xs,qs,za)))return!1;Gi.subVectors(Xs,Ws),Vi.subVectors(qs,Xs),ds.subVectors(Ws,qs);let e=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-ds.z,ds.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,ds.z,0,-ds.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-ds.y,ds.x,0];return Kc(e,Ws,Xs,qs,za)?(ka.crossVectors(Gi,Vi),e=[ka.x,ka.y,ka.z],Kc(e,Ws,Xs,qs,za)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new B,new B,new B,new B,new B,new B,new B,new B],jn=new B,Ba=new Wn,Ws=new B,Xs=new B,qs=new B,Gi=new B,Vi=new B,ds=new B,Rr=new B,za=new B,ka=new B,ps=new B,lm=[1,0,0,0,1,0,0,0,1];function Kc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ps.fromArray(s,r);let o=i.x*Math.abs(ps.x)+i.y*Math.abs(ps.y)+i.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),f=n.dot(ps);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var qe=new B,Ha=new yt,cm=0,Ee=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gh,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?Vl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_d(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yd(t,this.array)}};var Xr=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qr=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},hm=new Wn,Cr=new B,Jc=new B,Sn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Cr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(Jc)),this.expandByPoint(Cr.copy(t.center).sub(Jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},um=0,Hn=new Dt,jc=new An,Ys=new B,Pn=new Wn,Pr=new Wn,li=new B,Ga=new B,Va=new B,fe=class s extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zp(t)?qr:Xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return jc.lookAt(t),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ga.addVectors(this.boundingBox.min,Pn.min),Va.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Ga),this.boundingBox.expandByPoint(Va)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ga.addVectors(Pn.min,Pr.min),Va.addVectors(Pn.max,Pr.max),Pn.expandByPoint(Ga),Pn.expandByPoint(Va)):(Pn.expandByPoint(Pr.min),Pn.expandByPoint(Pr.max))}Pn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)li.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(li));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)li.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(t,c),li.add(Ys)),i=Math.max(i,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new B,l[I]=new B;let f=new B,h=new B,d=new B,u=new yt,p=new yt,g=new yt,m=new B,v=new B;function _(I,y,S){c[I]=c[y]=c[S]=1,f.fromBufferAttribute(n,I),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,S),u.fromBufferAttribute(r,I),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,S),h.sub(f),d.sub(f),p.sub(u),g.sub(u);let T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(T),v.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(T),o[I].add(m),o[y].add(m),o[S].add(m),l[I].add(v),l[y].add(v),l[S].add(v))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,y=w.length;I<y;++I){let S=w[I],T=S.start,R=S.count;for(let L=T,D=Math.min(t.count,T+R);L<D;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new B,A=new B,E=new B,x=new B;function M(I){E.fromBufferAttribute(i,I),x.copy(E);let y=o[I];b.copy(y),b.sub(E.multiplyScalar(E.dot(y))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),A.crossVectors(x,y);let T=A.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,T)}for(let I=0,y=n.count;I<y;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new B,r=new B,a=new B,o=new B,l=new B,c=new B,f=new B,h=new B;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),f.subVectors(a,r),h.subVectors(i,r),f.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(f),l.add(f),c.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),f.subVectors(a,r),h.subVectors(i,r),f.cross(h),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)li.fromBufferAttribute(t,e),li.normalize(),t.setXYZ(e,li.x,li.y,li.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,d=new c.constructor(l.length*f),u=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?u=l[g]*o.data.stride+o.offset:u=l[g]*f;for(let v=0;v<f;v++)d[p++]=c[u++]}return new Ee(d,f,h)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let d=c[f],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,d=c.length;h<d;h++){let u=c[h];f.push(u.toJSON(t.data))}f.length>0&&(i[l]=f,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let f=i[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let d=0,u=h.length;d<u;d++)f.push(h[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},vs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Gh,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=hf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=hf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function hf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Qi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var yn=new B,Ri=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Vl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Hr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Hr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_d(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yd(t,this.data.array)}},Qc=new B,fm=new B,dm=new ne,Qn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Qc.subVectors(n,e).cross(fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Qc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dm.getNormalMatrix(t),i=this.coplanarPoint(Qc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pm=0,Ci=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=ur,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=Mh,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ei=new B,th=new B,Wa=new B,Xa=new B,sr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){th.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),Xa.copy(this.origin).sub(th);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wa),o=Xa.dot(this.direction),l=-Xa.dot(Wa),c=Xa.lengthSq(),f=Math.abs(1-a*a),h,d,u,p;if(f>0)if(h=a*l-o,d=a*o-l,p=r*f,h>=0)if(d>=-p)if(d<=p){let g=1/f;h*=g,d*=g,u=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),u=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),u=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(th).addScaledVector(Wa,d),u}intersectSphere(t,e){if(t.radius<0)return null;Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),i=Ei.dot(Ei)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,a=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,a=(t.min.y-d.y)*f),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,h=t.x-a.x,d=t.y-a.y,u=t.z-a.z,p=e.x-a.x,g=e.y-a.y,m=e.z-a.z,v=n.x-a.x,_=n.y-a.y,w=n.z-a.z,b=Math.abs(l),A=Math.abs(c),E=Math.abs(f),x,M,I,y,S,T,R,L,D,O,F,q;if(b>=A&&b>=E?(I=l,T=h,D=p,q=v,l>=0?(x=c,M=f,y=d,S=u,R=g,L=m,O=_,F=w):(x=f,M=c,y=u,S=d,R=m,L=g,O=w,F=_)):A>=E?(I=c,T=d,D=g,q=_,c>=0?(x=f,M=l,y=u,S=h,R=m,L=p,O=w,F=v):(x=l,M=f,y=h,S=u,R=p,L=m,O=v,F=w)):(I=f,T=u,D=m,q=w,f>=0?(x=l,M=c,y=h,S=d,R=p,L=g,O=v,F=_):(x=c,M=l,y=d,S=h,R=g,L=p,O=_,F=v)),I===0)return null;let W=x/I,$=M/I,st=1/I,et=y-W*T,mt=S-$*T,K=R-W*D,lt=L-$*D,ft=O-W*q,St=F-$*q,dt=ft*lt-St*K,Ft=et*St-mt*ft,Jt=K*mt-lt*et;if(i){if(dt<0||Ft<0||Jt<0)return null}else if((dt<0||Ft<0||Jt<0)&&(dt>0||Ft>0||Jt>0))return null;let xt=dt+Ft+Jt;if(xt===0)return null;let Et=st*(dt*T+Ft*D+Jt*q);return(xt>0?Et<0:Et>0)?null:this.at(Et/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},uf=new Dt,ms=new sr,qa=new Sn,ff=new B,Ya=new B,Za=new B,$a=new B,df=new B,pf=new B,mf=new B,Ka=new yt,Ja=new yt,ja=new yt,eh=new Ae,Qa=new Ae,gf=new B,to=new B,Qt=class extends An{constructor(t=new fe,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Qa.setScalar(0);for(let c=0,f=a.length;c<f;c++){let h=l[c];h!==0&&(eh.fromBufferAttribute(a[c],e),o?Qa.addScaledVector(eh,h):Qa.addScaledVector(eh.sub(n),h))}n.add(Qa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(qa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(qa,ff)===null||ms.origin.distanceToSquared(ff)>(t.far-t.near)**2))&&(uf.copy(r).invert(),ms.copy(t.ray).applyMatrix4(uf),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let m=d[p],v=a[m.materialIndex],_=Math.max(m.start,u.start),w=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let b=_,A=w;b<A;b+=3){let E=o.getX(b),x=o.getX(b+1),M=o.getX(b+2);i=eo(this,v,t,n,c,f,h,E,x,M),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let m=p,v=g;m<v;m+=3){let _=o.getX(m),w=o.getX(m+1),b=o.getX(m+2);i=eo(this,a,t,n,c,f,h,_,w,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let m=d[p],v=a[m.materialIndex],_=Math.max(m.start,u.start),w=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let b=_,A=w;b<A;b+=3){let E=b,x=b+1,M=b+2;i=eo(this,v,t,n,c,f,h,E,x,M),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let m=p,v=g;m<v;m+=3){let _=m,w=m+1,b=m+2;i=eo(this,a,t,n,c,f,h,_,w,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function mm(s,t,e,n,i,r,a,o){let l;if(t.side===an?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ki,o),l===null)return null;to.copy(o),to.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(to);return c<e.near||c>e.far?null:{distance:c,point:to.clone(),object:s}}function eo(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Ya),s.getVertexAttribute("position",l,Za),s.getVertexAttribute("position",c,$a);let f=mm(s,t,e,n,Ya,Za,$a,gf);if(f){let h=new B;Wr.getBarycoord(gf,Ya,Za,$a,h),i&&(s.getVertexAttribute("uv",o,Ka),s.getVertexAttribute("uv",l,Ja),s.getVertexAttribute("uv",c,ja),f.uv=new yt().addScaledVector(Ka,h.x).addScaledVector(Ja,h.y).addScaledVector(ja,h.z)),r&&(s.getVertexAttribute("uv1",o,Ka),s.getVertexAttribute("uv1",l,Ja),s.getVertexAttribute("uv1",c,ja),f.uv1=new yt().addScaledVector(Ka,h.x).addScaledVector(Ja,h.y).addScaledVector(ja,h.z)),a&&(s.getVertexAttribute("normal",o,df),s.getVertexAttribute("normal",l,pf),s.getVertexAttribute("normal",c,mf),f.normal=new B().addScaledVector(df,h.x).addScaledVector(pf,h.y).addScaledVector(mf,h.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};Wr.getNormal(Ya,Za,$a,d.normal),f.face=d,f.barycoord=h}return f}var _s=class extends bn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Oe,f=Oe,h,d){super(null,a,o,l,c,f,i,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xi=class extends Ee{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zs=new Dt,xf=new Dt,no=[],vf=new Wn,gm=new Dt,Ir=new Qt,Lr=new Sn,Ge=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,gm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),vf.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(vf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),Lr.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Zs),xf.multiplyMatrices(n,Zs),Ir.matrixWorld=xf,Ir.raycast(t,no);for(let a=0,o=no.length;a<o;a++){let l=no[a];l.instanceId=r,l.object=this,e.push(l)}no.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new _s(new Float32Array(i*this.count),i,this.count,ll,Fn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gs=new Sn,xm=new yt(.5,.5),io=new B,ys=class{constructor(t=new Qn,e=new Qn,n=new Qn,i=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],d=r[6],u=r[7],p=r[8],g=r[9],m=r[10],v=r[11],_=r[12],w=r[13],b=r[14],A=r[15];if(i[0].setComponents(c-a,u-f,v-p,A-_).normalize(),i[1].setComponents(c+a,u+f,v+p,A+_).normalize(),i[2].setComponents(c+o,u+h,v+g,A+w).normalize(),i[3].setComponents(c-o,u-h,v-g,A-w).normalize(),n)i[4].setComponents(l,d,m,b).normalize(),i[5].setComponents(c-l,u-d,v-m,A-b).normalize();else if(i[4].setComponents(c-l,u-d,v-m,A-b).normalize(),e===Gn)i[5].setComponents(c+l,u+d,v+m,A+b).normalize();else if(e===zr)i[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=xm.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(io.x=i.normal.x>0?t.max.x:t.min.x,io.y=i.normal.y>0?t.max.y:t.min.y,io.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_f=new Dt,Po=class s{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];_f.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ys),n[i].setFromProjectionMatrix(_f,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ys),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Io=class extends Ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Lo=new B,No=new B,yf=new Dt,Nr=new sr,so=new Sn,nh=new B,Mf=new B,Do=class extends An{constructor(t=new fe,e=new Io){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Lo.fromBufferAttribute(e,i-1),No.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Lo.distanceTo(No);t.setAttribute("lineDistance",new Zt(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(i),so.radius+=r,t.ray.intersectsSphere(so)===!1)return;yf.copy(i).invert(),Nr.copy(t.ray).applyMatrix4(yf);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=u,m=p-1;g<m;g+=c){let v=f.getX(g),_=f.getX(g+1),w=ro(this,t,Nr,l,v,_,g);w&&e.push(w)}if(this.isLineLoop){let g=f.getX(p-1),m=f.getX(u),v=ro(this,t,Nr,l,g,m,p-1);v&&e.push(v)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=u,m=p-1;g<m;g+=c){let v=ro(this,t,Nr,l,g,g+1,g);v&&e.push(v)}if(this.isLineLoop){let g=ro(this,t,Nr,l,p-1,u,p-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ro(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Lo.fromBufferAttribute(o,i),No.fromBufferAttribute(o,r),e.distanceSqToSegment(Lo,No,nh,Mf)>n)return;nh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(nh);if(!(c<t.near||c>t.far))return{distance:c,point:Mf.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var bf=new B,Sf=new B,Yr=class extends Do{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)bf.fromBufferAttribute(e,i),Sf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+bf.distanceTo(Sf);t.setAttribute("lineDistance",new Zt(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Uo=class extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wf=new Dt,hh=new sr,ao=new Sn,oo=new B,Zr=class extends An{constructor(t=new fe,e=new Uo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(i),ao.radius+=r,t.ray.intersectsSphere(ao)===!1)return;wf.copy(i).invert(),hh.copy(t.ray).applyMatrix4(wf);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=d,g=u;p<g;p++){let m=c.getX(p);oo.fromBufferAttribute(h,m),Ef(oo,m,l,i,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let p=d,g=u;p<g;p++)oo.fromBufferAttribute(h,p),Ef(oo,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ef(s,t,e,n,i,r,a){let o=hh.distanceSqToPoint(s);if(o<e){let l=new B;hh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var $r=class extends bn{constructor(t=[],e=Li,n,i,r,a,o,l,c,f){super(t,e,n,i,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dn=class extends bn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends bn{constructor(t,e,n=ti,i,r,a,o=Oe,l=Oe,c,f=fi,h=1){if(f!==fi&&f!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,i,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Kr=class extends Pi{constructor(t,e=ti,n=Li,i,r,a=Oe,o=Oe,l,c=fi){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,n,i,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jr=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xn=class s extends fe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(h,2));function p(g,m,v,_,w,b,A,E,x,M,I){let y=b/x,S=A/M,T=b/2,R=A/2,L=E/2,D=x+1,O=M+1,F=0,q=0,W=new B;for(let $=0;$<O;$++){let st=$*S-R;for(let et=0;et<D;et++){let mt=et*y-T;W[g]=mt*_,W[m]=st*w,W[v]=L,c.push(W.x,W.y,W.z),W[g]=0,W[m]=0,W[v]=E>0?1:-1,f.push(W.x,W.y,W.z),h.push(et/x),h.push(1-$/M),F+=1}}for(let $=0;$<M;$++)for(let st=0;st<x;st++){let et=d+st+D*$,mt=d+st+D*($+1),K=d+(st+1)+D*($+1),lt=d+(st+1)+D*$;l.push(et,mt,lt),l.push(mt,K,lt),q+=6}o.addGroup(u,q,I),u+=q,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ms=class s extends fe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,f=new yt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let u=n+h/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[d]/t+1)/2,f.y=(a[d+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ln=class s extends fe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let f=[],h=[],d=[],u=[],p=0,g=[],m=n/2,v=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(f),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(u,2));function _(){let b=new B,A=new B,E=0,x=(e-t)/n;for(let M=0;M<=r;M++){let I=[],y=M/r,S=y*(e-t)+t;for(let T=0;T<=i;T++){let R=T/i,L=R*l+o,D=Math.sin(L),O=Math.cos(L);A.x=S*D,A.y=-y*n+m,A.z=S*O,h.push(A.x,A.y,A.z),b.set(D,x,O).normalize(),d.push(b.x,b.y,b.z),u.push(R,1-y),I.push(p++)}g.push(I)}for(let M=0;M<i;M++)for(let I=0;I<r;I++){let y=g[I][M],S=g[I+1][M],T=g[I+1][M+1],R=g[I][M+1];(t>0||I!==0)&&(f.push(y,S,R),E+=3),(e>0||I!==r-1)&&(f.push(S,T,R),E+=3)}c.addGroup(v,E,0),v+=E}function w(b){let A=p,E=new yt,x=new B,M=0,I=b===!0?t:e,y=b===!0?1:-1;for(let T=1;T<=i;T++)h.push(0,m*y,0),d.push(0,y,0),u.push(.5,.5),p++;let S=p;for(let T=0;T<=i;T++){let L=T/i*l+o,D=Math.cos(L),O=Math.sin(L);x.x=I*O,x.y=m*y,x.z=I*D,h.push(x.x,x.y,x.z),d.push(0,y,0),E.x=D*.5+.5,E.y=O*.5*y+.5,u.push(E.x,E.y),p++}for(let T=0;T<i;T++){let R=A+T,L=S+T;b===!0?f.push(L,L+1,R):f.push(L+1,L,R),M+=3}c.addGroup(v,M,b===!0?1:2),v+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ii=class s extends Ln{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fo=class s extends fe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),f(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let w=new B,b=new B,A=new B;for(let E=0;E<e.length;E+=3)u(e[E+0],w),u(e[E+1],b),u(e[E+2],A),l(w,b,A,_)}function l(_,w,b,A){let E=A+1,x=[];for(let M=0;M<=E;M++){x[M]=[];let I=_.clone().lerp(b,M/E),y=w.clone().lerp(b,M/E),S=E-M;for(let T=0;T<=S;T++)T===0&&M===E?x[M][T]=I:x[M][T]=I.clone().lerp(y,T/S)}for(let M=0;M<E;M++)for(let I=0;I<2*(E-M)-1;I++){let y=Math.floor(I/2);I%2===0?(d(x[M][y+1]),d(x[M+1][y]),d(x[M][y])):(d(x[M][y+1]),d(x[M+1][y+1]),d(x[M+1][y]))}}function c(_){let w=new B;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(_),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function f(){let _=new B;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let b=m(_)/2/Math.PI+.5,A=v(_)/Math.PI+.5;a.push(b,1-A)}p(),h()}function h(){for(let _=0;_<a.length;_+=6){let w=a[_+0],b=a[_+2],A=a[_+4],E=Math.max(w,b,A),x=Math.min(w,b,A);E>.9&&x<.1&&(w<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function u(_,w){let b=_*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function p(){let _=new B,w=new B,b=new B,A=new B,E=new yt,x=new yt,M=new yt;for(let I=0,y=0;I<r.length;I+=9,y+=6){_.set(r[I+0],r[I+1],r[I+2]),w.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),E.set(a[y+0],a[y+1]),x.set(a[y+2],a[y+3]),M.set(a[y+4],a[y+5]),A.copy(_).add(w).add(b).divideScalar(3);let S=m(A);g(E,y+0,_,S),g(x,y+2,w,S),g(M,y+4,b,S)}}function g(_,w,b,A){A<0&&_.x===1&&(a[w]=_.x-1),b.x===0&&b.z===0&&(a[w]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function v(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let f=n[i],d=n[i+1]-f,u=(a-f)/d;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new yt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,i=[],r=[],a=[],o=new B,l=new Dt;for(let u=0;u<=t;u++){let p=u/t;i[u]=this.getTangentAt(p,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,f=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ge(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(ge(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},rr=class extends Nn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*f-u*h+this.aX,c=d*h+u*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oo=class extends rr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wh(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let d=(a-r)/c-(o-r)/(c+f)+(o-a)/f,u=(o-a)/f-(l-a)/(f+h)+(l-o)/h;d*=f,u*=f,i(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Tf=new B,Af=new B,ih=new Wh,sh=new Wh,rh=new Wh,Bo=class extends Nn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new B){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=i[(o-1)%r]:(Af.subVectors(i[0],i[1]).add(i[0]),c=Af);let h=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?f=i[(o+2)%r]:(Tf.subVectors(i[r-1],i[r-2]).add(i[r-1]),f=Tf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(f),u);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),ih.initNonuniformCatmullRom(c.x,h.x,d.x,f.x,p,g,m),sh.initNonuniformCatmullRom(c.y,h.y,d.y,f.y,p,g,m),rh.initNonuniformCatmullRom(c.z,h.z,d.z,f.z,p,g,m)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(c.x,h.x,d.x,f.x,this.tension),sh.initCatmullRom(c.y,h.y,d.y,f.y,this.tension),rh.initCatmullRom(c.z,h.z,d.z,f.z,this.tension));return n.set(ih.calc(l),sh.calc(l),rh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new B().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rf(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function vm(s,t){let e=1-s;return e*e*t}function _m(s,t){return 2*(1-s)*s*t}function ym(s,t){return s*s*t}function Ur(s,t,e,n){return vm(s,t)+_m(s,e)+ym(s,n)}function Mm(s,t){let e=1-s;return e*e*e*t}function bm(s,t){let e=1-s;return 3*e*e*s*t}function Sm(s,t){return 3*(1-s)*s*s*t}function wm(s,t){return s*s*s*t}function Fr(s,t,e,n,i){return Mm(s,t)+bm(s,e)+Sm(s,n)+wm(s,i)}var jr=class extends Nn{constructor(t=new yt,e=new yt,n=new yt,i=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new yt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(t,i.x,r.x,a.x,o.x),Fr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zo=class extends Nn{constructor(t=new B,e=new B,n=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new B){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(t,i.x,r.x,a.x,o.x),Fr(t,i.y,r.y,a.y,o.y),Fr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qr=class extends Nn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends Nn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Nn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ur(t,i.x,r.x,a.x),Ur(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends Nn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ur(t,i.x,r.x,a.x),Ur(t,i.y,r.y,a.y),Ur(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],f=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(Rf(o,l.x,c.x,f.x,h.x),Rf(o,l.y,c.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new yt().fromArray(i))}return this}},uh=Object.freeze({__proto__:null,ArcCurve:Oo,CatmullRomCurve3:Bo,CubicBezierCurve:jr,CubicBezierCurve3:zo,EllipseCurve:rr,LineCurve:Qr,LineCurve3:ko,QuadraticBezierCurve:ta,QuadraticBezierCurve3:Ho,SplineCurve:ea}),Go=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new uh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},qi=class extends Go{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qr(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ta(this.currentPoint.clone(),new yt(t,e),new yt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new jr(this.currentPoint.clone(),new yt(t,e),new yt(n,i),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ea(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new rr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},pi=class extends qi{constructor(t){super(t),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new qi().fromJSON(i))}return this}};function Em(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=bd(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Pm(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let f=o,h=l;for(let d=e;d<i;d+=e){let u=s[d],p=s[d+1];u<o&&(o=u),p<l&&(l=p),u>f&&(f=u),p>h&&(h=p)}c=Math.max(f-o,h-l),c=c!==0?32767/c:0}return na(r,a,e,o,l,c,0),a}function bd(s,t,e,n,i){let r;if(i===Hm(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Cf(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Cf(a/n|0,s[a],s[a+1],r);return r&&ar(r,r.next)&&(sa(r),r=r.next),r}function bs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ar(e,e.next)||Fe(e.prev,e,e.next)===0)){if(sa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function na(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Um(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Am(s,n,i,r):Tm(s)){t.push(l.i,s.i,c.i),sa(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Rm(bs(s),t),na(s,t,e,n,i,r,2)):a===2&&Cm(s,t,e,n,i,r):na(bs(s),t,e,n,i,r,1);break}}}function Tm(s){let t=s.prev,e=s,n=s.next;if(Fe(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,f=Math.min(i,r,a),h=Math.min(o,l,c),d=Math.max(i,r,a),u=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=d&&p.y>=h&&p.y<=u&&Dr(i,o,r,l,a,c,p.x,p.y)&&Fe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Am(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Fe(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,f=i.y,h=r.y,d=a.y,u=Math.min(o,l,c),p=Math.min(f,h,d),g=Math.max(o,l,c),m=Math.max(f,h,d),v=fh(u,p,t,e,n),_=fh(g,m,t,e,n),w=s.prevZ,b=s.nextZ;for(;w&&w.z>=v&&b&&b.z<=_;){if(w.x>=u&&w.x<=g&&w.y>=p&&w.y<=m&&w!==i&&w!==a&&Dr(o,f,l,h,c,d,w.x,w.y)&&Fe(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=u&&b.x<=g&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&Dr(o,f,l,h,c,d,b.x,b.y)&&Fe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=v;){if(w.x>=u&&w.x<=g&&w.y>=p&&w.y<=m&&w!==i&&w!==a&&Dr(o,f,l,h,c,d,w.x,w.y)&&Fe(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=_;){if(b.x>=u&&b.x<=g&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&Dr(o,f,l,h,c,d,b.x,b.y)&&Fe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Rm(s,t){let e=s;do{let n=e.prev,i=e.next.next;!ar(n,i)&&wd(n,e,e.next,i)&&ia(n,i)&&ia(i,n)&&(t.push(n.i,e.i,i.i),sa(e),sa(e.next),e=s=i),e=e.next}while(e!==s);return bs(e)}function Cm(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bm(a,o)){let l=Ed(a,o);a=bs(a,a.next),l=bs(l,l.next),na(a,t,e,n,i,r,0),na(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Pm(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=bd(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Om(c))}i.sort(Im);for(let r=0;r<i.length;r++)e=Lm(i[r],e);return e}function Im(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Lm(s,t){let e=Nm(s,t);if(!e)return t;let n=Ed(e,s);return bs(n,n.next),bs(e,e.next)}function Nm(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(ar(s,e))return e;do{if(ar(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Sd(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);ia(e,s)&&(h<f||h===f&&(e.x>a.x||e.x===a.x&&Dm(a,e)))&&(a=e,f=h)}e=e.next}while(e!==o);return a}function Dm(s,t){return Fe(s.prev,s,t.prev)<0&&Fe(t.next,s,s.next)<0}function Um(s,t,e,n){let i=s;do i.z===0&&(i.z=fh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Fm(i)}function Fm(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function fh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Om(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Sd(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Dr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Sd(s,t,e,n,i,r,a,o)}function Bm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!zm(s,t)&&(ia(s,t)&&ia(t,s)&&km(s,t)&&(Fe(s.prev,s,t.prev)||Fe(s,t.prev,t))||ar(s,t)&&Fe(s.prev,s,s.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ar(s,t){return s.x===t.x&&s.y===t.y}function wd(s,t,e,n){let i=co(Fe(s,t,e)),r=co(Fe(s,t,n)),a=co(Fe(e,n,s)),o=co(Fe(e,n,t));return!!(i!==r&&a!==o||i===0&&lo(s,e,t)||r===0&&lo(s,n,t)||a===0&&lo(e,s,n)||o===0&&lo(e,t,n))}function lo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function co(s){return s>0?1:s<0?-1:0}function zm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&wd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ia(s,t){return Fe(s.prev,s,s.next)<0?Fe(s,t,s.next)>=0&&Fe(s,s.prev,t)>=0:Fe(s,t,s.prev)<0||Fe(s,s.next,t)<0}function km(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ed(s,t){let e=dh(s.i,s.x,s.y),n=dh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cf(s,t,e,n){let i=dh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function sa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function dh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hm(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var ph=class{static triangulate(t,e,n=2){return Em(t,e,n)}},Mn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Pf(t),If(n,t);let a=t.length;e.forEach(Pf);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,If(n,e[l]);let o=ph.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Pf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function If(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var or=class s extends fe{constructor(t=new pi([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Zt(i,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Gm,w,b=!1,A,E,x,M;if(v){w=v.getSpacedPoints(f),b=!0,d=!1;let it=v.isCatmullRomCurve3?v.closed:!1;A=v.computeFrenetFrames(f,it),E=new B,x=new B,M=new B}d||(m=0,u=0,p=0,g=0);let I=o.extractPoints(c),y=I.shape,S=I.holes;!Mn.isClockWise(y)&&(y=y.reverse());for(let it=0,gt=S.length;it<gt;it++){let ct=S[it];Mn.isClockWise(ct)&&(S[it]=ct.reverse())}function R(it){let ct=10000000000000001e-36,At=it[0];for(let vt=1;vt<=it.length;vt++){let Xt=vt%it.length,Nt=it[Xt],ie=Nt.x-At.x,re=Nt.y-At.y,ce=ie*ie+re*re,H=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(At.x),Math.abs(At.y)),Ie=ct*H*H;if(ce<=Ie){it.splice(Xt,1),vt--;continue}At=Nt}}R(y),S.forEach(R);let L=S.length,D=y;for(let it=0;it<L;it++){let gt=S[it];y=y.concat(gt)}function O(it,gt,ct){return gt||jt("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(gt,ct)}let F=y.length;function q(it,gt,ct){let At,vt,Xt,Nt=it.x-gt.x,ie=it.y-gt.y,re=ct.x-it.x,ce=ct.y-it.y,H=Nt*Nt+ie*ie,Ie=Nt*ce-ie*re;if(Math.abs(Ie)>Number.EPSILON){let oe=Math.sqrt(H),be=Math.sqrt(re*re+ce*ce),Mt=gt.x-ie/oe,kt=gt.y+Nt/oe,Ot=ct.x-ce/be,Wt=ct.y+re/be,N=((Ot-Mt)*ce-(Wt-kt)*re)/(Nt*ce-ie*re);At=Mt+Nt*N-it.x,vt=kt+ie*N-it.y;let C=At*At+vt*vt;if(C<=2)return new yt(At,vt);Xt=Math.sqrt(C/2)}else{let oe=!1;Nt>Number.EPSILON?re>Number.EPSILON&&(oe=!0):Nt<-Number.EPSILON?re<-Number.EPSILON&&(oe=!0):Math.sign(ie)===Math.sign(ce)&&(oe=!0),oe?(At=-ie,vt=Nt,Xt=Math.sqrt(H)):(At=Nt,vt=ie,Xt=Math.sqrt(H/2))}return new yt(At/Xt,vt/Xt)}let W=[];for(let it=0,gt=D.length,ct=gt-1,At=it+1;it<gt;it++,ct++,At++)ct===gt&&(ct=0),At===gt&&(At=0),W[it]=q(D[it],D[ct],D[At]);let $=[],st,et=W.concat();for(let it=0,gt=L;it<gt;it++){let ct=S[it];st=[];for(let At=0,vt=ct.length,Xt=vt-1,Nt=At+1;At<vt;At++,Xt++,Nt++)Xt===vt&&(Xt=0),Nt===vt&&(Nt=0),st[At]=q(ct[At],ct[Xt],ct[Nt]);$.push(st),et=et.concat(st)}let mt;if(m===0)mt=Mn.triangulateShape(D,S);else{let it=[],gt=[];for(let ct=0;ct<m;ct++){let At=ct/m,vt=u*Math.cos(At*Math.PI/2),Xt=p*Math.sin(At*Math.PI/2)+g;for(let Nt=0,ie=D.length;Nt<ie;Nt++){let re=O(D[Nt],W[Nt],Xt);Ft(re.x,re.y,-vt),At===0&&it.push(re)}for(let Nt=0,ie=L;Nt<ie;Nt++){let re=S[Nt];st=$[Nt];let ce=[];for(let H=0,Ie=re.length;H<Ie;H++){let oe=O(re[H],st[H],Xt);Ft(oe.x,oe.y,-vt),At===0&&ce.push(oe)}At===0&&gt.push(ce)}}mt=Mn.triangulateShape(it,gt)}let K=mt.length,lt=p+g;for(let it=0;it<F;it++){let gt=d?O(y[it],et[it],lt):y[it];b?(x.copy(A.normals[0]).multiplyScalar(gt.x),E.copy(A.binormals[0]).multiplyScalar(gt.y),M.copy(w[0]).add(x).add(E),Ft(M.x,M.y,M.z)):Ft(gt.x,gt.y,0)}for(let it=1;it<=f;it++)for(let gt=0;gt<F;gt++){let ct=d?O(y[gt],et[gt],lt):y[gt];b?(x.copy(A.normals[it]).multiplyScalar(ct.x),E.copy(A.binormals[it]).multiplyScalar(ct.y),M.copy(w[it]).add(x).add(E),Ft(M.x,M.y,M.z)):Ft(ct.x,ct.y,h/f*it)}for(let it=m-1;it>=0;it--){let gt=it/m,ct=u*Math.cos(gt*Math.PI/2),At=p*Math.sin(gt*Math.PI/2)+g;for(let vt=0,Xt=D.length;vt<Xt;vt++){let Nt=O(D[vt],W[vt],At);Ft(Nt.x,Nt.y,h+ct)}for(let vt=0,Xt=S.length;vt<Xt;vt++){let Nt=S[vt];st=$[vt];for(let ie=0,re=Nt.length;ie<re;ie++){let ce=O(Nt[ie],st[ie],At);b?Ft(ce.x,ce.y+w[f-1].y,w[f-1].x+ct):Ft(ce.x,ce.y,h+ct)}}}ft(),St();function ft(){let it=i.length/3;if(d){let gt=0,ct=F*gt;for(let At=0;At<K;At++){let vt=mt[At];Jt(vt[2]+ct,vt[1]+ct,vt[0]+ct)}gt=f+m*2,ct=F*gt;for(let At=0;At<K;At++){let vt=mt[At];Jt(vt[0]+ct,vt[1]+ct,vt[2]+ct)}}else{for(let gt=0;gt<K;gt++){let ct=mt[gt];Jt(ct[2],ct[1],ct[0])}for(let gt=0;gt<K;gt++){let ct=mt[gt];Jt(ct[0]+F*f,ct[1]+F*f,ct[2]+F*f)}}n.addGroup(it,i.length/3-it,0)}function St(){let it=i.length/3,gt=0;dt(D,gt),gt+=D.length;for(let ct=0,At=S.length;ct<At;ct++){let vt=S[ct];dt(vt,gt),gt+=vt.length}n.addGroup(it,i.length/3-it,1)}function dt(it,gt){let ct=it.length;for(;--ct>=0;){let At=ct,vt=ct-1;vt<0&&(vt=it.length-1);for(let Xt=0,Nt=f+m*2;Xt<Nt;Xt++){let ie=F*Xt,re=F*(Xt+1),ce=gt+At+ie,H=gt+vt+ie,Ie=gt+vt+re,oe=gt+At+re;xt(ce,H,Ie,oe)}}}function Ft(it,gt,ct){l.push(it),l.push(gt),l.push(ct)}function Jt(it,gt,ct){Et(it),Et(gt),Et(ct);let At=i.length/3,vt=_.generateTopUV(n,i,At-3,At-2,At-1);Ut(vt[0]),Ut(vt[1]),Ut(vt[2])}function xt(it,gt,ct,At){Et(it),Et(gt),Et(At),Et(gt),Et(ct),Et(At);let vt=i.length/3,Xt=_.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);Ut(Xt[0]),Ut(Xt[1]),Ut(Xt[3]),Ut(Xt[1]),Ut(Xt[2]),Ut(Xt[3])}function Et(it){i.push(l[it*3+0]),i.push(l[it*3+1]),i.push(l[it*3+2])}function Ut(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Vm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new uh[i.type]().fromJSON(i)),new s(n,t.options)}},Gm={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],f=t[i*3+1];return[new yt(r,a),new yt(o,l),new yt(c,f)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],h=t[n*3+2],d=t[i*3],u=t[i*3+1],p=t[i*3+2],g=t[r*3],m=t[r*3+1],v=t[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new yt(a,1-l),new yt(c,1-h),new yt(d,1-p),new yt(g,1-v)]:[new yt(o,1-l),new yt(f,1-h),new yt(u,1-p),new yt(m,1-v)]}};function Vm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ss=class s extends Fo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Be=class s extends fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,f=l+1,h=t/o,d=e/l,u=[],p=[],g=[],m=[];for(let v=0;v<f;v++){let _=v*d-a;for(let w=0;w<c;w++){let b=w*h-r;p.push(b,-_,0),g.push(0,0,1),m.push(w/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let _=0;_<o;_++){let w=_+c*v,b=_+c*(v+1),A=_+1+c*(v+1),E=_+1+c*v;u.push(w,b,E),u.push(b,A,E)}this.setIndex(u),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ra=class s extends fe{constructor(t=new pi([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Zt(i,3)),this.setAttribute("normal",new Zt(r,3)),this.setAttribute("uv",new Zt(a,2));function c(f){let h=i.length/3,d=f.extractPoints(e),u=d.shape,p=d.holes;Mn.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,v=p.length;m<v;m++){let _=p[m];Mn.isClockWise(_)===!0&&(p[m]=_.reverse())}let g=Mn.triangulateShape(u,p);for(let m=0,v=p.length;m<v;m++){let _=p[m];u=u.concat(_)}for(let m=0,v=u.length;m<v;m++){let _=u[m];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,v=g.length;m<v;m++){let _=g[m],w=_[0]+h,b=_[1]+h,A=_[2]+h;n.push(w,b,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Wm(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function Wm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var aa=class s extends fe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new B,d=new B,u=[],p=[],g=[],m=[];for(let v=0;v<=n;v++){let _=[],w=v/n,b=a+w*o,A=t*Math.cos(b),E=Math.sqrt(t*t-A*A),x=0;v===0&&a===0?x=.5/e:v===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let I=M/e,y=i+I*r;h.x=-E*Math.cos(y),h.y=A,h.z=E*Math.sin(y),p.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),m.push(I+x,1-w),_.push(c++)}f.push(_)}for(let v=0;v<n;v++)for(let _=0;_<e;_++){let w=f[v][_+1],b=f[v][_],A=f[v+1][_],E=f[v+1][_+1];(v!==0||a>0)&&u.push(w,b,E),(v!==n-1||l<Math.PI)&&u.push(b,A,E)}this.setIndex(u),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var oa=class s extends fe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],f=[],h=[],d=new B,u=new B,p=new B;for(let g=0;g<=n;g++){let m=a+g/n*o;for(let v=0;v<=i;v++){let _=v/i*r;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(u,d).normalize(),f.push(p.x,p.y,p.z),h.push(v/i),h.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){let v=(i+1)*g+m-1,_=(i+1)*(g-1)+m-1,w=(i+1)*(g-1)+m,b=(i+1)*g+m;l.push(v,_,b),l.push(_,w,b)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function As(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Lf(i))i.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Lf(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function pn(s){let t={};for(let e=0;e<s.length;e++){let n=As(s[e]);for(let i in n)t[i]=n[i]}return t}function Lf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Xm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Xh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Td={clone:As,merge:pn},qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qm,this.fragmentShader=Ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(i.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Dt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vo=class extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Wo=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xo=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ho(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Yi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qo=class extends Yi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case lh:r=t,o=2*e-n;break;case ch:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lh:a=t,l=2*n-e;break;case ch:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),g=p*p,m=g*p,v=-d*m+2*d*g-d*p,_=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*p+1,w=(-1-u)*m+(1.5+u)*g+.5*p,b=u*m-u*g;for(let A=0;A!==o;++A)r[A]=v*a[f+A]+_*a[c+A]+w*a[l+A]+b*a[h+A];return r}},Yo=class extends Yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(i-e),h=1-f;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*f;return r}},Zo=class extends Yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},$o=class extends Yi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let p=(n-e)/(i-e),g=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*p;return r}let d=o*2,u=t-1;for(let p=0;p!==o;++p){let g=a[c+p],m=a[l+p],v=u*d+p*2,_=h[v],w=h[v+1],b=t*d+p*2,A=f[b],E=f[b+1],x=$m(n,e,_,A,i);r[p]=Ad(x,g,w,E,m)}return r}};function Ad(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Zm(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function $m(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Ad(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Zm(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Dn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ho(t.settings)&&(n.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $o(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case Eo:e=this.InterpolantFactoryMethodLinear;break;case mo:e=this.InterpolantFactoryMethodSmooth;break;case ah:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return Eo;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ho(this.settings)&&(Nf(this.settings.inTangents,t),Nf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ho(this.settings)&&(Df(this.settings.inTangents,t),Df(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Kp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===mo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(i)l=!0;else{let h=o*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let g=e[h+p];if(g!==e[d+p]||g!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[h+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ho(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Nf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Df(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Eo;var Zi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Or;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends Dn{constructor(t,e,n,i){super(t,e,n,i)}};Ko.prototype.ValueTypeName="color";var Jo=class extends Dn{constructor(t,e,n,i){super(t,e,n,i)}};Jo.prototype.ValueTypeName="number";var jo=class extends Yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let f=c+o;c!==f;c+=4)fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},la=class extends Dn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Dn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Or;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Dn{constructor(t,e,n,i){super(t,e,n,i)}};Qo.prototype.ValueTypeName="vector";var tl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&i.onStart!==void 0&&i.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,i.onProgress!==void 0&&i.onProgress(f,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=c.length;h<d;h+=2){let u=c[h],p=c[h+1];if(u.global&&(u.lastIndex=0),u.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rd=new tl,el=class{constructor(t){this.manager=t!==void 0?t:Rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};el.DEFAULT_MATERIAL_NAME="__DEFAULT";var uo=new B,fo=new fn,ci=new B,ca=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uo,fo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(uo,fo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,ci.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Wi=new B,Uf=new yt,Ff=new yt,We=class extends ca{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(Nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Uf,Ff),e.subVectors(Ff,Uf)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var lr=class extends ca{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ks=-90,Js=1,cr=class extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new We(Ks,Js,t,e);i.layers=this.layers,this.add(i);let r=new We(Ks,Js,t,e);r.layers=this.layers,this.add(r);let a=new We(Ks,Js,t,e);a.layers=this.layers,this.add(a);let o=new We(Ks,Js,t,e);o.layers=this.layers,this.add(o);let l=new We(Ks,Js,t,e);l.layers=this.layers,this.add(l);let c=new We(Ks,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},nl=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var qh="\\[\\]\\.:\\/",Km=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",Jm="[^"+qh.replace("\\.","")+"]",jm=/((?:WC+[\/:])*)/.source.replace("WC",Yh),Qm=/(WCOD+)?/.source.replace("WCOD",Jm),t0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),e0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),n0=new RegExp("^"+jm+Qm+t0+e0+"$"),i0=["material","materials","bones","map"],po=["__proto__","constructor","prototype"],mh=class{constructor(t,e,n){let i=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Km,"")}static parseTrackName(t){let e=n0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);i0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(po.includes(n)||po.includes(e.objectIndex)||po.includes(i)||po.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=mh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k1=new Float32Array(1);var Qh=class Qh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Qh.prototype.isMatrix2=!0;var gh=Qh;function Zh(s,t,e,n){let i=s0(n);switch(e){case Fh:return s*t;case ll:return s*t/i.components*i.byteLength;case cl:return s*t/i.components*i.byteLength;case ji:return s*t*2/i.components*i.byteLength;case hl:return s*t*2/i.components*i.byteLength;case Oh:return s*t*3/i.components*i.byteLength;case ni:return s*t*4/i.components*i.byteLength;case ul:return s*t*4/i.components*i.byteLength;case da:case pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dl:case ml:return Math.max(s,16)*Math.max(t,8)/4;case fl:case pl:return Math.max(s,8)*Math.max(t,8)/2;case gl:case xl:case _l:case yl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case vl:case xa:case Ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case wl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case El:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Al:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Il:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Fl:case Ol:case Bl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case zl:case kl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case va:case Hl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s0(s){switch(s){case Un:case Lh:return{byteLength:1,components:1};case dr:case Nh:case ei:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case ti:case rl:case Fn:return{byteLength:4,components:1};case Dh:case Uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Kd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function a0(s){let t=new WeakMap;function e(l,c){let f=l.array,h=l.usage,d=f.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,f,h),l.onUploadCallback();let p;if(f instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=s.HALF_FLOAT;else if(f instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=s.SHORT;else if(f instanceof Uint32Array)p=s.UNSIGNED_INT;else if(f instanceof Int32Array)p=s.INT;else if(f instanceof Int8Array)p=s.BYTE;else if(f instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,f){let h=c.array,d=c.updateRanges;if(s.bindBuffer(f,l),d.length===0)s.bufferSubData(f,0,h);else{d.sort(i);let u=0;for(let p=1;p<d.length;p++){let g=d[u],m=d[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++u,d[u]=m)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let m=d[p];s.bufferSubData(f,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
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
#endif`,c0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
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
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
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
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,M0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,I0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,j0=`#ifdef USE_ANISOTROPY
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
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ig=`PhysicalMaterial material;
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
#endif`,sg=`uniform sampler2D dfgLUT;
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
}`,rg=`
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gg=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xg=`float getShadowMask() {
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
}`,qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,Zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform float backgroundBlurriness;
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`#include <common>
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
}`,dx=`#if DEPTH_PACKING == 3200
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
}`,px=`#define DISTANCE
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
}`,mx=`#define DISTANCE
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`uniform float scale;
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
}`,_x=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,Mx=`uniform vec3 diffuse;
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
}`,bx=`#define LAMBERT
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
}`,Sx=`#define LAMBERT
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
}`,wx=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
}`,Tx=`#define NORMAL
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
}`,Ax=`#define NORMAL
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define PHONG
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
}`,Px=`#define STANDARD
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
}`,Ix=`#define STANDARD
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
}`,Lx=`#define TOON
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
}`,Nx=`#define TOON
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
}`,Dx=`uniform float size;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Ox=`uniform vec3 color;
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
}`,Bx=`uniform float rotation;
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
}`,zx=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:o0,alphahash_pars_fragment:l0,alphamap_fragment:c0,alphamap_pars_fragment:h0,alphatest_fragment:u0,alphatest_pars_fragment:f0,aomap_fragment:d0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:x0,beginnormal_vertex:v0,bsdfs:_0,iridescence_fragment:y0,bumpmap_pars_fragment:M0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:E0,color_fragment:T0,color_pars_fragment:A0,color_pars_vertex:R0,color_vertex:C0,common:P0,defaultnormal_vertex:I0,displacementmap_pars_vertex:L0,displacementmap_vertex:N0,emissivemap_fragment:D0,emissivemap_pars_fragment:U0,colorspace_fragment:F0,colorspace_pars_fragment:O0,envmap_fragment:B0,envmap_common_pars_fragment:z0,envmap_pars_fragment:k0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:j0,envmap_vertex:G0,fog_vertex:V0,fog_pars_vertex:W0,fog_fragment:X0,fog_pars_fragment:q0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:Z0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:K0,lights_pars_begin:J0,lights_toon_fragment:Q0,lights_toon_pars_fragment:tg,lights_phong_fragment:eg,lights_phong_pars_fragment:ng,lights_physical_fragment:ig,lights_physical_pars_fragment:sg,lights_fragment_begin:rg,lights_fragment_maps:ag,lights_fragment_end:og,lightprobes_pars_fragment:lg,logdepthbuf_fragment:cg,logdepthbuf_pars_fragment:hg,logdepthbuf_pars_vertex:ug,logdepthbuf_vertex:fg,map_fragment:dg,map_pars_fragment:pg,map_particle_fragment:mg,map_particle_pars_fragment:gg,metalnessmap_fragment:xg,metalnessmap_pars_fragment:vg,morphinstance_vertex:_g,morphcolor_vertex:yg,morphnormal_vertex:Mg,morphtarget_pars_vertex:bg,morphtarget_vertex:Sg,normal_fragment_begin:wg,normal_fragment_maps:Eg,normal_pars_fragment:Tg,normal_pars_vertex:Ag,normal_vertex:Rg,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Lg,iridescence_pars_fragment:Ng,opaque_fragment:Dg,packing:Ug,premultiplied_alpha_fragment:Fg,project_vertex:Og,dithering_fragment:Bg,dithering_pars_fragment:zg,roughnessmap_fragment:kg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Wg,shadowmask_pars_fragment:Xg,skinbase_vertex:qg,skinning_pars_vertex:Yg,skinning_vertex:Zg,skinnormal_vertex:$g,specularmap_fragment:Kg,specularmap_pars_fragment:Jg,tonemapping_fragment:jg,tonemapping_pars_fragment:Qg,transmission_fragment:tx,transmission_pars_fragment:ex,uv_pars_fragment:nx,uv_pars_vertex:ix,uv_vertex:sx,worldpos_vertex:rx,background_vert:ax,background_frag:ox,backgroundCube_vert:lx,backgroundCube_frag:cx,cube_vert:hx,cube_frag:ux,depth_vert:fx,depth_frag:dx,distance_vert:px,distance_frag:mx,equirect_vert:gx,equirect_frag:xx,linedashed_vert:vx,linedashed_frag:_x,meshbasic_vert:yx,meshbasic_frag:Mx,meshlambert_vert:bx,meshlambert_frag:Sx,meshmatcap_vert:wx,meshmatcap_frag:Ex,meshnormal_vert:Tx,meshnormal_frag:Ax,meshphong_vert:Rx,meshphong_frag:Cx,meshphysical_vert:Px,meshphysical_frag:Ix,meshtoon_vert:Lx,meshtoon_frag:Nx,points_vert:Dx,points_frag:Ux,shadow_vert:Fx,shadow_frag:Ox,sprite_vert:Bx,sprite_frag:zx},Sa=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new $r(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xn(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ws});r.uniforms.tEquirect.value=e;let a=new Qt(i,r),o=e.minFilter;return e.minFilter===Ni&&(e.minFilter=Ye),new cr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},ql=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new cr(1,10,null),this._boxMesh=new Qt(new Xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Li||t.mapping===Ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yl(s,t,e){return new Sa(s,{minFilter:Ni,generateMipmaps:t,type:ei,colorSpace:xs,depthBuffer:e})}function mr(s,t,e){return new rn({name:s,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:an,blending:ws,depthTest:!1,depthWrite:!1})}function Cd(s){return mr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pd(s){return mr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var kx=256,Id=256,Hx=512,nu=class{constructor(t){this._cubeMapGenerator=new ql(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Gl(6/r),16),kx),o=Math.min(2*a,Id),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Yl(a,!1,!1),n.texture.minFilter=Ye);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gx());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Li||t.mapping===Ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Gl(i),Id),Hx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gx(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},vi={basic:{uniforms:pn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:pn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:pn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:pn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:pn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:pn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:pn([It.points,It.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:pn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:pn([It.common,It.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:pn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:pn([It.sprite,It.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:pn([It.common,It.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:pn([It.lights,It.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};vi.physical={uniforms:pn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Wl={r:0,b:0,g:0},Vx=new Dt,Jd=new ne;Jd.set(-1,0,0,0,1,0,0,0,1);function Wx(s,t,e,n,i,r){let a=new Yt(0),o=i===!0?0:1,l,c,f=null,h=0,d=null,u=new WeakMap,p=null;function g(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let x=E.mapping;(x===Li||x===Ji||x===ua||x===fa)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(A):E=t.get(E)}return E}function m(A){let E=A.background,x=u.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(A,x));let M=A.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==M){let I=E.image;if(!(I&&(E.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new nu(s)),x.renderTarget=p.fromTexture(E,M,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function v(A){let E=!1,x=g(A);x===null?w(a,o):x&&x.isColor&&(w(x,1),E=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(A,E){let x=g(E);x&&x.isCubeTexture?(c===void 0&&(c=new Qt(new Xn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:As(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,I,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jd),c.material.toneMapped=me.getTransfer(x.colorSpace)!==we,(f!==x||h!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,f=x,h=x.version,d=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Qt(new Be(2,2),new rn({name:"BackgroundMaterial",uniforms:As(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=me.getTransfer(x.colorSpace)!==we,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||h!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,f=x,h=x.version,d=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,E){A.getRGB(Wl,Xh(s)),e.buffers.color.setClear(Wl.r,Wl.g,Wl.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),o=E,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:v,addToRenderList:_,dispose:b}}function Xx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(S,T,R,L,D){let O=!1,F=h(S,L,R,T);r!==F&&(r=F,c(r.object)),O=u(S,L,R,D),O&&p(S,L,R,D),D!==null&&t.update(D,s.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,b(S,T,R,L),D!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function f(S){return s.deleteVertexArray(S)}function h(S,T,R,L){let D=L.wireframe===!0,O=n[T.id];O===void 0&&(O={},n[T.id]=O);let F=S.isInstancedMesh===!0?S.id:0,q=O[F];q===void 0&&(q={},O[F]=q);let W=q[R.id];W===void 0&&(W={},q[R.id]=W);let $=W[D];return $===void 0&&($=d(l()),W[D]=$),$}function d(S){let T=[],R=[],L=[];for(let D=0;D<e;D++)T[D]=0,R[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:L,object:S,attributes:{},index:null}}function u(S,T,R,L){let D=r.attributes,O=T.attributes,F=0,q=R.getAttributes();for(let W in q)if(q[W].location>=0){let st=D[W],et=O[W];if(et===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(et=S.instanceColor)),st===void 0||st.attribute!==et||et&&st.data!==et.data)return!0;F++}return r.attributesNum!==F||r.index!==L}function p(S,T,R,L){let D={},O=T.attributes,F=0,q=R.getAttributes();for(let W in q)if(q[W].location>=0){let st=O[W];st===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(st=S.instanceColor));let et={};et.attribute=st,st&&st.data&&(et.data=st.data),D[W]=et,F++}r.attributes=D,r.attributesNum=F,r.index=L}function g(){let S=r.newAttributes;for(let T=0,R=S.length;T<R;T++)S[T]=0}function m(S){v(S,0)}function v(S,T){let R=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;R[S]=1,L[S]===0&&(s.enableVertexAttribArray(S),L[S]=1),D[S]!==T&&(s.vertexAttribDivisor(S,T),D[S]=T)}function _(){let S=r.newAttributes,T=r.enabledAttributes;for(let R=0,L=T.length;R<L;R++)T[R]!==S[R]&&(s.disableVertexAttribArray(R),T[R]=0)}function w(S,T,R,L,D,O,F){F===!0?s.vertexAttribIPointer(S,T,R,D,O):s.vertexAttribPointer(S,T,R,L,D,O)}function b(S,T,R,L){g();let D=L.attributes,O=R.getAttributes(),F=T.defaultAttributeValues;for(let q in O){let W=O[q];if(W.location>=0){let $=D[q];if($===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),$!==void 0){let st=$.normalized,et=$.itemSize,mt=t.get($);if(mt===void 0)continue;let K=mt.buffer,lt=mt.type,ft=mt.bytesPerElement,St=lt===s.INT||lt===s.UNSIGNED_INT||$.gpuType===rl;if($.isInterleavedBufferAttribute){let dt=$.data,Ft=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Jt=$.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)v(W.location+xt,dt.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let xt=0;xt<W.locationSize;xt++)m(W.location+xt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let xt=0;xt<W.locationSize;xt++)w(W.location+xt,et/W.locationSize,lt,st,Ft*ft,(Jt+et/W.locationSize*xt)*ft,St)}else{if($.isInstancedBufferAttribute){for(let dt=0;dt<W.locationSize;dt++)v(W.location+dt,$.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let dt=0;dt<W.locationSize;dt++)m(W.location+dt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let dt=0;dt<W.locationSize;dt++)w(W.location+dt,et/W.locationSize,lt,st,et*ft,et/W.locationSize*dt*ft,St)}}else if(F!==void 0){let st=F[q];if(st!==void 0)switch(st.length){case 2:s.vertexAttrib2fv(W.location,st);break;case 3:s.vertexAttrib3fv(W.location,st);break;case 4:s.vertexAttrib4fv(W.location,st);break;default:s.vertexAttrib1fv(W.location,st)}}}}_()}function A(){I();for(let S in n){let T=n[S];for(let R in T){let L=T[R];for(let D in L){let O=L[D];for(let F in O)f(O[F].object),delete O[F];delete L[D]}}delete n[S]}}function E(S){if(n[S.id]===void 0)return;let T=n[S.id];for(let R in T){let L=T[R];for(let D in L){let O=L[D];for(let F in O)f(O[F].object),delete O[F];delete L[D]}}delete n[S.id]}function x(S){for(let T in n){let R=n[T];for(let L in R){let D=R[L];if(D[S.id]===void 0)continue;let O=D[S.id];for(let F in O)f(O[F].object),delete O[F];delete D[S.id]}}}function M(S){for(let T in n){let R=n[T],L=S.isInstancedMesh===!0?S.id:0,D=R[L];if(D!==void 0){for(let O in D){let F=D[O];for(let q in F)f(F[q].object),delete F[q];delete D[O]}delete R[L],Object.keys(R).length===0&&delete n[T]}}}function I(){y(),a=!0,r!==i&&(r=i,c(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function qx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(s.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let u=0;u<f;u++)d+=c[u];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==ni&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Un&&x!==Fn&&!M&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Kt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,maxSamples:A,samples:E}}function Zx(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Qn,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||i;return i=d,n=h.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=f(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,v=s.get(h);if(!i||p===null||p.length===0||r&&!m)r?f(null):c();else{let _=r?0:n,w=_*4,b=v.clippingState||null;l.value=b,b=f(p,d,w,u);for(let A=0;A!==w;++A)b[A]=e[A];v.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,d,u,p){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let v=u+g*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<v)&&(m=new Float32Array(v));for(let w=0,b=u;w!==g;++w,b+=4)a.copy(h[w]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}var Ld=256,$x=3,Kx=20,jd=256,Qd=16,Jx=3,jx=new B,Qx=new Yt,Zl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ql(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=jx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(Qx));let m=new cr(n,i,f);return m.position.copy(o),m.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=g,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ld,Gl(t))}_fromTexture(t,e){t.mapping===Li||t.mapping===Ji?this._setSize(t.image.length===0?Ld:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yl(t,!1,!1),n=Math.log2(t)-$x;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tv(),this._integrationMaterial=ev());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Jx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(jd*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=nv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function tv(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jd}u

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
	`)}function ev(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qd}},`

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
	`)}function nv(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kx}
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
	`)}function iv(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===ua||u===fa)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let g=new Sa(p.height);return g.fromEquirectangularTexture(s,d),t.set(d,g),d.addEventListener("dispose",c),o(g.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===ua||u===fa,g=u===Li||u===Ji;if(p||g){let m=e.get(d),v=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return n===null&&(n=new Zl(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||g&&_&&l(_)?(n===null&&(n=new Zl(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function o(d,u){return u===ua?d.mapping=Li:u===fa&&(d.mapping=Ji),d}function l(d){let u=0,p=6;for(let g=0;g<p;g++)d[g]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function f(d){let u=d.target;u.removeEventListener("dispose",f);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function sv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ui("WebGLRenderer: "+n+" extension not supported."),i}}}function rv(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let g=r.get(p);g&&(t.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",o),i[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function f(p){let g=p.attributes;for(let m in g)t.update(g[m],s.ARRAY_BUFFER)}function h(p){let g=p.index,m=p.attributes.position,v=0;if(m===void 0)return;let _=g!==null?g.count:m.count-1,w=m.count>=65535?qr:Xr,b=new w(Math.ceil(_/3)*6,1),A=b.array;if(g!==null){let x=g.array;v=g.version;for(let M=0,I=0;M<_;M+=3){let y=x[M+0],S=x[M+1],T=x[M+2];A[I++]=y,A[I++]=S,A[I++]=S,A[I++]=T,A[I++]=T,A[I++]=y}}else{v=m.version;for(let x=0,M=0;x<_;x+=3){let I=x+0,y=x+1,S=x+2;A[M++]=I,A[M++]=y,A[M++]=y,A[M++]=S,A[M++]=S,A[M++]=I}}b.version=v;let E=r.get(p);E&&t.remove(E),r.set(p,b)}function d(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&h(p)}else h(p);return r.get(p)}function u(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:f,getWireframeAttribute:d,dispose:u}}function av(s,t,e){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){s.drawElements(n,d,r,h*a),e.update(d,n,1)}function c(h,d,u){u!==0&&(s.drawElementsInstanced(n,d,r,h*a,u),e.update(d,n,u))}function f(h,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,u);let g=0;for(let m=0;m<u;m++)g+=d[m];e.update(g,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function ov(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function lv(s,t,e){let n=new WeakMap,i=new Ae;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,d=n.get(o);if(d===void 0||d.count!==h){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;u===!0&&(w=1),p===!0&&(w=2),g===!0&&(w=3);let b=o.attributes.position.count*w,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*A*4*h),x=new Gr(E,b,A,h);x.type=Fn,x.needsUpdate=!0;let M=w*4;for(let y=0;y<h;y++){let S=m[y],T=v[y],R=_[y],L=b*A*4*y;for(let D=0;D<S.count;D++){let O=D*M;u===!0&&(i.fromBufferAttribute(S,D),E[L+O+0]=i.x,E[L+O+1]=i.y,E[L+O+2]=i.z,E[L+O+3]=0),p===!0&&(i.fromBufferAttribute(T,D),E[L+O+4]=i.x,E[L+O+5]=i.y,E[L+O+6]=i.z,E[L+O+7]=0),g===!0&&(i.fromBufferAttribute(R,D),E[L+O+8]=i.x,E[L+O+9]=i.y,E[L+O+10]=i.z,E[L+O+11]=R.itemSize===4?i.w:1)}}d={count:h,texture:x,size:new yt(b,A)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function cv(s,t,e,n,i){let r=new WeakMap;function a(c){let f=i.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return d}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var hv={[Sh]:"LINEAR_TONE_MAPPING",[wh]:"REINHARD_TONE_MAPPING",[Eh]:"CINEON_TONE_MAPPING",[Th]:"ACES_FILMIC_TONE_MAPPING",[Rh]:"AGX_TONE_MAPPING",[Ch]:"NEUTRAL_TONE_MAPPING",[Ah]:"CUSTOM_TONE_MAPPING"};function uv(s,t,e,n,i,r){let a=new sn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new fe;f.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let h=new Vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Qt(f,h),u=new lr(-1,1,1,-1,0,1),p=null,g=null,m=!1,v,_=null,w=[],b=!1,A=performance.now();this.setSize=function(E,x){a.setSize(E,x),o!==null&&o.setSize(E,x),l!==null&&l.setSize(E,x);for(let M=0;M<w.length;M++){let I=w[M];I.setSize&&I.setSize(E,x)}},this.setEffects=function(E){w=E,b=w.length>0&&w[0].isRenderPass===!0;let x=a.width,M=a.height;w.length>0&&o===null&&(o=new sn(x,M,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new sn(x,M,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&w.some(y=>y.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Pi(x,M),r===!0&&(c.format=gi,c.type=Ts)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let y=0;y<w.length;y++){let S=w[y];S.setSize&&S.setSize(x,M),I&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(c)}},this.begin=function(E,x){if(m||E.toneMapping===mi&&w.length===0)return!1;if(_=x,x!==null){let M=x.width,I=x.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return b===!1&&E.setRenderTarget(a),v=E.toneMapping,E.toneMapping=mi,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=v,m=!0;let x=performance.now(),M=(x-A)/1e3;A=x;let I=a,y=o;for(let S=0;S<w.length;S++){let T=w[S];T.enabled!==!1&&(T.render(E,y,I,M),T.needsSwap!==!1&&(I=y,y=y===o?l:o))}if(p!==E.outputColorSpace||g!==E.toneMapping){p=E.outputColorSpace,g=E.toneMapping,h.defines={},me.getTransfer(p)===we&&(h.defines.SRGB_TRANSFER="");let S=hv[g];S&&(h.defines[S]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,E.setRenderTarget(_),E.render(d,u),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}var tp=new bn,ep=new Pi(1,1),np=new Kr(1),ip=new Gr,sp=new Co,rp=new $r,Nd=[],Dd=[],Ud=new Float32Array(16),Fd=new Float32Array(9),Od=new Float32Array(4);function gr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Nd[i];if(r===void 0&&(r=new Float32Array(i),Nd[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Je(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function je(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Kl(s,t){let e=Dd[t];e===void 0&&(e=new Int32Array(t),Dd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function fv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function dv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;s.uniform2fv(this.addr,t),je(e,t)}}function pv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;s.uniform3fv(this.addr,t),je(e,t)}}function mv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;s.uniform4fv(this.addr,t),je(e,t)}}function gv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Je(e,n))return;Od.set(n),s.uniformMatrix2fv(this.addr,!1,Od),je(e,n)}}function xv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Je(e,n))return;Fd.set(n),s.uniformMatrix3fv(this.addr,!1,Fd),je(e,n)}}function vv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Je(e,n))return;Ud.set(n),s.uniformMatrix4fv(this.addr,!1,Ud),je(e,n)}}function _v(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function yv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;s.uniform2iv(this.addr,t),je(e,t)}}function Mv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;s.uniform3iv(this.addr,t),je(e,t)}}function bv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;s.uniform4iv(this.addr,t),je(e,t)}}function Sv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function wv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;s.uniform2uiv(this.addr,t),je(e,t)}}function Ev(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;s.uniform3uiv(this.addr,t),je(e,t)}}function Tv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;s.uniform4uiv(this.addr,t),je(e,t)}}function Jl(s){return s.version===0&&(s.compareFunction=Hh,s.needsUpdate=!0),s}function Av(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Jl(ep):r=tp,e.setTexture2D(t||r,i)}function Rv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||sp,i)}function Cv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Jl(np):r=rp,e.setTextureCube(t||r,i)}function Pv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ip,i)}function Iv(s){switch(s){case 5126:return fv;case 35664:return dv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return xv;case 35676:return vv;case 5124:case 35670:return _v;case 35667:case 35671:return yv;case 35668:case 35672:return Mv;case 35669:case 35673:return bv;case 5125:return Sv;case 36294:return wv;case 36295:return Ev;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Lv(s,t){s.uniform1fv(this.addr,t)}function Nv(s,t){let e=gr(t,this.size,2);s.uniform2fv(this.addr,e)}function Dv(s,t){let e=gr(t,this.size,3);s.uniform3fv(this.addr,e)}function Uv(s,t){let e=gr(t,this.size,4);s.uniform4fv(this.addr,e)}function Fv(s,t){let e=gr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ov(s,t){let e=gr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Bv(s,t){let e=gr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function zv(s,t){s.uniform1iv(this.addr,t)}function kv(s,t){s.uniform2iv(this.addr,t)}function Hv(s,t){s.uniform3iv(this.addr,t)}function Gv(s,t){s.uniform4iv(this.addr,t)}function Vv(s,t){s.uniform1uiv(this.addr,t)}function Wv(s,t){s.uniform2uiv(this.addr,t)}function Xv(s,t){s.uniform3uiv(this.addr,t)}function qv(s,t){s.uniform4uiv(this.addr,t)}function Yv(s,t,e){let n=this.cache,i=t.length,r=Kl(e,i);Je(n,r)||(s.uniform1iv(this.addr,r),je(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Jl(ep):a=tp;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Zv(s,t,e){let n=this.cache,i=t.length,r=Kl(e,i);Je(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||sp,r[a])}function $v(s,t,e){let n=this.cache,i=t.length,r=Kl(e,i);Je(n,r)||(s.uniform1iv(this.addr,r),je(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Jl(np):a=rp;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function Kv(s,t,e){let n=this.cache,i=t.length,r=Kl(e,i);Je(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ip,r[a])}function Jv(s){switch(s){case 5126:return Lv;case 35664:return Nv;case 35665:return Dv;case 35666:return Uv;case 35674:return Fv;case 35675:return Ov;case 35676:return Bv;case 5124:case 35670:return zv;case 35667:case 35671:return kv;case 35668:case 35672:return Hv;case 35669:case 35673:return Gv;case 5125:return Vv;case 36294:return Wv;case 36295:return Xv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Kv}}var iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Iv(e.type)}},su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jv(e.type)}},ru=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},tu=/(\w+)(\])?(\[|\.)?/g;function Bd(s,t){s.seq.push(t),s.map[t.id]=t}function jv(s,t,e){let n=s.name,i=n.length;for(tu.lastIndex=0;;){let r=tu.exec(n),a=tu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Bd(e,c===void 0?new iu(o,s,t):new su(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new ru(o),Bd(e,h)),e=h}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);jv(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function zd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Qv=37297,t_=0;function e_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var kd=new ne;function n_(s){me._getMatrix(kd,me.workingColorSpace,s);let t=`mat3( ${kd.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(s)){case Br:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Hd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+e_(s.getShaderSource(t),o)}else return r}function i_(s,t){let e=n_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var s_={[Sh]:"Linear",[wh]:"Reinhard",[Eh]:"Cineon",[Th]:"ACESFilmic",[Rh]:"AgX",[Ch]:"Neutral",[Ah]:"Custom"};function r_(s,t){let e=s_[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xl=new B;function a_(){me.getLuminanceCoefficients(Xl);let s=Xl.x.toFixed(4),t=Xl.y.toFixed(4),e=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function l_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function c_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ba(s){return s!==""}function Gd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(s){return s.replace(h_,u_)}function u_(s,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return au(e)}var f_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(s){return s.replace(f_,d_)}function d_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var p_={[ha]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function m_(s){return p_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g_={[Ji]:"ENVMAP_MODE_REFRACTION"};function x_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":g_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v_={[bh]:"ENVMAP_BLENDING_MULTIPLY",[sd]:"ENVMAP_BLENDING_MIX",[rd]:"ENVMAP_BLENDING_ADD"};function __(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":v_[s.combine]||"ENVMAP_BLENDING_NONE"}function y_(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=m_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=x_(e),h=__(e),d=o_(e),u=l_(r),p=i.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ba).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ba).join(`
`),m.length>0&&(m+=`
`)):(g=[Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),m=[Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?ue.tonemapping_pars_fragment:"",e.toneMapping!==mi?r_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,i_("linearToOutputTexel",e.outputColorSpace),a_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ba).join(`
`)),a=au(a),a=Gd(a,e),a=Vd(a,e),o=au(o),o=Gd(o,e),o=Vd(o,e),a=Wd(a),o=Wd(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+g+a,w=v+m+o,b=zd(i,i.VERTEX_SHADER,_),A=zd(i,i.FRAGMENT_SHADER,w);i.attachShader(p,b),i.attachShader(p,A),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function E(y){if(s.debug.checkShaderErrors){let S=i.getProgramInfoLog(p)||"",T=i.getShaderInfoLog(b)||"",R=i.getShaderInfoLog(A)||"",L=S.trim(),D=T.trim(),O=R.trim(),F=!0,q=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,b,A);else{let W=Hd(i,b,"vertex"),$=Hd(i,A,"fragment");jt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+L+`
`+W+`
`+$)}else L!==""?Kt("WebGLProgram: Program Info Log:",L):(D===""||O==="")&&(q=!1);q&&(y.diagnostics={runnable:F,programLog:L,vertexShader:{log:D,prefix:g},fragmentShader:{log:O,prefix:m}})}i.deleteShader(b),i.deleteShader(A),x=new pr(i,p),M=c_(i,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(p,Qv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=t_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=A,this}var M_=0,ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lu(t),e.set(t,n)),n}},lu=class{constructor(t){this.id=M_++,this.code=t,this.usedTimes=0}};function b_(s){return s===ji||s===xa||s===va}function S_(s,t,e,n,i,r){let a=new Vr,o=new ou,l=new Set,c=[],f=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,I,y,S,T){let R=y.fog,L=S.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?y.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||D,O),q=d[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Kt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,st=$!==void 0?$.length:0,et=0;L.morphAttributes.position!==void 0&&(et=1),L.morphAttributes.normal!==void 0&&(et=2),L.morphAttributes.color!==void 0&&(et=3);let mt,K,lt,ft;if(q){let wt=vi[q];mt=wt.vertexShader,K=wt.fragmentShader}else{mt=x.vertexShader,K=x.fragmentShader;let wt=o.getVertexShaderStage(x),se=o.getFragmentShaderStage(x);o.update(x,wt,se),lt=wt.id,ft=se.id}let St=s.getRenderTarget(),dt=s.state.buffers.depth.getReversed(),Ft=S.isInstancedMesh===!0,Jt=S.isBatchedMesh===!0,xt=!!x.map,Et=!!x.matcap,Ut=!!F,it=Ut&&F.isPMREMTexture===!0,gt=!!x.aoMap,ct=!!x.lightMap,At=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,Xt=!!x.displacementMap,Nt=!!x.emissiveMap,ie=!!x.metalnessMap,re=!!x.roughnessMap,ce=x.anisotropy>0,H=x.clearcoat>0,Ie=x.diffuseRoughness>0,oe=x.dispersion>0,be=x.retroreflectivity>0,Mt=x.iridescence>0,kt=x.sheen>0,Ot=x.transmission>0,Wt=ce&&!!x.anisotropyMap,N=H&&!!x.clearcoatMap,C=H&&!!x.clearcoatNormalMap,J=H&&!!x.clearcoatRoughnessMap,pt=Ie&&!!x.diffuseRoughnessMap,ot=Mt&&!!x.iridescenceMap,bt=Mt&&!!x.iridescenceThicknessMap,k=kt&&!!x.sheenColorMap,z=kt&&!!x.sheenRoughnessMap,G=!!x.specularMap,at=!!x.specularColorMap,Q=!!x.specularIntensityMap,U=Ot&&!!x.transmissionMap,Y=Ot&&!!x.thicknessMap,X=!!x.gradientMap,rt=!!x.alphaMap,_t=x.alphaTest>0,Tt=!!x.alphaHash,Ht=!!x.extensions,ut=mi;x.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(ut=s.toneMapping);let te=it?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Rt={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:mt,fragmentShader:K,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:ft,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Jt,batchingColor:Jt&&S._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&S.instanceColor!==null,instancingMorph:Ft&&S.morphTexture!==null,outputColorSpace:St===null?s.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:xt,matcap:Et,envMap:Ut,envMapMode:Ut&&F.mapping,envMapPMREM:it,envMapMaxLod:it?te.length-1:null,envMapSize:it?te[0].width:null,aoMap:gt,lightMap:ct,bumpMap:At,normalMap:vt,displacementMap:Xt,emissiveMap:Nt,normalMapObjectSpace:vt&&x.normalMapType===ld,normalMapTangentSpace:vt&&x.normalMapType===Bh,packedNormalMap:vt&&x.normalMapType===Bh&&b_(x.normalMap.format),metalnessMap:ie,roughnessMap:re,anisotropy:ce,anisotropyMap:Wt,clearcoat:H,clearcoatMap:N,clearcoatNormalMap:C,clearcoatRoughnessMap:J,diffuseRoughness:Ie,diffuseRoughnessMap:pt,dispersion:oe,retroreflection:be,iridescence:Mt,iridescenceMap:ot,iridescenceThicknessMap:bt,sheen:kt,sheenColorMap:k,sheenRoughnessMap:z,specularMap:G,specularColorMap:at,specularIntensityMap:Q,transmission:Ot,transmissionMap:U,thicknessMap:Y,gradientMap:X,opaque:x.transparent===!1&&x.blending===ur&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:_t,alphaHash:Tt,combine:x.combine,mapUv:xt&&u(x.map.channel),aoMapUv:gt&&u(x.aoMap.channel),lightMapUv:ct&&u(x.lightMap.channel),bumpMapUv:At&&u(x.bumpMap.channel),normalMapUv:vt&&u(x.normalMap.channel),displacementMapUv:Xt&&u(x.displacementMap.channel),emissiveMapUv:Nt&&u(x.emissiveMap.channel),metalnessMapUv:ie&&u(x.metalnessMap.channel),roughnessMapUv:re&&u(x.roughnessMap.channel),anisotropyMapUv:Wt&&u(x.anisotropyMap.channel),clearcoatMapUv:N&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:C&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:k&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:z&&u(x.sheenRoughnessMap.channel),specularMapUv:G&&u(x.specularMap.channel),specularColorMapUv:at&&u(x.specularColorMap.channel),specularIntensityMapUv:Q&&u(x.specularIntensityMap.channel),transmissionMapUv:U&&u(x.transmissionMap.channel),thicknessMapUv:Y&&u(x.thicknessMap.channel),alphaMapUv:rt&&u(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(vt||ce),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!L.attributes.uv&&(xt||rt),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:dt,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:et,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:T.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:xt&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===we,decodeVideoTextureEmissive:Nt&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===we,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===de,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ht&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&x.extensions.multiDraw===!0||Jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function g(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)M.push(I),M.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(M,x),v(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function v(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=d[x.type],I;if(M){let y=vi[M];I=Td.clone(y.uniforms)}else I=x.uniforms;return I}function w(x,M){let I=f.get(M);return I!==void 0?++I.usedTimes:(I=new y_(s,M,x,i),c.push(I),f.set(M,I)),I}function b(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:E}}function w_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function E_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function qd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Yd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,p,g,m,v){let _=s[t];return _===void 0?(_={id:d.id,object:d,geometry:u,material:p,materialVariant:a(d),groupOrder:g,renderOrder:d.renderOrder,z:m,group:v},s[t]=_):(_.id=d.id,_.object=d,_.geometry=u,_.material=p,_.materialVariant=a(d),_.groupOrder=g,_.renderOrder=d.renderOrder,_.z=m,_.group=v),t++,_}function l(d,u,p,g,m,v,_){_.reversedDepth===!0&&(m=-m);let w=o(d,u,p,g,m,v);p.transmission>0?n.push(w):p.transparent===!0?i.push(w):e.push(w)}function c(d,u,p,g,m,v){let _=o(d,u,p,g,m,v);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function f(d,u){e.length>1&&e.sort(d||E_),n.length>1&&n.sort(u||qd),i.length>1&&i.sort(u||qd)}function h(){for(let d=t,u=s.length;d<u;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:f}}function T_(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Yd,s.set(n,[a])):i>=r.length?(a=new Yd,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function A_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Yt};break;case"SpotLight":e={position:new B,direction:new B,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function R_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var C_=0;function P_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function I_(s){let t=new A_,e=R_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,r=new Dt,a=new Dt;function o(c){let f=0,h=0,d=0,u=0,p=0,g=0,m=0,v=0,_=0,w=0,b=0,A=0,E=0,x=0,M=0,I=0;c.sort(P_);for(let S=0,T=c.length;S<T;S++){let R=c[S],L=R.color,D=R.intensity,O=R.distance,F=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ji?F=R.shadow.map.texture:F=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=L.r*D,h+=L.g*D,d+=L.b*D;else if(R.isSunLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let W=R.shadow,$=e.get(R);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=F;let st=W.getViewportCount();for(let et=0;et<st;et++)n.sunShadowMatrix[g+et]=W.getMatrix(et),n.sunShadowCascade[g+et]=W._cascadeData[et];g+=st,p++}n.sun[u]=q,u++}else if(R.isDirectionalLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let W=R.shadow,$=e.get(R);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=R.shadow.matrix,A++}n.directional[m]=q,m++}else if(R.isSpotLight){let q=t.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(L).multiplyScalar(D),q.distance=O,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[_]=q;let W=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,W.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[_]=W.matrix,R.castShadow){let $=e.get(R);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=F,x++}_++}else if(R.isRectAreaLight){let q=t.get(R);q.color.copy(L).multiplyScalar(D),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[w]=q,w++}else if(R.isPointLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let W=R.shadow,$=e.get(R);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,n.pointShadow[v]=$,n.pointShadowMap[v]=F,n.pointShadowMatrix[v]=R.shadow.matrix,E++}n.point[v]=q,v++}else if(R.isHemisphereLight){let q=t.get(R);q.skyColor.copy(R.color).multiplyScalar(D),q.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[b]=q,b++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=d;let y=n.hash;(y.sunLength!==u||y.directionalLength!==m||y.pointLength!==v||y.spotLength!==_||y.rectAreaLength!==w||y.hemiLength!==b||y.numSunShadows!==p||y.numDirectionalShadows!==A||y.numPointShadows!==E||y.numSpotShadows!==x||y.numSpotMaps!==M)&&(n.sun.length=u,n.directional.length=m,n.spot.length=_,n.rectArea.length=w,n.point.length=v,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,y.sunLength=u,y.directionalLength=m,y.pointLength=v,y.spotLength=_,y.rectAreaLength=w,y.hemiLength=b,y.numSunShadows=p,y.numDirectionalShadows=A,y.numPointShadows=E,y.numSpotShadows=x,y.numSpotMaps=M,n.version=C_++)}function l(c,f){let h=0,d=0,u=0,p=0,g=0,m=0,v=f.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let b=c[_];if(b.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(v),h++}else if(b.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(v),d++}else if(b.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(v),A.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(v),p++}else if(b.isRectAreaLight){let A=n.rectArea[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(v),a.identity(),r.copy(b.matrixWorld),r.premultiply(v),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let A=n.point[u];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(v),u++}else if(b.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(v),m++}}}return{setup:o,setupView:l,state:n}}function Zd(s){let t=new I_(s),e=[],n=[],i=[];function r(h){f.camera=h,e.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),i.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function L_(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Zd(s),t.set(i,[o])):r>=a.length?(o=new Zd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var N_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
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
}`,U_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],F_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],$d=new Dt,Ma=new B,eu=new B;function O_(s,t,e){let n=new ys,i=new yt,r=new yt,a=new Ae,o=new Wo,l=new Xo,c={},f=e.maxTextureSize,h={[Ki]:an,[an]:Ki,[de]:de},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:N_,fragmentShader:D_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new fe;p.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Qt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let v=this.type;this.render=function(E,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===zf&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);let I=s.getRenderTarget(),y=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),T=s.state;T.setBlending(ws),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let R=v!==this.type;R&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(D=>D.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,D=E.length;L<D;L++){let O=E[L],F=O.shadow;if(F===void 0){Kt("WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let q=F.getFrameExtents();i.multiply(q),r.copy(F.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/q.x),i.x=r.x*q.x,F.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/q.y),i.y=r.y*q.y,F.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||R===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===hr){if(O.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new sn(i.x,i.y,{format:ji,type:ei,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),F.map.texture.name=O.name+".shadowMap",F.map.depthTexture=new Pi(i.x,i.y,Fn),F.map.depthTexture.name=O.name+".shadowMapDepth",F.map.depthTexture.format=fi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Oe,F.map.depthTexture.magFilter=Oe}else O.isPointLight?(F.map=new Sa(i.x),F.map.depthTexture=new Kr(i.x,ti)):(F.map=new sn(i.x,i.y),F.map.depthTexture=new Pi(i.x,i.y,ti)),F.map.depthTexture.name=O.name+".shadowMap",F.map.depthTexture.format=fi,this.type===ha?(F.map.depthTexture.compareFunction=W?kh:zh,F.map.depthTexture.minFilter=Ye,F.map.depthTexture.magFilter=Ye):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Oe,F.map.depthTexture.magFilter=Oe);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);let $=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();O.isPointLight!==!0&&F.updateMatrices(O,M);let st=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:M.layers;for(let et=0;et<$;et++){let mt=F.getCamera(et);if(O.isPointLight){let K=F.camera,lt=F.matrix,ft=O.distance||K.far;ft!==K.far&&(K.far=ft,K.updateProjectionMatrix()),Ma.setFromMatrixPosition(O.matrixWorld),K.position.copy(Ma),eu.copy(K.position),eu.add(U_[et]),K.up.copy(F_[et]),K.lookAt(eu),K.updateMatrixWorld(),lt.makeTranslation(-Ma.x,-Ma.y,-Ma.z),$d.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),F._frustum.setFromProjectionMatrix($d,K.coordinateSystem,K.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,et),s.clear();else{et===0&&(s.setRenderTarget(F.map),s.clear());let K=F.getViewport(et);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),T.viewport(a)}n=F.getFrustum(et),b(x,M,mt,O,st,this.type)}F.isPointLightShadow!==!0&&this.type===hr&&_(F,M),F.needsUpdate=!1}v=this.type,m.needsUpdate=!1,s.setRenderTarget(I,y,S)};function _(E,x){let M=t.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new sn(i.x,i.y,{format:ji,type:ei}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(x,null,M,d,g,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(x,null,M,u,g,null)}function w(E,x,M,I){let y=null,S=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)y=S;else if(y=M.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let T=y.uuid,R=x.uuid,L=c[T];L===void 0&&(L={},c[T]=L);let D=L[R];D===void 0&&(D=y.clone(),L[R]=D,x.addEventListener("dispose",A)),y=D}if(y.visible=x.visible,y.wireframe=x.wireframe,I===hr?y.side=x.shadowSide!==null?x.shadowSide:x.side:y.side=x.shadowSide!==null?x.shadowSide:h[x.side],y.alphaMap=x.alphaMap,y.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,y.map=x.map,y.clipShadows=x.clipShadows,y.clippingPlanes=x.clippingPlanes,y.clipIntersection=x.clipIntersection,y.displacementMap=x.displacementMap,y.displacementScale=x.displacementScale,y.displacementBias=x.displacementBias,y.wireframeLinewidth=x.wireframeLinewidth,y.linewidth=x.linewidth,M.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let T=s.properties.get(y);T.light=M}return y}function b(E,x,M,I,y,S){if(E.visible===!1)return;if(E.layers.test(y)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===hr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let L=t.update(E),D=E.material;if(Array.isArray(D)){let O=L.groups;for(let F=0,q=O.length;F<q;F++){let W=O[F],$=D[W.materialIndex];if($&&$.visible){let st=w(E,$,I,S);E.onBeforeShadow(s,E,x,M,L,st,W),s.renderBufferDirect(M,null,L,st,E,W),E.onAfterShadow(s,E,x,M,L,st,W)}}}else if(D.visible){let O=w(E,D,I,S);E.onBeforeShadow(s,E,x,M,L,O,null),s.renderBufferDirect(M,null,L,O,E,null),E.onAfterShadow(s,E,x,M,L,O,null)}}let R=E.children;for(let L=0,D=R.length;L<D;L++)b(R[L],x,M,I,y,S)}function A(E){E.target.removeEventListener("dispose",A);for(let M in c){let I=c[M],y=E.target.uuid;y in I&&(I[y].dispose(),delete I[y])}}}function B_(s,t){function e(){let U=!1,Y=new Ae,X=null,rt=new Ae(0,0,0,0);return{setMask:function(_t){X!==_t&&!U&&(s.colorMask(_t,_t,_t,_t),X=_t)},setLocked:function(_t){U=_t},setClear:function(_t,Tt,Ht,ut,te){te===!0&&(_t*=ut,Tt*=ut,Ht*=ut),Y.set(_t,Tt,Ht,ut),rt.equals(Y)===!1&&(s.clearColor(_t,Tt,Ht,ut),rt.copy(Y))},reset:function(){U=!1,X=null,rt.set(-1,0,0,0)}}}function n(){let U=!1,Y=!1,X=null,rt=null,_t=null;return{setReversed:function(Tt){if(Y!==Tt){let Ht=t.get("EXT_clip_control");Tt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),Y=Tt;let ut=_t;_t=null,this.setClear(ut)}},getReversed:function(){return Y},setTest:function(Tt){Tt?dt(s.DEPTH_TEST):Ft(s.DEPTH_TEST)},setMask:function(Tt){X!==Tt&&!U&&(s.depthMask(Tt),X=Tt)},setFunc:function(Tt){if(Y&&(Tt=vd[Tt]),rt!==Tt){switch(Tt){case xo:s.depthFunc(s.NEVER);break;case vo:s.depthFunc(s.ALWAYS);break;case _o:s.depthFunc(s.LESS);break;case Qs:s.depthFunc(s.LEQUAL);break;case yo:s.depthFunc(s.EQUAL);break;case Mo:s.depthFunc(s.GEQUAL);break;case bo:s.depthFunc(s.GREATER);break;case So:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}rt=Tt}},setLocked:function(Tt){U=Tt},setClear:function(Tt){_t!==Tt&&(_t=Tt,Y&&(Tt=1-Tt),s.clearDepth(Tt))},reset:function(){U=!1,X=null,rt=null,_t=null,Y=!1}}}function i(){let U=!1,Y=null,X=null,rt=null,_t=null,Tt=null,Ht=null,ut=null,te=null;return{setTest:function(Rt){U||(Rt?dt(s.STENCIL_TEST):Ft(s.STENCIL_TEST))},setMask:function(Rt){Y!==Rt&&!U&&(s.stencilMask(Rt),Y=Rt)},setFunc:function(Rt,wt,se){(X!==Rt||rt!==wt||_t!==se)&&(s.stencilFunc(Rt,wt,se),X=Rt,rt=wt,_t=se)},setOp:function(Rt,wt,se){(Tt!==Rt||Ht!==wt||ut!==se)&&(s.stencilOp(Rt,wt,se),Tt=Rt,Ht=wt,ut=se)},setLocked:function(Rt){U=Rt},setClear:function(Rt){te!==Rt&&(s.clearStencil(Rt),te=Rt)},reset:function(){U=!1,Y=null,X=null,rt=null,_t=null,Tt=null,Ht=null,ut=null,te=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,f={},h={},d={},u=new WeakMap,p=[],g=null,m=!1,v=null,_=null,w=null,b=null,A=null,E=null,x=null,M=new Yt(0,0,0),I=0,y=!1,S=null,T=null,R=null,L=null,D=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,q=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=q>=2);let $=null,st={},et=s.getParameter(s.SCISSOR_BOX),mt=s.getParameter(s.VIEWPORT),K=new Ae().fromArray(et),lt=new Ae().fromArray(mt);function ft(U,Y,X,rt){let _t=new Uint8Array(4),Tt=s.createTexture();s.bindTexture(U,Tt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ht=0;Ht<X;Ht++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(Y,0,s.RGBA,1,1,rt,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(Y+Ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return Tt}let St={};St[s.TEXTURE_2D]=ft(s.TEXTURE_2D,s.TEXTURE_2D,1),St[s.TEXTURE_CUBE_MAP]=ft(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[s.TEXTURE_2D_ARRAY]=ft(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),St[s.TEXTURE_3D]=ft(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(s.DEPTH_TEST),a.setFunc(Qs),vt(!1),Xt(xh),dt(s.CULL_FACE),ct(ws);function dt(U){f[U]!==!0&&(s.enable(U),f[U]=!0)}function Ft(U){f[U]!==!1&&(s.disable(U),f[U]=!1)}function Jt(U,Y){return U===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===Y&&d[s.READ_FRAMEBUFFER]===Y?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Y),d[s.DRAW_FRAMEBUFFER]=Y,d[s.READ_FRAMEBUFFER]=Y,!0):d[U]===Y?!1:(s.bindFramebuffer(U,Y),d[U]=Y,!0)}function xt(U){return U===s.FRAMEBUFFER&&(U=s.DRAW_FRAMEBUFFER),d[U]||null}function Et(U,Y){let X=p,rt=!1;if(U){X=u.get(Y),X===void 0&&(X=[],u.set(Y,X));let _t=U.textures;if(X.length!==_t.length||X[0]!==s.COLOR_ATTACHMENT0){for(let Tt=0,Ht=_t.length;Tt<Ht;Tt++)X[Tt]=s.COLOR_ATTACHMENT0+Tt;X.length=_t.length,rt=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,rt=!0);rt&&s.drawBuffers(X)}function Ut(U){return g!==U?(s.useProgram(U),g=U,!0):!1}let it={[Es]:s.FUNC_ADD,[Hf]:s.FUNC_SUBTRACT,[Gf]:s.FUNC_REVERSE_SUBTRACT};it[Vf]=s.MIN,it[Wf]=s.MAX;let gt={[Xf]:s.ZERO,[qf]:s.ONE,[Yf]:s.SRC_COLOR,[yh]:s.SRC_ALPHA,[Qf]:s.SRC_ALPHA_SATURATE,[Jf]:s.DST_COLOR,[$f]:s.DST_ALPHA,[Zf]:s.ONE_MINUS_SRC_COLOR,[Mh]:s.ONE_MINUS_SRC_ALPHA,[jf]:s.ONE_MINUS_DST_COLOR,[Kf]:s.ONE_MINUS_DST_ALPHA,[td]:s.CONSTANT_COLOR,[ed]:s.ONE_MINUS_CONSTANT_COLOR,[nd]:s.CONSTANT_ALPHA,[id]:s.ONE_MINUS_CONSTANT_ALPHA};function ct(U,Y,X,rt,_t,Tt,Ht,ut,te,Rt){if(U===ws){m===!0&&(Ft(s.BLEND),m=!1);return}if(m===!1&&(dt(s.BLEND),m=!0),U!==kf){if(U!==v||Rt!==y){if((_!==Es||A!==Es)&&(s.blendEquation(s.FUNC_ADD),_=Es,A=Es),Rt)switch(U){case ur:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fr:s.blendFunc(s.ONE,s.ONE);break;case vh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _h:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:jt("WebGLState: Invalid blending: ",U);break}else switch(U){case ur:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case vh:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",U);break}w=null,b=null,E=null,x=null,M.set(0,0,0),I=0,v=U,y=Rt}return}_t=_t||Y,Tt=Tt||X,Ht=Ht||rt,(Y!==_||_t!==A)&&(s.blendEquationSeparate(it[Y],it[_t]),_=Y,A=_t),(X!==w||rt!==b||Tt!==E||Ht!==x)&&(s.blendFuncSeparate(gt[X],gt[rt],gt[Tt],gt[Ht]),w=X,b=rt,E=Tt,x=Ht),(ut.equals(M)===!1||te!==I)&&(s.blendColor(ut.r,ut.g,ut.b,te),M.copy(ut),I=te),v=U,y=!1}function At(U,Y){U.side===de?Ft(s.CULL_FACE):dt(s.CULL_FACE);let X=U.side===an;Y&&(X=!X),vt(X),U.blending===ur&&U.transparent===!1?ct(ws):ct(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let rt=U.stencilWrite;o.setTest(rt),rt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ie(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?dt(s.SAMPLE_ALPHA_TO_COVERAGE):Ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function vt(U){S!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),S=U)}function Xt(U){U!==Of?(dt(s.CULL_FACE),U!==T&&(U===xh?s.cullFace(s.BACK):U===Bf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ft(s.CULL_FACE),T=U}function Nt(U){U!==R&&(F&&s.lineWidth(U),R=U)}function ie(U,Y,X){U?(dt(s.POLYGON_OFFSET_FILL),(L!==Y||D!==X)&&(L=Y,D=X,a.getReversed()&&(Y=-Y,X=-X),s.polygonOffset(Y,X))):Ft(s.POLYGON_OFFSET_FILL)}function re(U){U?dt(s.SCISSOR_TEST):Ft(s.SCISSOR_TEST)}function ce(U){U===void 0&&(U=s.TEXTURE0+O-1),$!==U&&(s.activeTexture(U),$=U)}function H(U,Y,X){X===void 0&&($===null?X=s.TEXTURE0+O-1:X=$);let rt=st[X];rt===void 0&&(rt={type:void 0,texture:void 0},st[X]=rt),(rt.type!==U||rt.texture!==Y)&&($!==X&&(s.activeTexture(X),$=X),s.bindTexture(U,Y||St[U]),rt.type=U,rt.texture=Y)}function Ie(){let U=st[$];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function oe(){try{s.compressedTexImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function be(){try{s.compressedTexImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function Mt(){try{s.texSubImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function kt(){try{s.texSubImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function Ot(){try{s.compressedTexSubImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function Wt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function N(){try{s.texStorage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function C(){try{s.texStorage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function J(){try{s.texImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function pt(){try{s.texImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function ot(U){return h[U]!==void 0?h[U]:s.getParameter(U)}function bt(U,Y){h[U]!==Y&&(s.pixelStorei(U,Y),h[U]=Y)}function k(U){K.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),K.copy(U))}function z(U){lt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),lt.copy(U))}function G(U,Y){let X=c.get(Y);X===void 0&&(X=new WeakMap,c.set(Y,X));let rt=X.get(U);rt===void 0&&(rt=s.getUniformBlockIndex(Y,U.name),s.uniformBlockBinding(Y,rt,rt),X.set(U,rt))}function at(U,Y,X){let _t=c.get(Y).get(U);l[_t]!==X&&(s.bindBufferBase(s.UNIFORM_BUFFER,_t,X),l[_t]=X)}function Q(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),f={},h={},$=null,st={},d={},l={},u=new WeakMap,p=[],g=null,m=!1,v=null,_=null,w=null,b=null,A=null,E=null,x=null,M=new Yt(0,0,0),I=0,y=!1,S=null,T=null,R=null,L=null,D=null,K.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Ft,bindFramebuffer:Jt,getBoundFramebuffer:xt,drawBuffers:Et,useProgram:Ut,setBlending:ct,setMaterial:At,setFlipSided:vt,setCullFace:Xt,setLineWidth:Nt,setPolygonOffset:ie,setScissorTest:re,activeTexture:ce,bindTexture:H,unbindTexture:Ie,compressedTexImage2D:oe,compressedTexImage3D:be,texImage2D:J,texImage3D:pt,pixelStorei:bt,getParameter:ot,updateUBOMapping:G,uniformBlockBinding:at,texStorage2D:N,texStorage3D:C,texSubImage2D:Mt,texSubImage3D:kt,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Wt,scissor:k,viewport:z,reset:Q}}function z_(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,f=new WeakMap,h=new Set,d,u=new WeakMap,p=new Set,g=new FinalizationRegistry(N=>p.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,C){return m?new OffscreenCanvas(N,C):kr("canvas")}function _(N,C,J){let pt=1,ot=Wt(N);if((ot.width>J||ot.height>J)&&(pt=J/Math.max(ot.width,ot.height)),pt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let bt=Math.floor(pt*ot.width),k=Math.floor(pt*ot.height);d===void 0&&(d=v(bt,k));let z=C?v(bt,k):d;return z.width=bt,z.height=k,z.getContext("2d").drawImage(N,0,0,bt,k),Kt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+bt+"x"+k+")."),z}else return"data"in N&&Kt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),N;return N}function w(N){return N.type===Fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function b(N){s.generateMipmap(N)}function A(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(N,C,J,pt,ot,bt=!1){if(N!==null){if(s[N]!==void 0)return s[N];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let k;pt&&(k=t.get("EXT_texture_norm16"),k||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=C;if(C===s.RED&&(J===s.FLOAT&&(z=s.R32F),J===s.HALF_FLOAT&&(z=s.R16F),J===s.UNSIGNED_BYTE&&(z=s.R8),J===s.UNSIGNED_SHORT&&k&&(z=k.R16_EXT),J===s.SHORT&&k&&(z=k.R16_SNORM_EXT)),C===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(z=s.R8UI),J===s.UNSIGNED_SHORT&&(z=s.R16UI),J===s.UNSIGNED_INT&&(z=s.R32UI),J===s.BYTE&&(z=s.R8I),J===s.SHORT&&(z=s.R16I),J===s.INT&&(z=s.R32I)),C===s.RG&&(J===s.FLOAT&&(z=s.RG32F),J===s.HALF_FLOAT&&(z=s.RG16F),J===s.UNSIGNED_BYTE&&(z=s.RG8),J===s.UNSIGNED_SHORT&&k&&(z=k.RG16_EXT),J===s.SHORT&&k&&(z=k.RG16_SNORM_EXT)),C===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(z=s.RG8UI),J===s.UNSIGNED_SHORT&&(z=s.RG16UI),J===s.UNSIGNED_INT&&(z=s.RG32UI),J===s.BYTE&&(z=s.RG8I),J===s.SHORT&&(z=s.RG16I),J===s.INT&&(z=s.RG32I)),C===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(z=s.RGB8UI),J===s.UNSIGNED_SHORT&&(z=s.RGB16UI),J===s.UNSIGNED_INT&&(z=s.RGB32UI),J===s.BYTE&&(z=s.RGB8I),J===s.SHORT&&(z=s.RGB16I),J===s.INT&&(z=s.RGB32I)),C===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(z=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(z=s.RGBA16UI),J===s.UNSIGNED_INT&&(z=s.RGBA32UI),J===s.BYTE&&(z=s.RGBA8I),J===s.SHORT&&(z=s.RGBA16I),J===s.INT&&(z=s.RGBA32I)),C===s.RGB&&(J===s.UNSIGNED_SHORT&&k&&(z=k.RGB16_EXT),J===s.SHORT&&k&&(z=k.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(z=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(z=s.R11F_G11F_B10F)),C===s.RGBA){let G=bt?Br:me.getTransfer(ot);J===s.FLOAT&&(z=s.RGBA32F),J===s.HALF_FLOAT&&(z=s.RGBA16F),J===s.UNSIGNED_BYTE&&(z=G===we?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&k&&(z=k.RGBA16_EXT),J===s.SHORT&&k&&(z=k.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(z=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(z=s.RGB5_A1)}return(z===s.R16F||z===s.R32F||z===s.RG16F||z===s.RG32F||z===s.RGBA16F||z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function x(N,C){let J;return N?C===null||C===ti||C===Ts?J=s.DEPTH24_STENCIL8:C===Fn?J=s.DEPTH32F_STENCIL8:C===dr&&(J=s.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ti||C===Ts?J=s.DEPTH_COMPONENT24:C===Fn?J=s.DEPTH_COMPONENT32F:C===dr&&(J=s.DEPTH_COMPONENT16),J}function M(N,C){return w(N)===!0||N.isFramebufferTexture&&N.minFilter!==Oe&&N.minFilter!==Ye?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function I(N){let C=new WeakRef(N);n.get(N).__ref=C,p.add(C),g.register(N,C,C)}function y(N){let C=n.get(N).__ref;C!==void 0&&(p.delete(C),g.unregister(C))}function S(N){R(N.target)}function T(N){L(N.target)}function R(N){N.removeEventListener("dispose",S),y(N),O(N),N.isVideoTexture&&f.delete(N),N.isHTMLTexture&&h.delete(N)}function L(N){N.removeEventListener("dispose",T),y(N),q(N)}function D(){for(let N of p){let C=N.deref();C!==void 0&&(C.isRenderTarget===!0?L(C):R(C))}p.clear(),h.clear()}function O(N){let C=n.get(N);if(C.__webglInit===void 0)return;let J=N.source,pt=u.get(J);if(pt){let ot=pt[C.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&F(N),Object.keys(pt).length===0&&u.delete(J)}n.remove(N)}function F(N){let C=n.get(N);s.deleteTexture(C.__webglTexture);let J=N.source,pt=u.get(J);delete pt[C.__cacheKey],a.memory.textures--}function q(N){let C=n.get(N);C.__depthDisposeCallback&&C.__depthDisposeCallback();let J=N.depthTexture;if(J&&J.renderTarget===N&&R(J),N.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(C.__webglFramebuffer[ot]))for(let bt=0;bt<C.__webglFramebuffer[ot].length;bt++)s.deleteFramebuffer(C.__webglFramebuffer[ot][bt]);else s.deleteFramebuffer(C.__webglFramebuffer[ot]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[ot])}else{if(Array.isArray(C.__webglFramebuffer))for(let ot=0;ot<C.__webglFramebuffer.length;ot++)s.deleteFramebuffer(C.__webglFramebuffer[ot]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ot=0;ot<C.__webglColorRenderbuffer.length;ot++)C.__webglColorRenderbuffer[ot]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[ot]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let pt=N.textures;for(let ot=0,bt=pt.length;ot<bt;ot++){let k=n.get(pt[ot]);k.__webglTexture&&(s.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(pt[ot])}n.remove(N)}let W=0;function $(){W=0}function st(){return W}function et(N){W=N}function mt(){let N=W;return N>=i.maxTextures&&Kt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,N}function K(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.mipmapsAutoUpdate),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function lt(N,C){let J=n.get(N);if(N.isVideoTexture&&kt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){let pt=N.image;if(pt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(J,N,C);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+C)}function ft(N,C){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){ct(J,N,C);return}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+C)}function St(N,C){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){ct(J,N,C);return}e.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+C)}function dt(N,C){let J=n.get(N);if(N.version>0&&J.__version!==N.version){At(J,N,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+C)}let Ft={[tr]:s.REPEAT,[hi]:s.CLAMP_TO_EDGE,[wo]:s.MIRRORED_REPEAT},Jt={[Oe]:s.NEAREST,[sl]:s.NEAREST_MIPMAP_NEAREST,[Ih]:s.NEAREST_MIPMAP_LINEAR,[Ye]:s.LINEAR,[ad]:s.LINEAR_MIPMAP_NEAREST,[Ni]:s.LINEAR_MIPMAP_LINEAR},xt={[hd]:s.NEVER,[Hh]:s.ALWAYS,[ud]:s.LESS,[zh]:s.LEQUAL,[fd]:s.EQUAL,[kh]:s.GEQUAL,[dd]:s.GREATER,[pd]:s.NOTEQUAL};function Et(N,C){let J=C.magFilter,pt=C.minFilter;if(C.type===Fn&&C.format!==fi&&C.format!==gi&&t.has("OES_texture_float_linear")===!1&&((J!==Oe||pt!==Oe&&pt!==sl)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Oe,pt=pt!==Oe&&pt!==Ye&&C.mipmaps.length>0?sl:Oe),s.texParameteri(N,s.TEXTURE_WRAP_S,Ft[C.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,Ft[C.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,Ft[C.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,Jt[J]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,Jt[pt]),C.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,xt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Oe||C.minFilter!==Ih&&C.minFilter!==Ni||C.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Ut(N,C){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",S),I(C));let pt=C.source,ot=u.get(pt);ot===void 0&&(ot={},u.set(pt,ot));let bt=K(C);if(bt!==N.__cacheKey){ot[bt]===void 0&&(ot[bt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ot[bt].usedTimes++;let k=ot[N.__cacheKey];k!==void 0&&(ot[N.__cacheKey].usedTimes--,k.usedTimes===0&&F(C)),N.__cacheKey=bt,N.__webglTexture=ot[bt].texture}return J}function it(N,C,J){return Math.floor(Math.floor(N/J)/C)}function gt(N,C,J,pt){let bt=N.updateRanges;if(bt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,J,pt,C.data);else{bt.sort((Q,U)=>Q.start-U.start);let k=0;for(let Q=1;Q<bt.length;Q++){let U=bt[k],Y=bt[Q],X=U.start+U.count,rt=it(Y.start,C.width,4),_t=it(U.start,C.width,4);Y.start<=X+1&&rt===_t&&it(Y.start+Y.count-1,C.width,4)===rt?U.count=Math.max(U.count,Y.start+Y.count-U.start):(++k,bt[k]=Y)}bt.length=k+1;let z=e.getParameter(s.UNPACK_ROW_LENGTH),G=e.getParameter(s.UNPACK_SKIP_PIXELS),at=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let Q=0,U=bt.length;Q<U;Q++){let Y=bt[Q],X=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),_t=X%C.width,Tt=Math.floor(X/C.width),Ht=rt,ut=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(s.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(s.TEXTURE_2D,0,_t,Tt,Ht,ut,J,pt,C.data)}N.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,G),e.pixelStorei(s.UNPACK_SKIP_ROWS,at)}}function ct(N,C,J){let pt=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(pt=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(pt=s.TEXTURE_3D);let ot=Ut(N,C),bt=C.source;e.bindTexture(pt,N.__webglTexture,s.TEXTURE0+J);let k=n.get(bt);if(bt.version!==k.__version||ot===!0){if(e.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ut=me.getPrimaries(me.workingColorSpace),te=C.colorSpace===Di?null:me.getPrimaries(C.colorSpace),Rt=C.colorSpace===Di||ut===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment);let G=_(C.image,!1,i.maxTextureSize);G=Ot(C,G);let at=r.convert(C.format,C.colorSpace),Q=r.convert(C.type),U=E(C.internalFormat,at,Q,C.normalized,C.colorSpace,C.isVideoTexture);Et(pt,C);let Y,X=C.mipmaps,rt=C.isVideoTexture!==!0,_t=k.__version===void 0||ot===!0,Tt=bt.dataReady,Ht=M(C,G);if(C.isDepthTexture)U=x(C.format===gi,C.type),_t&&(rt?e.texStorage2D(s.TEXTURE_2D,1,U,G.width,G.height):e.texImage2D(s.TEXTURE_2D,0,U,G.width,G.height,0,at,Q,null));else if(C.isDataTexture)if(X.length>0){rt&&_t&&e.texStorage2D(s.TEXTURE_2D,Ht,U,X[0].width,X[0].height);for(let ut=0,te=X.length;ut<te;ut++)Y=X[ut],rt?Tt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,Y.width,Y.height,at,Q,Y.data):e.texImage2D(s.TEXTURE_2D,ut,U,Y.width,Y.height,0,at,Q,Y.data);C.generateMipmaps=!1}else rt?(_t&&e.texStorage2D(s.TEXTURE_2D,Ht,U,G.width,G.height),Tt&&gt(C,G,at,Q)):e.texImage2D(s.TEXTURE_2D,0,U,G.width,G.height,0,at,Q,G.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){rt&&_t&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,U,X[0].width,X[0].height,G.depth);for(let ut=0,te=X.length;ut<te;ut++)if(Y=X[ut],C.format!==ni)if(at!==null)if(rt){if(Tt)if(C.layerUpdates.size>0){let Rt=Zh(Y.width,Y.height,C.format,C.type);for(let wt of C.layerUpdates){let se=Y.data.subarray(wt*Rt/Y.data.BYTES_PER_ELEMENT,(wt+1)*Rt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,wt,Y.width,Y.height,1,at,se)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,Y.width,Y.height,G.depth,at,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,U,Y.width,Y.height,G.depth,0,Y.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Tt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,Y.width,Y.height,G.depth,at,Q,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ut,U,Y.width,Y.height,G.depth,0,at,Q,Y.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{rt&&_t&&e.texStorage2D(s.TEXTURE_2D,Ht,U,X[0].width,X[0].height);for(let ut=0,te=X.length;ut<te;ut++)Y=X[ut],C.format!==ni?at!==null?rt?Tt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,Y.width,Y.height,at,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,ut,U,Y.width,Y.height,0,Y.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Tt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,Y.width,Y.height,at,Q,Y.data):e.texImage2D(s.TEXTURE_2D,ut,U,Y.width,Y.height,0,at,Q,Y.data)}else if(C.isDataArrayTexture)if(rt){if(_t&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,U,G.width,G.height,G.depth),Tt)if(C.layerUpdates.size>0){let ut=Zh(G.width,G.height,C.format,C.type);for(let te of C.layerUpdates){let Rt=G.data.subarray(te*ut/G.data.BYTES_PER_ELEMENT,(te+1)*ut/G.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,G.width,G.height,1,at,Q,Rt)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,at,Q,G.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,U,G.width,G.height,G.depth,0,at,Q,G.data);else if(C.isData3DTexture)rt?(_t&&e.texStorage3D(s.TEXTURE_3D,Ht,U,G.width,G.height,G.depth),Tt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,at,Q,G.data)):e.texImage3D(s.TEXTURE_3D,0,U,G.width,G.height,G.depth,0,at,Q,G.data);else if(C.isFramebufferTexture){if(_t)if(rt)e.texStorage2D(s.TEXTURE_2D,Ht,U,G.width,G.height);else{let ut=G.width,te=G.height;for(let Rt=0;Rt<Ht;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,U,ut,te,0,at,Q,null),ut>>=1,te>>=1}}else if(C.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ut=s.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),G.hasAttribute("drawable")||G.setAttribute("drawable",""),G.parentNode!==ut){ut.appendChild(G),h.add(C),ut.onpaint=se=>{let Ue=se.changedElements;for(let Tn of h)Ue.includes(Tn.image)&&(Tn.needsUpdate=!0)},ut.requestPaint();return}let te;try{te=ut.getElementImageDefaultSize(G)}catch(se){if(se.name!=="InvalidStateError")throw se;ut.requestPaint();return}let Rt=Math.ceil(te.width),wt=Math.ceil(te.height);if(Rt===0||wt===0)return;(_t||N.__width!==Rt||N.__height!==wt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Rt,wt,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=Rt,N.__height=wt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,G,{width:Rt,height:wt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(X.length>0){if(rt&&_t){let ut=Wt(X[0]);e.texStorage2D(s.TEXTURE_2D,Ht,U,ut.width,ut.height)}for(let ut=0,te=X.length;ut<te;ut++)Y=X[ut],rt?Tt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,at,Q,Y):e.texImage2D(s.TEXTURE_2D,ut,U,at,Q,Y);C.generateMipmaps=!1}else if(rt){if(_t){let ut=Wt(G);e.texStorage2D(s.TEXTURE_2D,Ht,U,ut.width,ut.height)}Tt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at,Q,G)}else e.texImage2D(s.TEXTURE_2D,0,U,at,Q,G);w(C)&&C.mipmapsAutoUpdate===!0&&b(pt),k.__version=bt.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function At(N,C,J){if(C.image.length!==6)return;let pt=Ut(N,C),ot=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+J);let bt=n.get(ot);if(ot.version!==bt.__version||pt===!0){e.activeTexture(s.TEXTURE0+J);let k=me.getPrimaries(me.workingColorSpace),z=C.colorSpace===Di?null:me.getPrimaries(C.colorSpace),G=C.colorSpace===Di||k===z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let at=C.isCompressedTexture||C.image[0].isCompressedTexture,Q=C.image[0]&&C.image[0].isDataTexture,U=[];for(let wt=0;wt<6;wt++)!at&&!Q?U[wt]=_(C.image[wt],!0,i.maxCubemapSize):U[wt]=Q?C.image[wt].image:C.image[wt],U[wt]=Ot(C,U[wt]);let Y=U[0],X=r.convert(C.format,C.colorSpace),rt=r.convert(C.type),_t=E(C.internalFormat,X,rt,C.normalized,C.colorSpace),Tt=C.isVideoTexture!==!0,Ht=bt.__version===void 0||pt===!0,ut=ot.dataReady,te=M(C,Y);Et(s.TEXTURE_CUBE_MAP,C);let Rt;if(C.isDepthTexture){if(_t=x(C.format===gi,C.type),Ht)if(Tt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,_t,Y.width,Y.height);else for(let wt=0;wt<6;wt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,Y.width,Y.height,0,X,rt,null)}else if(at){Tt&&Ht&&e.texStorage2D(s.TEXTURE_CUBE_MAP,te,_t,Y.width,Y.height);for(let wt=0;wt<6;wt++){Rt=U[wt].mipmaps;for(let se=0;se<Rt.length;se++){let Ue=Rt[se];C.format!==ni?X!==null?Tt?ut&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se,0,0,Ue.width,Ue.height,X,Ue.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se,_t,Ue.width,Ue.height,0,Ue.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se,0,0,Ue.width,Ue.height,X,rt,Ue.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se,_t,Ue.width,Ue.height,0,X,rt,Ue.data)}}}else{if(Rt=C.mipmaps,Tt&&Ht){Rt.length>0&&te++;let wt=Wt(U[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,te,_t,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Q){Tt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,U[wt].width,U[wt].height,X,rt,U[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,U[wt].width,U[wt].height,0,X,rt,U[wt].data);for(let se=0;se<Rt.length;se++){let Tn=Rt[se].image[wt].image;Tt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se+1,0,0,Tn.width,Tn.height,X,rt,Tn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se+1,_t,Tn.width,Tn.height,0,X,rt,Tn.data)}}else{Tt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,X,rt,U[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,X,rt,U[wt]);for(let se=0;se<Rt.length;se++){let Ue=Rt[se];Tt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se+1,0,0,X,rt,Ue.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,se+1,_t,X,rt,Ue.image[wt])}}}w(C)&&C.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),bt.__version=ot.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function vt(N,C,J,pt,ot,bt){let k=r.convert(J.format,J.colorSpace),z=r.convert(J.type),G=E(J.internalFormat,k,z,J.normalized,J.colorSpace),at=n.get(C),Q=n.get(J);if(Q.__renderTarget=C,!at.__hasExternalTextures){let U=Math.max(1,C.width>>bt),Y=Math.max(1,C.height>>bt);ot===s.TEXTURE_3D||ot===s.TEXTURE_2D_ARRAY?e.texImage3D(ot,bt,G,U,Y,C.depth,0,k,z,null):e.texImage2D(ot,bt,G,U,Y,0,k,z,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),Mt(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,ot,Q.__webglTexture,0,be(C)):(ot===s.TEXTURE_2D||ot>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pt,ot,Q.__webglTexture,bt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(N,C,J){if(s.bindRenderbuffer(s.RENDERBUFFER,N),C.depthBuffer){let pt=C.depthTexture,ot=pt&&pt.isDepthTexture?pt.type:null,bt=x(C.stencilBuffer,ot),k=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Mt(C)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be(C),bt,C.width,C.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,be(C),bt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,bt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,k,s.RENDERBUFFER,N)}else{let pt=C.textures;for(let ot=0;ot<pt.length;ot++){let bt=pt[ot],k=r.convert(bt.format,bt.colorSpace),z=r.convert(bt.type),G=E(bt.internalFormat,k,z,bt.normalized,bt.colorSpace);Mt(C)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be(C),G,C.width,C.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,be(C),G,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,G,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(N,C,J){let pt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(C.depthTexture);ot.__renderTarget=C;let bt=pt?C.depthTexture.image[0]:C.depthTexture.image;(!ot.__webglTexture||bt.width!==C.width||bt.height!==C.height)&&(bt.width=C.width,bt.height=C.height,C.depthTexture.needsUpdate=!0),pt?dt(C.depthTexture,0):lt(C.depthTexture,0);let k=ot.__webglTexture,z=be(C),G=pt?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,at=C.depthTexture.format===gi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(C.depthTexture.format===fi)Mt(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,G,k,0,z):s.framebufferTexture2D(s.FRAMEBUFFER,at,G,k,0);else if(C.depthTexture.format===gi)Mt(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,G,k,0,z):s.framebufferTexture2D(s.FRAMEBUFFER,at,G,k,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(N){let C=n.get(N),J=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let pt=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),pt){let ot=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,pt.removeEventListener("dispose",ot)};pt.addEventListener("dispose",ot),C.__depthDisposeCallback=ot}C.__boundDepthTexture=pt}if(N.depthTexture&&!C.__autoAllocateDepthBuffer)if(J)for(let pt=0;pt<6;pt++)Nt(C.__webglFramebuffer[pt],N,pt);else N.texture.mipmaps.length>0?Nt(C.__webglFramebuffer[0],N,0):Nt(C.__webglFramebuffer,N,0);else if(J){C.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[pt]),C.__webglDepthbuffer[pt]===void 0)C.__webglDepthbuffer[pt]=s.createRenderbuffer(),Xt(C.__webglDepthbuffer[pt],N,!1);else{let ot=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=C.__webglDepthbuffer[pt];s.bindRenderbuffer(s.RENDERBUFFER,bt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,bt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),Xt(C.__webglDepthbuffer,N,!1);else{let ot=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,bt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,bt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function re(N,C,J){let pt=n.get(N);C!==void 0&&vt(pt.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&ie(N)}function ce(N){let C=N.texture,J=n.get(N),pt=n.get(C);N.addEventListener("dispose",T),I(N);let ot=N.textures,bt=N.isWebGLCubeRenderTarget===!0,k=ot.length>1;if(k||(pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture()),pt.__version=C.version,a.memory.textures++),bt){J.__webglFramebuffer=[];for(let z=0;z<6;z++)if(C.mipmaps.length>0){J.__webglFramebuffer[z]=[];for(let G=0;G<C.mipmaps.length;G++)J.__webglFramebuffer[z][G]=s.createFramebuffer()}else J.__webglFramebuffer[z]=s.createFramebuffer()}else{if(C.mipmaps.length>0){J.__webglFramebuffer=[];for(let z=0;z<C.mipmaps.length;z++)J.__webglFramebuffer[z]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(k)for(let z=0,G=ot.length;z<G;z++){let at=n.get(ot[z]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),a.memory.textures++)}if(N.samples>0&&Mt(N)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let z=0;z<ot.length;z++){let G=ot[z];J.__webglColorRenderbuffer[z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[z]);let at=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),U=E(G.internalFormat,at,Q,G.normalized,G.colorSpace,N.isXRRenderTarget===!0),Y=be(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,U,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+z,s.RENDERBUFFER,J.__webglColorRenderbuffer[z])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),Xt(J.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(bt){e.bindTexture(s.TEXTURE_CUBE_MAP,pt.__webglTexture),Et(s.TEXTURE_CUBE_MAP,C);for(let z=0;z<6;z++)if(C.mipmaps.length>0)for(let G=0;G<C.mipmaps.length;G++)vt(J.__webglFramebuffer[z][G],N,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+z,G);else vt(J.__webglFramebuffer[z],N,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);w(C)?b(s.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(k){for(let z=0,G=ot.length;z<G;z++){let at=ot[z],Q=n.get(at),U=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(U=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(U,Q.__webglTexture),Et(U,at),vt(J.__webglFramebuffer,N,at,s.COLOR_ATTACHMENT0+z,U,0),w(at)&&b(U)}e.unbindTexture()}else{let z=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(z=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(z,pt.__webglTexture),Et(z,C),C.mipmaps.length>0)for(let G=0;G<C.mipmaps.length;G++)vt(J.__webglFramebuffer[G],N,C,s.COLOR_ATTACHMENT0,z,G);else vt(J.__webglFramebuffer,N,C,s.COLOR_ATTACHMENT0,z,0);w(C)?b(z):C.mipmaps.length>0&&s.texParameteri(z,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&ie(N)}function H(N){let C=N.textures;for(let J=0,pt=C.length;J<pt;J++){let ot=C[J];if(w(ot)&&ot.mipmapsAutoUpdate===!0){let bt=A(N),k=n.get(ot).__webglTexture;e.bindTexture(bt,k),b(bt),e.unbindTexture()}}}let Ie=[];function oe(N){if(N.samples>0){if(Mt(N)===!1){let C=N.textures,J=N.width,pt=N.height,ot=s.COLOR_BUFFER_BIT,bt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,k=n.get(N),z=C.length>1;if(z)for(let at=0;at<C.length;at++)e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,k.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,k.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let at=0;at<C.length;at++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ot|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ot|=s.STENCIL_BUFFER_BIT)),z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,k.__webglColorRenderbuffer[at]);let Q=n.get(C[at]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Q,0)}s.blitFramebuffer(0,0,J,pt,0,0,J,pt,ot,s.NEAREST),l===!0&&(Ie.length=0,Ie.push(s.COLOR_ATTACHMENT0+at),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Ie.push(bt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),z)for(let at=0;at<C.length;at++){e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,k.__webglColorRenderbuffer[at]);let Q=n.get(C[at]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,k.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,Q,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let C=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function be(N){return Math.min(i.maxSamples,N.samples)}function Mt(N){let C=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function kt(N){let C=a.render.frame;f.get(N)!==C&&(f.set(N,C),N.update())}function Ot(N,C){let J=N.colorSpace,pt=N.format,ot=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==xs&&J!==Di&&(me.getTransfer(J)===we?(pt!==ni||ot!==Un)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",J)),C}function Wt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=mt,this.resetTextureUnits=$,this.getTextureUnits=st,this.setTextureUnits=et,this.setTexture2D=lt,this.setTexture2DArray=ft,this.setTexture3D=St,this.setTextureCube=dt,this.rebindTextures=re,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Mt,this.dispose=D}function k_(s,t){function e(n,i=Di){let r,a=me.getTransfer(i);if(n===Un)return s.UNSIGNED_BYTE;if(n===al)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Dh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Uh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lh)return s.BYTE;if(n===Nh)return s.SHORT;if(n===dr)return s.UNSIGNED_SHORT;if(n===rl)return s.INT;if(n===ti)return s.UNSIGNED_INT;if(n===Fn)return s.FLOAT;if(n===ei)return s.HALF_FLOAT;if(n===Fh)return s.ALPHA;if(n===Oh)return s.RGB;if(n===ni)return s.RGBA;if(n===fi)return s.DEPTH_COMPONENT;if(n===gi)return s.DEPTH_STENCIL;if(n===ll)return s.RED;if(n===cl)return s.RED_INTEGER;if(n===ji)return s.RG;if(n===hl)return s.RG_INTEGER;if(n===ul)return s.RGBA_INTEGER;if(n===da||n===pa||n===ma||n===ga)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===dl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===xl||n===vl||n===_l||n===yl||n===xa||n===Ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===xl)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_l)return r.COMPRESSED_R11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xa)return r.COMPRESSED_RG11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bl||n===Sl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Nl||n===Dl||n===Ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fl||n===Ol||n===Bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fl)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===kl||n===va||n===Hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var H_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G_=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:H_,fragmentShader:G_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends di{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,d=null,u=null,p=null,g=typeof XRWebGLBinding<"u",m=new cu,v={},_=e.getContextAttributes(),w=null,b=null,A=[],E=[],x=new yt,M=null,I=null,y=new We;y.viewport=new Ae;let S=new We;S.viewport=new Ae;let T=[y,S],R=new nl,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let lt=A[K];return lt===void 0&&(lt=new ir,A[K]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(K){let lt=A[K];return lt===void 0&&(lt=new ir,A[K]=lt),lt.getGripSpace()},this.getHand=function(K){let lt=A[K];return lt===void 0&&(lt=new ir,A[K]=lt),lt.getHandSpace()};function O(K){let lt=E.indexOf(K.inputSource);if(lt===-1)return;let ft=A[lt];ft!==void 0&&(ft.update(K.inputSource,K.frame,c||a),ft.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",q);for(let K=0;K<A.length;K++){let lt=E[K];lt!==null&&(E[K]=null,A[K].disconnect(lt))}L=null,D=null,m.reset();for(let K in v)delete v[K];if(t.setRenderTarget(w),u=null,d=null,h=null,i=null,b=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),I!==null){let K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",F),i.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,St=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=_.stencil?gi:fi,St=_.stencil?Ts:ti);let Ft={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ft),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new sn(d.textureWidth,d.textureHeight,{format:ni,type:Un,depthTexture:new Pi(d.textureWidth,d.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ft={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,ft),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new sn(u.framebufferWidth,u.framebufferHeight,{format:ni,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),mt.setContext(i),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(K){for(let lt=0;lt<K.removed.length;lt++){let ft=K.removed[lt],St=E.indexOf(ft);St>=0&&(E[St]=null,A[St].disconnect(ft))}for(let lt=0;lt<K.added.length;lt++){let ft=K.added[lt],St=E.indexOf(ft);if(St===-1){for(let Ft=0;Ft<A.length;Ft++)if(Ft>=E.length){E.push(ft),St=Ft;break}else if(E[Ft]===null){E[Ft]=ft,St=Ft;break}if(St===-1)break}let dt=A[St];dt&&dt.connect(ft)}}function W(K,lt){lt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(lt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let lt=K.near,ft=K.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),R.near=S.near=y.near=lt,R.far=S.far=y.far=ft,(L!==R.near||D!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,D=R.far),R.layers.mask=K.layers.mask|6,y.layers.mask=R.layers.mask&-5,S.layers.mask=R.layers.mask&-3;let St=K.parent,dt=R.cameras;W(R,St);for(let Ft=0;Ft<dt.length;Ft++)W(dt[Ft],St);R.projectionMatrix.copy(y.projectionMatrix),R.projectionMatrixInverse.copy(y.projectionMatrixInverse),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),$(K,R,St)};function $(K,lt,ft){ft===null?K.matrix.copy(lt.matrixWorld):(K.matrix.copy(ft.matrixWorld),K.matrix.invert(),K.matrix.multiply(lt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=To*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(K){return v[K]};let st=null;function et(K,lt){if(f=lt.getViewerPose(c||a),p=lt,f!==null){let ft=f.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let St=!1;ft.length!==R.cameras.length&&(R.cameras.length=0,St=!0);for(let xt=0;xt<ft.length;xt++){let Et=ft[xt],Ut=null;if(u!==null)Ut=u.getViewport(Et);else{let gt=h.getViewSubImage(d,Et);Ut=gt.viewport,xt===0&&(t.setRenderTargetTextures(b,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(b))}let it=T[xt];it===void 0&&(it=new We,it.layers.enable(xt),it.viewport=new Ae,T[xt]=it),it.matrix.fromArray(Et.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Et.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),xt===0&&(R.matrix.copy(it.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),St===!0&&R.cameras.push(it)}let dt=i.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let xt=h.getDepthInformation(ft[0]);xt&&xt.isValid&&xt.texture&&m.init(xt,i.renderState)}if(dt&&dt.includes("camera-access")&&g){t.state.unbindTexture(),h=n.getBinding();for(let xt=0;xt<ft.length;xt++){let Et=ft[xt].camera;if(Et){let Ut=v[Et];Ut||(Ut=new Jr,v[Et]=Ut);let it=h.getCameraImage(Et);Ut.sourceTexture=it}}}}for(let ft=0;ft<A.length;ft++){let St=E[ft],dt=A[ft];St!==null&&dt!==void 0&&dt.update(St,lt,c||a)}st&&st(K,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}let mt=new Kd;mt.setAnimationLoop(et),this.setAnimationLoop=function(K){st=K},this.dispose=function(){}}},V_=new Dt,ap=new ne;ap.set(-1,0,0,0,1,0,0,0,1);function W_(s,t){function e(m,v){m.matrixAutoUpdate===!0&&m.updateMatrix(),v.value.copy(m.matrix)}function n(m,v){v.color.getRGB(m.fogColor.value,Xh(s)),v.isFog?(m.fogNear.value=v.near,m.fogFar.value=v.far):v.isFogExp2&&(m.fogDensity.value=v.density)}function i(m,v,_,w,b){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(m,v):v.isMeshLambertMaterial?(r(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(m,v),h(m,v)):v.isMeshPhongMaterial?(r(m,v),f(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(m,v),d(m,v),v.isMeshPhysicalMaterial&&u(m,v,b)):v.isMeshMatcapMaterial?(r(m,v),p(m,v)):v.isMeshDepthMaterial?r(m,v):v.isMeshDistanceMaterial?(r(m,v),g(m,v)):v.isMeshNormalMaterial?r(m,v):v.isLineBasicMaterial?(a(m,v),v.isLineDashedMaterial&&o(m,v)):v.isPointsMaterial?l(m,v,_,w):v.isSpriteMaterial?c(m,v):v.isShadowMaterial?(m.color.value.copy(v.color),m.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(m,v){m.opacity.value=v.opacity,v.color&&m.diffuse.value.copy(v.color),v.emissive&&m.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(m.map.value=v.map,e(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,e(v.alphaMap,m.alphaMapTransform)),v.bumpMap&&(m.bumpMap.value=v.bumpMap,e(v.bumpMap,m.bumpMapTransform),m.bumpScale.value=v.bumpScale,v.side===an&&(m.bumpScale.value*=-1)),v.normalMap&&(m.normalMap.value=v.normalMap,e(v.normalMap,m.normalMapTransform),m.normalScale.value.copy(v.normalScale),v.side===an&&m.normalScale.value.negate()),v.displacementMap&&(m.displacementMap.value=v.displacementMap,e(v.displacementMap,m.displacementMapTransform),m.displacementScale.value=v.displacementScale,m.displacementBias.value=v.displacementBias),v.emissiveMap&&(m.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,m.emissiveMapTransform)),v.specularMap&&(m.specularMap.value=v.specularMap,e(v.specularMap,m.specularMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest);let _=t.get(v),w=_.envMap,b=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ap),m.reflectivity.value=v.reflectivity,m.ior.value=v.ior,m.refractionRatio.value=v.refractionRatio),v.lightMap&&(m.lightMap.value=v.lightMap,m.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,m.lightMapTransform)),v.aoMap&&(m.aoMap.value=v.aoMap,m.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,m.aoMapTransform))}function a(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,v.map&&(m.map.value=v.map,e(v.map,m.mapTransform))}function o(m,v){m.dashSize.value=v.dashSize,m.totalSize.value=v.dashSize+v.gapSize,m.scale.value=v.scale}function l(m,v,_,w){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.size.value=v.size*_,m.scale.value=w*.5,v.map&&(m.map.value=v.map,e(v.map,m.uvTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,e(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function c(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.rotation.value=v.rotation,v.map&&(m.map.value=v.map,e(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,e(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function f(m,v){m.specular.value.copy(v.specular),m.shininess.value=Math.max(v.shininess,1e-4)}function h(m,v){v.gradientMap&&(m.gradientMap.value=v.gradientMap)}function d(m,v){m.metalness.value=v.metalness,v.metalnessMap&&(m.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,m.metalnessMapTransform)),m.roughness.value=v.roughness,v.roughnessMap&&(m.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,m.roughnessMapTransform)),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)}function u(m,v,_){m.ior.value=v.ior,v.diffuseRoughness>0&&(m.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),v.sheen>0&&(m.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),m.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(m.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,m.sheenColorMapTransform)),v.sheenRoughnessMap&&(m.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,m.sheenRoughnessMapTransform))),v.clearcoat>0&&(m.clearcoat.value=v.clearcoat,m.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(m.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,m.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(m.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===an&&m.clearcoatNormalScale.value.negate())),v.dispersion>0&&(m.dispersion.value=v.dispersion),v.retroreflectivity>0&&(m.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(m.iridescence.value=v.iridescence,m.iridescenceIOR.value=v.iridescenceIOR,m.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(m.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,m.iridescenceMapTransform)),v.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),v.transmission>0&&(m.transmission.value=v.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),v.transmissionMap&&(m.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,m.transmissionMapTransform)),m.thickness.value=v.thickness,v.thicknessMap&&(m.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=v.attenuationDistance,m.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(m.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(m.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=v.specularIntensity,m.specularColor.value.copy(v.specularColor),v.specularColorMap&&(m.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,m.specularColorMapTransform)),v.specularIntensityMap&&(m.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,v){v.matcap&&(m.matcap.value=v.matcap)}function g(m,v){let _=t.get(v).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function X_(s,t,e,n){let i={},r={};function a(_,w){let b=w.program;n.uniformBlockBinding(_,b,i[_.id])}function o(_,w){let b=i[_.id];b===void 0&&(p(_),b=l(_),i[_.id]=b,_.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(_,A);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let w=s.createBuffer(),b=_.__size,A=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,b,A),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(_){let w=i[_.id],b=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let E=0,x=b.length;E<x;E++){let M=b[E];if(Array.isArray(M))for(let I=0,y=M.length;I<y;I++)f(M[I],E,I,A);else f(M,E,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,w,b,A){if(d(_,w,b,A)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let I=0;I<x.length;I++){let y=x[I],S=g(y,!0);h(y,_.__data,M),M+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,_.__data)}}function h(_,w,b){typeof _=="number"||typeof _=="boolean"?w[b]=_:_.isMatrix3?(w[b]=_.elements[0],w[b+1]=_.elements[1],w[b+2]=_.elements[2],w[b+3]=0,w[b+4]=_.elements[3],w[b+5]=_.elements[4],w[b+6]=_.elements[5],w[b+7]=0,w[b+8]=_.elements[6],w[b+9]=_.elements[7],w[b+10]=_.elements[8],w[b+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-b),b):_.toArray(w,b)}function d(_,w,b,A){let E=_.value,x=w+"_"+b;if(Array.isArray(E)){A[x]===void 0&&(A[x]=[]);let M=A[x],I=!1;for(let y=0;y<E.length;y++)u(E[y],M,y)===!0&&(I=!0);return I}return u(E,A,x)}function u(_,w,b){if(w[b]===void 0)return typeof _=="number"||typeof _=="boolean"?w[b]=_:ArrayBuffer.isView(_)?w[b]=_.slice():w[b]=_.clone(),!0;{let A=w[b];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return w[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){let w=_.uniforms,b=0,A=16;for(let x=0,M=w.length;x<M;x++){let I=Array.isArray(w[x])?w[x]:[w[x]];for(let y=0,S=I.length;y<S;y++){let T=I[y],R=Array.isArray(T.value)?T.value:[T.value],L=Array.isArray(w[x])||Array.isArray(T.value),D=b;for(let F=0,q=R.length;F<q;F++){let W=R[F],$=g(W,L),st=b%A,et=st%$.boundary,mt=st+et;b+=et,mt!==0&&A-mt<$.storage&&(b+=A-mt),F===0&&(D=b),b+=$.storage}let O=T.type==="int"?Int32Array:T.type==="uint"?Uint32Array:Float32Array;T.__data=new O((b-D)/Float32Array.BYTES_PER_ELEMENT),T.__offset=D}}let E=b%A;return E>0&&(b+=A-E),_.__size=b,_.__cache={},this}function g(_,w){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let w=_.target;w.removeEventListener("dispose",m),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function v(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:v}}var q_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function Y_(){return xi===null&&(xi=new _s(q_,16,16,ji,ei),xi.name="DFG_LUT",xi.minFilter=Ye,xi.magFilter=Ye,xi.wrapS=hi,xi.wrapT=hi,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var $l=class{constructor(t={}){let{canvas:e=md(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Un}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=u,m=new Set([ul,hl,cl]),v=new Set([Un,ti,dr,Ts,al,ol]),_=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,x=[],M=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1,T=null,R=null,L=null,D=null;this._outputColorSpace=In;let O=0,F=0,q=null,W=-1,$=null,st=new Ae,et=new Ae,mt=null,K=new Yt(0),lt=0,ft=e.width,St=e.height,dt=1,Ft=null,Jt=null,xt=new Ae(0,0,ft,St),Et=new Ae(0,0,ft,St),Ut=!1,it=new ys,gt=new Po,ct=!1,At=!1,vt=new Dt,Xt=new B,Nt=new Ae,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function ce(){return q===null?dt:1}let H=n;function Ie(P,V){return e.getContext(P,V)}let oe,be,Mt,kt,Ot,Wt,N,C,J,pt,ot,bt,k,z,G,at,Q,U,Y,X,rt,_t,Tt;try{let P={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),H===null){let V="webgl2";if(H=Ie(V,P),H===null)throw Ie(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(P){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),jt("WebGLRenderer: "+P.message),P}function Ht(){oe=new sv(H),oe.init(),rt=new k_(H,oe),be=new Yx(H,oe,t,rt),Mt=new B_(H,oe),be.reversedDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),R=H.createFramebuffer(),L=H.createFramebuffer(),D=H.createFramebuffer(),kt=new ov(H),Ot=new w_,Wt=new z_(H,oe,Mt,Ot,be,rt,kt),N=new iv(y),C=new a0(H),_t=new Xx(H,C),J=new rv(H,C,kt,_t),pt=new cv(H,J,C,_t,kt),U=new lv(H,be,Wt),G=new Zx(Ot),ot=new S_(y,N,oe,be,_t,G),bt=new W_(y,Ot),k=new T_,z=new L_(oe),Q=new Wx(y,N,Mt,pt,p,l),at=new O_(y,pt,be),Tt=new X_(H,kt,be,Mt),Y=new qx(H,oe,kt),X=new av(H,oe,kt),kt.programs=ot.programs,y.capabilities=be,y.extensions=oe,y.properties=Ot,y.renderLists=k,y.shadowMap=at,y.state=Mt,y.info=kt}g!==Un&&(I=new uv(g,e.width,e.height,o,i,r));let ut=new hu(y,H);this.xr=ut,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let P=oe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=oe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(P){P===void 0||P===dt||(dt=P,this.setSize(ft,St,!1))},this.getSize=function(P){return P.set(ft,St)},this.setSize=function(P,V,nt=!0){if(ut.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=P,St=V,e.width=Math.floor(P*dt),e.height=Math.floor(V*dt),nt===!0&&(e.style.width=P+"px",e.style.height=V+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(ft*dt,St*dt).floor()},this.setDrawingBufferSize=function(P,V,nt){ft=P,St=V,dt=nt,e.width=Math.floor(P*nt),e.height=Math.floor(V*nt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,P,V)},this.setEffects=function(P){if(g===Un){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let V=0;V<P.length;V++)if(P[V].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(st)},this.getViewport=function(P){return P.copy(xt)},this.setViewport=function(P,V,nt,j){P.isVector4?xt.set(P.x,P.y,P.z,P.w):xt.set(P,V,nt,j),Mt.viewport(st.copy(xt).multiplyScalar(ce()).round())},this.getScissor=function(P){return P.copy(Et)},this.setScissor=function(P,V,nt,j){P.isVector4?Et.set(P.x,P.y,P.z,P.w):Et.set(P,V,nt,j),Mt.scissor(et.copy(Et).multiplyScalar(ce()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(P){Mt.setScissorTest(Ut=P)},this.setOpaqueSort=function(P){Ft=P},this.setTransparentSort=function(P){Jt=P},this.getClearColor=function(P){return P.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor(...arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha(...arguments)},this.clear=function(P=!0,V=!0,nt=!0){let j=0;if(P){let tt=!1;if(q!==null){let Ct=q.texture.format;tt=m.has(Ct)}if(tt){let Ct=q.texture.type,Bt=v.has(Ct),Pt=Q.getClearColor(),Lt=Q.getClearAlpha(),qt=Pt.r,ee=Pt.g,ye=Pt.b;Bt?(_[0]=qt,_[1]=ee,_[2]=ye,_[3]=Lt,H.clearBufferuiv(H.COLOR,0,_)):(w[0]=qt,w[1]=ee,w[2]=ye,w[3]=Lt,H.clearBufferiv(H.COLOR,0,w))}else j|=H.COLOR_BUFFER_BIT}V&&(j|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(j|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&H.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),T=P},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),I!==null&&I.dispose(),Q.dispose(),k.dispose(),z.dispose(),Wt.dispose(),Ot.dispose(),N.dispose(),pt.dispose(),J.dispose(),_t.dispose(),Tt.dispose(),ot.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Hu),ut.removeEventListener("sessionend",Gu),cs.stop()};function te(P){P.preventDefault(),Hr("WebGLRenderer: Context Lost."),S=!0}function Rt(){Hr("WebGLRenderer: Context Restored."),S=!1;let P=kt.autoReset,V=at.enabled,nt=at.autoUpdate,j=at.needsUpdate,tt=at.type;Ht(),kt.autoReset=P,at.enabled=V,at.autoUpdate=nt,at.needsUpdate=j,at.type=tt}function wt(P){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function se(P){let V=P.target;V.removeEventListener("dispose",se),Ue(V)}function Ue(P){Tn(P),Ot.remove(P)}function Tn(P){let V=Ot.get(P).programs;V!==void 0&&(V.forEach(function(nt){ot.releaseProgram(nt)}),(P.isShaderMaterial||P.isNodeMaterial)&&ot.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,nt,j,tt,Ct){V===null&&(V=ie);let Bt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Pt=Xp(P,V,nt,j,tt);Mt.setMaterial(j,Bt);let Lt=nt.index,qt=1;if(j.wireframe===!0){if(Lt=J.getWireframeAttribute(nt),Lt===void 0)return;qt=2}let ee=nt.drawRange,ye=nt.attributes.position,Vt=ee.start*qt,pe=(ee.start+ee.count)*qt;Ct!==null&&(Vt=Math.max(Vt,Ct.start*qt),pe=Math.min(pe,(Ct.start+Ct.count)*qt)),Lt!==null?(Vt=Math.max(Vt,0),pe=Math.min(pe,Lt.count)):ye!=null&&(Vt=Math.max(Vt,0),pe=Math.min(pe,ye.count));let He=pe-Vt;if(He<0||He===1/0)return;_t.setup(tt,j,Pt,nt,Lt);let Re,Te=Y;if(Lt!==null&&(Re=C.get(Lt),Te=X,Te.setIndex(Re)),tt.isMesh)j.wireframe===!0?(Mt.setLineWidth(j.wireframeLinewidth*ce()),Te.setMode(H.LINES)):Te.setMode(H.TRIANGLES);else if(tt.isLine){let ln=j.linewidth;ln===void 0&&(ln=1),Mt.setLineWidth(ln*ce()),tt.isLineSegments?Te.setMode(H.LINES):tt.isLineLoop?Te.setMode(H.LINE_LOOP):Te.setMode(H.LINE_STRIP)}else tt.isPoints?Te.setMode(H.POINTS):tt.isSprite&&Te.setMode(H.TRIANGLES);if(tt.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Te.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let ln=tt._multiDrawStarts,zt=tt._multiDrawCounts,_n=tt._multiDrawCount,Se=Lt?C.get(Lt).bytesPerElement:1,hs=Ot.get(j).currentProgram.getUniforms();for(let cn=0;cn<_n;cn++)hs.setValue(H,"_gl_DrawID",cn),Te.render(ln[cn]/Se,zt[cn])}else if(tt.isInstancedMesh)Te.renderInstances(Vt,He,tt.count);else if(nt.isInstancedBufferGeometry){let ln=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,zt=Math.min(nt.instanceCount,ln);Te.renderInstances(Vt,He,zt)}else Te.render(Vt,He)};function ku(P,V,nt,j){T!==null&&P.isNodeMaterial&&T.setObject(j,P),ct===!0&&G.setState(P,nt,!1),P.transparent===!0&&P.side===de&&P.forceSinglePass===!1?(P.side=an,P.needsUpdate=!0,Tr(P,V,j),P.side=Ki,P.needsUpdate=!0,Tr(P,V,j),P.side=de):Tr(P,V,j)}this.compile=function(P,V,nt=null){nt===null&&(nt=P),T!==null&&T.renderStart(P,V,nt),E=z.get(nt),E.init(V),M.push(E),nt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(V.layers)&&(E.pushLight(tt),tt.castShadow&&E.pushShadow(tt))}),P!==nt&&P.traverseVisible(function(tt){tt.isLight&&tt.layers.test(V.layers)&&(E.pushLight(tt),tt.castShadow&&E.pushShadow(tt))}),E.setupLights(),T!==null&&T.updateLights(E.state.lightsArray),At=this.localClippingEnabled,ct=G.init(this.clippingPlanes,At),ct===!0&&G.setGlobalState(this.clippingPlanes,V),T!==null&&at.render(E.state.shadowsArray,nt,V);let j=new Set;return P.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Ct=tt.material;if(Ct)if(Array.isArray(Ct))for(let Bt=0;Bt<Ct.length;Bt++){let Pt=Ct[Bt];ku(Pt,nt,V,tt),j.add(Pt)}else ku(Ct,nt,V,tt),j.add(Ct)}),E=M.pop(),T!==null&&T.renderEnd(),j},this.compileAsync=function(P,V,nt=null){let j=this.compile(P,V,nt);return new Promise(tt=>{function Ct(){if(j.forEach(function(Bt){let Lt=Ot.get(Bt).currentProgram;(Lt===void 0||Lt.isReady())&&j.delete(Bt)}),j.size===0){tt(P);return}setTimeout(Ct,10)}oe.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Ic=null;function Vp(P){Ic&&Ic(P)}function Hu(){cs.stop()}function Gu(){cs.start()}let cs=new Kd;cs.setAnimationLoop(Vp),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(P){Ic=P,ut.setAnimationLoop(P),P===null?cs.stop():cs.start()},ut.addEventListener("sessionstart",Hu),ut.addEventListener("sessionend",Gu),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;T!==null&&T.renderStart(P,V);let nt=ut.enabled===!0&&ut.isPresenting===!0,j=I!==null&&(q===null||nt)&&I.begin(y,q);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(V),V=ut.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,V,q),E=z.get(P,M.length),E.init(V),E.state.textureUnits=Wt.getTextureUnits(),M.push(E),vt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?gt.setFromArrayCamera(V):it.setFromProjectionMatrix(vt,Gn,V.reversedDepth),At=this.localClippingEnabled,ct=G.init(this.clippingPlanes,At),A=k.get(P,x.length),A.init(),x.push(A),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Bt=y.xr.getDepthSensingMesh();Bt!==null&&Lc(Bt,V,-1/0,y.sortObjects)}Lc(P,V,0,y.sortObjects),A.finish(),T!==null&&T.updateLights(E.state.lightsArray),y.sortObjects===!0&&A.sort(Ft,Jt),re=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,re&&Q.addToRenderList(A,P),this.info.autoReset===!0&&this.info.reset(),ct===!0&&G.beginShadows();let tt=E.state.shadowsArray;if(at.render(tt,P,V),ct===!0&&G.endShadows(),(j&&I.hasRenderPass())===!1){let Bt=A.opaque,Pt=A.transmissive;if(E.setupLights(),V.isArrayCamera){let Lt=V.cameras;if(Pt.length>0)for(let qt=0,ee=Lt.length;qt<ee;qt++){let ye=Lt[qt];Wu(Bt,Pt,P,ye)}re&&Q.render(P);for(let qt=0,ee=Lt.length;qt<ee;qt++){let ye=Lt[qt];Vu(A,P,ye,ye.viewport)}}else Pt.length>0&&Wu(Bt,Pt,P,V),re&&Q.render(P),Vu(A,P,V)}q!==null&&F===0&&(Wt.updateMultisampleRenderTarget(q),Wt.updateRenderTargetMipmap(q)),j&&I.end(y),P.isScene===!0&&P.onAfterRender(y,P,V),_t.resetDefaultState(),W=-1,$=null,M.pop(),M.length>0?(E=M[M.length-1],Wt.setTextureUnits(E.state.textureUnits),ct===!0&&G.setGlobalState(y.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,T!==null&&T.renderEnd()};function Lc(P,V,nt,j){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)nt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)E.pushLight(P),P.castShadow&&E.pushShadow(P);else if(P.isSprite){let Bt=V.isArrayCamera?gt:it;if(!P.frustumCulled||P.intersectsFrustum(Bt)){j&&Nt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(vt);let Pt=pt.update(P),Lt=P.material;Lt.visible&&A.push(P,Pt,Lt,nt,Nt.z,null,V)}}else if(P.isMesh||P.isLine||P.isPoints){let Bt=V.isArrayCamera?gt:it;if(!P.frustumCulled||P.intersectsFrustum(Bt)){let Pt=pt.update(P),Lt=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Nt.copy(P.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Nt.copy(Pt.boundingSphere.center)),Nt.applyMatrix4(P.matrixWorld).applyMatrix4(vt)),Array.isArray(Lt)){let qt=Pt.groups;for(let ee=0,ye=qt.length;ee<ye;ee++){let Vt=qt[ee],pe=Lt[Vt.materialIndex];pe&&pe.visible&&A.push(P,Pt,pe,nt,Nt.z,Vt,V)}}else Lt.visible&&A.push(P,Pt,Lt,nt,Nt.z,null,V)}}}let Ct=P.children;for(let Bt=0,Pt=Ct.length;Bt<Pt;Bt++)Lc(Ct[Bt],V,nt,j)}function Vu(P,V,nt,j){let{opaque:tt,transmissive:Ct,transparent:Bt}=P;E.setupLightsView(nt),ct===!0&&G.setGlobalState(y.clippingPlanes,nt),j&&Mt.viewport(st.copy(j)),tt.length>0&&Da(tt,V,nt),Ct.length>0&&Da(Ct,V,nt),Bt.length>0&&Da(Bt,V,nt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Wu(P,V,nt,j){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[j.id]===void 0){let Vt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[j.id]=new sn(1,1,{generateMipmaps:!0,type:Vt?ei:Un,minFilter:Ni,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let Ct=E.state.transmissionRenderTarget[j.id],Bt=j.viewport||st;Ct.setSize(Bt.z*y.transmissionResolutionScale,Bt.w*y.transmissionResolutionScale);let Pt=y.getRenderTarget(),Lt=y.getActiveCubeFace(),qt=y.getActiveMipmapLevel();y.setRenderTarget(Ct),y.getClearColor(K),lt=y.getClearAlpha(),lt<1&&y.setClearColor(16777215,.5),y.clear(),re&&Q.render(nt);let ee=y.toneMapping;y.toneMapping=mi;let ye=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),E.setupLightsView(j),ct===!0&&G.setGlobalState(y.clippingPlanes,j),Da(P,nt,j),Wt.updateMultisampleRenderTarget(Ct),Wt.updateRenderTargetMipmap(Ct),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let pe=0,He=V.length;pe<He;pe++){let Re=V[pe],{object:Te,geometry:ln,material:zt,group:_n}=Re;if(zt.side===de&&Te.layers.test(j.layers)){let Se=zt.side;zt.side=an,zt.needsUpdate=!0,Xu(Te,nt,j,ln,zt,_n),zt.side=Se,zt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Wt.updateMultisampleRenderTarget(Ct),Wt.updateRenderTargetMipmap(Ct))}y.setRenderTarget(Pt,Lt,qt),y.setClearColor(K,lt),ye!==void 0&&(j.viewport=ye),y.toneMapping=ee}function Da(P,V,nt){let j=V.isScene===!0?V.overrideMaterial:null;for(let tt=0,Ct=P.length;tt<Ct;tt++){let Bt=P[tt],{object:Pt,geometry:Lt,group:qt}=Bt,ee=Bt.material;ee.allowOverride===!0&&j!==null&&(ee=j),Pt.layers.test(nt.layers)&&Xu(Pt,V,nt,Lt,ee,qt)}}function Xu(P,V,nt,j,tt,Ct){T!==null&&tt.isNodeMaterial&&T.setObject(P,tt),P.onBeforeRender(y,V,nt,j,tt,Ct),P.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),tt.onBeforeRender(y,V,nt,j,P,Ct),tt.transparent===!0&&tt.side===de&&tt.forceSinglePass===!1?(tt.side=an,tt.needsUpdate=!0,y.renderBufferDirect(nt,V,j,tt,P,Ct),tt.side=Ki,tt.needsUpdate=!0,y.renderBufferDirect(nt,V,j,tt,P,Ct),tt.side=de):y.renderBufferDirect(nt,V,j,tt,P,Ct),P.onAfterRender(y,V,nt,j,tt,Ct)}function qu(P){let V=0;for(let nt of P)nt.texture!==null&&V++;return V}function Tr(P,V,nt){V.isScene!==!0&&(V=ie);let j=Ot.get(P),tt=E.state.lights,Ct=E.state.shadowsArray,Bt=tt.state.version,Pt=ot.getParameters(P,tt.state,Ct,V,nt,E.state.lightProbeGridArray),Lt=ot.getProgramCacheKey(Pt),qt=j.programs;j.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?V.environment:null,j.fog=V.fog;let ee=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;j.envMap=N.get(P.envMap||j.environment,ee),j.envMapRotation=j.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,qt===void 0&&(P.addEventListener("dispose",se),qt=new Map,j.programs=qt,j.programVariants=new Map);let ye=qt.get(Lt);if(ye!==void 0){if(j.currentProgram===ye&&j.lightsStateVersion===Bt)return Zu(P,Pt),ye}else Pt.uniforms=ot.getUniforms(P),T!==null&&P.isNodeMaterial&&T.build(P,nt,Pt),P.onBeforeCompile(Pt,y),ye=ot.acquireProgram(Pt,Lt),qt.set(Lt,ye),j.uniforms=Pt.uniforms;let Vt=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Vt.clippingPlanes=G.uniform),Zu(P,Pt),j.needsLights=Yp(P),j.lightsStateVersion=Bt,j.needsLights&&(Vt.ambientLightColor.value=tt.state.ambient,Vt.sunLights.value=tt.state.sun,Vt.sunLightShadows.value=tt.state.sunShadow,Vt.directionalLights.value=tt.state.directional,Vt.directionalLightShadows.value=tt.state.directionalShadow,Vt.spotLights.value=tt.state.spot,Vt.spotLightShadows.value=tt.state.spotShadow,Vt.rectAreaLights.value=tt.state.rectArea,Vt.ltc_1.value=tt.state.rectAreaLTC1,Vt.ltc_2.value=tt.state.rectAreaLTC2,Vt.pointLights.value=tt.state.point,Vt.pointLightShadows.value=tt.state.pointShadow,Vt.hemisphereLights.value=tt.state.hemi,Vt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Vt.sunShadowCascade.value=tt.state.sunShadowCascade,Vt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Vt.spotLightMatrix.value=tt.state.spotLightMatrix,Vt.spotLightMap.value=tt.state.spotLightMap,Vt.pointShadowMatrix.value=tt.state.pointShadowMatrix),j.numLightProbeGrids=qu(E.state.lightProbeGridArray),j.currentProgram=ye,j.uniformsList=null,ye}function Wp(P,V,nt,j,tt){let Ct=Ot.get(P),Bt=Ct.currentProgram.id+","+j+","+tt,Pt=Ct.programVariants.get(Bt);return Pt===void 0?(Pt=Tr(P,V,nt),Ct.programVariants.set(Bt,Pt)):(Ct.currentProgram=Pt,Ct.uniformsList=null,Ct.outputColorSpace=j,Ct.toneMapping=tt),Pt}function Yu(P){if(P.uniformsList===null){let V=P.currentProgram.getUniforms();P.uniformsList=pr.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function Zu(P,V){let nt=Ot.get(P);nt.outputColorSpace=V.outputColorSpace,nt.batching=V.batching,nt.batchingColor=V.batchingColor,nt.instancing=V.instancing,nt.instancingColor=V.instancingColor,nt.instancingMorph=V.instancingMorph,nt.skinning=V.skinning,nt.morphTargets=V.morphTargets,nt.morphNormals=V.morphNormals,nt.morphColors=V.morphColors,nt.morphTargetsCount=V.morphTargetsCount,nt.numClippingPlanes=V.numClippingPlanes,nt.numIntersection=V.numClipIntersection,nt.vertexAlphas=V.vertexAlphas,nt.vertexTangents=V.vertexTangents,nt.toneMapping=V.toneMapping}function Xp(P,V,nt,j,tt){V.isScene!==!0&&(V=ie),Wt.resetTextureUnits();let Ct=V.fog,Bt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?V.environment:null,Pt=q===null?y.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:me.workingColorSpace,Lt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,qt=N.get(j.envMap||Bt,Lt),ee=j.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ye=!!nt.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Vt=!!nt.morphAttributes.position,pe=!!nt.morphAttributes.normal,He=!!nt.morphAttributes.color,Re=mi;j.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Re=y.toneMapping);let Te=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,ln=Te!==void 0?Te.length:0,zt=Ot.get(j),_n=E.state.lights;if(ct===!0&&(At===!0||P!==$)){let Le=P===$&&j.id===W;G.setState(j,P,Le)}let Se=!1,hs=!1;j.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==_n.state.version||tt.isBatchedMesh&&zt.batching===!1||!tt.isBatchedMesh&&zt.batching===!0||tt.isBatchedMesh&&zt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&zt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&zt.instancing===!1||!tt.isInstancedMesh&&zt.instancing===!0||tt.isSkinnedMesh&&zt.skinning===!1||!tt.isSkinnedMesh&&zt.skinning===!0||tt.isInstancedMesh&&zt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&zt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&zt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&zt.instancingMorph===!1&&tt.morphTexture!==null||zt.envMap!==qt||j.fog===!0&&zt.fog!==Ct||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==G.numPlanes||zt.numIntersection!==G.numIntersection)||zt.vertexAlphas!==ee||zt.vertexTangents!==ye||zt.morphTargets!==Vt||zt.morphNormals!==pe||zt.morphColors!==He||zt.morphTargetsCount!==ln||zt.numLightProbeGrids!==qu(E.state.lightProbeGridArray)?Se=!0:(zt.outputColorSpace!==Pt||zt.toneMapping!==Re)&&(hs=!0):(Se=!0,zt.__version=j.version);let cn=zt.currentProgram;(Se===!0||hs===!0)&&(cn=hs===!0?Wp(j,V,tt,Pt,Re):Tr(j,V,tt),T&&j.isNodeMaterial&&T.onUpdateProgram(j,cn,zt));let Ua=!1,ki=!1,us=!1,Me=cn.getUniforms(),en=zt.uniforms;if(Mt.useProgram(cn.program)&&(Ua=!0,ki=!0,us=!0),j.id!==W&&(W=j.id,ki=!0),Ua||$!==P){Mt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Me.setValue(H,"projectionMatrix",P.projectionMatrix),Me.setValue(H,"viewMatrix",P.matrixWorldInverse);let $e=Me.map.cameraPosition;$e!==void 0&&$e.setValue(H,Xt.setFromMatrixPosition(P.matrixWorld)),be.logarithmicDepthBuffer&&Me.setValue(H,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Me.setValue(H,"isOrthographic",P.isOrthographicCamera===!0),$!==P&&($=P,ki=!0,us=!0)}if(zt.needsLights&&(_n.state.sunShadowMap.length>0&&Me.setValue(H,"sunShadowMap",_n.state.sunShadowMap,Wt),_n.state.directionalShadowMap.length>0&&Me.setValue(H,"directionalShadowMap",_n.state.directionalShadowMap,Wt),_n.state.spotShadowMap.length>0&&Me.setValue(H,"spotShadowMap",_n.state.spotShadowMap,Wt),_n.state.pointShadowMap.length>0&&Me.setValue(H,"pointShadowMap",_n.state.pointShadowMap,Wt)),tt.isSkinnedMesh){Me.setOptional(H,tt,"bindMatrix"),Me.setOptional(H,tt,"bindMatrixInverse");let Le=tt.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),Me.setValue(H,"boneTexture",Le.boneTexture,Wt))}tt.isBatchedMesh&&(Me.setOptional(H,tt,"batchingTexture"),Me.setValue(H,"batchingTexture",tt._matricesTexture,Wt),Me.setOptional(H,tt,"batchingIdTexture"),Me.setValue(H,"batchingIdTexture",tt._indirectTexture,Wt),Me.setOptional(H,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Me.setValue(H,"batchingColorTexture",tt._colorsTexture,Wt));let Zn=nt.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&U.update(tt,nt,cn),(ki||zt.receiveShadow!==tt.receiveShadow)&&(zt.receiveShadow=tt.receiveShadow,Me.setValue(H,"receiveShadow",tt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&V.environment!==null&&(en.envMapIntensity.value=V.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=Y_()),ki){if(Me.setValue(H,"toneMappingExposure",y.toneMappingExposure),zt.needsLights&&qp(en,us),Ct&&j.fog===!0&&bt.refreshFogUniforms(en,Ct),bt.refreshMaterialUniforms(en,j,dt,St,E.state.transmissionRenderTarget[P.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Le=b,$e=0;for(let oi of E.state.lightProbeGridArray)oi.texture!==null&&(Le.textures[$e]=oi.texture,Le.min[$e]=oi.boundingBox.min,Le.max[$e]=oi.boundingBox.max,Le.resolution[$e]=oi.resolution,Le.intensity[$e]=oi.intensity,$e++);for(let oi in Le)Le[oi].length=$e;en.probesSH.value=Le.textures,en.probesMin.value=Le.min,en.probesMax.value=Le.max,en.probesResolution.value=Le.resolution,en.probesIntensity.value=Le.intensity}pr.upload(H,Yu(zt),en,Wt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(pr.upload(H,Yu(zt),en,Wt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Me.setValue(H,"center",tt.center),Me.setValue(H,"modelViewMatrix",tt.modelViewMatrix),Me.setValue(H,"normalMatrix",tt.normalMatrix),Me.setValue(H,"modelMatrix",tt.matrixWorld),j.uniformsGroups!==void 0){let Le=j.uniformsGroups;for(let $e=0,oi=Le.length;$e<oi;$e++){let Ku=Le[$e];Tt.update(Ku,cn),Tt.bind(Ku,cn)}}return cn}function qp(P,V){P.ambientLightColor.needsUpdate=V,P.sunLights.needsUpdate=V,P.sunLightShadows.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function Yp(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(P,V,nt){let j=Ot.get(P);j.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ot.get(P.texture).__webglTexture=V,Ot.get(P.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:nt,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,V){let nt=Ot.get(P);nt.__webglFramebuffer=V,nt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(P,V=0,nt=0){q=P,O=V,F=nt;let j=null,tt=!1,Ct=!1;if(P){let Pt=Ot.get(P);if(Pt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(H.FRAMEBUFFER,Pt.__webglFramebuffer),st.copy(P.viewport),et.copy(P.scissor),mt=P.scissorTest,Mt.viewport(st),Mt.scissor(et),Mt.setScissorTest(mt),W=-1;return}else if(Pt.__webglFramebuffer===void 0)Wt.setupRenderTarget(P);else if(Pt.__hasExternalTextures)Wt.rebindTextures(P,Ot.get(P.texture).__webglTexture,Ot.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ee=P.depthTexture;if(Pt.__boundDepthTexture!==ee){if(ee!==null&&Ot.has(ee)&&(P.width!==ee.image.width||P.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(P)}}let Lt=P.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Ct=!0);let qt=Ot.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(qt[V])?j=qt[V][nt]:j=qt[V],tt=!0):P.samples>0&&Wt.useMultisampledRTT(P)===!1?j=Ot.get(P).__webglMultisampledFramebuffer:Array.isArray(qt)?j=qt[nt]:j=qt,st.copy(P.viewport),et.copy(P.scissor),mt=P.scissorTest}else st.copy(xt).multiplyScalar(dt).round(),et.copy(Et).multiplyScalar(dt).round(),mt=Ut;if(nt!==0&&(j=R),Mt.bindFramebuffer(H.FRAMEBUFFER,j)&&Mt.drawBuffers(P,j),Mt.viewport(st),Mt.scissor(et),Mt.setScissorTest(mt),tt){let Pt=Ot.get(P.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pt.__webglTexture,nt)}else if(Ct){let Pt=V;for(let Lt=0;Lt<P.textures.length;Lt++){let qt=Ot.get(P.textures[Lt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Lt,qt.__webglTexture,nt,Pt)}}else if(P!==null&&nt!==0){let Pt=Ot.get(P.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Pt.__webglTexture,nt)}W=-1};function $u(P){let V=Ot.get(P);return(V.__readFormat!==P.format||V.__readType!==P.type)&&(V.__readFormat=P.format,V.__readType=P.type,V.__formatReadable=be.textureFormatReadable(P.format),V.__typeReadable=be.textureTypeReadable(P.type)),V}this.readRenderTargetPixels=function(P,V,nt,j,tt,Ct,Bt,Pt=0){if(!(P&&P.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Ot.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Bt!==void 0&&(Lt=Lt[Bt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let qt=Mt.getBoundFramebuffer(H.READ_FRAMEBUFFER);Mt.bindFramebuffer(H.READ_FRAMEBUFFER,Lt);try{let ee=P.textures[Pt],ye=ee.format,Vt=ee.type;P.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pt);let pe=$u(ee);if(pe.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-j&&nt>=0&&nt<=P.height-tt&&H.readPixels(V,nt,j,tt,rt.convert(ye),rt.convert(Vt),Ct)}finally{Mt.bindFramebuffer(H.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(P,V,nt,j,tt,Ct,Bt,Pt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Ot.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Bt!==void 0&&(Lt=Lt[Bt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(V>=0&&V<=P.width-j&&nt>=0&&nt<=P.height-tt){let qt=Mt.getBoundFramebuffer(H.READ_FRAMEBUFFER);Mt.bindFramebuffer(H.READ_FRAMEBUFFER,Lt);let ee=P.textures[Pt],ye=ee.format,Vt=ee.type;P.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pt);let pe=$u(ee);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,He),H.bufferData(H.PIXEL_PACK_BUFFER,Ct.byteLength,H.STREAM_READ),H.readPixels(V,nt,j,tt,rt.convert(ye),rt.convert(Vt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(H.READ_FRAMEBUFFER,qt);let Re=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await xd(H,Re,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,He),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ct),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(He),H.deleteSync(Re),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,V=null,nt=0){let j=Math.pow(2,-nt),tt=Math.floor(P.image.width*j),Ct=Math.floor(P.image.height*j),Bt=V!==null?V.x:0,Pt=V!==null?V.y:0;Wt.setTexture2D(P,0),Mt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,nt,0,0,Bt,Pt,tt,Ct),Mt.unbindTexture()},this.copyTextureToTexture=function(P,V,nt=null,j=null,tt=0,Ct=0){let Bt,Pt,Lt,qt,ee,ye,Vt,pe,He,Re=P.isCompressedTexture?P.mipmaps[Ct]:P.image;if(nt!==null)Bt=nt.max.x-nt.min.x,Pt=nt.max.y-nt.min.y,Lt=nt.isBox3?nt.max.z-nt.min.z:1,qt=nt.min.x,ee=nt.min.y,ye=nt.isBox3?nt.min.z:0;else{let Me=Math.pow(2,-tt);Bt=Math.floor(P.width*Me),Pt=Math.floor(P.height*Me),P.isDataArrayTexture?Lt=Re.depth:P.isData3DTexture?Lt=Math.floor(Re.depth*Me):Lt=1,qt=0,ee=0,ye=0}j!==null?(Vt=j.x,pe=j.y,He=j.z):(Vt=0,pe=0,He=0);let Te=rt.convert(V.format),ln=rt.convert(V.type),zt;V.isData3DTexture?(Wt.setTexture3D(V,0),zt=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Wt.setTexture2DArray(V,0),zt=H.TEXTURE_2D_ARRAY):(Wt.setTexture2D(V,0),zt=H.TEXTURE_2D),Mt.activeTexture(H.TEXTURE0),Mt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),Mt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Mt.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let _n=Mt.getParameter(H.UNPACK_ROW_LENGTH),Se=Mt.getParameter(H.UNPACK_IMAGE_HEIGHT),hs=Mt.getParameter(H.UNPACK_SKIP_PIXELS),cn=Mt.getParameter(H.UNPACK_SKIP_ROWS),Ua=Mt.getParameter(H.UNPACK_SKIP_IMAGES);Mt.pixelStorei(H.UNPACK_ROW_LENGTH,Re.width),Mt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Re.height),Mt.pixelStorei(H.UNPACK_SKIP_PIXELS,qt),Mt.pixelStorei(H.UNPACK_SKIP_ROWS,ee),Mt.pixelStorei(H.UNPACK_SKIP_IMAGES,ye);let ki=P.isDataArrayTexture||P.isData3DTexture,us=V.isDataArrayTexture||V.isData3DTexture;if(P.isDepthTexture){let Me=Ot.get(P),en=Ot.get(V),Zn=Ot.get(Me.__renderTarget),Le=Ot.get(en.__renderTarget);Mt.bindFramebuffer(H.READ_FRAMEBUFFER,Zn.__webglFramebuffer),Mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let $e=0;$e<Lt;$e++)ki&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ot.get(P).__webglTexture,tt,ye+$e),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ot.get(V).__webglTexture,Ct,He+$e)),H.blitFramebuffer(qt,ee,qt+Bt,ee+Pt,Vt,pe,Vt+Bt,pe+Pt,H.DEPTH_BUFFER_BIT,H.NEAREST);Mt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(tt!==0||P.isRenderTargetTexture||Ot.has(P)){let Me=Ot.get(P),en=Ot.get(V);Mt.bindFramebuffer(H.READ_FRAMEBUFFER,L),Mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,D);for(let Zn=0;Zn<Lt;Zn++)ki?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Me.__webglTexture,tt,ye+Zn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Me.__webglTexture,tt),us?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,en.__webglTexture,Ct,He+Zn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,en.__webglTexture,Ct),tt!==0?H.blitFramebuffer(qt,ee,qt+Bt,ee+Pt,Vt,pe,Vt+Bt,pe+Pt,H.COLOR_BUFFER_BIT,H.NEAREST):us?H.copyTexSubImage3D(zt,Ct,Vt,pe,He+Zn,qt,ee,Bt,Pt):H.copyTexSubImage2D(zt,Ct,Vt,pe,qt,ee,Bt,Pt);Mt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else us?P.isDataTexture||P.isData3DTexture?H.texSubImage3D(zt,Ct,Vt,pe,He,Bt,Pt,Lt,Te,ln,Re.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(zt,Ct,Vt,pe,He,Re.width,Re.height,Lt,Te,Re.data):H.texSubImage3D(zt,Ct,Vt,pe,He,Bt,Pt,Lt,Te,ln,Re):P.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ct,Vt,pe,Bt,Pt,Te,ln,Re.data):P.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ct,Vt,pe,Re.width,Re.height,Te,Re.data):H.texSubImage2D(H.TEXTURE_2D,Ct,Vt,pe,Bt,Pt,Te,ln,Re);Mt.pixelStorei(H.UNPACK_ROW_LENGTH,_n),Mt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Se),Mt.pixelStorei(H.UNPACK_SKIP_PIXELS,hs),Mt.pixelStorei(H.UNPACK_SKIP_ROWS,cn),Mt.pixelStorei(H.UNPACK_SKIP_IMAGES,Ua),Ct===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(zt),Mt.unbindTexture()},this.initRenderTarget=function(P){Ot.get(P).__webglFramebuffer===void 0&&Wt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Wt.setTextureCube(P,0):P.isData3DTexture?Wt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Wt.setTexture2DArray(P,0):Wt.setTexture2D(P,0),Mt.unbindTexture()},this.resetState=function(){O=0,F=0,q=null,Mt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};me.enabled=!1;var Z_={u2:Uint16Array,i2:Int16Array,u1:Uint8Array,f4:Float32Array,u4:Uint32Array,i4:Int32Array};async function op(s,t){let e=await fetch(s);if(!e.ok)throw new Error("\uB9F5 \uD30C\uC77C\uC744 \uBC1B\uC9C0 \uBABB\uD588\uC5B4\uC694 ("+e.status+")");let n=+e.headers.get("content-length")||17e5,i=[],r=0,a=e.body.getReader();for(;;){let{done:p,value:g}=await a.read();if(p)break;i.push(g),r+=g.length,t(Math.min(1,r/n))}let o=new Blob(i),l=new Uint8Array(await o.slice(0,2).arrayBuffer()),c;l[0]===31&&l[1]===139?c=await new Response(o.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():c=await o.arrayBuffer();let f=new DataView(c).getUint32(0,!0),h=JSON.parse(new TextDecoder().decode(new Uint8Array(c,4,f))),d=4+f;d+=(4-d%4)%4;let u={meta:h.meta};for(let p in h)if(p!=="meta"){let[g,m,v]=h[p];u[p]=new Z_[v](c,d+g,m)}return u}var jl=class{constructor(t){var f;this.D=t;let e=t.eh,n=t.ep;this.p=n,this.edges=[];let i=this.out=Array.from({length:t.meta.nodes},()=>[]);this.grid=new Map;for(let h=0,d=0;d<e.length;h++,d+=12){let u={i:h,a:e[d],b:e[d+1],o:e[d+2],n:e[d+3],dir:e[d+4],lanes:e[d+5],w:e[d+6]/100,lw:e[d+7]/100,name:t.meta.names[e[d+8]],spd:e[d+9],cls:e[d+10],link:e[d+11],sig:[],cum:null,len:0,hi:0};u.cum=new Float32Array(u.n);for(let g=0;g<u.n;g++){let m=(u.o+g)*3;u.hi=Math.max(u.hi,n[m+1]),g&&(u.len+=Math.hypot(n[m]-n[m-3],n[m+2]-n[m-1]),u.cum[g]=u.len,this.addCell(u,g-1))}let p=u.tg=new Float32Array(u.n*2);for(let g=0;g<u.n;g++){let m=0,v=0;for(let w of[g-1,g])if(w>=0&&w<u.n-1){let b=(u.o+w)*3,A=n[b+3]-n[b],E=n[b+5]-n[b+2],x=Math.hypot(A,E)||1;m+=A/x,v+=E/x}let _=Math.hypot(m,v)||1;p[g*2]=m/_,p[g*2+1]=v/_}if(u.hi>0){u.sl=new Float32Array(u.n);for(let g=0;g<u.n;g++){let m=Math.max(0,g-1),v=Math.min(u.n-1,g+1),_=(w,b)=>(n[(u.o+b)*3+1]-n[(u.o+w)*3+1])/(u.cum[b]-u.cum[w]||1);if(g&&g<u.n-1){let w=u.cum[g]-u.cum[m],b=u.cum[v]-u.cum[g];u.sl[g]=(_(m,g)*b+_(g,v)*w)/(w+b||1)}else u.sl[g]=_(m,v)}}this.edges.push(u),i[u.a].push([u,1]),u.dir||i[u.b].push([u,-1])}let[r,a,o,l,c]=t.meta.mask;Object.assign(this,{mx:r,mz:a,ms:o,mw:l,mh:c});for(let h=0;h<t.by.length;h+=5)((f=this.edges[t.by[h]]).bay||(f.bay=[])).push({b:t.by[h+1],off:t.by[h+2],lb:t.by[h+3],lt:t.by[h+4]});for(let h of this.edges)h.bay?.length>1&&(h.wide=h.len-h.bay.reduce((d,u)=>d+u.off+u.lb,0)<110);this.signals=[];for(let h=0;h<t.sg.length;h+=4){let d={id:h/4,x:t.sg[h],z:t.sg[h+1],ap:[],xw:[]};for(let u=0;u<t.sg[h+3];u++){let p=(t.sg[h+2]+u)*8,g=this.edges[t.sa[p]],m=g.lanes+t.sa[p+6],v=[];for(let w=0;w<m;w++)v.push(t.sa[p+5]>>3*w&7);let _={e:g,dir:t.sa[p+1]?1:-1,ph:t.sa[p+2],off:t.sa[p+3],mv:t.sa[p+4],lanes:v,bay:t.sa[p+6],k:t.sa[p+7]%100/100,sp:t.sa[p+7]>=100,s:d};d.ap.push(_),g.sig.push(_)}this.signals.push(d)}for(let h=0;h<t.xw.length;h+=4)this.signals[t.xw[h]].xw.push({e:this.edges[t.xw[h+1]],b:t.xw[h+2],off:t.xw[h+3]});for(let h of this.signals)this.plan(h)}legAng(t,e){let n={},i=Math.min(25,t.len*.8);this.at(t,e?t.len:0,n);let r=n.x,a=n.z;return this.at(t,e?t.len-i:i,n),Math.atan2(n.z-a,n.x-r)}turn(t,e){let n=e-this.legAng(t.e,t.dir>0)-Math.PI;return n=Math.atan2(Math.sin(n),Math.cos(n)),Math.abs(n)<.7?2:n>=.7&&n<2.6?4:n<=-.7&&n>-2.6?1:0}routes(t){let e={},n={};for(let i of t.s.xw){if(i.e===t.e||i.b&&i.e.dir)continue;let r=this.turn(t,i.ang);if(!r||!(t.mv&r))continue;let a=Math.abs(Math.cos(i.ang-this.legAng(t.e,t.dir>0))),o=(r===2?1-a:a)+(i.e.link?1:0);o>=n[r]||(n[r]=o,e[r]={e:i.e,dir:i.b?-1:1,s0:Math.min(Math.max(2,i.off-3),i.e.len*.7)})}return e}plan(t){for(let r of t.xw)r.ang=this.legAng(r.e,r.b);for(let r of t.ap)r.rt=this.routes(r);let e=t.phases=[],n=(r,a,o)=>{(r.length||a.length)&&e.push({S:new Set(r),L:new Set(a),d:o})};for(let r of[0,1]){let a=t.ap.filter(u=>u.ph===r),o=a.filter(u=>!(u.mv&2)),l=a.filter(u=>u.mv&2),c=l.filter(u=>u.mv&1),h=(l.some(u=>u.e.cls===1)?24:18)+t.id%4*2,d=c.some(u=>u.sp);if(l.length)if(!c.length)n(l,[],h);else if(!d&&c.every(u=>u.lanes[0]===1)){let u=c.length===1&&l.length>1?c:[];l.length===1?n(l,c,h):t.id%3?(n(l,[],h),n(u,c,11)):(n(u,c,11),n(l,[],h))}else if(!d&&l.every(u=>u.lanes.length===1)&&l.length>1)n(l,[],h),c.forEach(u=>u.perm=!0);else for(let u of l)n([u],u.mv&1?[u]:[],17);for(let u of o)n([],[u],14)}e.length===1&&e.push({S:new Set,L:new Set,d:14});for(let r of e)r.R=new Set;let i=0;for(let r of e)r.t=i,i+=r.d+4;t.cy=i,t.of=t.id*17.3%i;for(let r of t.xw)r.on=e.map(a=>!t.ap.some(o=>{let l=a.S.has(o),c=a.L.has(o);if(!l&&!c)return!1;if(Math.cos(this.legAng(o.e,o.dir>0)-r.ang)>.8)return!0;let f=this.turn(o,r.ang);return f===2&&l||f===1&&c}));for(let r of t.ap){if(r.rs=!1,r.lanes[r.lanes.length-1]!==4||!(r.mv&2)||!r.rt[4])continue;let a=t.xw.find(o=>o.e===r.rt[4].e);a&&(e.forEach((o,l)=>{!a.on[l]&&!t.ap.some(c=>c!==r&&(this.turn(c,a.ang)===2&&o.S.has(c)||this.turn(c,a.ang)===1&&(o.L.has(c)||c.perm&&o.S.has(c))))&&o.R.add(r)}),r.rs=e.some(o=>o.R.has(r)))}}inBay(t,e){return!!t.bay?.some(n=>(n.b?t.len-e:e)<n.off+n.lb+n.lt*.4)}bayAt(t,e){if(!t.bay)return 0;if(t.wide)return 1;let n=0;for(let i of t.bay){let r=i.b?t.len-e:e,a=(i.off+i.lb+i.lt-r)/i.lt;n=Math.max(n,a<0?0:a>1?1:a)}return n*n*(3-2*n)}hAt(t,e,n,i){let r=this.p,a=(t.o+e)*3+1,o=r[a],l=r[a+3];if(!t.sl)return o+(l-o)*n;let c=n*n,f=c*n;return o*(2*f-3*c+1)+l*(3*c-2*f)+i*(t.sl[e]*(f-2*c+n)+t.sl[e+1]*(f-c))}addCell(t,e){let n=this.p,i=(t.o+e)*3,r=t.w/2+2,a=Math.min(n[i],n[i+3])-r,o=Math.max(n[i],n[i+3])+r,l=Math.min(n[i+2],n[i+5])-r,c=Math.max(n[i+2],n[i+5])+r;for(let f=Math.floor(a/32);f<=Math.floor(o/32);f++)for(let h=Math.floor(l/32);h<=Math.floor(c/32);h++){let d=f*4096+h,u=this.grid.get(d);u||this.grid.set(d,u=[]),u.push(t,e)}}each(t,e,n){let i=this.grid.get(Math.floor(t/32)*4096+Math.floor(e/32));if(!i)return;let r=this.p;for(let a=0;a<i.length;a+=2){let o=i[a],l=i[a+1],c=(o.o+l)*3,f=r[c+3]-r[c],h=r[c+5]-r[c+2],d=f*f+h*h||1,u=((t-r[c])*f+(e-r[c+2])*h)/d,p=u;u=u<0?0:u>1?1:u;let g=t-r[c]-f*u,m=e-r[c+2]-h*u,v=Math.sqrt(d),_=Math.hypot(g,m),w=-h*g+f*m>=0?1:-1;n(o,o.cum[l]+v*u,_*w,this.hAt(o,l,u,v),f/v,h/v,l===0&&p<0||l===o.n-2&&p>1?Math.abs(p-u)*v:0)}}nearest(t,e,n,i=1.2,r=0,a=0){let o=null,l=1e9;return this.each(t,e,(c,f,h,d,u,p)=>{if(Math.abs(d-n)>i)return;let g=Math.max(0,Math.abs(h)-c.w/2)*3+Math.abs(h)*.3+c.cls*.4;if(r||a){let m=u*r+p*a;g+=(1-(c.dir?m:Math.abs(m)))*4}g<l&&(l=g,o={e:c,s:f,lat:h,h:d,dx:u,dz:p})}),o}surface(t,e,n,i=0,r=0,a=null){let o=null,l=null,c=1e9,f=null,h=1e9,d=!1,u=0,p=0,g=null,m=null,v=0,_=0,w=0,b=0,A=0,E=0,x=()=>{if(!m)return;let M=m,I=w,y=Math.abs(v)-(M.w/2+(M.bay?1.5*this.bayAt(M,_):0)+(I>.5?-.15:.3)),S=Math.abs(I-n),T={e:M,h:I,lat:v,over:y,dx:b,dz:A};if(M===a&&y<=.5&&E<=.25&&S<1&&(o=T),y<=0)if(S<.75)if(E>.25||M.dir&&I>.3&&b*i+A*r<-.6)(!g||S<Math.abs(g.h-n))&&(g=T);else{let R=Math.min(1.5,.02-y)**2;u+=I*R,p+=R,S<c&&(c=S,l=T)}else I>n&&I<n+2.4&&(d=!0);S<1.4&&y<h&&(h=y,f=T)};if(this.each(t,e,(M,I,y,S,T,R,L)=>{M!==m&&(x(),m=null),(!m||Math.abs(y)<Math.abs(v))&&(m=M,v=y,_=I,w=S,b=T,A=R,E=L)}),x(),o&&a.hi>.06&&(o.over<=0||l))return{ok:!0,h:o.h,road:o};if(l){if(l.e.hi>.06||n>.4)return{ok:!0,h:u/p,road:l};let M=l.over<-.3?0:this.raised(t,e);return{ok:!0,h:M*.14,road:l,raised:M>.02&&M<.98}}return g?{ok:!0,h:g.h,road:g}:n>.8?{ok:!1,rail:f,h:n}:d?{ok:!1,rail:null,h:n}:this.blocked(t,e)?{ok:!1,rail:null,h:0}:this.flat(t,e)}flat(t,e){let n=this.raised(t,e);return{ok:!0,h:n*.14,road:null,raised:n>.02&&n<.98,pave:n>.5}}raised(t,e){let[n,i,r,a]=this.D.meta.rz,o=this.D.rz,l=r+7>>3,c=(g,m)=>g<0||m<0||g>=r||m>=a?0:o[m*l+(g>>3)]>>7-(g&7)&1;t-=n+.5,e-=i+.5;let f=Math.floor(t),h=Math.floor(e),d=t-f,u=e-h,p=((c(f,h)*(1-d)+c(f+1,h)*d)*(1-u)+(c(f,h+1)*(1-d)+c(f+1,h+1)*d)*u-.5)/.4;return p<=0?0:p>=1?1:p}blocked(t,e){let n=Math.floor((t-this.mx)/this.ms),i=Math.floor((e-this.mz)/this.ms);if(n<0||i<0||n>=this.mw||i>=this.mh)return!0;let r=i*this.mw+n;return(this.D.mask[r>>3]>>7-(r&7)&1)===1}at(t,e,n){let i=this.p,r=t.cum;e=e<0?0:e>t.len?t.len:e;let a=0,o=t.n-1;for(;o-a>1;){let m=a+o>>1;r[m]<=e?a=m:o=m}let l=(t.o+a)*3,c=r[a+1]-r[a]||1,f=(e-r[a])/c;n.x=i[l]+(i[l+3]-i[l])*f,n.y=this.hAt(t,a,f,c),n.z=i[l+2]+(i[l+5]-i[l+2])*f;let h=t.tg,d=a*2,u=h[d]+(h[d+2]-h[d])*f,p=h[d+1]+(h[d+3]-h[d+1])*f,g=Math.sqrt(u*u+p*p)||1;return n.dx=u/g,n.dz=p/g,n}laneOff(t,e,n){let i=t.bay&&n!==void 0?1.5*this.bayAt(t,n):0;return e<0?this.inBay(t,n)?.1:.2+.5*t.lw+i:t.dir?-t.w/2+.4+(e+.5)*t.lw:t.lanes>1||t.cls<3?.2+(e+.5)*t.lw+i:t.w/4}},$_={s:0,l:0,left:0};function Cs(s,t,e=$_){let n=s.s,i=n.phases,r=(t+n.of)%n.cy,a=i.length-1;for(;a&&r<i[a].t;)a--;let o=i[a],l=i[(a+1)%i.length],c=r-o.t-o.d,f=h=>o[h].has(s)?c<0||l[h].has(s)?2:c<3?1:0:0;return e.s=f("S"),e.l=f("L"),e.r=s.rs?f("R"):0,e.left=-c,e}function lp(s,t,e,n){let i=s.phases,r=(e+s.of)%s.cy,a=i.length-1;for(;a&&r<i[a].t;)a--;let o=i[a],l=o.d-(r-o.t);return n.s=!t.on[a]||l<1||r-o.t<1?0:l>o.d*.55?2:1,n.left=Math.ceil(l-1),n}var Ce=s=>new Yt(s),K_={day:{top:Ce("#3f86cf"),hor:Ce("#c9dfe9"),fog:Ce("#bcd3df"),sun:Ce("#fff4dc"),sunD:new B(.5,.75,.45).normalize(),sh:[.5/.75,.45/.75,.34],amb:.62,dif:.5,tint:Ce("#ffffff"),night:0,sea:Ce("#2f6f93")},dusk:{top:Ce("#2b3a78"),hor:Ce("#f59a62"),fog:Ce("#b0849a"),sun:Ce("#ffb27a"),sunD:new B(-.85,.16,.3).normalize(),sh:[-1.7,.6,.24],amb:.5,dif:.5,tint:Ce("#e6cfd8"),night:.55,sea:Ce("#3c4a7a")},night:{top:Ce("#060a1e"),hor:Ce("#232c5c"),fog:Ce("#151c40"),sun:Ce("#8fa4e0"),sunD:new B(.4,.7,-.5).normalize(),sh:[0,0,0],amb:.27,dif:.13,tint:Ce("#aab6ec"),night:1,sea:Ce("#0c1534")}},xe={uTop:{value:Ce("#000")},uHor:{value:Ce("#000")},uFog:{value:Ce("#000")},uSun:{value:Ce("#fff")},uSunD:{value:new B(0,1,0)},uAmb:{value:1},uDif:{value:1},uTint:{value:Ce("#fff")},uNight:{value:0},uSea:{value:Ce("#000")},uTime:{value:0},uFogD:{value:1500},uCar:{value:new Ae},uCarY:{value:0},uBeam:{value:0},uNz:{value:null},uSg:{value:null},uNm:{value:null},uSh:{value:new B}};function up(s){let t=K_[s];xe.uTop.value.copy(t.top),xe.uHor.value.copy(t.hor),xe.uFog.value.copy(t.fog),xe.uSun.value.copy(t.sun),xe.uSunD.value.copy(t.sunD),xe.uAmb.value=t.amb,xe.uDif.value=t.dif,xe.uTint.value.copy(t.tint),xe.uNight.value=t.night,xe.uSea.value.copy(t.sea),xe.uSh.value.set(...t.sh)}var cp=`
uniform vec3 uTop,uHor,uFog,uSun,uSunD,uTint,uSea,uSh; uniform float uAmb,uDif,uNight,uTime,uFogD,uCarY,uBeam; uniform vec4 uCar;
vec3 fogit(vec3 c,vec3 w){ float d=distance(w,cameraPosition); float f=1.-exp(-d/uFogD*sqrt(d/uFogD)); return mix(c,uFog,min(f,.9)); }
vec3 lit(vec3 c,vec3 n){ return c*(uTint*uAmb*(.8+.2*n.y)+uSun*uDif*max(dot(n,uSunD),0.))*1.25; }
float beam(vec3 w){ if(uBeam<.5) return 0.; vec2 d=w.xz-uCar.xy; float f=dot(d,uCar.zw); float s=abs(d.x*uCar.w-d.y*uCar.z);
  float b=smoothstep(1.5,7.,f)*(1.-smoothstep(22.*uBeam,60.*uBeam,f))*(1.-smoothstep(.35,1.,s/(2.2+f*.33))); return b*(1.-smoothstep(1.5,4.,abs(w.y-uCarY))); }`,Pe=(s,t,e={})=>new rn({uniforms:{...xe,...e.uniforms||{}},vertexShader:cp+s,fragmentShader:cp+t,...e,...e.uniforms?{uniforms:{...xe,...e.uniforms}}:{}}),wa=`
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
 p=modelMatrix*p; vW=p.xyz; vN=mat3(modelMatrix)*n; gl_Position=projectionMatrix*viewMatrix*p; }`,Rn=(s={})=>Pe(wa,"varying vec3 vC,vN,vW; void main(){ vec3 n=normalize(vN); vec3 c=lit(vC,n)+vC*beam(vW)*uNight*.8; gl_FragColor=vec4(fogit(c,vW),1.); }",s),mn=(s={})=>Pe(wa,"varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(mix(vC,fogit(vC,vW),.45),1.); }",s),ae=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}add(t,e,n){let i=t,r=this.p.length/3,a=Ce(n),o=new B,l=new ne().getNormalMatrix(e),c=i.attributes.position,f=i.attributes.normal;for(let h=0;h<c.count;h++)o.fromBufferAttribute(c,h).applyMatrix4(e),this.p.push(o.x,o.y,o.z),o.fromBufferAttribute(f,h).applyMatrix3(l).normalize(),this.n.push(o.x,o.y,o.z),this.c.push(a.r,a.g,a.b);if(i.index)for(let h of i.index.array)this.i.push(r+h);else for(let h=0;h<c.count;h++)this.i.push(r+h);return this}box(t,e,n,i,r,a,o,l=0,c=0,f=0){return this.add(hp,new Dt().compose(new B(t,e,n),new fn().setFromEuler(new Vn(c,l,f,"YXZ")),new B(i,r,a)),o)}bar(t,e,n,i){let r=e.clone().sub(t),a=r.length(),o=new fn().setFromUnitVectors(new B(0,1,0),r.normalize());return this.add(hp,new Dt().compose(t.clone().add(e).multiplyScalar(.5),o,new B(n,a,n)),i)}geo(){let t=new fe;return t.setAttribute("position",new Zt(this.p,3)),t.setAttribute("normal",new Zt(this.n,3)),t.setAttribute("color",new Zt(this.c,3)),t.setIndex(this.i),t}},hp=new Xn(1,1,1);function Ql(s,t,e,n,i,r=0){let a=t.attributes.position,o=t.index.array,l=new Map,c=new B;for(let p=0;p<o.length;p+=3){let g=Math.floor((a.getX(o[p])+a.getX(o[p+1])+a.getX(o[p+2]))/3/n)*1e3+Math.floor((a.getZ(o[p])+a.getZ(o[p+1])+a.getZ(o[p+2]))/3/n),m=l.get(g);m||l.set(g,m=[]),m.push(o[p],o[p+1],o[p+2])}let f=new(a.count<65536?Uint16Array:Uint32Array)(o.length),h=new Ee(f,1),d=[],u=0;for(let p of l.values()){f.set(p,u);let g=new fe;for(let _ in t.attributes)g.setAttribute(_,t.attributes[_]);g.setIndex(h),g.setDrawRange(u,p.length),u+=p.length;let m=new Wn;for(let _ of p)m.expandByPoint(c.set(a.getX(_),a.getY(_),a.getZ(_)));g.boundingSphere=m.getBoundingSphere(new Sn);let v=new Qt(g,e);v.renderOrder=r,v.matrixAutoUpdate=!1,v.userData={c:g.boundingSphere.center,r:g.boundingSphere.radius,far:typeof i=="function"?i(m):i},s.add(v),d.push(v)}return d}var J_={transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:0,stencilFunc:ya,stencilZPass:_a,side:de,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-6},xr=Pe(`varying vec3 vW; void main(){ vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
 p=instanceMatrix*p;
#endif
 p=modelMatrix*p; p.xz-=uSh.xy*max(p.y,0.); p.y=.02; vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,"varying vec3 vW; void main(){ float f=1.-smoothstep(250.,520.,distance(vW,cameraPosition)); if(f<=0.) discard; gl_FragColor=vec4(.04,.06,.14,uSh.z*f); }",J_);function tc(s,t,e,n){let i=e;if(e.isInstancedMesh)i=new Ge(e.geometry,xr,1),i.instanceMatrix=e.instanceMatrix,i.frustumCulled=!1,i.userData.of=e;else{let r=new fe;r.setAttribute("position",e.geometry.attributes.position),r.setIndex(e.geometry.index),r.setDrawRange(e.geometry.drawRange.start,e.geometry.drawRange.count);let a=e.geometry.boundingSphere;r.boundingSphere=new Sn(a.center,a.radius+130),i=new Qt(r,xr),i.matrixAutoUpdate=!1,i.userData={c:a.center,r:a.radius,far:n},t.chunks.push(i)}return i.renderOrder=-4,i.layers.set(1),s.add(i),t.shadows.push(i),i}var uu=`
uniform vec3 uPal[22]; uniform sampler2D uNz; varying vec2 vU; varying float vK; varying vec3 vW;
void main(){ int k=int(vK+.5); float u=vU.x;
 if(k==8 && mod(u,8.)>3.2) discard;
 if(k==10 && mod(u,1.)>.5) discard;
 if(k>16&&k<19&&!gl_FrontFacing) discard;
 vec3 c=uPal[k]; if(k>19&&mod(u,6.)<.9) c=vec3(.92);
 vec3 n=vec3(0.,1.,0.); if(k==13) n=vec3(.3,.3,.3); if(k==14) n=vec3(0.,-1.,0.);
 vec3 n1=texture2D(uNz,vW.xz/5.3).rgb,n2=texture2D(uNz,vW.zx/47.).rgb;
 if(k==5||k==9) c*=.76+.3*n2.r+.2*n1.g; else if(k<4||k==11||k==16) c*=.72+.34*n2.r+.24*n1.g; else if(k>5&&k<11||k>19) c*=.8+.26*n1.g-.1*step(.62,n1.r); else c*=.86+.16*n2.r+.1*n1.g; if(k==4||k==19){ vec2 b=vW.xz/vec2(.42,.21); b.x+=.5*mod(floor(b.y),2.); vec2 bf=abs(fract(b)-.5); float nb=1.-smoothstep(6.,22.,distance(vW,cameraPosition)); c*=1.-nb*(.14*step(.45,max(bf.x*.98,bf.y))+.1*fract(sin(dot(floor(b),vec2(12.98,78.23)))*43758.5)); vec2 q=abs(fract(vW.xz/1.2)-.5); c*=1.-.13*step(.46,max(q.x,q.y))*(1.-smoothstep(10.,45.,distance(vW,cameraPosition))); }
 vec3 o=lit(c,n);
 o+=c*uNight*vec3(.30,.22,.13)*(k==5||k==4||k>14||k==6||k==7||k==8||k==10?1.:.25);
 o+=c*vec3(1.35,1.25,1.05)*beam(vW)*(.12+uNight*.75)*(k>11&&k<15?.3:1.);
 gl_FragColor=vec4(fogit(o,vW),1.); }`,j_=["#a9a698","#7fa468","#e6d3a0","#b9b2a6","#aeaaa1","#3b3d42","#eef0ee","#f2b632","#eef0ee","#4a86a8","#eef0ee","#5f8a55","#c7ccd0","#a4a8ac","#6d7278","#d9d6ce","#6f9a58","#a9a69d","#a9a69d","#bdbab2","#d9637e","#1f9a63"].map(Ce);function fp(s,t,e){let n={tiles:[],chunks:[],shadows:[]},i=s.meta,r=new Qt(new aa(4e3,24,12),Pe("varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=vec4(p.xy,p.w*.99999,p.w); }",`varying vec3 vD; float hh(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1.,0.)),f.x),mix(hh(i+vec2(0.,1.)),hh(i+1.),f.x),f.y); } void main(){ vec3 d=normalize(vD); float h=max(d.y,0.); vec3 c=mix(uHor,uTop,pow(min(h*1.9,1.),.55)); float s=max(dot(d,uSunD),0.); c+=uSun*(pow(s,350.)*.9+pow(s,9.)*.16)*(1.-uNight*.35);
     if(d.y>.03){ vec2 q=d.xz/(d.y+.12)*1.15+uTime*.004; float n=vn(q)*.55+vn(q*2.3+3.)*.28+vn(q*5.1)*.17; float k=smoothstep(.52,.8,n)*smoothstep(.03,.2,d.y); vec3 cc=mix(uFog*1.08,uSun*uTint,.55)*(1.-uNight*.62); c=mix(c,cc,k*(.75-.35*uNight)); }
     c=mix(uFog,c,smoothstep(-.01,.09,d.y)); vec3 q=floor(d*170.); float r=fract(sin(dot(q,vec3(12.98,78.2,37.7)))*43758.5); c+=step(.9975,r)*step(.9,uNight)*smoothstep(.08,.4,d.y)*.7; gl_FragColor=vec4(c,1.); }`,{side:an,depthWrite:!1}));r.frustumCulled=!1,r.renderOrder=6,e.add(r);let a=new Qt(new Be(16e3,16e3).rotateX(-Math.PI/2),Pe("varying vec3 vW; void main(){ vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",`varying vec3 vW; void main(){ vec3 v=normalize(cameraPosition-vW); float d=distance(vW,cameraPosition); float a=1.-smoothstep(60.,900.,d); vec2 p=vW.xz;
     vec3 n=normalize(vec3((sin(p.x*.21+uTime*.9)+sin(p.y*.33+p.x*.1+uTime*1.3))*.05*a,1.,(sin(p.y*.27-uTime*1.1)+sin(p.x*.4-p.y*.17+uTime))*.05*a));
     float f=pow(1.-max(dot(n,v),0.),4.); vec3 c=mix(uSea,mix(uHor,uTop,.35),f*.75); float s=max(dot(reflect(-v,n),uSunD),0.); c+=uSun*pow(s,90.)*.5; gl_FragColor=vec4(fogit(c,vW),1.); }`));a.position.y=-3,a.renderOrder=5,e.add(a),n.sea=a;{let p=[],g=s.coast;for(let _=0;_<g.length;_+=4){let w=g[_],b=g[_+1],A=g[_+2],E=g[_+3];p.push(w,0,b,w,-3.2,b,A,0,E,A,0,E,w,-3.2,b,A,-3.2,E)}let m=new fe;m.setAttribute("position",new Zt(p,3));let v=new Qt(m,Pe("varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }","varying vec3 vW; void main(){ gl_FragColor=vec4(fogit(lit(vec3(.52,.52,.5),vec3(0.,.6,.3)),vW),1.); }",{side:de}));v.renderOrder=4,e.add(v)}let o={uPal:{value:j_}},l="attribute vec4 a; varying vec2 vU; varying float vK; varying vec3 vW; void main(){ vec4 p=modelMatrix*vec4(a.x/80.,a.w>14.5&&a.w<19.5&&a.w!=17.?.14:0.,a.y/80.,1.); vW=p.xyz; vU=vec2(a.z/50.,0.); vK=a.w; gl_Position=projectionMatrix*viewMatrix*p; }",c=Pe(l,uu,{uniforms:o,side:de,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:16}),f=Pe(l,uu,{uniforms:o,side:de,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-16}),h=new Map;for(let[p,g,m,v,_,w]of i.tiles){let b=new Ee(s.tv.subarray(m*4,(m+v)*4),4),A=s.ti.subarray(_,_+w),E=new Ee(v<65536?new Uint16Array(A):A,1),x=0;for(;x<w&&s.tv[(m+A[x])*4+3]===0;)x+=3;if(x){let M=Math.floor(p/2500)*100+Math.floor(g/2500),I=h.get(M);I||h.set(M,I={a:[],i:[],x0:p,x1:p,z0:g,z1:g}),I.x0=Math.min(I.x0,p),I.x1=Math.max(I.x1,p),I.z0=Math.min(I.z0,g),I.z1=Math.max(I.z1,g);let y=new Map;for(let S=0;S<x;S++){let T=A[S],R=y.get(T);if(R===void 0){y.set(T,R=I.a.length/4);let L=(m+T)*4;I.a.push(s.tv[L]+p*80,s.tv[L+1]+g*80,s.tv[L+2],s.tv[L+3])}I.i.push(R)}}for(let[M,I,y,S]of[[f,x,w-x,-5]]){if(!y)continue;let T=new fe;T.setAttribute("a",b),T.setIndex(E),T.setDrawRange(I,y),T.boundingSphere=new Sn(new B(330,0,330),440);let R=new Qt(T,M);R.position.set(p,0,g),R.renderOrder=S,R.matrixAutoUpdate=!1,R.updateMatrix(),R.userData={c:new B(p+330,0,g+330),r:440,far:1300},e.add(R),n.chunks.push(R)}}for(let p of h.values()){let g=new fe;g.setAttribute("a",new Zt(p.a,4)),g.setIndex(p.i);let m=p.x1-p.x0+660,v=p.z1-p.z0+660;g.boundingSphere=new Sn(new B(p.x0+m/2,0,p.z0+v/2),Math.hypot(m,v)/2);let _=new Qt(g,c);_.renderOrder=-6,_.matrixAutoUpdate=!1,e.add(_)}let d=p=>Pe(`attribute vec2 b; varying vec2 vU; varying float vK; varying vec3 vW; void main(){ vW=position+vec3(0.,${p?".03":"0."},0.); vU=vec2(b.x,0.); vK=b.y; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,uu,{uniforms:o,side:de,...p?{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}:{}});for(let[p,g,m]of[[s.ev,s.ei,0],[s.mv,s.mi,1]]){let v=new vs(p,5),_=new fe;_.setAttribute("position",new Ri(v,3,0)),_.setAttribute("b",new Ri(v,2,3)),_.setIndex(new Ee(g,1));let w=Ql(e,_,d(m),600,m?1100:b=>b.max.y>32?0:1800,m);n.chunks.push(...w),m||w.forEach(b=>tc(e,n,b,420))}let u=new ae;for(let p=0;p<s.pill.length;p+=5){let[g,m,v,_,w]=s.pill.subarray(p,p+5);u.box(g,(m-4)/2,v,2,m+4,2,"#9a9ea2",-_),u.box(g,m-.5,v,2,1.1,w*.9,"#9a9ea2",-_)}{let[p,g,m,v,_]=i.hm,w=[],b=[],A=[],E=new Int32Array(v*_).fill(-1),x=(y,S)=>s.hm[S*v+y]/10;n.hill=(y,S)=>{let T=(y-p)/m,R=(S-g)/m,L=Math.floor(T),D=Math.floor(R);return L<0||D<0||L>=v-1||D>=_-1?0:(T-=L,R-=D,(x(L,D)*(1-T)+x(L+1,D)*T)*(1-R)+(x(L,D+1)*(1-T)+x(L+1,D+1)*T)*R)};let M=(y,S)=>{let T=S*v+y;if(E[T]<0){E[T]=w.length/3;let R=x(y,S);w.push(p+y*m,R>0?R:-.6,g+S*m);let L=x(Math.max(y-1,0),S)-x(Math.min(y+1,v-1),S),D=x(y,Math.max(S-1,0))-x(y,Math.min(S+1,_-1)),O=Math.hypot(L,2*m,D);A.push(L/O,2*m/O,D/O)}return E[T]};for(let y=0;y<_-1;y++)for(let S=0;S<v-1;S++)if(Math.max(x(S,y),x(S+1,y),x(S,y+1),x(S+1,y+1))>.4){let T=M(S,y),R=M(S+1,y),L=M(S,y+1),D=M(S+1,y+1);b.push(T,L,R,R,L,D)}let I=new fe;I.setAttribute("position",new Zt(w,3)),I.setAttribute("normal",new Zt(A,3)),I.setIndex(b),Ql(e,I,Pe("varying vec3 vW,vN; void main(){ vW=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }","varying vec3 vW,vN; void main(){ vec3 n=normalize(vN); vec2 q=floor(vW.xz/9.); float r=fract(sin(dot(q,vec2(12.98,78.23)))*43758.5); vec3 c=mix(vec3(.30,.45,.27),vec3(.40,.53,.31),r*.6+.2*n.y); gl_FragColor=vec4(fogit(lit(c,normalize(n*vec3(2.2,1.,2.2))),vW),1.); }"),1500,0)}Q_(s,e,n),t1(s,t,e,u,n),e1(t,e,u,n);{let p=new Map,g={};for(let m of t.edges)for(let v of[m.a,m.b])p.set(v,(p.get(v)||0)+1);for(let m of t.edges)if(m.hi>3&&m.len>25){for(let[v,_]of[[m.a,1.5],[m.b,m.len-1.5]])if(p.get(v)===1){if(t.at(m,_,g),g.y<3)continue;let w=Math.atan2(g.dx,g.dz),b=Math.round(m.w/1.2),A=Math.cos(w),E=-Math.sin(w);for(let x=0;x<b;x++){let M=(x+.5-b/2)*m.w/b;u.box(g.x+A*M,g.y+.55,g.z+E*M,m.w/b,1.1,.5,x%2?"#f4f1ea":"#e2622b",w)}}}}{let p=Ql(e,u.geo(),Rn(),500,g=>g.max.y>32?0:900);n.chunks.push(...p),p.forEach(g=>tc(e,n,g,420))}return n1(s,e,n),n.cull=(p,g,m=1)=>{for(let _ of n.chunks){let w=_.userData;w.far&&(_.visible=Math.hypot(w.c.x-p,w.c.z-g)-w.r<w.far*m)}let v=xe.uSh.value.z>0&&n.shadowOn!==!1;for(let _ of n.shadows)v?_.userData.of&&(_.visible=!0,_.count=_.userData.of.count):_.visible=!1},n}function Q_(s,t,e){let n=s.bh,i=s.bp,r=n.length/4,a=e.prot=[],o=0;for(let x=0;x<n.length;x+=4)o+=n[x+3]*(n[x+2]===4?6:5)+(n[x+2]===6||n[x+2]===0?40:0);let l=new Float32Array(o*3),c=new Int8Array(o*4),f=new Uint8Array(o*4),h=new Uint16Array(o*4),d=[[],[]],u=0,p=0,g=[[.9,.88,.83],[.86,.87,.88],[.93,.91,.86],[.84,.8,.73],[.88,.83,.77],[.8,.82,.84]],m=[[.62,.36,.28],[.68,.45,.35],[.86,.83,.77],[.78,.77,.75],[.92,.9,.86],[.58,.57,.56],[.8,.72,.62],[.52,.34,.29],[.88,.86,.8],[.7,.72,.74]],v=[[.3,.52,.38],[.33,.56,.42],[.6,.6,.58],[.52,.52,.51],[.36,.5,.4]],_=0,w=(x,M,I,y,S,T,R,L,D,O,F)=>{let q=Math.min(255,Math.floor(_));return l[u*3]=x,l[u*3+1]=M,l[u*3+2]=I,c[u*4]=y*127,c[u*4+1]=S*127,c[u*4+2]=T*127,c[u*4+3]=Math.min(127,(_-q)*127),f[u*4]=R[0]*255,f[u*4+1]=R[1]*255,f[u*4+2]=R[2]*255,f[u*4+3]=q,h[u*4]=Math.min(65535,L*32),h[u*4+1]=Math.min(65535,D*32),h[u*4+2]=O,h[u*4+3]=F,u++},b=(x,M,I,y,S,T,R,L,D,O)=>{let F=Math.cos(L),q=Math.sin(L),W=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([st,et])=>[M+F*st*S/2-q*et*T/2,I+q*st*S/2+F*et*T/2]);_=0;for(let st=0;st<4;st++){let et=W[st],mt=W[(st+1)%4],K=Math.hypot(mt[0]-et[0],mt[1]-et[1]),lt=(mt[1]-et[1])/K,ft=-(mt[0]-et[0])/K,St=w(et[0],y,et[1],lt,0,ft,D,0,9,7,O);w(mt[0],y,mt[1],lt,0,ft,D,0,9,7,O),w(et[0],y+R,et[1],lt,0,ft,D,0,9,7,O),w(mt[0],y+R,mt[1],lt,0,ft,D,0,9,7,O),x.push(St,St+2,St+1,St+1,St+2,St+3)}let $=w(W[0][0],y+R,W[0][1],0,1,0,D,0,9,7,O);for(let st=1;st<4;st++)w(W[st][0],y+R,W[st][1],0,1,0,D,0,9,7,O);x.push($,$+1,$+2,$,$+2,$+3)};for(let x=0;x<r;x++){let M=x*4,I=n[M],y=n[M+1],S=n[M+2],T=n[M+3],R=[],L=[];for(let xt=0;xt<T;xt++)R.push(new yt(i[p+xt*2]/8,i[p+xt*2+1]/8)),L.push(s.bf[p/2+xt]);p+=T*2;let D=Math.abs(Math.sin(x*127.1)*43758.5%1),O=D*97%1,F=g[Math.floor(D*6)],q=I,W=I+y,$=F,st=d[S===6?1:0];S===1&&(F=D<.5?[.36,.5,.62]:[.45,.56,.62]),S===2&&(F=[.8,.84,.88]),S===3&&(F=[.88,.87,.85]),S===5&&(F=[.75,.83,.84]),$=F.map(xt=>xt*.8),S===4&&(q=24,W=30,F=$=[.92,.93,.95]),S===6&&(F=m[Math.floor(D*10)],$=v[Math.floor(O*5)]),Mn.area(R)<0&&(R.reverse(),L.reverse(),L.push(L.shift()));let et=q-(I>0?12:0),mt=32*Math.floor(Math.min(y,1e3)/2),K=0,lt=0,ft=0,St=0,dt=0;for(let xt=0;xt<T;xt++){let Et=R[xt],Ut=R[(xt+1)%T],it=Et.distanceTo(Ut)||1,gt=(Ut.y-Et.y)/it,ct=-(Ut.x-Et.x)/it,At=S+16*L[xt]+mt;_=it;let vt=w(Et.x,et,Et.y,gt,0,ct,F,it,0,At,x);if(w(Ut.x,et,Ut.y,gt,0,ct,F,0,0,At,x),w(Et.x,W,Et.y,gt,0,ct,F,it,W-q,At,x),w(Ut.x,W,Ut.y,gt,0,ct,F,0,W-q,At,x),st.push(vt,vt+2,vt+1,vt+1,vt+2,vt+3),K+=it,it>lt&&(lt=it,ft=Math.atan2(Ut.y-Et.y,Ut.x-Et.x)),St+=Et.x/T,dt+=Et.y/T,S===6&&L[xt]&&it>5&&O<.62&&I<1){let Xt=Math.min(4,Math.floor((y-3.4)/1.15));for(let Nt=0;Nt<Xt;Nt++){if(Math.abs(Math.sin(x*3.3+xt*7.1+Nt*1.7)*999)%1<.2)continue;let re=(x*5+xt*3+Nt*11)%24+8,ce=.9;a.push({x:Et.x+(Ut.x-Et.x)*.35/it+gt*(.12+ce/2),y:3.9+Nt*1.12,z:Et.y+(Ut.y-Et.y)*.35/it+ct*(.12+ce/2),dx:(Ut.x-Et.x)/it,dz:(Ut.y-Et.y)/it,s:ce,h:1.05,i:re})}}}_=0;let Ft=T===4?[[0,1,2],[0,2,3]]:Mn.triangulateShape(R,[]),Jt=u;for(let xt of R)w(xt.x,W,xt.y,0,1,0,$,0,0,S===4?14:10,x);for(let[xt,Et,Ut]of Ft)st.push(Jt+xt,Jt+Et,Jt+Ut);if(S===4){Jt=u;for(let xt of R)w(xt.x,q,xt.y,0,-1,0,F,xt.x+500,xt.y+2500,15,x);for(let[xt,Et,Ut]of Ft)st.push(Jt+xt,Jt+Et,Jt+Ut)}if((S===6&&O<.72||S===0)&&lt>7){let xt=!1;for(let Et=0,Ut=T-1;Et<T;Ut=Et++)R[Et].y>dt!=R[Ut].y>dt&&St<(R[Ut].x-R[Et].x)*(dt-R[Et].y)/(R[Ut].y-R[Et].y)+R[Et].x&&(xt=!xt);xt&&(S===0?b(st,St,dt,W,7,5,4.2,ft,F,x):(b(st,St,dt,W,3.4,2.8,2.5,ft,F,x),D<.7&&b(st,St+Math.cos(ft)*2.9,dt+Math.sin(ft)*2.9,W,1.5,1.5,1.5,ft,D<.35?[.9,.74,.2]:[.25,.47,.7],x)))}}let A={position:new Ee(l,3),normal:new Ee(c,4,!0),color:new Ee(f,4,!0),a:new Ee(h,4)},E=Pe("attribute vec4 a; varying vec4 vA; varying vec4 vC; varying vec3 vN,vW; void main(){ vA=vec4(a.xy/32.,a.zw); vC=color; vN=normal; vC.a=floor(color.a*255.+.5)+instW; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }".replace("instW","nw").replace("attribute vec4 a;","attribute vec4 a; attribute vec4 color; attribute float nw;"),`uniform sampler2D uNz,uSg,uNm; varying vec4 vA; varying vec4 vC; varying vec3 vN,vW; float h2(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); }
    float bx(vec2 p,vec2 a,vec2 b){ return step(a.x,p.x)*step(p.x,b.x)*step(a.y,p.y)*step(p.y,b.y); }
    vec4 sg(vec2 g,float r,vec2 dx,vec2 dy){ float i=floor(r*47.99); vec2 o=vec2(mod(i,3.),floor(i/3.)),s=vec2(1./3.,1./16.); return textureGrad(uSg,(o+vec2(g.x,1.-g.y)*.98+.01)*s,dx*s,dy*s); }
    void main(){ vec3 n=normalize(vN); vec3 c=vC.rgb; float z=floor(vA.z+.5),ty=mod(z,16.),fl=mod(floor(z/16.),2.),H=floor(z/32.)*2.,id=floor(vA.w+.5),L=max(vC.a,.5); vec3 e=vec3(0.); float dist=distance(vW,cameraPosition); vec2 q0=vA.xy; vec2 ddx=dFdx(q0),ddy=dFdy(q0); float dirt=texture2D(uNz,vec2(q0.x+id*3.,q0.y)/19.).r; float glos=0.;
     if(ty<7. && ty!=4.){ bool gl=ty>.5&&ty<1.5, lo6=ty>5.5, ap=ty<.5; float r1=h2(vec2(id,1.)),r2=h2(vec2(id,2.)); bool shopB=lo6&&r1<.6;
      vec2 s=ap?vec2(3.9,2.9):gl?vec2(2.4,3.8):lo6?vec2(shopB?2.3:3.1,3.1):vec2(7.,6.); float bays=max(1.,floor(L/s.x+.35)); vec2 q=vec2(q0.x/L*bays,q0.y/s.y),f=fract(q),i=floor(q); vec2 w=fwidth(vec2(q0.x/L*bays,q0.y/s.y)); float aa=clamp(1.3-max(w.x,w.y)*1.6,0.,1.); float r=h2(i+id*3.),top=H-q0.y;
      vec2 lo=ap?vec2(.06,.3):gl?vec2(.06,.14):lo6?(shopB?vec2(.07,.3):vec2(.26,.32)):vec2(.14,.3), hi=ap?vec2(.94,.9):gl?vec2(.94,.95):lo6?(shopB?vec2(.93,.84):vec2(.76,.8)):vec2(.86,.82); float win=bx(f,lo,hi),avg=(hi.x-lo.x)*(hi.y-lo.y); float on=0.; bool blank=false;
      if(ap){ // \uD55C\uAD6D \uC544\uD30C\uD2B8: \uC606\uBCBD\uC740 \uCC3D \uC5C6\uC774 \uB3D9 \uBC88\uD638, \uC55E\uC740 \uCE35\uB9C8\uB2E4 \uC774\uC5B4\uC9C4 \uBC1C\uCF54\uB2C8 \uCC3D
       vec3 ac=r2<.3?vec3(.45,.55,.64):r2<.5?vec3(.62,.52,.42):r2<.65?vec3(.42,.52,.46):r2<.8?vec3(.52,.53,.56):r2<.9?vec3(.66,.44,.36):vec3(.74,.68,.55);
       if(L<15.5&&L>8.&&r1<.9){ blank=true; win=0.; avg=0.; float cx=abs(q0.x-L*.5); c=mix(c,ac,step(cx,L*.16)*.7); c=mix(c,ac*.8,step(top,3.)*.6); float nn=101.+floor(mod(id*7.,19.)); vec2 g=vec2((q0.x-L*.5)/6.6+.5,(q0.y-(H-13.))/2.6); if(g.x>0.&&g.x<1.&&g.y>0.&&g.y<1.){ float k=floor(g.x*4.); float dg=k<.5?floor(nn/100.):k<1.5?mod(floor(nn/10.),10.):mod(nn,10.); float fx=fract(g.x*4.); vec2 uu=k>2.5?vec2((928.+fx*96.)/1024.,1.-g.y):vec2((dg+fx)*93./1024.,1.-g.y); float t=textureLod(uNm,uu,dist>160.?2.:0.).a; c=mix(c,vec3(.13,.16,.2),t*.85); }
        c*=1.-.07*aa*step(.95,f.y); }
       else { float core=step(.5,mod(i.x+floor(r2*5.),5.))<.5?1.:0.; if(core>.5){ win=bx(f,vec2(.36,.4),vec2(.64,.78)); avg=.12; c=mix(c,ac,.55);} c=mix(c,ac*.75+.1,step(q0.y,5.8)*.6); c*=1.-.2*aa*bx(f,vec2(0.,.0),vec2(1.,.07))*(1.-core); }
      }
      float k=mix(avg,win,aa);
      bool shop=lo6&&fl>.5&&q0.y<3.7&&(shopB||h2(vec2(id,7.))<.6);
      if(shop){ float nu=max(1.,floor(L/4.7+.3)),x=q0.x/L*nu,un=floor(x); vec2 g=vec2(fract(x),q0.y); float ru=h2(vec2(un+3.,id)),op=step(.18,h2(vec2(un+9.,id))); float W0=L/nu;
       float pane=bx(g,vec2(.04,.22),vec2(.96,2.5)); float mull=bx(vec2(fract(g.x*4.),g.y),vec2(.03,.22),vec2(.97,2.5)); vec3 inn=mix(vec3(.2,.17,.13),vec3(.42,.38,.32),texture2D(uNz,vec2(vA.x,vA.y*2.)/6.+ru).g)*(.55+.6*h2(floor(vec2(q0.x*1.7,g.y*2.3))+id)); vec3 pv=mix(inn,mix(uHor,uTop,.3),.28); if(op<.5) pv=vec3(.55,.56,.57)*(.86+.14*step(.5,fract(g.y*7.)));
       c=mix(c*.72,pv,pane*mix(1.,mull,aa)); vec2 sx=vec2(1./W0/.98,1./.86); vec2 sp=vec2((g.x-.01)/.98,(g.y-2.68)/.86); if(sp.y>0.&&sp.y<1.&&sp.x>0.&&sp.x<1.){ vec3 t=sg(sp,ru,ddx*sx,ddy*sx).rgb; c=t; e+=t*.75*op*uNight; } e+=vec3(1.,.84,.6)*pane*.8*op*uNight*(.6+.4*inn.r); }
      else { float fr=(bx(f,lo-vec2(.035,.05),hi+vec2(.035,.05))-win)*aa*(blank?0.:1.); c*=1.+fr*.12; c*=1.-.1*aa*step(.95,f.y);
       bool sb=lo6&&fl>.5&&shopB&&i.y>.5&&i.y<4.&&q0.y>3.7; float nu=max(1.,floor(L/5.2+.3)),x=q0.x/L*nu,un=floor(x),rs=h2(vec2(un+id,i.y*3.1)); vec2 sp=vec2(fract(x),(f.y-.02)/.25); if(sb&&rs<.55&&sp.y>0.&&sp.y<1.&&top>1.2){ vec2 sx=vec2(nu/L,1./(.25*3.1)); vec3 t=sg(sp,fract(rs*37.),ddx*sx,ddy*sx).rgb; c=t; e+=t*.6*uNight; k=0.; }
       vec3 v=normalize(vW-cameraPosition),rf=reflect(v,n); float fz=pow(1.-abs(dot(v,n)),3.); vec3 sky=mix(uHor,uTop,clamp(rf.y*1.5+.25,0.,1.)); float bl=ap||lo6?step(.55,h2(i.yx+id)):0.; vec3 gc=mix(vec3(.10,.13,.17)*(.7+.6*uAmb)+sky*(.22+.12*r*aa),vec3(.62,.60,.55)*(.35+uAmb*.6),bl*.32*aa); gc=mix(gc,sky,.12+.5*fz); float mu=ap?step(.46,abs(fract(f.x*2.+.02)-.5)):step(.48,f.x)*step(f.x,.52); gc=mix(gc,vC.rgb*.75,aa*mu*(gl?.4:.8)); if(ap) gc=mix(gc,vC.rgb*.85,aa*bx(f,vec2(0.,.52),vec2(1.,.55))*.8);
       c=mix(c,gc/1.05,k*(gl?.8:.93)); float ln=mix(.35,step(lo6?.68:.55,r),aa); e+=mix(vec3(1.,.72,.38),vec3(.85,.9,1.),step(.86,r))*ln*k*uNight*(lo6?.7:.8)*(.7+.3*h2(i.yx+id)); glos=k; }
      if(lo6&&!shop&&r1>.6&&vC.r>vC.b+.18){ vec2 b=vec2(q0.x*4.2+.5*mod(floor(q0.y*11.),2.),q0.y*11.); c*=1.-.16*(1.-glos)*(1.-smoothstep(10.,38.,dist))*step(.88,max(fract(b.x),fract(b.y))); }
      c*=mix(1.,.80+.3*dirt,1.-glos); if(!shop) c*=mix(.74,1.,smoothstep(0.,lo6?4.:14.,q0.y)); c*=1.-.18*step(top,.35)*step(ty,6.5); }
     else if(ty>9.5&&ty<10.5) c*=.78+.36*texture2D(uNz,vW.xz/13.).r;
     vec3 o=lit(c,n); if(ty>.5&&ty<5.5) e+=vec3(.1,.13,.25)*uNight*.8;
     if(ty>3.5&&ty<4.5) e+=vec3(.3,.5,1.)*uNight;
     if(ty>14.5){ vec2 q=floor(vA.xy/2.); float t=floor(uTime*1.5); vec3 l=.5+.5*cos(6.28*(vec3(0.,.33,.67)+dot(q,vec2(.013,.021))+t*.03+h2(q)*.12)); e+=l*(.12+uNight*.9); }
     o+=c*uNight*vec3(.2,.14,.08)*(1.-smoothstep(0.,9.,vW.y))*step(ty,7.);
     gl_FragColor=vec4(fogit(o*(1.-uNight*.25*step(ty,5.5))+e,vW),1.); }`);{let x=new Uint8Array(o);for(let M=0;M<u;M++)x[M]=Math.max(0,c[M*4+3])*2;A.nw=new Ee(x,1,!0)}d.forEach((x,M)=>{let I=new fe;for(let S in A)I.setAttribute(S,A[S]);I.setIndex(new Ee(new Uint32Array(x),1));let y=Ql(t,I,E,M?350:700,M?750:0);e.chunks.push(...y),y.forEach(S=>tc(t,e,S,M?300:450))})}function t1(s,t,e,n,i){let[r,a]=s.meta.dom,o=(S,T)=>[r+S*1.2195/.35,a+T*1.2195/.35],l=[[731,814],[695,861],[605,973],[569,1020]].map(S=>o(...S)),c={},f=l.map(([S,T])=>{let R=[];for(let L of t.edges)if(L.name==="\uAD11\uC548\uB300\uB85C"&&L.hi>15){let D=1e9,O=0;for(let F=0;F<L.len;F+=6){t.at(L,F,c);let q=Math.hypot(c.x-S,c.z-T);q<D&&(D=q,O=F)}D<60&&(t.at(L,O,c),R.push({...c,w:L.w}))}return R.sort((L,D)=>L.y-D.y),R});if(f.some(S=>S.length<2)){console.warn("bridge decks missing",f.map(S=>S.length));return}let h=(S,T,R)=>new B(S,T,R),d=f.map(S=>h((S[0].x+S[S.length-1].x)/2,0,(S[0].z+S[S.length-1].z)/2)),u=d[3].clone().sub(d[0]).normalize(),p=h(-u.z,0,u.x),g=-Math.atan2(u.z,u.x),m=Math.abs((f[1][0].x-f[1].at(-1).x)*p.x+(f[1][0].z-f[1].at(-1).z)*p.z),v=(m+11)/2+1.6,_="#dfe5ea",w=112,b=[];for(let S of[1,2]){let T=d[S];for(let R of[-1,1]){let L=T.clone().addScaledVector(p,R*v);n.box(L.x,w/2-2,L.z,5,w+4,3.6,_,g);for(let D=8;D<w;D+=9)b.push(L.x,D,L.z,0)}for(let R of[33,62,88,108])n.box(T.x,R,T.z,3.6,4.5,v*2,_,g);n.box(T.x,1,T.z,26,6,v*2+18,"#a8adb0",g)}for(let S of[0,3])n.box(d[S].x,7,d[S].z,34,17,v*2+4,"#b5b9bc",g);let A=(S,T,R,L,D,O)=>{for(let F of[-1,1]){let q=null;for(let W=0;W<=O;W++){let $=W/O,st=S.clone().lerp(T,$).addScaledVector(p,F*v);st.y=R+(L-R)*$-D*4*$*(1-$),q&&n.bar(q,st,.9,_),W&&W<O&&n.bar(st,h(st.x,25,st.z),.22,_),b.push(st.x,st.y+.8,st.z,1),q=st}}},E=(S,T)=>d[S].distanceTo(d[T]);A(d[1],d[2],w,w,w-32,Math.round(E(1,2)/14)),A(d[0],d[1],27,w,14,Math.round(E(0,1)/14)),A(d[2],d[3],w,27,14,Math.round(E(2,3)/14));let x=E(0,3),M=Math.round(x/13);for(let S of[-1,1])for(let T=0;T<M;T++){let R=d[0].clone().addScaledVector(u,T*x/M).addScaledVector(p,S*(v-.8)),L=R.clone().addScaledVector(u,x/M),D=T%2;n.bar(h(R.x,D?24:17,R.z),h(L.x,D?17:24,L.z),.5,_),T%2&&b.push(R.x,26,R.z,2)}for(let S of[-1,1])for(let T of[16.8,24]){let R=d[0].clone().addScaledVector(p,S*(v-.8)),L=d[3].clone().addScaledVector(p,S*(v-.8));n.bar(h(R.x,T,R.z),h(L.x,T,L.z),.8,_)}let I=new fe;I.setAttribute("a",new Zt(b,4)),I.setAttribute("position",new Zt(b.filter((S,T)=>T%4<3),3));let y=new Zr(I,Pe(`attribute vec4 a; varying vec3 vL; void main(){ vec4 p=viewMatrix*vec4(a.xyz,1.); gl_Position=projectionMatrix*p; gl_PointSize=clamp(900./-p.z,2.2,9.)*step(.3,uNight);
    float t=fract(uTime*.05+a.x*.0012+a.y*.002); vec3 r=.55+.45*cos(6.28*(t+vec3(0.,.33,.62))); vL=a.w<.5?mix(vec3(1.,.8,.5),r,.4):a.w<1.5?r:vec3(1.,.72,.35); }`,"varying vec3 vL; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vL*(1.2-d)*uNight,1.); }",{transparent:!0,blending:fr,depthWrite:!1}));y.frustumCulled=!1,e.add(y),i.bridge={c:d[1].clone().lerp(d[2],.5),ax:u,rt:p}}function e1(s,t,e,n){let i={},r=[],a="#8b9197",o="#15181b",l=[],c=[],f=[],h=[],d=(y,S)=>{let T=!1;return s.each(y,S,(R,L,D,O,F,q,W)=>{O<1&&W<.5&&Math.abs(D)<R.w/2+1.5*s.bayAt(R,L)+.5&&(T=!0)}),!T};n.clear=d;let u=(y,S,T,R,L,D,O,F)=>{let q=-D,W=L,$=Math.atan2(-L,-D),st=y.four&&!F,et=st?4:3,mt=F?["r","y","R"]:st?["r","y","l","g"]:["r","y","g"],K=O?.36:.46,lt=O?.13:.17,ft=et*K+.1,St={};O?e.box(S,T,R,.42,ft,.2,o,$):(e.box(S,T,R,ft,.5,.22,o,$),e.box(S+L*.13,T,R+D*.13,ft+.24,.74,.03,"#0c0e10",$)),mt.forEach((dt,Ft)=>{let Jt=(Ft-(et-1)/2)*K,xt=S+(O?0:q*Jt)-L*.125,Et=R+(O?0:W*Jt)-D*.125,Ut=T-(O?Jt:0);e.box(xt-L*.13,Ut+lt+.015,Et-D*.13,lt*1.9,.02,.26,o,$);let it=dt==="l"||dt==="R"?f:c;St[dt]=it.length,it.push([xt,Ut,Et,$,lt,dt==="R"])}),r.push({a:y,ids:St,st:"",rs:F})};for(let y of s.signals){for(let S of y.ap){let T=S.e,R=S.dir>0?T.len-S.off:S.off;s.at(T,R,i);let L=i.dx*S.dir,D=i.dz*S.dir,O=i.x,F=i.z,q=S.bay?1.5:0;S.four=!!(S.mv&1)&&!S.perm;let W=S.lanes.length,$=s.laneOff(T,S.bay?-1:0,R),st=s.laneOff(T,T.lanes-1,R),et=T.w/2+q+1.1,mt,K,lt,ft=S.rt[2];if(ft){s.at(ft.e,ft.dir>0?ft.s0:ft.e.len-ft.s0,i),mt=(i.x-O)*L+(i.z-F)*D+1.5;let ct=-(i.x-O)*D+(i.z-F)*L;et=Math.max(st+2,ct+ft.e.w/2+1.5*s.bayAt(ft.e,ft.dir>0?ft.s0:ft.e.len-ft.s0)+1.1)}else mt=S.off*2+3;for(let ct=0;ct<14&&(K=O+L*mt-D*et,lt=F+D*mt+L*et,!d(K,lt));ct++)ct%3===2?mt+=2.5:et+=1.2;let St=Math.atan2(-L,-D),dt=5.7,Ft=Math.min(et-1.2,W>2?$+1:$-.2),Jt=et-Ft;e.box(K,3.3,lt,.24,6.6,.24,a),e.box(K+D*Jt/2,dt+.42,lt-L*Jt/2,Jt,.13,.13,a,St),e.box(K+D*1.2,dt+.75,lt-L*1.2,2.5,.06,.06,a,St,0,-.28);let xt=ct=>[K+D*(et-ct),dt,lt-L*(et-ct)],Et=W>2&&st-$>5?[$+1.1,st-.3]:[($+st)/2];for(let ct of Et){let[At,vt,Xt]=xt(Math.min(ct,et-1.4));u(S,At,vt,Xt,L,D,!1)}if(S.perm){let[ct,At,vt]=xt(Math.min(Et[0]+1.35,et-.8));l.push([ct-L*.1,At,vt-D*.1,St,0]),e.box(ct,At,vt,.74,.74,.05,"#dfe3e6",St)}if(!S.rs)continue;let Ut=T.w/2+q+.8,it,gt;for(let ct=0;ct<8&&(it=O-L*.4-D*Ut,gt=F-D*.4+L*Ut,!d(it,gt));ct++)Ut+=.9;e.box(it,1.9,gt,.13,3.8,.13,a),u(S,it-L*.18,3.1,gt-D*.18,L,D,!0,!0),l.push([it-L*.24,3.95,gt-D*.24,St,1]),e.box(it-L*.1,3.95,gt-D*.1,1.04,.4,.05,"#dfe3e6",St)}for(let S of y.xw){let T=S.e,R=S.b?T.len-S.off+4.2:S.off-4.2;if(R<0||R>T.len)continue;s.at(T,R,i);let L=T.w/2+1.5*s.bayAt(T,R)+.9,D=-i.dz,O=i.dx,F=i.x,q=i.z;for(let W of[-1,1]){let $=F+D*L*W,st=q+O*L*W;if(!d($,st))continue;let et=D*W,mt=O*W,K=Math.atan2(-et,-mt);e.box($,1.5,st,.1,3,.1,a),e.box($,2.75,st,.34,.7,.18,o,K);let lt=[c.length,c.length+1];for(let ft of[0,1])c.push([$-et*.1,2.91-ft*.32,st-mt*.1,K,.11]);h.push({s:y,x:S,ids:lt,st:-1})}}}let p=y=>(y.setAttribute("color",new Zt(new Array(y.attributes.position.count*3).fill(1),3)),y),g=new Dt,m=new Yt,v=new B,_=(y,S)=>{let T=new Ge(p(y),mn(),Math.max(1,S.length));return T.frustumCulled=!1,S.forEach(([R,L,D,O,F,q],W)=>{g.makeRotationY(O),q&&g.multiply(new Dt().makeRotationZ(Math.PI)),g.scale(v.set(F,F,F)).setPosition(R,L,D),T.setMatrixAt(W,g),T.setColorAt(W,m.set("#1a1a1a"))}),t.add(T),T},w=new ra(new pi([[-1,0],[-.15,.8],[-.15,.32],[.95,.32],[.95,-.32],[-.15,-.32],[-.15,-.8]].map(([y,S])=>new yt(y,S)))),b=_(new Ms(1,8),c),A=_(w,f);{let y=document.createElement("canvas");y.width=y.height=128;let S=y.getContext("2d");S.fillStyle="#1c58b8",S.fillRect(0,0,128,128),S.strokeStyle="#fff",S.lineWidth=5,S.strokeRect(6,6,116,116),S.lineWidth=11,S.beginPath(),S.moveTo(86,74),S.lineTo(86,40),S.lineTo(48,40),S.stroke(),S.fillStyle="#fff",S.beginPath(),S.moveTo(26,40),S.lineTo(52,20),S.lineTo(52,60),S.fill(),S.font="bold 34px PlexKR, sans-serif",S.textAlign="center",S.fillText("\uBE44\uBCF4\uD638",64,110);let T=new dn(y),R=new Ge(new Be(.7,.7),new wn({map:T}),Math.max(1,l.length)),L=l.filter(W=>!W[4]);R.count=L.length,L.forEach(([W,$,st,et],mt)=>R.setMatrixAt(mt,g.makeRotationY(et).setPosition(W,$,st))),R.frustumCulled=!1,t.add(R);let D=l.filter(W=>W[4]),O=document.createElement("canvas");O.width=256,O.height=96;let F=O.getContext("2d");F.fillStyle="#fff",F.fillRect(0,0,256,96),F.strokeStyle="#111",F.lineWidth=5,F.strokeRect(5,5,246,86),F.fillStyle="#111",F.font="bold 42px PlexKR, sans-serif",F.textAlign="center",F.fillText("\uC6B0\uD68C\uC804 \uC2E0\uD638",128,63);let q=new Ge(new Be(1,.37),new wn({map:new dn(O)}),Math.max(1,D.length));q.count=D.length,D.forEach(([W,$,st,et],mt)=>q.setMatrixAt(mt,g.makeRotationY(et).setPosition(W,$,st))),q.frustumCulled=!1,t.add(q)}let E={r:"#ff3020",y:"#ffb31c",g:"#1fff8a",l:"#1fff8a"},x={r:"#34100e",y:"#33260d",g:"#0c2a1c",l:"#0c2a1c"},M={},I=0;n.heads=r,n.updateSignals=y=>{if(I++%5)return;let S=!1;for(let T of r){if(Cs(T.a,y,M),T.rs){let q="R"+M.r;q!==T.st&&(T.st=q,S=!0,b.setColorAt(T.ids.r,m.set(M.r?x.r:E.r)),b.setColorAt(T.ids.y,m.set(M.r===1?E.y:x.y)),A.setColorAt(T.ids.R,m.set(M.r===2?E.l:x.l)));continue}let R=T.a.mv&2?M.s===2:M.l===2,L=M.s===1||M.l===1&&M.s!==2,D=T.a.four&&M.l===2,O={g:R&&!(D&&!(T.a.mv&2)),l:D,y:L,r:!R&&!L||D&&M.s!==2&&!L},F=(O.r?"r":"")+(O.y?"y":"")+(O.l?"l":"")+(O.g?"g":"");if(F!==T.st){T.st=F,S=!0;for(let q in T.ids)(q==="l"?A:b).setColorAt(T.ids[q],m.set(O[q]?E[q]:x[q]))}}for(let T of h){lp(T.s,T.x,y,M);let R=M.s===1?y*2%2<1?1:3:M.s;R!==T.st&&(T.st=R,S=!0,b.setColorAt(T.ids[0],m.set(R?"#34100e":"#ff3020")),b.setColorAt(T.ids[1],m.set(R===1||R===2?"#1fff8a":"#0c2a1c")))}S&&(b.instanceColor.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0))},n.updateSignals(0)}function n1(s,t,e){let n=(I,y,S,T)=>new Ln(I,y,S,T),i=(I,y,S)=>new Dt().makeTranslation(I,y,S),r=(I,y)=>{let S=new Ss(I,y),T=S.attributes.position;for(let R=0;R<T.count;R++){let L=T.getX(R),D=T.getY(R),O=T.getZ(R),F=1+.16*Math.sin(L*4.1+D*2.3)*Math.cos(O*3.7-D*3.1);T.setXYZ(R,L*F,D*F*.9,O*F)}return S.computeVertexNormals(),S},a=new ae().add(n(.12,.17,2.6,5),i(0,1.3,0),"#6b543f").add(r(1.75,1),i(0,3.9,0),"#527f40").add(r(1.15,1),i(.55,5,.3),"#648f4b").add(r(1,0),i(-.8,4.7,-.5),"#5a8845").geo(),o=new ae().add(n(.13,.2,6.4,5),i(0,3.2,0),"#8a7356");for(let I=0;I<7;I++)o.add(new Ii(.42,2.6,3),new Dt().makeRotationY(I*.9).multiply(new Dt().makeTranslation(1.15,6.15,0)).multiply(new Dt().makeRotationZ(-1.95)),"#4f8a45");let l=new ae().add(n(.15,.2,2,5),i(0,1,0),"#5d4736").add(new Ii(2.1,4.4,6),i(0,4,0),"#3f6d3f").add(new Ii(1.5,3,6),i(0,6.2,0),"#4a7a45"),c=new ae().box(0,3.7,0,.14,7.4,.14,"#7f868d").box(0,7.4,-1,.1,.1,2.1,"#7f868d").geo(),f=new ae().box(0,7.32,-1.8,.3,.1,.75,"#ffffff").geo(),h=(I,y,S)=>{let T=new Ge(I,y,S);return T.count=0,T.frustumCulled=!1,t.add(T),T},d=Rn(),u=420,p=[h(a,d,u),h(o.geo(),d,u),h(l.geo(),d,u)],g=h(c,d,260),m=h(f,Pe(wa,"varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(fogit(mix(lit(vec3(.8),vec3(0.,1.,0.)),vec3(1.,.86,.6),uNight),vW),1.); }"),260),v=h(new Be(19,19).rotateX(-Math.PI/2).translate(0,.06,-2.6),Pe("varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vec4 p=instanceMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }","varying vec2 vU; varying vec3 vW; void main(){ float d=length(vU-.5)*2.; float a=max(1.-d,0.); a*=a; float f=1.-smoothstep(120.,260.,distance(vW,cameraPosition)); gl_FragColor=vec4(vec3(1.,.72,.38)*a*.42*uNight*f,1.); }",{transparent:!0,blending:fr,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-12}),260);e.pool=v;let _=new Dt,w=new fn,b=new B,A=new B,E=new B(0,1,0);for(let I of[...p,g])tc(t,e,I);let x=1e9,M=1e9;e.updateProps=(I,y,S)=>{if(Math.hypot(I-x,y-M)<25)return;x=I,M=y;let T=[0,0,0],R=s.trees;for(let O=0;O<R.length;O+=3){let F=R[O]-I,q=R[O+1]-y;if(F*F+q*q>S*S)continue;let W=R[O+2];if(T[W]>=u)continue;let $=Math.abs(Math.sin(O*7.7)),st=.8+$*.5;_.compose(A.set(R[O],e.hill(R[O],R[O+1]),R[O+1]),w.setFromAxisAngle(E,$*40),b.set(st,st,st)),p[W].setMatrixAt(T[W]++,_)}p.forEach((O,F)=>{O.count=T[F],O.instanceMatrix.needsUpdate=!0});let L=0,D=s.lamps;for(let O=0;O<D.length&&L<260;O+=4){let F=D[O]-I,q=D[O+2]-y;F*F+q*q>S*S||(_.makeRotationY(Math.atan2(-Math.cos(D[O+3]),-Math.sin(D[O+3]))).setPosition(D[O],D[O+1],D[O+2]),g.setMatrixAt(L,_),m.setMatrixAt(L,_),v.setMatrixAt(L,_),L++)}for(let O of[g,m,v])O.count=L,O.instanceMatrix.needsUpdate=!0}}var sc=1.4800000000000002,dp=.52,i1=.16,vr=[1.38,1.38,-1.32,-1.32],_r=[-.79,.79,-.79,.79],s1=[24e3,24e3,21500,21500],r1=[2150,2150,2e3,2e3],a1=[16e3,9500],fu=1470*9.81*sc/2.7/2,du=1470*9.81*1.22/2.7/2,ec=.32,qn=[4.212,2.637,1.8,1.386,1,.772],o1=3.385,pu=3.195,pp=.17,nc=[[0,90],[800,122],[1500,158],[2500,180],[3500,191],[4500,195],[5500,184],[6200,168],[6450,0],[9e3,0]],l1=.6,ts=(s,t,e)=>s<t?t:s>e?e:s,mu=(s,t,e)=>s+(t-s)*e,mp=(s,t,e)=>(e=ts((e-s)/(t-s),0,1),e*e*(3-2*e)),c1=s=>{for(let t=1;t<nc.length;t++)if(s<=nc[t][0]){let[e,n]=nc[t-1],[i,r]=nc[t];return n+(r-n)*(s-e)/(i-e)}return 0},ic=(s,t,e,n)=>{let i=n*t*(1.04-22e-6*t);return i>1?-i*Math.sin(1.35*Math.atan(e*t/(1.35*i)*s)):0},Ea=class{constructor(t){this.roads=t,this.reset(0,0,0,0),this.engine=!1,this.gear="P",this.cond=100,this.odo=0}get v(){return this.u}set v(t){if(this.u){let e=t/this.u;Math.abs(e)<3&&(this.w*=Math.min(1,Math.abs(e)),this.r*=Math.min(1,Math.abs(e)))}this.u=t}reset(t,e,n,i){Object.assign(this,{x:t,y:e,z:n,th:i,u:0,w:0,r:0,vy:0,pitch:0,pr:0,roll:0,rr:0,steer:0,wa:0,rpm:this.rpm>0&&this.engine?700:0,we:this.engine?74:0,g:0,ax:0,lat:0,hit:0,slip:0,thr:0,brk:0,te:0,pb:0,lock:0,sh:1,r0:qn[0],hold:0,af:0,ar:0,spin:0,surf:null,tcs:!1,abs:!1,pf:null}),this.gh=[e,e,e,e],this.gf=[e,e,e,e],this.wy=[0,0,0,0],this.fz=[fu,fu,du,du],this.fresh=!0}start(){return this.engine?(this.engine=!1,"\uC2DC\uB3D9\uC744 \uAED0\uC5B4\uC694"):this.cond<=0?"\uCC28\uAC00 \uACE0\uC7A5 \uB0AC\uC5B4\uC694. \uBA54\uB274\uC5D0\uC11C \uC218\uB9AC\uD558\uC138\uC694":(this.engine=!0,this.eng=0,this.gear==="D"&&(this.g=this.pick(),this.r0=qn[this.g],this.sh=1),this.we=135,this.rpm=1290,"")}setGear(t,e){return t===this.gear?"":this.gear==="P"&&e<.2?"\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uC740 \uCC44\uB85C \uAE30\uC5B4\uB97C \uBC14\uAFB8\uC138\uC694":t==="P"&&Math.abs(this.u)>1||t==="R"&&this.u>2||t==="D"&&this.u<-2?"\uCC28\uB97C \uBA48\uCD98 \uB4A4\uC5D0 \uBC14\uAFB8\uC138\uC694":(this.gear=t,this.g=t==="D"?this.pick():0,this.sh=1,this.r0=qn[this.g],this.hold=.75,this.since=9,this.lock=0,this.eng=0,"")}pick(){let t=Math.max(0,this.u)/ec*pu*9.549,e=0;for(;e<5&&t*qn[e]>2100;)e++;return e}shift(t){this.r0=this.ratio(),this.down=t<this.g,this.g=t,this.sh=0,this.hold=.75,this.since=0}ratio(){return this.gear==="R"?o1:mu(this.r0,qn[this.g],mp(0,1,this.sh))}drive(t,e){let n=this.engine,i=this.gear==="D"||this.gear==="R",r=this.we;this.te+=((n?e.thr:0)-this.te)*Math.min(1,t/.1);let a=r*9.549,o=1-Math.pow(1-this.te,1.5),l=-(14+r*.055)*(1-o);if(n?(l+=o*c1(a)*(this.cond>30?1:.55),a<760&&(l+=Math.min(90,(760-a)*.9))):l-=25,e.eb&&n&&i&&this.te<.05&&a>1200&&(l-=32),!i)return l-=r*.01,this.we=Math.max(0,r+l/pp*t),a>4200&&o>.1&&(this.we=Math.min(this.we,440)),this.rpm=this.we*9.549,0;this.eng=Math.min(1,(this.eng||0)+t/.45);let c=this.gear==="R"?-1:1,f=this.ratio(),h=Math.max(0,this.u*c)/ec*f*pu;this.sh<1&&(this.sh=Math.min(1,this.sh+t/.34),l*=1-.45*Math.sin(Math.PI*this.sh)*(qn[this.g]<this.r0?1:.5));let d=r>5?h/r:1,u,p=1;d<=1?(u=.00305*r*r*(d<.86?1-.22*d:.811*(1-d)/.14),p=1.95-.95*Math.min(1,d/.86)):u=-.0022*r*r*Math.min(1,(d-1)*3.5),n||(u*=.3);let g=e.eb&&this.gear==="D"&&this.u>4&&this.sh>=1||this.gear==="D"&&this.g>=2&&this.u>11&&this.te<.85&&this.sh>=1?1:0;this.lock+=ts(g-this.lock,-t/.12,t/.5);let m=ts((r-h)*7,-260,260)*this.lock;if(this.we=ts(r+(l-u*this.eng-m)/pp*t,n?45:0,690),this.rpm=this.we*9.549,this.gear==="D"&&e.eb){this.hold-=t;let v=h*9.549;this.sh>=1&&this.hold<=0&&(this.g>0&&v*qn[this.g-1]/qn[this.g]<3700?this.shift(this.g-1):v>5600&&this.g<5&&this.shift(this.g+1))}else if(this.gear==="D"){this.hold-=t,this.since=(this.since??9)+t;let v=h*9.549,_=this.te<.06;this.floor=this.te>.88?(this.floor||0)+t:0,this.lift=_?(this.lift||0)+t:0,this.press=_?0:(this.press||0)+t;let w=this.floor>1;(!_||this.lift>4)&&(this.qf=(this.qf||0)+(this.te-(this.qf||0))*Math.min(1,t/(this.te>(this.qf||0)?.45:1.8)));let b=w?this.te:this.qf;if(this.sh>=1&&this.hold<=0){let A=1600+b*1150+b*b*b*3100,E=1e3+b*450+b*b*450,x=qn[this.g-1]/qn[this.g];this.g<5&&!(e.brk>.1)&&(_?this.lift>.8&&v>4e3:v>A&&(this.press>2.5&&(!this.down||this.since>2.2)||this.since>6||v>Math.max(A+900,4200)))?this.shift(this.g+1):this.g>0&&(w&&v<3e3&&v*x<4700?this.shift(this.g>1&&v*qn[this.g-2]/qn[this.g]<3900?this.g-2:this.g-1):v<E&&v*x<A*.85&&(v<1e3||this.since>1.5)&&this.shift(this.g-1))}}else if(this.u<-9)return 0;return c*(p*u*this.eng+m)*f*pu*.93/ec}step(t,e,n){this.steer=e.steer;let i=this.wa=e.steer*l1,r=Math.sin(i),a=Math.cos(i),o=this.roads;this.thr=this.engine?e.thr:0,this.brk=e.brk,this.hit=0;let l=Math.sin(this.th),c=Math.cos(this.th),f=this.u,h=this.w,d=!this.surf?.road&&!this.surf?.pave,u=d?.72:1.02,p=Math.max(1,Math.ceil(t/.0034)),g=t/p,m=0,v=0;for(let A=0;A<p;A++){let E=0,x=0,M=0,I=this.wy,y=this.fz,S=this.cr||(this.cr=[0,0,0,0]);for(let kt=0;kt<4;kt++){let Ot=this.gf[kt];this.gf[kt]+=(this.gh[kt]-Ot)*Math.min(1,g*38);let Wt=this.y+this.pitch*vr[kt]-this.roll*_r[kt],N=this.vy+this.pr*vr[kt]-this.rr*_r[kt];I[kt]=this.gf[kt]-Wt,S[kt]=(this.gf[kt]-Ot)/g-N}for(let kt=0;kt<4;kt++){let Ot=kt^1,Wt=kt<2?fu:du;y[kt]=Math.max(0,Wt+s1[kt]*I[kt]+r1[kt]*S[kt]+a1[kt>>1]*(I[kt]-I[Ot])+(Math.abs(I[kt])>.085?9e4*(I[kt]-Math.sign(I[kt])*.085):0));let N=y[kt]-Wt;E+=N,x+=N*vr[kt],M-=N*_r[kt]}m=(this.gf[0]+this.gf[1]-(this.gf[2]+this.gf[3]))/2/2.7,v=(this.gf[1]+this.gf[3]-(this.gf[0]+this.gf[2]))/2/1.58;let T=y[0]+y[1],R=y[2]+y[3],L=this.u,D=this.w,O=this.r,F=Math.abs(L),q=D+1.22*O,W=D-sc*O,$=Math.atan2(q*a-L*r,Math.max(.6,Math.abs(L*a+q*r))),st=Math.atan2(W,Math.max(.6,F)),et=Math.min(1,g*(F+1.5)/.45);this.af+=($-this.af)*et,this.ar+=(st-this.ar)*et;let mt=e.hand&&F>.5,K=ic(this.af,y[0],11.2,u)+ic(this.af,y[1],11.2,u),lt=(ic(this.ar,y[2],15,u)+ic(this.ar,y[3],15,u))*(mt?.42:1),ft=this.drive(g,e),St=(kt,Ot)=>u*Ot*Math.sqrt(Math.max(.05,1-(kt/Math.max(1,u*1.06*Ot))**2)),dt=St(K,T),Ft=St(lt,R);this.tcs=Math.abs(ft)>dt*.98&&F>.3,ft=ts(ft,-dt,dt),this.pb+=(e.brk-this.pb)*Math.min(1,g/.07);let Jt=Math.pow(this.pb,1.25)*1470*10.2,xt=Math.min(Jt*.66,dt*.97),Et=Math.min(Jt*.34,Ft*.95);this.abs=Jt*.66>dt*.97&&F>2,e.hand&&(Et=Math.max(Et,R*.62*u)),this.gear==="P"&&(xt=Math.max(xt,T*.7));let Ut=.39*L*F+Math.sign(L)*1470*9.81*(d?.06:.012)*Math.min(1,F*3),it=ft*a-K*r+0-Ut-1470*9.81*m,gt=K*a+ft*r+lt-1470*9.81*v,ct=L+(it/1470+O*D)*g,At=(xt+Et)/1470*g;ct=Math.abs(ct)<=At?0:ct-Math.sign(ct)*At;let vt=-Math.sign(L)*xt,Xt=D+(gt/1470-O*L)*g,Nt=O+(1.22*(K*a+(ft+vt)*r)-sc*lt)/2450*g,ie=1-mp(1.6,4.5,F);if(ie>0){let kt=ct*Math.tan(i)/2.7;Nt=mu(Nt,kt,ie),Xt=mu(Xt,kt*sc,ie)}ct===0&&(Nt=Xt=0);let re=(ct-L)/g-O*D,ce=(Xt-D)/g+O*L;this.u=ct,this.w=Xt,this.r=Nt;let H=1470*dp*.78;this.vy+=E/1470*g,this.pr+=(x+H*re)/2300*g,this.rr+=(M-1470*dp*ce)/560*g,this.y+=this.vy*g,this.pitch+=this.pr*g,this.roll+=this.rr*g;let Ie=this.r*g/2,oe=Math.sin(this.th+Ie),be=Math.cos(this.th+Ie),Mt=this.w-this.r*i1;this.x+=(oe*this.u+be*Mt)*g,this.z+=(-be*this.u+oe*Mt)*g,this.th+=this.r*g,this.spin+=this.u*g/ec}this.odo+=Math.abs(this.u)*t,this.ax+=((this.u-f)/t-this.ax)*Math.min(1,t*9),this.lat+=(this.r*this.u-this.lat)*Math.min(1,t*9),this.slip=Math.max(0,(Math.max(Math.abs(this.af),Math.abs(this.ar))-.09)*5)*(Math.abs(this.u)>3?1:0)+(this.tcs||this.abs?.25:0)+(e.hand&&Math.abs(this.u)>3?.4:0);{let A=this.surf?.road?.e;if(A&&(A.hi>.06||this.pf)){let E=o.nearest(this.x,this.z,this.y,1.2,Math.sin(this.th),-Math.cos(this.th)),x=!1;this.pf&&E&&E.e!==this.pf&&o.each(this.x,this.z,(M,I,y,S,T,R,L)=>{M===this.pf&&L<.05&&Math.abs(y)<M.w/2-.3&&(x=!0)}),x||(this.pf=E&&E.e.hi>.06?E.e:null)}}l=Math.sin(this.th),c=Math.cos(this.th);let _=null,w=0,b=null;for(let A=0;A<4;A++){let E=this.x+l*vr[A]*1.18+c*_r[A],x=this.z-c*vr[A]*1.18+l*_r[A],M=o.surface(E,x,this.gh[A],l,-c,this.pf);if(M.ok){let I=Math.abs(this.u),y=this.go||(this.go=[0,0,0,0]),S=this.hb||(this.hb=[0,0,0,0]);if(this.fresh)y[A]=0;else if(M.road?.e?.hi>.06&&!M.raised){let T=S[A]-M.h;Math.abs(T)>.012+I*t*.2&&Math.abs(T)<.4&&(y[A]+=T)}y[A]*=Math.exp(-I*t/4),S[A]=M.h,this.gh[A]=M.h+y[A]+(I>1&&!M.raised?.0012*Math.sin(E*1.7+x*.9)+8e-4*Math.sin(E*3.1-x*3.7):0),(!b||M.road&&!b.road)&&(b=M)}else(!_||M.rail&&!_.rail)&&(_=M,w=A)}if(b&&(this.surf=b),this.fresh){this.fresh=!1;for(let A=0;A<4;A++)this.gf[A]=this.gh[A];this.pitch=(this.gh[0]-this.gh[2])/2.7,this.y=(this.gh[0]+this.gh[2])/2-this.pitch*.03}_&&this.bump(_,w,l,c),n&&this.hit>2.5&&(this.cond=Math.max(0,this.cond-(this.hit-2)*1.6),this.cond<=0&&(this.engine=!1))}knock(t,e,n,i){let r=Math.sin(this.th),a=Math.cos(this.th),o=t*r-e*a,l=t*a+e*r,c=this.u*o+this.w*l-n;if(c>=0)return 0;let f=-c*.62;return this.u+=f*o,this.w+=f*l,this.r=ts(this.r+i*l*f*1470/2450*.6,-2.5,2.5),-c}bump(t,e,n,i){let r=vr[e]*1.18,a=_r[e],o=this.x+n*r+i*a,l=this.z-i*r+n*a,c=0,f=0,h=.06,d=t.rail;if(d&&d.over<3){let m=-Math.sign(d.lat);c=-d.dz*m,f=d.dx*m,h=ts(d.over+.02,.02,.35)}else{for(let _=0;_<12;_++){let w=_*Math.PI/6;this.roads.surface(o+Math.cos(w)*2.6,l+Math.sin(w)*2.6,this.gh[e],n,-i).ok&&(c+=Math.cos(w),f+=Math.sin(w))}Math.hypot(c,f)<.3&&(c=this.x-o,f=this.z-l);let v=Math.hypot(c,f)||1;c/=v,f/=v}this.x+=c*h,this.z+=f*h;let u=c*n-f*i,p=c*i+f*n,g=(this.u-this.r*a)*u+(this.w+this.r*r)*p;if(g<0){this.hit=-g;let m=r*p-a*u,v=-g*1.12/(1/1470+m*m/2450),_=1-Math.min(.5,-g*.035+.004);this.u+=v*u/1470,this.w+=v*p/1470,this.r=ts(this.r+m*v/2450,-2.5,2.5),this.u*=_,this.w*=_}}};var Ps=450;function Is(s,t=!0){let e=new ae,n=new ae,i=(h,d,u,p)=>{let g=h.length,m=[];for(let I of[-1,1])for(let[y,S]of h)m.push(new B(I*d(S,y),S,y));let v=[],_=(I,y,S)=>v.push(m[I],m[y],m[S]);for(let I=0;I<g;I++){let y=(I+1)%g;_(I,y,g+I),_(y,g+y,g+I)}for(let[I,y,S]of Mn.triangulateShape(h.map(([T,R])=>new yt(T,R)),[]))_(I,y,S),_(g+I,g+S,g+y);let w=new fe().setFromPoints(v);w.computeVertexNormals();let b=new B(0,.8,0),A=w.attributes.normal,E=w.attributes.position,x=new B,M=new B;for(let I=0;I<E.count;I+=3)if(x.fromBufferAttribute(E,I),M.fromBufferAttribute(A,I),x.sub(b),Math.abs(M.x)>.6?M.x*x.x<0:Math.abs(M.y)>.5?M.y*x.y<0&&x.y>.2:M.z*x.z<0)for(let y=0;y<3;y++)A.setXYZ(I+y,-M.x,-M.y,-M.z);p.add(w,new Dt,u)},r=h=>(d,u)=>h-Math.max(0,Math.abs(u)-1.75)**2*.42-Math.max(0,.5-d)*.16-Math.max(0,d-.72)*.1,a=(h=0)=>d=>.875-Math.max(0,d-.93)*.46+h,o=h=>{let d=[];for(let u=0;u<=6;u++){let p=Math.PI*u/6;d.push([h-Math.cos(p)*.4,.33+Math.sin(p)*.39])}return d};i([[-2.24,.3],...o(-1.38),...o(1.32),[2.22,.32],[2.3,.5],[2.29,.8],[2.2,.95],[1.6,1],[-.98,.97],[-1.6,.9],[-2.1,.77],[-2.27,.62],[-2.3,.45]],r(.91),s,e),i([[1.78,.97],[1.2,1.27],[.8,1.42],[.2,1.475],[-.25,1.45],[-.6,1.27],[-1.12,.95]],a(),s,e);let l="#18222d",c="#15181c",f="#24282e";i([[1.3,1],[.98,1.25],[.72,1.36],[.36,1.4],[.34,1]],a(.012),l,n),i([[.27,1],[.28,1.405],[-.2,1.39],[-.52,1.24],[-.86,1]],a(.012),l,n),i([[1.7,1.03],[1.2,1.29],[.86,1.415],[.84,1.38],[1.62,1]],h=>.8-Math.max(0,h-.93)*.5,l,n),i([[-1.05,1.005],[-.62,1.28],[-.32,1.435],[-.3,1.39],[-1,.98]],h=>.8-Math.max(0,h-.93)*.5,l,n),n.box(0,.36,0,1.5,.2,4.1,c).box(0,.4,-2.29,1.3,.17,.06,c).box(0,.62,-2.29,.84,.13,.05,f).box(0,.42,2.29,1.3,.16,.06,c).box(0,.67,2.31,.52,.12,.02,"#f1f3f2").box(0,.45,-2.325,.5,.11,.02,"#f1f3f2");for(let h of[-1,1])n.box(h*.905,.82,.62,.02,.03,.17,f).box(h*.905,.82,-.32,.02,.03,.17,f).box(h*.9,.62,.32,.012,.6,.014,"#50555c").box(h*.9,.36,-.03,.04,.1,1.95,c),e.box(h*.99,1,-.8,.2,.14,.13,s).box(h*.9,.96,-.8,.08,.04,.08,s);if(t)for(let h of[-.79,.79])for(let d of[-1.38,1.32])yr(n,h,.32,d);return{body:e.geo(),glass:n.geo()}}function yr(s,t,e,n,i=16){let r=(a=0)=>new Dt().makeTranslation(t+a,e,n);s.add(new Ln(.32,.32,.21,i).rotateZ(Math.PI/2),r(),"#17181b"),s.add(new Ln(.21,.21,.216,i).rotateZ(Math.PI/2),r(),"#7d848b");for(let a=0;a<5;a++)s.add(new Xn(.222,.19,.055),r().multiply(new Dt().makeRotationX(a*Math.PI*.4)).multiply(new Dt().makeTranslation(0,.1,0)),"#c9ced3");return s}var ii=(s={})=>Pe(wa,"varying vec3 vC,vN,vW; void main(){ vec3 n=normalize(vN),v=normalize(cameraPosition-vW); if(dot(n,v)<0.) n=-n; vec3 c=lit(vC,n)+vC*beam(vW)*uNight*.8; vec3 r=reflect(-v,n); float f=pow(1.-max(dot(n,v),0.),3.); vec3 sk=r.y>0.?mix(uHor,uTop,min(r.y*1.6,1.)):mix(uHor*.5,vec3(.16)*uAmb,min(-r.y*5.,1.)); c=mix(c,sk,.07+.42*f); c+=uSun*uDif*pow(max(dot(r,uSunD),0.),60.)*.8; gl_FragColor=vec4(fogit(c,vW),1.); }",s);function oc(){let s=new ae,t=(e,n,i)=>{let r=[],a=e.length,o=(c,f)=>new B(c*(typeof n=="function"?n(e[f][1]):n),e[f][1],e[f][0]);for(let c=0;c<a;c++){let f=(c+1)%a;r.push(o(-1,c),o(-1,f),o(1,c),o(-1,f),o(1,f),o(1,c))}for(let c=1;c<a-1;c++)r.push(o(-1,0),o(-1,c+1),o(-1,c),o(1,0),o(1,c),o(1,c+1));let l=new fe().setFromPoints(r);l.computeVertexNormals(),s.add(l,new Dt,i)};t([[-2.26,.3],[2.26,.3],[2.27,.92],[1.6,1],[-1,.97],[-2.2,.74]],.9,"#ffffff"),t([[-1.08,.96],[1.72,.98],[1.16,1.3],[.8,1.42],[-.3,1.42],[-.62,1.26]],e=>.87-Math.max(0,e-.93)*.46,"#18222d"),t([[-.4,1.4],[.86,1.4],[.72,1.475],[-.2,1.475]],.68,"#ffffff");for(let e of[-1.38,1.32])s.box(0,.32,e,1.78,.62,.62,"#17181b");return s.box(0,.82,2.24,1.6,.1,.1,"#a01c14").box(0,.68,-2.23,1.5,.1,.1,"#e9e6d8"),s.geo()}function gu(){let s=new ae,t=new ae;for(let e of[-1,1])s.box(e*.62,.69,-2.21,.34,.1,.12,"#fff6dc"),t.box(e*.6,.82,2.25,.44,.1,.1,"#ff2a1c");return{head:s.geo(),tail:t.geo()}}var rc=class{constructor(t,e){let n=this.group=new Ke,{body:i,glass:r}=Is("#ffffff",!1),a=gu();this.paint=ii({side:de}),this.body=new Ge(i,this.paint,1),this.body.setMatrixAt(0,new Dt),this.setColor(e),this.head=new Qt(a.head,mn()),this.tail=new Ge(a.tail,mn(),1),this.tail.setMatrixAt(0,new Dt),this.tail.setColorAt(0,new Yt("#555"));let o=f=>{let h=new ae;h.box(f*.86,.7,-2.14,.12,.13,.16,"#ffa21f").box(f*.88,.8,2.2,.08,.13,.1,"#ffa21f").box(f*1.05,1,-.82,.06,.05,.06,"#ffa21f");let d=new Qt(h.geo(),mn());return d.visible=!1,d};this.bl=[o(-1),o(1)];let l=Rn();this.wheels=[[-.79,-1.38],[.79,-1.38],[-.79,1.32],[.79,1.32]].map(([f,h])=>{let d=new Ke,u=new Qt(yr(new ae,0,0,0).geo(),l);return d.position.set(f,.32,h),d.add(u),n.add(d),[d,u]}),n.add(this.body,new Qt(r,ii({side:de})),this.head,this.tail,...this.bl),n.traverse(f=>{f.frustumCulled=!1});let c=this.shadow=new Qt(new Be(2.6,5.2).rotateX(-Math.PI/2).translate(0,.04,0),Ta);n.add(c),n.rotation.order="YXZ",t.add(n)}setColor(t){this.body.setColorAt(0,new Yt(t)),this.body.instanceColor.needsUpdate=!0}update(t,e){let n=this.group;n.position.set(t.x,t.y,t.z),n.rotation.set(t.pitch,-t.th,-t.roll),this.wheels.forEach(([i,r],a)=>{a<2&&(i.rotation.y=-(t.wa||0)),i.position.y=.32+Math.max(-.08,Math.min(.08,t.wy[a])),r.rotation.x=-(t.spin||0)%(Math.PI*2)}),this.head.visible=e.lights,this.bl[0].visible=e.blinkL,this.bl[1].visible=e.blinkR,this.tail.setColorAt(0,h1.set(t.brk>.05?"#ffffff":e.lights?"#b0b0b0":"#5a5a5a")),this.tail.instanceColor.needsUpdate=!0}},h1=new Yt,Ta=new rn({vertexShader:`varying vec2 v; void main(){ v=uv*2.-1.; vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
p=instanceMatrix*p;
#endif
gl_Position=projectionMatrix*modelViewMatrix*p; }`,fragmentShader:"varying vec2 v; void main(){ float d=max(abs(v.x),abs(v.y)); gl_FragColor=vec4(0.,0.,0.,.5*(1.-smoothstep(.62,1.,d))); }",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-10}),ac=class{constructor(t,e){this.scene=new Ai;let n=this.g=new Ke;this.scene.add(n),this.cam=new We(62,1,.05,12);let i=new rn({uniforms:xe,vertexShader:"attribute vec3 color; varying vec3 c; uniform float uAmb,uDif,uNight; uniform vec3 uTint,uSun; void main(){ vec3 n=normalize(mat3(modelMatrix)*normal); c=color*(uTint*uAmb*(.75+.25*n.y)+uSun*uDif*max(n.y*.8+n.z*.35,0.))*1.25+color*uNight*vec3(.25,.16,.1)*max(-n.z*-1.,0.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 c; void main(){ gl_FragColor=vec4(c,1.); }",side:de}),r=new ae,a="#3b4154",o="#2a2e3d",l="#4a5063";this.paintB=null,r.box(0,.68,-.98,1.7,.46,.5,a).box(0,.9,-1.03,1.72,.05,.58,o,0,.05).box(.36,.845,-.725,.92,.014,.012,"#ff7a1a").box(-.74,.845,-.725,.18,.014,.012,"#ff7a1a"),r.box(-.37,1.022,-.7,.54,.018,.16,o,0,-.05).box(-.63,.925,-.69,.018,.2,.14,o).box(-.11,.925,-.69,.018,.2,.14,o),r.box(.12,.9,-.725,.33,.19,.03,"#0a0d18").box(.12,.755,-.728,.3,.05,.02,"#15181f").box(.04,.755,-.715,.02,.025,.02,"#ff7a1a").box(.12,.755,-.715,.06,.02,.02,"#7d8598").box(.2,.755,-.715,.02,.025,.02,"#7d8598").box(.55,.875,-.728,.26,.045,.02,"#15181f").box(.55,.865,-.72,.25,.006,.02,"#59617a").box(.55,.88,-.72,.25,.006,.02,"#59617a").box(-.75,.875,-.728,.12,.045,.02,"#15181f").box(.55,.7,-.728,.5,.16,.012,"#343a4c").box(.55,.765,-.72,.09,.015,.015,"#7d8598").box(.06,.56,-.5,.24,.3,.7,l).box(.06,.74,-.42,.03,.1,.03,o).box(.06,.8,-.42,.05,.05,.06,"#8a909c");for(let g of[-1,1])r.bar(new B(g*.82,.92,-1.2),new B(g*.64,1.47,-.38),.055,o),r.box(g*.87,.74,-.1,.08,.42,1.6,a).box(g*.85,.96,-.05,.1,.035,1.6,l),r.box(g*.68,1.45,.3,.06,.06,1.4,o),r.box(g*.9,.955,-.86,.16,.04,.08,o);r.box(0,1.49,-.3,1.36,.04,.2,o).box(0,1.52,.4,1.4,.03,1.4,"#4a4e59"),n.add(new Qt(r.geo(),i));let c=new ae;c.box(0,.86,-1.75,1.66,.06,1.05,"#ffffff",0,-.075),this.hoodCol=new Yt,this.hood=new Qt(c.geo(),i),n.add(this.hood);let f=new ae,h=new oa(.185,.017,7,28);f.add(h,new Dt,"#15171d").box(0,0,0,.13,.09,.035,o).box(.105,0,0,.12,.03,.02,"#5a606c").box(-.105,0,0,.12,.03,.02,"#5a606c").box(0,-.1,0,.03,.13,.02,"#5a606c").box(0,.185,0,.016,.036,.036,"#ff7a1a"),this.wheel=new Ke;let d=new Ke;d.position.set(-.37,.738,-.46),d.rotation.x=-.38,d.add(this.wheel),f.box(0,.01,.022,.075,.05,.02,"#3a4050").box(.075,.012,.014,.035,.03,.02,"#8a92a5").box(-.075,.012,.014,.035,.03,.02,"#8a92a5"),this.wheel.add(new Qt(f.geo(),i)),n.add(d),this.gt=new dn(t),this.gt.minFilter=Ye,this.gt.generateMipmaps=!1;let u=new Qt(new Be(.49,.18375),new wn({map:this.gt}));if(u.position.set(-.37,.925,-.655),u.rotation.x=-.25,n.add(u),e){this.mt=new dn(e),this.mt.minFilter=Ye,this.mt.generateMipmaps=!1,this.mt.repeat.set(1,.56),this.mt.offset.set(0,.16);let g=new Qt(new Be(.305,.168),new wn({map:this.mt}));g.position.set(.12,.9,-.708),n.add(g)}this.mirrors=[{n:"\uC67C\uCABD",p:[-.98,1,-.86],s:[.25,.165],ry:.42,yaw:-.2,pitch:-.05,cp:[-1,1.02,-.8],fov:26,a:1.5},{n:"\uC624\uB978\uCABD",p:[.83,1.01,-1.42],s:[.31,.19],ry:-.58,yaw:.2,pitch:-.05,cp:[1,1.02,-.8],fov:27,a:1.5},{n:"\uB8F8",p:[0,1.38,-.6],s:[.3,.085],ry:-.42,yaw:0,pitch:-.03,cp:[0,1.3,.9],fov:15,a:3.4}];let p=new We;for(let g of this.mirrors){g.cam=new We(g.fov,g.a,.4,450),g.cam.rotation.order="YXZ",g.dy=0,g.dp=0,g.rt=null,g.mesh=new Qt(new Be(...g.s),new wn({color:16777215})),g.mesh.position.set(...g.p),g.mesh.rotation.order="YXZ",g.mesh.rotation.y=g.ry;let m=g.mesh.geometry.attributes.uv;for(let w=0;w<4;w++)m.setX(w,1-m.getX(w));n.add(g.mesh);let v=new ae().box(0,0,-.035,g.s[0]+.028,g.s[1]+.026,.05,o).geo(),_=new Qt(v,i);_.position.copy(g.mesh.position),_.rotation.copy(g.mesh.rotation),n.add(_),g.frame=new Qt(new Be(g.s[0]+.03,g.s[1]+.03),new wn({color:"#ff7a1a"})),g.frame.position.z=-.003,g.frame.visible=!1,g.mesh.add(g.frame)}this.setRes(256),this.turn=0}setRes(t){for(let e of this.mirrors)e.rt?.dispose(),e.rt=t?new sn(e.a>2?t*1.25|0:t,e.a>2?t*1.25/e.a|0:t/e.a|0,{depthBuffer:!0}):null,e.mesh.material.map=e.rt?.texture||null,e.mesh.material.color.set(t?"#ffffff":"#30384a"),e.mesh.material.needsUpdate=!0}setColor(t){let e=this.hood.geometry.attributes.color,n=new Yt(t);for(let i=0;i<e.count;i++)e.setXYZ(i,n.r,n.g,n.b);e.needsUpdate=!0}renderMirrors(t,e,n,i,r,a){let o=Math.cos(n.th),l=Math.sin(n.th);for(let c=0;c<i;c++){let f=this.mirrors[this.turn=(this.turn+1)%3];if(!f.rt)return;let[h,d,u]=f.cp;f.cam.position.set(n.x+o*h-l*u,n.y+d-n.pitch*u,n.z+l*h+o*u),f.cam.rotation.set(f.pitch+f.dp-n.pitch,-n.th+Math.PI+(f.yaw>0?-1:f.yaw<0?1:0)*-.1+f.dy,0),f.cam.updateMatrixWorld(),r.group.visible=f!==this.mirrors[2],t.setRenderTarget(f.rt),t.clear(),t.render(e,f.cam)}t.setRenderTarget(null)}};var u1=["#eef0f1","#e9ebec","#1b1d20","#7f858b","#b9bec3","#2b3c58","#e4e6e8","#3a3d42","#7d2a28","#53605a"],lc=90,gp=95,f1={side:de},Ls=(s,t,e)=>s<t?t:s>e?e:s,d1=[{n:"\uC2B9\uC6A9",wb:2.7,f:.9,len:4.6,rc:1.32,sc:[1,1,1],ax:[-1.38,1.32],tw:.79,wr:.32,a:1.7},{n:"SUV",wb:2.75,f:.92,len:4.7,rc:1.35,sc:[1.03,1.17,1.02],ax:[-1.38,1.32],tw:.79,wr:.37,a:1.6},{n:"\uACBD\uCC28",wb:2.4,f:.65,len:3.9,rc:1.15,sc:[.92,1.03,.86],ax:[-1.38,1.32],tw:.79,wr:.29,a:1.5},{n:"\uD2B8\uB7ED",wb:2.75,f:.85,len:5.2,rc:1.15,sc:[1,1,1],ax:[-1.6,1.15],tw:.74,wr:.33,a:1.2},{n:"\uBC84\uC2A4",wb:5.6,f:2.6,len:11,rc:2.6,sc:[1,1,1],ax:[-3,2.6],tw:1.02,wr:.48,a:.95},{n:"\uD654\uBB3C",wb:2.75,f:.85,len:5.1,rc:1.15,sc:[1,1,1],ax:[-1.6,1.15],tw:.74,wr:.33,a:1.25}];function p1(){let s=new ae;return s.box(0,1.15,-1.72,1.66,1.15,1.35,"#dfe3e6").box(0,1.75,-1.55,1.6,.3,1,"#dfe3e6").box(0,1.48,-2.36,1.45,.55,.12,"#17202a").box(0,1.5,-1.75,1.7,.45,.75,"#17202a").box(0,.55,-2.38,1.66,.3,.12,"#4a4f55").box(0,1.72,.75,1.74,1.86,3.4,"#f1f2f2").box(0,.7,.75,.9,.16,3.5,"#2b2e32").box(0,.52,2.42,1.6,.16,.08,"#3a3e43").box(0,1.7,2.46,.03,1.75,.02,"#b8bcbf").box(0,.72,2.46,.5,.12,.02,"#f0e9c0"),s.geo()}function m1(){let s=new ae,t="#2f6db5";s.box(0,.95,-1.72,1.66,.75,1.35,t).box(0,1.6,-1.58,1.58,.62,1.08,t).box(0,1.94,-1.55,1.5,.1,.95,t).box(0,1.6,-2.14,1.42,.5,.06,"#17202a").box(0,1.6,-1.68,1.62,.42,.62,"#17202a").box(0,.55,-2.4,1.66,.28,.12,"#3a3f45").box(0,.95,-2.41,1.3,.16,.03,"#22262b").box(0,.78,.82,1.74,.1,3.3,"#8b8f92").box(0,.62,.8,.9,.16,3.4,"#2b2e32").box(0,1.02,2.46,1.74,.4,.05,t).box(0,1.35,-.82,1.74,1.1,.06,t).box(0,.52,2.4,1.6,.12,.08,"#3a3e43").box(0,.7,2.49,.5,.12,.02,"#f0e9c0");for(let e of[-1,1])s.box(e*.86,1.02,.82,.05,.4,3.3,t);return s.box(-.3,1.15,.3,.9,.6,1.2,"#b98f5e").box(.35,1.05,1.4,.8,.42,.9,"#8f9a78").box(-.45,1,1.7,.5,.35,.6,"#c9c4b6"),s.geo()}function g1(){let s=new ae,t="#2c6fb7";s.box(0,1.72,0,2.46,2.5,10.9,t).box(0,3.05,.4,2.2,.3,8.4,"#e8ebee").box(0,.55,0,2.48,.35,10.92,"#2a2d33").box(0,1.95,-5.46,2.2,1.45,.06,"#141b24").box(0,2.82,-5.47,1.7,.22,.05,"#1c1510").box(0,2.82,-5.5,1.3,.13,.03,"#ffb24a").box(0,2.05,5.46,1.9,.9,.06,"#141b24").box(0,1,5.47,.55,.16,.03,"#f2c230");for(let e of[-1,1]){s.box(e*1.235,2.02,.1,.03,.95,9.9,"#141b24"),s.box(e*1.24,.95,0,.03,.14,10.8,"#e8ebee");for(let n=0;n<6;n++)s.box(e*1.245,2.02,-4+n*1.7,.03,.95,.09,t)}for(let e of[-4.35,.4])s.box(1.25,1.55,e,.03,1.95,1.15,"#1a222c");return s.geo()}var cc=class{constructor(t,e){this.r=t,this.near=[],this.nt=0,this.cars=[],this.n=0,this.tick=0;let{body:n,glass:i}=Is("#ffffff",!1),r=gu(),a=(c,f,h=lc)=>{let d=new Ge(c,f,h);return d.frustumCulled=!1,d.count=0,e.add(d),d},o=ii(f1);this.body=a(n,o),this.glass=a(i,o),this.low=a(oc(),ii()),this.head=a(r.head,mn()),this.tail=a(r.tail,mn()),this.sh=a(new Be(2.6,5.2).rotateX(-Math.PI/2).translate(0,.04,0),Ta),this.wh=a(yr(new ae,0,0,0,10).geo(),Rn(),lc*4),this.trk=a(p1(),ii(),14),this.bus=a(g1(),ii(),12),this.crg=a(m1(),ii(),14),this.cap=a(new ae().box(0,1.55,.25,.3,.16,.62,"#ffd76a").geo(),mn(),20);let l=new ae;l.box(0,0,0,.2,.15,.12,"#ffa21f"),this.bl=a(l.geo(),mn(),lc*2),this.main=t.edges.filter(c=>c.cls<3&&c.len>40&&!c.link),this.o={},this.c=new Yt,this.e=new Vn(0,0,0,"YXZ"),this.pt=Array.from({length:15},()=>({})),this.sg={},this.zero=new Dt().makeScale(0,0,0),this.m=new Dt,this.m2=new Dt,this.m3=new Dt,this.v=new B}setCount(t){for(this.n=Math.min(t,lc);this.cars.length>this.n;)this.cars.pop();for(;this.cars.length<this.n;){let e=this.cars.length,n=e%12===7?4:e%11===4?3:e%9===2?5:e%4===1?1:e%7===5?2:0;this.cars.push({dead:!0,i:e,t:n,K:d1[n],k:0,tx:!n&&e%5===0,col:new Yt(!n&&e%5===0?["#d9dcdf","#f0871f","#f3f4f4"][e%3]:u1[e*7%10])})}for(let e of this.cars)e.b=!1;this.all=null,this.draw(0,0)}laneAt(t,e){let n=t.e;return this.r.laneOff(n,Math.min(t.lane,n.lanes-1),t.dir>0?e:n.len-e)}pose(t,e,n,i){if(t.cv){let a=t.cv,o=1;for(;o<a.length-1&&a[o][4]<e;)o++;let l=a[o-1],c=a[o],f=Ls((e-l[4])/(c[4]-l[4]||1),0,1),h=l[2]+(c[2]-l[2])*f,d=l[3]+(c[3]-l[3])*f,u=Math.hypot(h,d)||1;i.dx=h/u,i.dz=d/u,i.x=l[0]+(c[0]-l[0])*f-i.dz*n,i.z=l[1]+(c[1]-l[1])*f+i.dx*n;let p=e/t.len;return i.y=t.y0+(t.y1-t.y0)*p*p*(3-2*p),i}let r=t.e;return this.r.at(r,t.dir>0?e:r.len-e,i),i.dx*=t.dir,i.dz*=t.dir,i.x-=i.dz*n,i.z+=i.dx*n,i}curve(t,e){let n=this.pose(t,t.s1,this.laneAt(t,t.s1),{}),i=this.pose(e,e.s0,this.laneAt(e,e.s0),{}),r=[],a=0,o=n.dx*i.dz-n.dz*i.dx,l=i.x-n.x,c=i.z-n.z,f=(l*i.dz-c*i.dx)/(o||1),h=-(l*n.dz-c*n.dx)/(o||1),d=Math.abs(o)>.3&&f>1.5&&h>1.5,u=Math.atan2(Math.abs(o),n.dx*i.dx+n.dz*i.dz),p=d?Math.min(f,h,30*Math.tan(u/2)):0,g=d&&t.m===1&&t.a?.k||0;d&&!g&&(f-p>.02&&(r.push([n.x,n.z,n.dx,n.dz,0]),a=f-p,n.x+=n.dx*a,n.z+=n.dz*a),h-=p,i.x-=i.dx*h,i.z-=i.dz*h);let m=Math.hypot(i.x-n.x,i.z-n.z),v=d?p*.57:m*.39,_=r.length,w=g?f*g:v,b=g?h*g:v;g&&(h=0);for(let A=0;A<=12;A++){let E=A/12,x=1-E,M=x*x*x,I=3*x*x*E,y=3*x*E*E,S=E*E*E,T=M*n.x+I*(n.x+n.dx*w)+y*(i.x-i.dx*b)+S*i.x,R=M*n.z+I*(n.z+n.dz*w)+y*(i.z-i.dz*b)+S*i.z,L=x*x*n.dx*w+2*x*E*(i.x-i.dx*b-n.x-n.dx*w)+E*E*i.dx*b,D=x*x*n.dz*w+2*x*E*(i.z-i.dz*b-n.z-n.dz*w)+E*E*i.dz*b,O=Math.hypot(L,D)||1;A&&(a+=Math.hypot(T-r[A+_-1][0],R-r[A+_-1][1])),r.push([T,R,L/O,D/O,a])}return d&&h>.02&&(a+=h,r.push([i.x+i.dx*h,i.z+i.dz*h,i.dx,i.dz,a])),{cv:r,len:a,s0:0,s1:a,y0:n.y,y1:i.y,v:Math.min(t.e.spd,e.e.spd)/3.6,m:t.m,join:t.join,fork:t.fork}}choose(t,e,n){let i=t.e,r=i.sig.find(x=>x.dir===t.dir&&Object.keys(x.rt).length);if(t.s1=i.len,r){let x={1:1,2:e?6:3,4:e?.4:1},M=[1,2,4].filter(T=>r.rt[T]&&(!n||r.lanes[t.lane+r.bay]&T));if(!M.length)return!1;let I=0;for(let T of M)I+=x[T];I*=Math.random();let y=M[0];for(let T of M)if(I-=x[T],I<=0){y=T;break}let S=null;return r.lanes.forEach((T,R)=>{if(T&y){let L=R-r.bay,D=Math.abs(L-t.lane);(!S||D<S[1])&&(S=[L,D])}}),t.want=S?S[0]:t.lane,t.m=y,t.a=r,t.s1=Math.min(i.len,Math.max(t.s0+1,i.len-r.off)),t.nx=r.rt[y],!0}let a=t.dir>0?i.b:i.a,o=this.o;this.r.at(i,t.dir>0?i.len:0,o);let l=o.dx*t.dir,c=o.dz*t.dir,f=o.x,h=o.z,d=null,u=-1e9;for(let[x,M]of this.r.out[a]){if(x===i||(this.r.at(x,M>0?0:x.len,o),Math.hypot(o.x-f,o.z-h)>30))continue;let I=o.dx*M,y=o.dz*M,S=I*l+y*c;if(S<-.55||n&&(S<.75||x.link&&!i.link))continue;let T=S*1.4+(x.cls<3?2:x.cls*-.6)+(x.name===i.name?.7:0)+Math.random()*1.7-(e&&x.cls>2?6:0);T>u&&(u=T,d=[x,M,S,l*y-c*I])}if(!d&&n)return!1;if(!d){t.nx=null,t.want=t.lane;return}let[p,g,m,v]=d,_=m>.75?2:v>0?4:1,w=Math.min(i.len*.42,_===2?5:_===4?p.w/2+3:p.w/2+1.5),b=Math.min(p.len*.42,_===2?5:_===4?i.w/2+3:i.w/2+4);t.m=_,t.s1=Math.min(i.len,Math.max(t.s0+.5,i.len-w)),t.nx={e:p,dir:g,s0:b},t.want=_===1?0:_===4?i.lanes-1:Math.min(t.lane,i.lanes-1),p.link&&!i.link&&v>.05&&(t.want=i.lanes-1),t.join=!!i.link&&!p.link&&v<-.05,t.fork=p.link&&!i.link&&v>.05;let A=9,E=-1;for(let[x]of this.r.out[a])x!==i&&x!==p&&(E=Math.max(E,9-x.cls)),A=Math.min(A,x.cls);t.yield=_!==2&&p.cls<=i.cls&&i.cls>0||i.cls>A,t.join&&!i.sig.length&&(t.yield=!0),i.hi>1&&(t.yield=!1)}extend(t){for(;t.q.length<5;){let e=t.q[t.q.length-1];if(!e.nx)return;let n=e.nx,i=Math.max(0,e.want),r={e:n.e,dir:n.dir,s0:n.s0,lane:e.m===1?Math.min(Math.max(0,e.want+(e.a?.bay||0)),n.e.lanes-1):e.m===4||e.join?n.e.lanes-1:Math.min(i,n.e.lanes-1)};this.choose(r,t.t===4);let a={...e,lane:e.want};t.q.push(this.curve(a,r),r)}}ahead(t,e,n){let i=0,r=t.s+e,a=t.q;for(;i<a.length-1&&r>a[i].s1;)r-=a[i].s1,i++,r+=a[i].s0;let o=a[i];return this.pose(o,Math.min(r,o.s1),i?o.cv?0:this.laneAt(o,r):t.lat,n)}pick(t,e){let n=this.near;if(!n.length||Math.hypot(t-this.nx,e-this.nz)>60){n.length=0,this.nx=t,this.nz=e;let o=0,l=this.o;for(let c of this.main){let f=!1;for(let h of[.05,.5,.95])this.r.at(c,c.len*h,l),Math.hypot(l.x-t,l.z-e)<430&&(f=!0);f&&(o+=c.len*(c.lanes+(c.dir?0:c.lanes))*(c.cls===2?.8:1),n.push([c,o]))}this.nl=o}if(!n.length)return this.main[0];let i=Math.random()*this.nl,r=0,a=n.length-1;for(;r<a;){let o=r+a>>1;n[o][1]<i?r=o+1:a=o}return n[r][0]}spawn(t,e,n,i,r,a){let o=this.o;for(let l=0;l<12;l++){let c=this.pick(e,n),f=5+Math.random()*(c.len-10),h=c.dir||(Math.random()<.5?1:-1);this.r.at(c,f,o);let d=Math.hypot(o.x-e,o.z-n);if(d>400||d<(i?150:26)||i&&d<290&&((o.x-e)*r+(o.z-n)*a)/d>.4||t.t===4&&c.cls>1)continue;let u={e:c,dir:h,s0:0,lane:t.t===4?c.lanes-1:Math.random()*c.lanes|0},p=h>0?f:c.len-f;if(this.choose(u,t.t===4),!(p>u.s1-8)&&(Object.assign(t,{q:[u],s:p,v:c.spd/3.6*.75,a:0,stuck:0,go:0,wait:0,k:.86+Math.random()*.2,T:1.05+Math.random()*.6,sg:0,sgT:0,sw:2.2+Math.random()*1.2,spin:0,st:0,p:0,pp:0,ro:0,gp:0,gap:99,gv:0,vc:99,bk:0}),t.lat=this.laneAt(u,p),this.extend(t),this.pose(u,p,t.lat,o),!this.cars.some(g=>g!==t&&!g.dead&&Math.hypot(g.x-o.x,g.z-o.z)<9+(g.K.len+t.K.len)/2))){t.dead=!1,t.hx=o.dx,t.hz=o.dz,t.fx=o.x,t.fz=o.z,t.y=o.y,this.body3(t);return}}t.dead=!0}body3(t){let e=t.K.wb-t.K.rc;t.x=t.fx-t.hx*e,t.z=t.fz-t.hz*e}look(t,e){let i=t.v>11?4:3,r=this.pt;for(let l=0;l<14;l++)this.ahead(t,1.5+l*i,r[l]);let a=99,o=Math.atan2(t.hx,-t.hz);for(let l=1;l<14;l++){let c=Math.atan2(r[l].dx*r[l-1].dz-r[l].dz*r[l-1].dx,r[l].dx*r[l-1].dx+r[l].dz*r[l-1].dz),f=Math.abs(c)/Math.hypot(r[l].x-r[l-1].x,r[l].z-r[l-1].z);if(f>.004){let h=Math.sqrt(2.1/f);a=Math.min(a,Math.sqrt(h*h+2*1.4*Math.max(0,(l-1)*i)))}}t.vc=Math.max(a,2.4),t.gap=99,t.gv=0,t.by=null;for(let l of e){if(l===t||l.dead)continue;let c=l.x-t.fx,f=l.z-t.fz;if(Math.abs(c)>64||Math.abs(f)>64||Math.abs(l.y-t.y)>2.6||c*t.hx+f*t.hz<-2&&Math.hypot(c,f)>9)continue;let h=(l.K?l.K.len:4.6)/2;{let d=l.x-t.x,u=l.z-t.z,p=d*t.hx+u*t.hz,g=Math.abs(-d*t.hz+u*t.hx);if(!l.me&&g<1.8&&Math.abs(p)<(h+t.K.len/2)*.9&&l.hx*t.hx+l.hz*t.hz>.3&&(p>.8||Math.abs(p)<=.8&&t.i>l.i)){t.gap=.3,t.gv=0,t.by=l;continue}}for(let d=0;d<14;d++){let u=r[d],p=l.x-u.x,g=l.z-u.z,m=p*u.dx+g*u.dz,v=Math.abs(-p*u.dz+g*u.dx),_=l.hx*u.dx+l.hz*u.dz,w=Math.abs(_),b=w*h+(1-w)*.95,A=w*.92+Math.sqrt(1-w*w)*h;if(m>b+i||m<-b-1||v>A+.95||_<-.6&&!l.me)continue;let E=1.5+d*i+m-b-t.K.f;E>-2&&E<t.gap&&(t.gap=Math.max(.1,E),t.gv=Math.max(0,l.v*_),t.by=l);break}}}coming(t,e,n,i,r,a){for(let o of i){if(o===t||o.dead||Math.abs(o.y-t.y)>3||o.v<1)continue;let l=e-o.x,c=n-o.z,f=Math.hypot(l,c);if(f>r+o.v*2.2||f<3||(l*o.hx+c*o.hz)/f<.8)continue;let h=o.hx*t.hx+o.hz*t.hz;if(!(a?h>.8:h>-.6)&&!(h>.8))return!0}return!1}update(t,e,n){let i=this.m,r=Math.sin(n.th),a=-Math.cos(n.th),o=this.me||(this.me={me:!0});o.x=n.x,o.y=n.y,o.z=n.z,o.hx=r,o.hz=a,o.v=n.v;let l=this.all||(this.all=[]);l.length=0,l.push(o,...this.cars),this.tick++;let c=this.o,f=this.sg;for(let h of this.cars){if(h.dead&&((Math.random()<t*3||e<1)&&this.spawn(h,n.x,n.z,e>1.5,r,a),h.dead))continue;let d=(h.x-n.x)**2+(h.z-n.z)**2;((this.tick+h.i)%(d>32400?6:3)===0||h.gap===99&&h.vc===99)&&this.look(h,l);let u=h.q[0],p=h.K,g=(u.cv?Math.min(u.v,u.m===2?99:9):u.e.spd/3.6)*h.k,m=Math.min(g*(h.t>2?.9:1),h.vc),v=h.gap,_=h.gv;h.gap-=Math.max(0,h.v-h.gv)*t;let w=!1;if(h.hold>0){h.hold-=t;let et=u.s1-h.s;m=Math.min(m,et<9?.8:2+et*.12)}if(!u.cv&&u.a){let et=u.s1-h.s-p.f-.6;if(et>-1.2&&et<90){Cs(u.a,e,f);let mt,K=!1;if(u.m===1)mt=f.l===2||u.a.perm&&f.s===2,K=f.l===1,mt&&f.l!==2&&et<6&&(this.r.at(u.a.e,u.dir>0?u.a.e.len:0,c),this.coming(h,c.x,c.z,l,26,!1)&&(mt=!1));else if(u.m===2)mt=f.s===2,K=f.s===1;else if(u.a.rs)mt=f.r===2,K=f.r===1;else if(mt=f.s===2||f.s===1,!mt&&h.v<.3&&et<2.5&&(h.wait+=t),!mt&&h.wait>1.2){let lt=u.nx;this.r.at(lt.e,lt.dir>0?lt.s0:lt.e.len-lt.s0,c),mt=!this.coming(h,c.x,c.z,l,14,!0)}K&&h.v*h.v/5.6>et-.3&&(mt=!0),!mt&&et>-.8&&et<v&&(v=Math.max(.1,et+1.7),_=0,w=!0)}}else if(!u.cv&&u.yield){let et=u.s1-h.s-p.f;if(et<24&&(m=Math.min(m,3+Math.max(0,et)*.32),et<5&&h.wait<9)){let mt=u.dir>0?u.e.len:0;this.r.at(u.e,mt,c),this.coming(h,c.x,c.z,l,12,!0)&&(h.wait+=t,et>-.5&&et<v&&(v=Math.max(.1,et+1.7),_=0,w=!0))}}if(h.stuck>6&&Math.hypot(h.x-n.x,h.z-n.z)>70){h.dead=!0;continue}h.stuck>14&&h.by&&!h.by.me&&!w&&(v=99,h.stuck>16&&(h.stuck=0));let b=2.1,A=2+Math.max(0,h.v*h.T+h.v*(h.v-_)/(2*Math.sqrt(p.a*b))),E=p.a*(1-Math.pow(h.v/Math.max(m,.5),h.v>m?2:4)-(v<90?(A/Math.max(v,.3))**2:0));E=Ls(E,v<3?-8:-5.5,p.a),h.a+=Ls(E-h.a,-14*t,3.2*t),h.v<.4&&E<0&&(h.a=Math.min(h.a,E));let x=Math.max(0,h.v+h.a*t);x===0&&h.a<0&&(h.a=0);let M=x-h.v;if(h.v=x,h.ok=w||!!h.by&&v<6&&(h.by.me||h.by.ok),x<.3&&v<6&&!h.ok?h.stuck+=t:x>2&&(h.stuck=0),x>5&&(h.wait=0),h.s+=x*t,!u.cv){let et=Math.min(u.want??u.lane,u.e.lanes-1),mt=u.lane!==et&&(u.lane>0||et>=0||this.r.inBay(u.e,u.dir>0?Math.min(u.e.len,h.s+h.v*3.2+5):Math.max(0,u.e.len-h.s-h.v*3.2-5)))&&h.s>u.s0+6&&(u.m===2&&!u.fork||u.s1-h.s<200),K=u.s1-h.s;if(mt){let lt=Math.sign(et-u.lane);h.sg!==lt&&(h.sg=lt,h.sgT=0),h.sgT+=t}else Math.abs(h.lat-this.laneAt(u,h.s))<.5&&(h.sg=0,h.sgT=0);if(mt&&u.lane>=0&&K<16&&!u.kept&&(u.kept=!0,this.choose(u,h.t===4,!0)&&(u.want=u.lane,h.q.length=1,this.extend(h),h.sg=h.sgT=h.hold=0,mt=!1)),mt&&h.sgT>h.sw&&(this.tick+h.i)%9===0){let lt=u.lane+Math.sign(et-u.lane),ft=Math.sign(lt-u.lane)*u.e.lw,St=!0;if(u.lane>=0&&lt>=0)for(let dt of l){if(dt===h||dt.dead)continue;let Ft=dt.x-h.x,Jt=dt.z-h.z,xt=Ft*h.hx+Jt*h.hz,Et=-Ft*h.hz+Jt*h.hx;if(Math.abs(Et-ft)<1.7&&xt>-9-dt.v*.6&&xt<8){St=!1;break}}lt<0&&St&&(St=this.r.inBay(u.e,u.dir>0?h.s:u.e.len-h.s)),St||lt>=0&&u.s1-h.s<9&&(h.hw=(h.hw||0)+1)>24?(u.lane=lt,h.hw=0,h.hold=0,h.sgT=h.sw-1.8):lt>=0&&K<45&&(h.hold=.7)}else mt&&et>=0&&K<22&&(h.hold=.3)}let I=u.cv?0:this.laneAt(u,h.s),y=I-h.lat,S=Ls(y*1.1,-.16*x,.16*x);for(h.lv=(h.lv||0)+(S-(h.lv||0))*Math.min(1,t*3),h.lat+=h.lv*t,Math.abs(y)<.02&&Math.abs(h.lv)<.05&&(h.lat=I);h.s>u.s1;){if(h.q.length<2){h.dead=!0;break}let et=h.lat-(u.cv?0:this.laneAt({...u,lane:u.want??u.lane},u.s1));h.s-=u.s1,h.q.shift(),u=h.q[0],h.s+=u.s0,h.lat=et+(u.cv?0:this.laneAt(u,h.s)),this.extend(h)}if(h.dead)continue;if(this.pose(u,h.s,h.lat,c),u.cv&&Math.abs(h.lat)>.4){let et=Math.hypot(c.x-h.fx,c.z-h.fz),mt=x*t*1.15;et>mt&&et<3&&(h.s=Math.max(u.s0,h.s-x*t*(1-mt/et)),this.pose(u,h.s,h.lat,c))}h.fx=c.x,h.fz=c.z,h.y+=(c.y-h.y)*Math.min(1,t*12);let T=h.fx-(h.x+h.hx*(p.wb-p.rc)-h.hx*p.wb),R=h.fz-(h.z+h.hz*(p.wb-p.rc)-h.hz*p.wb),L=Math.hypot(T,R)||1,D=T/L,O=R/L,F=h.hx*O-h.hz*D;h.hx=D,h.hz=O,this.body3(h);let q=Math.atan2(h.hx*c.dz-h.hz*c.dx,h.hx*c.dx+h.hz*c.dz);if(h.st+=(Ls(q,-.6,.6)-h.st)*Math.min(1,t*8),Math.hypot(h.x-n.x,h.z-n.z)>460){h.dead=!0;continue}let W=0;if(c.y>.05||Math.abs(h.gp)>.001){let et=c.y;this.pose(u,Math.max(u.s0,h.s-p.wb),h.lat,c),W=Math.atan2(et-c.y,Math.min(p.wb,Math.max(.5,h.s-u.s0))),h.s-u.s0<p.wb&&(W=h.gp)}h.gp+=(W-h.gp)*Math.min(1,t*6);let $=8.2,st=Ls(t>0?M/t:0,-6,3)*.0062;h.pp+=((st-h.p)*$*$-2*.45*$*h.pp)*t,h.p+=h.pp*t,h.ro+=(-Ls(t>0?F/t*x:0,-4,4)*(h.t===4?.013:.0085)-h.ro)*Math.min(1,t*5),h.spin+=x*t/p.wr,i.makeRotationFromEuler(this.e.set(h.gp+h.p,Math.atan2(-h.hx,-h.hz),-h.ro)).setPosition(h.x,h.y,h.z),(h.m||(h.m=new Dt)).copy(i),h.D2=d,h.b=h.a<-.5||x<.15}this.draw(n.x,n.z,e)}draw(t,e,n){let i={f:0,l:0,s:0,w:0,b:0,t3:0,t4:0,t5:0,c:0},r=this.m2,a=this.m3,o=this.v,l=this.c;for(let c of this.cars){if(c.dead||!c.m)continue;let f=c.K,h=c.m,[d,u,p]=f.sc,g=c.t>2,m=c.D2<gp*gp;if(r.copy(h).scale(o.set(d,u,p)),g){let A=c.t===3?this.trk:c.t===4?this.bus:this.crg,E="t"+c.t;if(i[E]>=(c.t===4?12:14))continue;A.setMatrixAt(i[E]++,h)}else m?(this.body.setMatrixAt(i.f,r),this.body.setColorAt(i.f,c.col),this.glass.setMatrixAt(i.f++,r)):(this.low.setMatrixAt(i.l,r),this.low.setColorAt(i.l++,c.col));if(c.tx&&m&&i.c<20&&this.cap.setMatrixAt(i.c++,r),g&&r.copy(h).scale(o.set(c.t===4?1.45:.98,c.t===4?1.12:1,f.len/4.55)),this.head.setMatrixAt(i.s,r),this.tail.setMatrixAt(i.s,r),this.tail.setColorAt(i.s,l.set(c.b?"#ffffff":"#6a6a6a")),this.sh.setMatrixAt(i.s++,r),m||g&&c.D2<26e3){let A=f.wr/.32,E=0;for(let x of f.ax)for(let M of[-1,1])a.makeRotationFromEuler(this.e.set(-c.spin%6.2832,E++<2?-c.st:0,0)).scale(o.set(1,A,A)).setPosition(M*f.tw*d,f.wr,x*(g?1:p)),r.multiplyMatrices(h,a),this.wh.setMatrixAt(i.w++,r)}let v=c.q[0],_=v.cv||c.s>v.s1-Math.max(45,c.v*4.5),w=!_||c.sg&&!v.cv?c.sg:v.m===1||v.join?-1:v.m===4||v.fork?1:0,b=(n*1.45+c.i*.37)%1<.5;if(w&&b&&c.D2<4e4)for(let A of[0,1])a.makeTranslation(w*(f.len>9?1.1:.76)*d,.78*u,(A?1:-1)*(f.len/2-.06)),r.multiplyMatrices(h,a),this.bl.setMatrixAt(i.b++,r)}for(let[c,f]of[[this.body,i.f],[this.glass,i.f],[this.low,i.l],[this.head,i.s],[this.tail,i.s],[this.sh,i.s],[this.wh,i.w],[this.bl,i.b],[this.trk,i.t3],[this.bus,i.t4],[this.crg,i.t5],[this.cap,i.c]])c.count=f,c.visible=f>0,f&&(c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0))}collide(t,e=[]){let n=Math.sin(t.th),i=-Math.cos(t.th);for(let r of[this.cars,e])for(let a of r){if(a.dead||Math.abs(a.x-t.x)>10||Math.abs(a.z-t.z)>10||Math.abs(a.y-t.y)>2)continue;let o=a.K.len/2-.95,l=Math.max(1,Math.round(o/1.2));for(let c of[-1.35,0,1.35])for(let f=-l;f<=l;f++){let h=o*f/l,d=t.x+n*c-a.x-a.hx*h,u=t.z+i*c-a.z-a.hz*h,p=Math.hypot(d,u),g=a.t===4?2.1:a.thin?1.02:1.82;if(p<g&&p>0)return{nx:d/p,nz:u/p,pen:g-p,ov:a.v*(a.hx*d+a.hz*u)/p,arm:c,c:a}}}return null}};var x1=["#eef0f1","#e9ebec","#1b1d20","#7f858b","#b9bec3","#2b3c58","#e4e6e8","#3a3d42","#7d2a28","#53605a"],Ns=s=>{let t=Math.sin(s*127.1+3.7)*43758.5453;return t-Math.floor(t)},si=class{constructor(t,e=80){this.s=e,this.g=new Map,this.items=t,t.forEach(n=>{let i=this.k(n.x,n.z),r=this.g.get(i);r||this.g.set(i,r=[]),r.push(n)})}k(t,e){return Math.floor(t/this.s)*4096+Math.floor(e/this.s)}each(t,e,n,i){let r=Math.ceil(n/this.s),a=Math.floor(t/this.s),o=Math.floor(e/this.s);for(let l=-r;l<=r;l++)for(let c=-r;c<=r;c++){let f=this.g.get((a+l)*4096+o+c);if(f)for(let h of f){let d=(h.x-t)**2+(h.z-e)**2;d<n*n&&i(h,d)}}}},xu=["30","40","50","60","70","80","bus","nopark","\uC57D\uAD6D","\uCE58\uACFC","\uCE74\uD398","PC\uBC29","\uB178\uB798\uBC29","\uB2F9\uAD6C","\uD5E4\uC5B4","\uAD6D\uBC25","\uBC00\uBA74","\uD638\uD504","\uB0B4\uACFC","\uD559\uC6D0","\uD69F\uC9D1","\uB124\uC77C","\uBD84\uC2DD","\uBAA8\uD154","\uC548\uACBD","\uD3B8\uC758\uC810","\uBD80\uB3D9\uC0B0","\uCE58\uD0A8","\uD55C\uC758\uC6D0","\uD0DC\uAD8C\uB3C4","\uB5A1\uC9D1","\uC138\uD0C1"];function xp(){let s=document.createElement("canvas");s.width=1024,s.height=512;let t=s.getContext("2d");t.textAlign="center",t.textBaseline="middle";let e=["#c8202c","#1a7d45","#1e55a8","#f2c516","#ffffff","#e8641b","#2a2d33","#6b2f86"];xu.forEach((i,r)=>{let a=r%8*128,o=(r>>3)*128,l=a+64,c=o+64;if(t.save(),r<6)t.fillStyle="#d21f26",t.beginPath(),t.arc(l,c,62,0,7),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(l,c,47,0,7),t.fill(),t.fillStyle="#111",t.font="bold 62px PlexKR, sans-serif",t.fillText(i,l,c+4);else if(i==="bus")t.fillStyle="#1e5fb4",t.fillRect(a,o,128,128),t.fillStyle="#fff",t.font="44px DoHyeonS, sans-serif",t.fillText("\uBC84\uC2A4",l,c-22),t.fillText("\uC815\uB958\uC7A5",l,c+26);else if(i==="nopark")t.fillStyle="#d21f26",t.beginPath(),t.arc(l,c,62,0,7),t.fill(),t.fillStyle="#1e5fb4",t.beginPath(),t.arc(l,c,48,0,7),t.fill(),t.strokeStyle="#d21f26",t.lineWidth=13,t.beginPath(),t.moveTo(l-34,c-34),t.lineTo(l+34,c+34),t.stroke();else{let f=e[r*5%8];t.fillStyle=f,t.fillRect(a,o,128,128),t.strokeStyle="rgba(0,0,0,.25)",t.lineWidth=6,t.strokeRect(a+3,o+3,122,122),t.fillStyle=f==="#ffffff"?"#c8202c":f==="#f2c516"?"#1b1b1b":"#fff";let h=i.length;t.font=(h<3?58:44)+"px DoHyeonS, sans-serif",h<3?t.fillText(i,l,c+3):(t.fillText(i.slice(0,h-1>>0>2?2:h-1),l,c-24),t.fillText(i.slice(h-1),l,c+28))}t.restore()});let n=new dn(s);return n.anisotropy=4,n}var vp=["\uD574\uC6B4\uB300 \uB3FC\uC9C0\uAD6D\uBC25","\uAD11\uC548\uB9AC \uBC00\uBA74","\uBC14\uB2E4\uC57D\uAD6D","\uD30C\uB3C4\uCE58\uACFC\uC758\uC6D0","\uCEE4\uD53C \uBCF6\uB294 \uC9D1","\uC6B0\uB9AC\uB3D9\uB124 \uB9C8\uD2B8","\uB3D9\uBC31 \uBD80\uB3D9\uC0B0","\uAC08\uB9E4\uAE30 \uD69F\uC9D1","\uC218\uC601 \uC548\uACBD","\uD574\uBCC0 \uD5E4\uC5B4","\uB0A8\uCC9C \uBD84\uC2DD","24\uC2DC \uD3B8\uC758\uC810","\uBBFC\uB77D \uD68C\uC13C\uD130","\uB2EC\uB9DE\uC774 \uBCA0\uC774\uCEE4\uB9AC","\uD589\uC6B4 \uBCF5\uAD8C","\uC624\uB959\uB3C4 \uB099\uC9C0","\uC13C\uD140 \uB0B4\uACFC","\uD2BC\uD2BC \uC815\uD615\uC678\uACFC","\uBC14\uB978 \uD55C\uC758\uC6D0","\uC601\uC7AC \uC218\uD559\uD559\uC6D0","\uD478\uB978 \uC601\uC5B4\uD559\uC6D0","\uD53C\uC544\uB178 \uAD50\uC2B5\uC18C","\uC2A4\uD0C0 PC\uBC29","\uAE08\uC601 \uB178\uB798\uC5F0\uC2B5\uC7A5","\uCD08\uB7C9 \uAC08\uBE44","\uAD6C\uD3EC \uAD6D\uC218","\uBD80\uC0B0 \uC5B4\uBB35","\uB3D9\uB798 \uD30C\uC804","\uC655 \uC871\uBC1C \uBCF4\uC308","\uBC14\uC0AD \uCE58\uD0A8","\uD654\uB355 \uD53C\uC790","\uACE8\uBAA9 \uD3EC\uCC28","\uC0C8\uB9C8\uC744 \uC2DD\uB2F9","\uD589\uBCF5 \uC138\uD0C1\uC18C","\uC5F4\uC1E0 \uB3C4\uC7A5","\uAF43\uC9D1 \uBD04\uB0A0","\uBB38\uAD6C \uC644\uAD6C","\uD734\uB300\uD3F0 \uD560\uC778\uB9E4\uC7A5","\uC790\uC804\uAC70 \uC218\uB9AC","\uD0C0\uC774\uC5B4 \uD720","\uC2A4\uD06C\uB9B0 \uACE8\uD504","\uD5EC\uC2A4 PT","\uD544\uB77C\uD14C\uC2A4","\uBC18\uB824\uB3D9\uBB3C\uBCD1\uC6D0","\uC2A4\uD130\uB514\uCE74\uD398","\uBB34\uC778 \uC544\uC774\uC2A4\uD06C\uB9BC","\uCEE4\uD2BC \uCE68\uAD6C","\uC778\uD14C\uB9AC\uC5B4 \uACF5\uC0AC"];function vu(){let s=document.createElement("canvas");s.width=s.height=1024;let t=s.getContext("2d");t.textAlign="center",t.textBaseline="middle";let e=[["#c8202c","#fff"],["#ffffff","#c8202c"],["#1a7d45","#fff"],["#1e55a8","#fff"],["#f2c516","#222"],["#26292e","#ffd24a"],["#ffffff","#1c3f7a"],["#e8641b","#fff"],["#efe7d6","#5a3a22"],["#143d2c","#f3e9c8"],["#5c2a7a","#fff"]],n=1024/3;vp.forEach((r,a)=>{let o=a%3*n,l=Math.floor(a/3)*64,[c,f]=e[a*7%11];t.fillStyle=c,t.fillRect(o,l,n,64),t.fillStyle="rgba(0,0,0,.18)",t.fillRect(o,l+60,n,4),t.fillStyle=f;let h=46;do t.font=h+"px DoHyeonS, sans-serif";while(t.measureText(r).width>n-26&&(h-=2));t.fillText(r,o+n/2,l+34)});let i=new dn(s);return i.flipY=!1,i.anisotropy=4,i}function _u(){let s=document.createElement("canvas");s.width=1024,s.height=128;let t=s.getContext("2d");t.fillStyle="#fff",t.font="118px DoHyeonS, sans-serif",t.textAlign="center",t.textBaseline="middle";for(let n=0;n<10;n++)t.fillText(n,n*93+46,70);t.fillText("\uB3D9",976,70);let e=new dn(s);return e.flipY=!1,e}function _p(){let t=new Uint8Array(262144),e=(c,f)=>{let h=new Float32Array(c*c);for(let d=0;d<h.length;d++)h[d]=Ns(d*1.37+f);return(d,u)=>{let p=d/256*c,g=u/256*c,m=Math.floor(p),v=Math.floor(g),_=(p-m)**2*(3-2*(p-m)),w=(g-v)**2*(3-2*(g-v)),b=(A,E)=>h[E%c*c+A%c];return(b(m,v)*(1-_)+b(m+1,v)*_)*(1-w)+(b(m,v+1)*(1-_)+b(m+1,v+1)*_)*w}},n=e(4,1),i=e(9,2),r=e(23,3),a=e(64,4),o=e(128,5);for(let c=0;c<256;c++)for(let f=0;f<256;f++){let h=(c*256+f)*4;t[h]=255*(n(f,c)*.4+i(f,c)*.35+r(f,c)*.25),t[h+1]=255*(a(f,c)*.4+o(f,c)*.35+Ns(h)*.25),t[h+2]=255*(Math.abs(i(f,c)-.5)<.012+r(f,c)*.01?0:1),t[h+3]=255}let l=new _s(t,256,256);return l.wrapS=l.wrapT=tr,l.magFilter=Ye,l.minFilter=Ni,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}function v1(){let s=new ae,t=[],e=(r,...a)=>{let o=s.p.length;s.box(...a);for(let l=o;l<s.p.length;l+=3)t.push(r)},n="#ffffff";e(0,0,1.17,0,.4,.56,.22,n),e(0,0,1.58,0,.19,.24,.2,"#d9a987"),e(0,0,1.68,.02,.22,.14,.24,"#1d1a19"),e(1,-.1,.46,0,.15,.9,.17,"#2c3140"),e(2,.1,.46,0,.15,.9,.17,"#2c3140"),e(3,-.25,1.14,0,.1,.56,.13,n),e(4,.25,1.14,0,.1,.56,.13,n);let i=s.geo();return i.setAttribute("limb",new Zt(t,1)),i}function yp(s,t,e,n,i){let r=new Dt,a=new fn,o=new B(1,1,1),l=new B,c=new B(0,1,0),f=new Yt,h={},d={side:de},u=(k,z,G,at=1)=>{let Q=new Ge(k,z,G);return Q.frustumCulled=!1,Q.count=0,Q.layers.set(at),e.add(Q),Q},p=(k,z,G,at)=>r.compose(l.set(k,z,G),a.setFromAxisAngle(c,at),o),g=(...k)=>{for(let z of k)z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0)},m=Rn(),v=[];for(let k=0;k<s.park.length;k+=3){let z=s.park[k+2],G=Ns(k);v.push({x:s.park[k],z:s.park[k+1],y:n.hill(s.park[k],s.park[k+1]),hx:Math.cos(z),hz:Math.sin(z),c:x1[Math.floor(G*10)],k:G*77%1,v:0,a:0,t:0,K:{len:4.5}})}let _=new si(v),w=Is("#ffffff",!1),b=new ae;for(let k of[-.79,.79])for(let z of[-1.38,1.32])yr(b,k,.32,z,10);let A=ii(d),E=u(w.body,A,26,0),x=u(w.glass,A,26,0),M=u(b.geo(),m,26,0),I=u(oc(),ii(),420,0),y=u(new Be(2.6,5.2).rotateX(-Math.PI/2).translate(0,.04,0),Ta,160),S=[[1,1,1],[1.03,1.17,1.02],[.92,1.03,.86],[1,1.02,1]],T=[];{let k=s.poles,z=[];for(let Q=0;Q<k.length;Q+=4){let U=k[Q],Y=k[Q+1],X=Math.max(0,n.hill(U,Y));T.push({x:U,z:Y,y:X,a:k[Q+2],t:Ns(Q)<.3});let rt=T.length;if(k[Q+3]&&rt>1){let _t=T[rt-2],Tt=T[rt-1];for(let[Ht,ut]of[[8.6,-.7],[8.6,.7],[7.1,0]]){let te=(wt,se)=>[wt.x-Math.sin(wt.a)*ut,wt.y+Ht,wt.z+Math.cos(wt.a)*ut][se],Rt=null;for(let wt=0;wt<=4;wt++){let se=wt/4,Ue=[0,1,2].map(Tn=>te(_t,Tn)*(1-se)+te(Tt,Tn)*se);Ue[1]-=4*se*(1-se)*(Ht>8?.55:.8),Rt&&z.push(...Rt,...Ue),Rt=Ue}}}}let G=new Map;for(let Q=0;Q<z.length;Q+=6){let U=Math.floor(z[Q]/300)+"_"+Math.floor(z[Q+2]/300),Y=G.get(U);Y||G.set(U,Y=[]);for(let X=0;X<6;X++)Y.push(z[Q+X])}let at=Pe("varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }","varying vec3 vW; void main(){ gl_FragColor=vec4(fogit(vec3(.09,.1,.12)+uHor*.12,vW),1.-smoothstep(70.,170.,distance(vW,cameraPosition))); }",{transparent:!0,depthWrite:!1});for(let Q of G.values()){let U=new fe;U.setAttribute("position",new Zt(Q,3)),U.computeBoundingSphere();let Y=new Yr(U,at);Y.matrixAutoUpdate=!1,Y.layers.set(1),Y.renderOrder=7,Y.userData={c:U.boundingSphere.center,r:U.boundingSphere.radius,far:175},e.add(Y),n.chunks.push(Y)}}let R=new si(T),L=k=>{let z=new ae().add(new Ln(.13,.2,9.4,7),new Dt().makeTranslation(0,4.7,0),"#a7a59f").box(0,8.5,0,.1,.1,1.7,"#6d7276").box(0,7,0,.1,.1,.5,"#6d7276").box(0,1.1,0,.43,1.4,.43,"#8f8d86");return k&&z.add(new Ln(.3,.3,.85,8),new Dt().makeTranslation(.5,7.3,.35),"#8b9298").add(new Ln(.3,.3,.85,8),new Dt().makeTranslation(.5,7.3,-.35),"#8b9298"),z.geo()},D=u(L(0),m,150),O=u(L(1),m,80),F=[];for(let k=0;k<s.stops.length;k+=3)F.push({x:s.stops[k],z:s.stops[k+1],a:s.stops[k+2]});let q=new si(F),W=new ae,$="#5d666f";for(let k of[-1.9,1.9])W.box(.62,1.25,k,.09,2.5,.09,$).box(-.35,1.25,k,.09,2.5,.09,$);W.box(.1,2.55,0,1.75,.12,4.5,"#dfe5ea").box(.1,2.68,0,1.5,.12,4.2,"#4a86b8").box(.64,1.3,0,.03,1.7,3.7,"#9fc0cf").box(.4,.48,0,.4,.08,2.8,"#a9744a").box(.4,.24,-1,.3,.44,.08,$).box(.4,.24,1,.3,.44,.08,$).box(.3,1.35,2,1,1.9,.1,"#2c3a55").box(.3,1.4,2.06,.84,1.6,.02,"#f2b25a").box(-.5,1.5,-2.7,.07,3,.07,$);let st=u(W.geo(),m,24),et=[],mt=[],K=[],lt=[],ft=[];for(let k of t.signals)for(let z of k.ap){let G=z.e;if(G.hi>.06)continue;let at=Rt=>z.dir>0?G.len-Rt:Rt;if(!G.dir&&!z.bay&&Ns(k.id*7+z.ph)<.6)for(let Rt=z.off+2;Rt<Math.min(z.off+24,G.len-12);Rt+=2)t.bayAt(G,at(Rt))>.01||(t.at(G,at(Rt),h),et.push({x:h.x,z:h.z}));let Q=Rt=>z.rt[Rt]?.e.name||"",U=Q(1),Y=Q(2),X=Q(4)||k.xw.find(Rt=>Rt.e!==z.e&&!(Rt.b&&Rt.e.dir)&&!Rt.e.link&&t.turn(z,Rt.ang)===4)?.e.name||"",rt=Math.min(z.off+75,G.len-14);if(G.cls>2||rt<z.off+38||!(U||X))continue;t.at(G,at(rt),h);let _t=h.dx*z.dir,Tt=h.dz*z.dir,Ht=G.w/2+1.5*t.bayAt(G,at(rt))+.9,ut=h.x-Tt*Ht,te=h.z+_t*Ht;i(ut,te)&&lt.push({x:ut,z:te,dx:_t,dz:Tt,L:U,M:Y||"",R:X,w:Ht,in:Math.min(Ht-.6,Ht-t.laneOff(G,0,at(rt)))})}for(let k of t.edges)if(!(k.link||k.hi>.06||k.len<40)){if(!k.dir&&k.lanes>1&&k.cls===1&&k.len>80&&Ns(k.name.length*3+k.name.charCodeAt(0))<.6)for(let z=26;z<k.len-28;z+=2)t.bayAt(k,z)>.01||(t.at(k,z,h),mt.push({x:h.x,z:h.z,y:0,hx:h.dx,hz:h.dz,K:{len:2.2},thin:!0,v:0,a:0,ya:Math.atan2(-h.dx,-h.dz)}));if(k.cls<5&&k.len>110)for(let z of k.dir?[1]:[1,-1]){t.at(k,z>0?30:k.len-30,h);let at=h.dx*z,Q=h.dz*z,U=k.w/2+1.5*t.bayAt(k,z>0?30:k.len-30)+.7,Y=h.x-Q*U,X=h.z+at*U;if(!i(Y,X))continue;let rt=xu.indexOf(String(k.spd));rt<0||(ft.push({x:Y,z:X}),K.push({x:Y-at*.06,y:2.6,z:X-Q*.06,dx:at,dz:Q,s:.72,i:rt,one:1}),Ns(k.i)<.4&&K.push({x:Y-at*.06,y:1.85,z:X-Q*.06,dx:at,dz:Q,s:.62,i:7,one:1}))}}for(let k of F)K.push({x:k.x+.4*Math.sin(k.a)-2.7*Math.cos(k.a),y:2.6,z:k.z-.4*Math.cos(k.a)-2.7*Math.sin(k.a),dx:Math.cos(k.a),dz:Math.sin(k.a),s:.7,i:6});for(let k of n.prot||[])K.push(k);let St=new si(mt),dt=new si(et),Ft=new si(K),Jt=new si(ft),xt=new si(lt,200),Et=u(new ae().box(0,.5,.95,.07,1,.07,"#e9ecec").box(0,.92,0,.05,.06,2,"#e9ecec").box(0,.55,0,.05,.05,2,"#e9ecec").box(0,.2,0,.05,.05,2,"#e9ecec").box(0,.56,0,.03,.7,.05,"#d5dada").box(0,.56,.5,.03,.7,.05,"#d5dada").box(0,.56,-.5,.03,.7,.05,"#d5dada").geo(),m,200),Ut=u(new ae().box(0,.4,0,.09,.8,.09,"#f0591c").box(0,.56,0,.1,.1,.1,"#f4f1ea").box(0,.72,0,.1,.08,.1,"#f4f1ea").box(0,.03,0,.26,.06,.26,"#2b2d30").geo(),m,160),it=u(new ae().box(0,1.5,0,.07,3,.07,"#8b9197").geo(),m,60),gt=Pe("attribute vec3 ic; varying vec2 vU; varying float vR; varying vec3 vW,vN; void main(){ vec4 p=instanceMatrix*vec4(position,1.); vW=p.xyz; vN=mat3(instanceMatrix)*normal; vU=(vec2(ic.x,3.-ic.y)+uv)/vec2(8.,4.); vR=ic.z; gl_Position=projectionMatrix*viewMatrix*p; }","uniform sampler2D uPl; varying vec2 vU; varying float vR; varying vec3 vW,vN; void main(){ if(vR>.5&&!gl_FrontFacing) discard; vec2 u=vU; vec4 c=texture2D(uPl,u); if(c.a<.5) discard; vec3 n=normalize(vN); vec3 o=lit(c.rgb,gl_FrontFacing?n:-n); o+=c.rgb*(beam(vW)*uNight+(vR<.5?.62*uNight:0.)); gl_FragColor=vec4(fogit(o,vW),1.); }",{uniforms:{uPl:{value:xp()}},side:de}),ct=new Be(1,1),At=new Xi(new Float32Array(260*3),3);ct.setAttribute("ic",At);let vt=u(ct,gt,260),Xt=new ae;Xt.box(0,3.6,0,.26,7.2,.26,"#8b9197");let Nt=u(Xt.geo(),m,8),ie=u(new ae().box(-.5,0,0,1,.14,.14,"#8b9197").geo(),m,8),re=[];for(let k=0;k<6;k++){let z=document.createElement("canvas");z.width=512,z.height=288;let G=new dn(z);G.anisotropy=4;let at=new Qt(new Xn(4.6,2.6,.08),[0,1,2,3,4,5].map(Q=>Q===4?Pe("varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }","uniform sampler2D uT; varying vec2 vU; varying vec3 vW; void main(){ vec3 c=texture2D(uT,vU).rgb; gl_FragColor=vec4(fogit(c*(uTint*(.55+.5*uAmb)+uSun*uDif*.35)+c*uNight*(.3+beam(vW)),vW),1.); }",{uniforms:{uT:{value:G}}}):m));at.geometry.setAttribute("color",new Zt(new Array(72).fill(.6),3)),at.visible=!1,at.layers.set(1),e.add(at),re.push({me:at,cv:z,tx:G,g:null})}let ce=(k,z)=>{k.g=z;let G=k.cv.getContext("2d"),at=(_t,Tt,Ht,ut,te,Rt=46)=>{G.textAlign=te;do G.font=Rt+"px DoHyeonS, sans-serif";while(G.measureText(_t).width>ut&&(Rt-=2)>18);G.fillText(_t,Tt,Ht)},Q=(_t,Tt,Ht)=>{G.save(),G.translate(_t,Tt),G.rotate(Ht),G.beginPath(),G.moveTo(0,-30),G.lineTo(24,6),G.lineTo(-24,6),G.fill(),G.restore()};G.fillStyle="#1b4f9c",G.fillRect(0,0,512,288),G.strokeStyle=G.fillStyle="#fff",G.lineWidth=5,G.strokeRect(9,9,494,270),G.lineWidth=20,G.textBaseline="middle";let U=256,Y=190;G.beginPath(),G.moveTo(U,272),G.lineTo(U,z.M?112:Y),z.L&&(G.moveTo(U,Y),G.lineTo(U-48,Y)),z.R&&(G.moveTo(U,Y),G.lineTo(U+48,Y)),G.stroke(),z.M&&(Q(U,108,0),at(z.M,U,46,440,"center",52)),z.L&&(Q(U-46,Y,-Math.PI/2),at(z.L,24,Y-46,200,"left")),z.R&&(Q(U+46,Y,Math.PI/2),at(z.R,488,Y-46,200,"right")),k.tx.needsUpdate=!0;let X=Math.atan2(-z.dx,-z.dz),rt=Math.min(z.in,z.w*.62);k.me.position.set(z.x+z.dz*rt-z.dx*.12,6.4,z.z-z.dx*rt-z.dz*.12),k.me.rotation.y=X},H=46,Ie=t.edges.filter(k=>(k.cls===1||k.cls===2)&&!k.link&&k.hi<.06&&k.len>30),oe=new si(Ie.map(k=>(t.at(k,k.len/2,h),{x:h.x,z:h.z,e:k})),150),be=Array.from({length:H},(k,z)=>({i:z,on:!1})),Mt=["#e9e6df","#23262d","#3f5f8f","#a33b3b","#6f7f5f","#d8b56a","#8892a6","#f3f3f3","#4a3f5e","#c97b9b"],kt=v1(),Ot=new Xi(new Float32Array(H*2),2);kt.setAttribute("ph",Ot);let Wt=u(kt,Pe(`attribute vec3 color; attribute float limb; attribute vec2 ph; varying vec3 vC,vN,vW; void main(){ vC=color; if(color.r>.98) vC*=instanceColor; vec3 q=position; float a=0.; float s=sin(ph.x)*ph.y; if(limb>.5&&limb<1.5) a=s; if(limb>1.5&&limb<2.5) a=-s; if(limb>2.5&&limb<3.5) a=-s*.8; if(limb>3.5) a=s*.8; float h=limb>2.5?1.4:.92; if(limb>.5){ float y=q.y-h,z=q.z; q.y=h+y*cos(a)-z*sin(a); q.z=y*sin(a)+z*cos(a); } q.y+=abs(cos(ph.x))*.03*ph.y;
    vec4 p=instanceMatrix*vec4(q,1.); vW=p.xyz; vN=mat3(instanceMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*p; }`,"varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(fogit(lit(vC,normalize(vN))+vC*beam(vW)*uNight,vW),1.); }"),H);for(let k=0;k<H;k++)Wt.setColorAt(k,f.set(Mt[k*7%10]));Wt.count=H;let N=(k,z,G,at)=>{let Q=k.e;k.s+=k.v*k.d*z,(k.s<6||k.s>Q.len-6)&&(k.d*=-1,k.s=Math.max(6,Math.min(Q.len-6,k.s))),t.at(Q,k.s,h);let U=k.sd*(Q.w/2+1.5*t.bayAt(Q,k.s)+k.w);k.x=h.x-h.dz*U,k.z=h.z+h.dx*U,k.th=Math.atan2(-h.dx*k.d,-h.dz*k.d)};n.updatePeople=(k,z,G)=>{let at=n._wk||(n._wk=[]);n._wt>0||(n._wt=1.2,at.length=0,oe.each(z,G,230,Q=>at.push(Q.e))),n._wt-=k;for(let Q of be){if(Q.on&&(Math.abs(Q.x-z)>170||Math.abs(Q.z-G)>170)&&(Q.on=!1),!Q.on&&at.length){let X=at[Math.random()*at.length|0];Object.assign(Q,{e:X,s:6+Math.random()*(X.len-12),d:Math.random()<.5?1:-1,sd:Math.random()<.5?1:-1,w:1.35+Math.random()*1.1,v:1+Math.random()*.5,on:!0,f:Math.random()*6,sc:.92+Math.random()*.14}),N(Q,0);let rt=Math.hypot(Q.x-z,Q.z-G);(rt>165||rt<25&&n._pi||!i(Q.x,Q.z))&&(Q.on=!1)}if(!Q.on){r.makeScale(0,0,0),Wt.setMatrixAt(Q.i,r);continue}let U=Math.hypot(Q.x-z,Q.z-G),Y=U<3.2;Y||(N(Q,k),Q.f+=k*Q.v*4.6,(Q.ck=(Q.ck||0)+k)>.5&&(Q.ck=0,i(Q.x,Q.z)||(Q.s-=Q.v*Q.d*.7,Q.d*=-1,(Q.tn=(Q.tn||0)+1)>3&&(Q.on=U<60,Q.tn=0)))),Ot.setXY(Q.i,Q.f,Y?0:.55),r.compose(l.set(Q.x,.14,Q.z),a.setFromAxisAngle(c,Q.th),o.set(Q.sc,Q.sc,Q.sc)),Wt.setMatrixAt(Q.i,r)}o.set(1,1,1),n._pi=!0,Wt.instanceMatrix.needsUpdate=!0,Ot.needsUpdate=!0};let C=1e9,J=1e9,pt=[],ot=(k,z,G,at,Q,U)=>{let Y=0;return k.each(z,G,at,(X,rt)=>{Y<Q&&U(X,Y++,rt)}),Y};n.updateStreet=(k,z)=>{if(Math.hypot(k-C,z-J)<9)return;C=k,J=z,pt.length=0,_.each(k,z,260,(X,rt)=>{X.d=rt,pt.push(X)}),pt.sort((X,rt)=>X.d-rt.d);let G=0,at=0;for(let X of pt){let rt=X.k<.55?0:X.k<.8?1:X.k<.95?2:3,_t=S[rt];r.compose(l.set(X.x,X.y,X.z),a.setFromAxisAngle(c,Math.atan2(-X.hx,-X.hz)),o.set(..._t)),at+G<160&&y.setMatrixAt(at+G,r),G<26&&X.d<2500?(E.setMatrixAt(G,r),E.setColorAt(G,f.set(X.c)),x.setMatrixAt(G,r),M.setMatrixAt(G++,r)):at<420&&(I.setMatrixAt(at,r),I.setColorAt(at++,f.set(X.c)))}o.set(1,1,1),E.count=x.count=M.count=G,I.count=at,y.count=Math.min(160,at+G),g(E,x,M,I,y);let Q=0,U=0;R.each(k,z,190,X=>{(X.t?U<80:Q<150)&&(X.t?O:D).setMatrixAt(X.t?U++:Q++,p(X.x,X.y,X.z,-X.a))}),D.count=Q,O.count=U,g(D,O),st.count=ot(q,k,z,260,24,(X,rt)=>st.setMatrixAt(rt,p(X.x,.12,X.z,Math.atan2(-Math.cos(X.a),-Math.sin(X.a))))),Et.count=ot(St,k,z,170,200,(X,rt)=>Et.setMatrixAt(rt,p(X.x,0,X.z,X.ya))),Ut.count=ot(dt,k,z,150,160,(X,rt)=>Ut.setMatrixAt(rt,p(X.x,0,X.z,0))),it.count=ot(Jt,k,z,170,60,(X,rt)=>it.setMatrixAt(rt,p(X.x,0,X.z,0))),vt.count=ot(Ft,k,z,150,260,(X,rt)=>{r.compose(l.set(X.x,X.y,X.z),a.setFromAxisAngle(c,Math.atan2(-X.dx,-X.dz)),o.set(X.s,X.h||X.s,1)),vt.setMatrixAt(rt,r),At.setXYZ(rt,X.i%8,X.i>>3,X.one?1:0)}),o.set(1,1,1),At.needsUpdate=!0,g(st,Et,Ut,it,vt);let Y=[];xt.each(k,z,260,(X,rt)=>{X.d=rt,Y.push(X)}),Y.sort((X,rt)=>X.d-rt.d),Y.length=Math.min(6,Y.length);for(let X of re)Y.includes(X.g)||(X.g=null,X.me.visible=!1);for(let X of Y)if(!re.some(rt=>rt.g===X)){let rt=re.find(_t=>!_t.g);ce(rt,X),rt.me.visible=!0}Y.forEach((X,rt)=>{let _t=Math.atan2(-X.dx,-X.dz);Nt.setMatrixAt(rt,p(X.x,0,X.z,_t)),r.compose(l.set(X.x,6.9,X.z),a.setFromAxisAngle(c,_t),o.set(Math.min(X.in,X.w*.62)+1.6,1,1)),o.set(1,1,1),ie.setMatrixAt(rt,r)}),Nt.count=ie.count=Y.length,g(Nt,ie)};let bt=[];n.solid=(k,z)=>(bt.length=0,_.each(k,z,8,G=>bt.push(G)),St.each(k,z,5,G=>bt.push(G)),bt),n.refont=()=>{let k=(z,G)=>{let at=z.value;z.value=G(),at?.dispose()};k(xe.uSg,vu),k(xe.uNm,_u),k(gt.uniforms.uPl,xp);for(let z of re)z.g&&ce(z,z.g)},n.lists={park:v,po:T,bs:F,fence:mt,posts:et,gantry:lt,plates:K},n.stats={park:v.length,poles:T.length,fence:mt.length,posts:et.length,plates:K.length,gantry:lt.length}}var cS=vp.join("")+xu.join("")+"\uBC84\uC2A4\uC815\uB958\uC7A5\uB3D90123456789";function Mp(s,t){let e=s.getContext("2d"),n=768,i=288;e.clearRect(0,0,n,i);let r=e.createLinearGradient(0,0,0,i);r.addColorStop(0,"#0b1130"),r.addColorStop(1,"#141c48"),e.fillStyle=r,e.fillRect(0,0,n,i);let a=(h,d,u,p,g,m,v,_,w)=>{let b=Math.PI*.78,A=Math.PI*2.22,E=M=>b+(A-b)*M/p;e.lineCap="butt",e.lineWidth=5,e.strokeStyle="#2f3c78",e.beginPath(),e.arc(h,d,u,b,A),e.stroke(),w&&(e.strokeStyle="#e03a26",e.beginPath(),e.arc(h,d,u,E(w),A),e.stroke()),t.on&&(e.strokeStyle="#ff7a1a",e.beginPath(),e.arc(h,d,u,b,E(Math.min(v,p))),e.stroke()),e.fillStyle="#dfe6ff",e.strokeStyle="#dfe6ff",e.textAlign="center",e.textBaseline="middle",e.font="500 21px PlexKR";for(let M=0;M<=p+1e-6;M+=g){let I=Math.abs(M/m-Math.round(M/m))<1e-6,y=E(M),S=I?15:8;e.lineWidth=I?3:1.5,e.beginPath(),e.moveTo(h+Math.cos(y)*(u-5),d+Math.sin(y)*(u-5)),e.lineTo(h+Math.cos(y)*(u-5-S),d+Math.sin(y)*(u-5-S)),e.stroke(),I&&e.fillText(Math.round(M),h+Math.cos(y)*(u-37),d+Math.sin(y)*(u-37))}e.fillStyle="#8f9cd4",e.font="500 16px PlexKR",e.fillText(_,h,d+48);let x=E(Math.min(Math.max(v,0),p));e.strokeStyle="#ff7a1a",e.lineWidth=6,e.lineCap="round",e.beginPath(),e.moveTo(h-Math.cos(x)*14,d-Math.sin(x)*14),e.lineTo(h+Math.cos(x)*(u-24),d+Math.sin(x)*(u-24)),e.stroke(),e.fillStyle="#28356f",e.beginPath(),e.arc(h,d,13,0,7),e.fill()};a(138,156,122,8,.5,1,t.rpm/1e3,"x1000 rpm",6.3),a(630,156,122,200,10,40,t.kmh,"km/h"),e.textAlign="center",e.textBaseline="alphabetic",e.font="64px DSEG",e.fillStyle="#1b2554",e.fillText("888",384,134),e.textAlign="right",e.fillStyle=t.on?"#ffc46b":"#46528c",e.fillText(String(Math.round(t.kmh)),384+e.measureText("888").width/2,134),e.textAlign="center","PRND".split("").forEach((h,d)=>{let u=318+d*44,p=h===t.gear;p&&(e.fillStyle="#ff7a1a",e.fillRect(u-18,148,36,38)),e.font="30px DoHyeonS",e.fillStyle=p?"#160a02":"#7f8cc6",e.fillText(h==="D"&&p?"D"+(t.g+1):h,u,177)});let o=(h,d,u)=>{e.fillStyle=u?"#3dff9a":"#222d60",e.beginPath(),e.moveTo(h+d*24,42),e.lineTo(h,24),e.lineTo(h,60),e.fill()};o(296,-1,t.L),o(472,1,t.R),e.font="500 17px PlexKR";let l=(h,d,u,p)=>{e.fillStyle=u?p:"#2b3770",e.fillText(d,h,48)};l(352,t.high?"\uC0C1\uD5A5\uB4F1":"\uC804\uC870\uB4F1",t.lights,t.high?"#4f8dff":"#7fd0ff"),l(422,"\uC0AC\uC774\uB4DC",t.hand,"#ff5a45"),e.fillStyle="#8f9cd4",e.font="500 17px PlexKR",t.cruise&&(e.fillStyle="#ffb45c");let c=Math.floor((t.tt||0)/60),f=t.tt>1?t.odo/t.tt*3.6:0;e.fillText((t.cruise?`\uD06C\uB8E8\uC988 ${t.cruise} km/h`:t.disp===1?`\uC8FC\uD589 ${c}\uBD84 ${Math.floor((t.tt||0)%60)}\uCD08`:t.disp===2?`\uD3C9\uADE0 ${f.toFixed(0)} km/h`:(t.odo/1e3).toFixed(1)+" km")+(t.dmg?"   \uCC28 \uC0C1\uD0DC "+Math.ceil(t.cond)+"%":""),384,214)}var hc=class{constructor(t,e,n){this.c=n,this.k=.35,this.d=e;let i=this.m=document.createElement("canvas"),r=this.k;i.width=(e[2]-e[0])*r,i.height=(e[3]-e[1])*r;let a=i.getContext("2d"),o=t.p;a.fillStyle="#17204d",a.fillRect(0,0,i.width,i.height);let{mw:l,mh:c,ms:f}=t;a.fillStyle="#0a0f2a";for(let h=0;h<c;h+=2)for(let d=0;d<l;d+=2){let u=h*l+d;t.D.mask[u>>3]>>7-(u&7)&1&&a.fillRect(d*f*r,h*f*r,f*2*r+.5,f*2*r+.5)}a.lineCap=a.lineJoin="round";for(let h of[0,1,2])for(let d of t.edges){let u=d.cls>=3?0:d.cls?1:2;if(u===h){a.strokeStyle=["#46528f","#c3cdf5","#ffb45c"][u],a.lineWidth=[1.6,4,4.4][u],a.beginPath();for(let p=0;p<d.n;p++){let g=(d.o+p)*3;a[p?"lineTo":"moveTo"]((o[g]-e[0])*r,(o[g+2]-e[1])*r)}a.stroke()}}}draw(t,e,n,i){let r=this.c.getContext("2d"),a=340,o=Math.max(1.1,2.3-Math.abs(i)*.045);r.setTransform(1,0,0,1,0,0),r.fillStyle="#0a0f2a",r.fillRect(0,0,a,a),r.translate(a/2,a*.62),r.rotate(-n),r.scale(o,o),r.drawImage(this.m,-(t-this.d[0])*this.k,-(e-this.d[1])*this.k),r.setTransform(1,0,0,1,a/2,a*.62),r.fillStyle="#ff7a1a",r.strokeStyle="#0a0f2a",r.lineWidth=3,r.beginPath(),r.moveTo(0,-17),r.lineTo(12,13),r.lineTo(0,6),r.lineTo(-12,13),r.closePath(),r.stroke(),r.fill()}},uc=class{init(){if(this.a){this.a.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.a=new t;this.m=e.createGain(),this.m.gain.value=.5,this.m.connect(e.destination);let n=this.f=e.createBiquadFilter();n.type="lowpass",n.frequency.value=300,this.eg=e.createGain(),this.eg.gain.value=0,n.connect(this.eg).connect(this.m),this.o=[["sawtooth",1,.3],["square",.5,.28],["sine",2,.18]].map(([l,c,f])=>{let h=e.createOscillator(),d=e.createGain();return h.type=l,d.gain.value=f,h.connect(d).connect(n),h.start(),[h,c]});let i=e.createBuffer(1,e.sampleRate,e.sampleRate),r=i.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=Math.random()*2-1;let a=e.createBufferSource();a.buffer=i,a.loop=!0;let o=this.nf=e.createBiquadFilter();o.type="bandpass",o.frequency.value=500,this.ng=e.createGain(),this.ng.gain.value=0,a.connect(o).connect(this.ng).connect(this.m),a.start(),this.hg=e.createGain(),this.hg.gain.value=0,this.hg.connect(this.m);for(let l of[415,523]){let c=e.createOscillator();c.type="square",c.frequency.value=l,c.connect(this.hg),c.start()}}up(t,e,n){if(!this.a)return;let i=this.a.currentTime,r=t.rpm;this.m.gain.setTargetAtTime(e?0:.5,i,.05);for(let[c,f]of this.o)c.frequency.setTargetAtTime(Math.max(12,r/30*f),i,.03);this.f.frequency.setTargetAtTime(150+r*.11+(t.te||0)*620,i,.05);let a=t.sh<1?.55:1;this.eg.gain.setTargetAtTime(r>200?(.055+(t.te||0)*.15+r*4e-6)*a:0,i,.05);let o=Math.min(1,Math.abs(t.vy||0)*3),l=Math.abs(t.v);this.ng.gain.setTargetAtTime(Math.min(.16,l*.0045)+o*Math.min(.2,l*.05)+Math.min(.25,(t.slip||0)*.6),i,.08),this.nf.frequency.setTargetAtTime(t.slip>.1?1300:350+l*14,i,.08),this.hg.gain.setTargetAtTime(n?.11:0,i,.01)}blink(t){this.tick(t?1250:900,.5,.045),this.tick(t?2600:1900,.22,.02)}tick(t,e=.1,n=.03){if(!this.a)return;let i=this.a.createOscillator(),r=this.a.createGain(),a=this.a.currentTime;i.frequency.value=t,r.gain.setValueAtTime(e,a),r.gain.exponentialRampToValueAtTime(.001,a+n),i.connect(r).connect(this.m),i.start(a),i.stop(a+n)}};var ns=[-75,0,75],is=[-32,0,32],Ve=3.6,Ze=1.625,Ds=6,Yn=.35,ss=7.975,Us=-58,es=50,_i=12.6,ri=[-62,-22],on=-38,yi={x0:on-1.75,x1:on+1.75,gx:on+6.75,g0:-11.4,g1:-8.4,top:-16.2,line:on+5.75},gn={x0:104,x1:166,z0:-14,z1:23},ai=(s,t,e)=>s+(t-s)*e,bp=s=>new Yt(s),$t=(()=>{let t=[[1.7,0,.115],[7,.115,.115],[1.7,.115,0],[4,0,0],[1.2,0,-.08],[11.3,-.08,-.08],[1.2,-.08,0]],e=[[-46,0]],n=-46,i=0,r=[];for(let[a,o,l]of t){r.push(n);for(let c=1;c<=8;c++){let f=(c-1)/8,h=c/8;i+=a/8*ai(o,l,(f+h)/2),e.push([n+a*h,Math.abs(i)<.004?0:i])}n+=a}return{x0:-46,x1:n,P:e,crest:r[2],top:r[3],down:r[4],z0:32-Ve,z1:32+Ve}})();function _1(s){let t=$t.P;if(s<=$t.x0||s>=$t.x1)return 0;for(let e=1;e<t.length;e++)if(s<=t[e][0]){let[n,i]=t[e-1],[r,a]=t[e];return i+(a-i)*(s-n)/(r-n)}return 0}var Eu=(s,t)=>t>$t.z0-.5&&t<$t.z1+.5?_1(s):0;function xc(s){let t=[],e=s.length;for(let n=0;n<e;n++){let[i,r,a]=s[n],[o,l]=s[(n+e-1)%e],[c,f]=s[(n+1)%e];if(!a){t.push([i,r]);continue}let h=Math.hypot(o-i,l-r),d=Math.hypot(c-i,f-r),u=(o-i)/h,p=(l-r)/h,g=(c-i)/d,m=(f-r)/d,v=i+(u+g)*a,_=r+(p+m)*a,w=Math.max(4,Math.round(a*1.6)),b=Math.atan2(-m,-g),A=Math.atan2(-p,-u),E=Math.atan2(Math.sin(A-b),Math.cos(A-b));for(let x=0;x<=w;x++){let M=b+E*x/w;t.push([v+Math.cos(M)*a,_+Math.sin(M)*a])}}return t}var Tu=(s,t,e,n,i)=>xc([[s,t,i],[e,t,i],[e,n,i],[s,n,i]]);function Fs(s,t,e){let n=1e9,i=!1;for(let r=0,a=s.length-1;r<s.length;a=r++){let[o,l]=s[r],[c,f]=s[a],h=c-o,d=f-l,u=t-o,p=e-l,g=Math.max(0,Math.min(1,(u*h+p*d)/(h*h+d*d||1))),m=u-h*g,v=p-d*g;n=Math.min(n,m*m+v*v),l>e!=f>e&&t<(c-o)*(e-l)/(f-l)+o&&(i=!i)}return(i?-1:1)*Math.sqrt(n)}var rs=[];for(let s=0;s<2;s++)for(let t=0;t<2;t++){let e=ns[s]+Ve,n=ns[s+1]-Ve,i=is[t]+Ve,r=is[t+1]-Ve,a=Tu(e,i,n,r,Ds),o=yi,l=.55,c=s||t?a:xc([[e,i,Ds],[n,i,Ds],[n,r,Ds],[o.x1+1.2,r,.6],[o.x1+1.2,o.g1+l,.3],[o.gx+l,o.g1+l,.3],[o.gx+l,o.g0-l,.3],[o.x1+l,o.g0-l,.3],[o.x1+l,o.top-l,.3],[o.x0-l,o.top-l,.3],[o.x0-l,r-2,.5],[o.x0-1.2,r,.6],[e,r,Ds]]);rs.push({full:a,poly:c})}var Fi=Tu(ns[0]-Ve,is[0]-Ve,ns[2]+Ve,is[2]+Ve,Ds+2*Ve),Ra=Tu(gn.x0,gn.z0,gn.x1,gn.z1,1),Au=(()=>{let s=yi,t=-Ve+Yn;return xc([[s.x0,s.top,0],[s.x1,s.top,0],[s.x1,s.g0,1],[s.gx,s.g0,0],[s.gx,s.g1,0],[s.x1,s.g1,1],[s.x1,t,0],[s.x1,0,0],[s.x0,0,0],[s.x0,t,0]])})(),Ru=(()=>{let s=[];for(let n of is)for(let i=0;i<2;i++){let r=n===0;s.push([ns[i]+(i&&r?_i:9.8),n,ns[i+1]-(!i&&r?_i:9.8),n])}for(let n of ns)for(let i=0;i<2;i++){let r=n===0;s.push([n,is[i]+(i&&r?_i:9.8),n,is[i+1]-(!i&&r?_i:9.8)])}let e=Ds+Ve;for(let[n,i]of[[0,0],[2,0],[0,2],[2,2]]){let r=n?-1:1,a=i?-1:1,o=ns[n]+r*e,l=is[i]+a*e,c=null;for(let f=0;f<=8;f++){let h=Math.PI/2*f/8,d=[o-r*Math.cos(h)*e,l-a*Math.sin(h)*e];c&&s.push([...c,...d]),c=d}}return s})(),On=(()=>{let s=Ze,t=[[-62,32+s],[s,32+s],[s,-s],[-75+s,-s],[-75+s,-32+s],[-s,-32+s],[-s,32+s],[66,32+s]],e=[[...t[0],0]],n=[];for(let o=1;o<t.length-1;o++){let[l,c]=t[o],[f,h]=t[o-1],[d,u]=t[o+1],p=Math.hypot(f-l,h-c),g=Math.hypot(d-l,u-c),m=(f-l)/p,v=(h-c)/p,_=(d-l)/g,w=(u-c)/g,b=l+(m+_)*ss,A=c+(v+w)*ss,E=Math.atan2(-w,-_),x=Math.atan2(Math.sin(Math.atan2(-v,-m)-E),Math.cos(Math.atan2(-v,-m)-E));for(let M=0;M<=26;M++){let I=E+x*M/26;e.push([b+Math.cos(I)*ss,A+Math.sin(I)*ss,M?o-.5:o])}}e.push([...t.at(-1),t.length-1]);let i=[],r=0,a=0;for(let o=1;o<e.length;o++){let[l,c]=e[o-1],[f,h,d]=e[o],u=Math.hypot(f-l,h-c);for(;a<=r+u;){let p=(a-r)/u;i.push([ai(l,f,p),ai(c,h,p),d%1?d:d-1]),a+=.5}r+=u}return{P:i,len:r,leg:o=>i.findIndex(l=>l[2]===o),turn:o=>i.findIndex(l=>l[2]===o-.5)}})(),fc={cy:45,on:12,ye:3};function pc(s,t){let e=(s%fc.cy+fc.cy)%fc.cy,n=Math.floor(e/15),i=e%15;return n!==t?0:i<fc.on?2:1}var Su=class{constructor(){this.obs=[]}curb(t,e){if(t>gn.x0-12)return-Fs(Ra,t,e);let n=-Fs(Fi,t,e);for(let i of rs)n=Math.min(n,Fs(i.poly,t,e));return n}surface(t,e){if(t<-110||t>200||e<-75||e>75)return{ok:!1,rail:null,h:0};if(t>$t.x0&&t<$t.x1&&(Math.abs(e-$t.z0+.1)<.22||Math.abs(e-$t.z1-.1)<.22))return{ok:!1,rail:null,h:0};let n=this.curb(t,e);if(n>.1)return{ok:!0,h:Eu(t,e),road:{e:{hi:0}}};let i=Math.min(1,(.1-n)/.1);return{ok:!0,h:i*.1,road:null,raised:i<1,pave:!1}}nearest(){return null}each(){}},dc=["#0a0f2a","#46528f","#17204d"],mc=class{constructor(t){this.c=t;let e=this.m=document.createElement("canvas"),n=this.k=4;this.o=[-100,-50],e.width=275*n,e.height=100*n;let i=e.getContext("2d");i.fillStyle=dc[0],i.fillRect(0,0,e.width,e.height);let r=a=>{i.beginPath(),a.forEach(([o,l],c)=>i[c?"lineTo":"moveTo"]((o+100)*n,(l+50)*n)),i.closePath()};i.fillStyle=dc[1],r(Fi),i.fill(),r(Ra),i.fill(),i.fillStyle=dc[2];for(let a of rs)r(a.poly),i.fill();i.strokeStyle="#ffb45c",i.lineWidth=5,i.lineJoin="round",i.setLineDash([9,7]),i.beginPath(),On.P.forEach(([a,o],l)=>i[l?"lineTo":"moveTo"]((a+100)*n,(o+50)*n)),i.stroke()}draw(t,e,n){let i=this.c.getContext("2d"),r=340;i.setTransform(1,0,0,1,0,0),i.fillStyle=dc[0],i.fillRect(0,0,r,r),i.translate(r/2,r*.62),i.rotate(-n),i.scale(1.35,1.35),i.drawImage(this.m,-(t-this.o[0])*this.k,-(e-this.o[1])*this.k),i.setTransform(1,0,0,1,r/2,r*.62),i.fillStyle="#ff7a1a",i.strokeStyle="#0a0f2a",i.lineWidth=3,i.beginPath(),i.moveTo(0,-17),i.lineTo(12,13),i.lineTo(0,6),i.lineTo(-12,13),i.closePath(),i.stroke(),i.fill()}},yu="attribute vec3 color; varying vec3 vC,vW; void main(){ vC=color; vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",Mu=`varying vec3 vC,vW; void main(){ float d=distance(vW,cameraPosition), g=fract(sin(dot(floor(vW.xz*3.),vec2(12.98,78.23)))*43758.5), g2=fract(sin(dot(floor(vW.xz*.6),vec2(12.98,78.23)))*43758.5);
 vec3 c=vC*(1.-.08*g*(1.-smoothstep(12.,50.,d))-.05*g2*(1.-smoothstep(60.,160.,d))); vec3 o=lit(c,vec3(0.,1.,0.))+c*uNight*vec3(.42,.36,.26)+c*vec3(1.35,1.25,1.05)*beam(vW)*(.12+uNight*.75); gl_FragColor=vec4(fogit(o,vW),1.); }`,bu="#f2b632",Ui="#eef0ee",Aa="#4a4c50",Ca=class{constructor(){this.p=[],this.c=[]}tri(t,e,n,i){for(let[r,a]of[t,e,n])this.p.push(r,Eu(r,a),a),this.c.push(i.r,i.g,i.b)}quad(t,e,n,i,r){this.tri(t,e,n,r),this.tri(t,n,i,r)}rect(t,e,n,i,r){r=bp(r);let a=n>$t.x0&&t<$t.x1&&i>$t.z0&&e<$t.z1,o=a?Math.max(1,Math.ceil((n-t)/.4)):1;for(let l=0;l<o;l++){let c=ai(t,n,l/o),f=ai(t,n,(l+1)/o);this.quad([c,e],[f,e],[f,i],[c,i],r)}return this}line(t,e,n,i,r=!1){i=bp(i);let a=t.length,o=t.map((l,c)=>{let f=t[r?(c+a-1)%a:Math.max(0,c-1)],h=t[r?(c+1)%a:Math.min(a-1,c+1)],d=h[0]-f[0],u=h[1]-f[1],p=Math.hypot(d,u)||1;return[-u/p,d/p]});for(let l=0;l<(r?a:a-1);l++){let c=(l+1)%a,f=t[l],h=t[c],d=Math.hypot(h[0]-f[0],h[1]-f[1]),u=Math.max(1,f[1]>$t.z0&&f[1]<$t.z1+1?Math.ceil(d/.4):1);for(let p=0;p<u;p++){let g=(m,v)=>[ai(f[0]+o[l][0]*v,h[0]+o[c][0]*v,m),ai(f[1]+o[l][1]*v,h[1]+o[c][1]*v,m)];this.quad(g(p/u,e),g((p+1)/u,e),g((p+1)/u,n),g(p/u,n),i)}}return this}mesh(t,e){let n=new fe;n.setAttribute("position",new Zt(this.p,3)),n.setAttribute("color",new Zt(this.c,3));let i=new Qt(n,t);return i.renderOrder=e,i.frustumCulled=!1,i}},wu=class{constructor(){this.c=document.createElement("canvas"),this.c.width=this.c.height=1024,this.g=this.c.getContext("2d"),this.x=this.y=this.h=0,this.p={g:[],v:[]}}cell(t,e,n){this.x+t>1024&&(this.x=0,this.y+=this.h+2,this.h=0);let i=this.g;i.save(),i.translate(this.x,this.y),i.beginPath(),i.rect(0,0,t,e),i.clip(),i.textAlign="center",i.textBaseline="middle",n(i,t,e),i.restore();let r=[this.x/1024,1-(this.y+e)/1024,(this.x+t)/1024,1-this.y/1024];return this.x+=t+2,this.h=Math.max(this.h,e),r}put(t,e,n){let i=new B;for(let[r,a]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])i.set(r-.5,a-.5,0).applyMatrix4(n),this.p[t].push(i.x,i.y,i.z,ai(e[0],e[2],r),ai(e[1],e[3],a))}floor(t,e,n,i,r,a){this.put("g",t,new Dt().makeTranslation(e,Eu(e,n)+.012,n).multiply(new Dt().makeRotationY(-a)).multiply(new Dt().makeRotationX(-Math.PI/2)).scale(new B(i,r,1)))}sign(t,e,n,i,r,a,o){this.put("v",t,new Dt().makeTranslation(e,n,i).multiply(new Dt().makeRotationY(-o)).scale(new B(r,a,1)))}build(t){let e=new dn(this.c);e.anisotropy=4;for(let n of["g","v"]){let i=new vs(new Float32Array(this.p[n]),5),r=new fe;r.setAttribute("position",new Ri(i,3,0)),r.setAttribute("uv",new Ri(i,2,3));let a=new Qt(r,Pe("varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",`uniform sampler2D uT; varying vec2 vU; varying vec3 vW; void main(){ vec4 t=texture2D(uT,vU); if(t.a<.02||!gl_FrontFacing) discard; vec3 c=t.rgb/max(t.a,.001); vec3 o=lit(c,vec3(0.,1.,0.))*${n==="v"?".95":"1."}+c*uNight*.35+c*beam(vW)*uNight*.6; gl_FragColor=vec4(fogit(o,vW),t.a); }`,{uniforms:{uT:{value:e}},transparent:!0,depthWrite:!1,side:de,...n==="g"?{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}:{}}));a.frustumCulled=!1,a.renderOrder=n==="g"?-6:3,t.add(a)}}},Sp=(s,t,e)=>{let n=new or(s,{depth:t,bevelEnabled:!1,curveSegments:1});return n.rotateX(Math.PI/2),n.translate(0,t,0),n},wp=s=>new pi(s.map(([t,e])=>new yt(t,e))),gc=class{constructor(t){let e=this.scene=new Ai;e.matrixWorldAutoUpdate=!0,this.roads=new Su;let n=7,i=this.rnd=()=>(n=n*16807%2147483647)/2147483647;t.traverse(g=>{!this.sky&&g.isMesh&&g.renderOrder===6&&g.geometry.type==="SphereGeometry"&&(this.sky=new Qt(g.geometry,g.material),this.sky.renderOrder=6,this.sky.frustumCulled=!1,e.add(this.sky))});let r=Pe(yu,Mu,{side:de,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:16}),a=Pe(yu,Mu,{side:de,depthWrite:!1}),o=new Ca;o.rect(-100,-60,$t.x0,60,Aa).rect($t.x0,-60,$t.x1,$t.z0,Aa).rect($t.x0,$t.z0,$t.x1,$t.z1,Aa).rect($t.x0,$t.z1,$t.x1,60,Aa).rect($t.x1,-60,180,60,Aa),e.add(o.mesh(r,-8));let l=new ae,c=new Dt,f=wp([[-900,-900],[900,-900],[900,900],[-900,900]]);f.holes.push(new qi(Fi.map(([g,m])=>new yt(g,m))),new qi(Ra.map(([g,m])=>new yt(g,m)))),l.add(Sp(f,.1),c,"#7f9f63");for(let g of rs)l.add(Sp(wp(g.poly),.1),c,"#7ba561");let h=new Qt(l.geo(),Pe(yu,Mu,{side:de}));h.frustumCulled=!1,h.renderOrder=-7,e.add(h);let d=new ae,u=(g,m)=>{for(let v=0;v<g.length;v++){let[_,w]=g[v],[b,A]=g[(v+1)%g.length],E=Math.hypot(b-_,A-w);if(E<.01)continue;let x=-(A-w)/E*m,M=(b-_)/E*m;d.box((_+b)/2+x*.075,.06,(w+A)/2+M*.075,E+.04,.13,.15,"#c9c7c0",-Math.atan2(A-w,b-_))}},p=g=>{let m=0;return g.forEach(([v,_],w)=>{let[b,A]=g[(w+1)%g.length];m+=v*A-b*_}),m>0?1:-1};for(let g of rs)u(g.poly,p(g.poly));u(Fi,-p(Fi)),u(Ra,-p(Ra)),this.lines(e,a),this.props(e,d,i),this.signals(e),this.lotG=new Ke,e.add(this.lotG),this.pm=a,this.carG=Is("#ffffff"),this.cars=[],this.tcar={x:20,z:-32+Ze,th:Math.PI/2,s:0,v:0},this.tpath=this.loop(),e.updateMatrixWorld(!0)}lines(t,e){let n=new Ca,i=Yn-.06,r=Yn+.06,a=yi,o=(u,p)=>{let g=(()=>{let m=0;return u.forEach(([v,_],w)=>{let[b,A]=u[(w+1)%u.length];m+=v*A-b*_}),m>0?-1:1})();return[g*p-.06,g*p+.06]};rs.forEach((u,p)=>{let[g,m]=o(u.full,Yn);if(p)n.line(u.full,g,m,Ui,!0);else{let v=u.full,_=v.findIndex(([x,M],I)=>M>-5&&v[(I+1)%v.length][1]>-5&&Math.abs(x-v[(I+1)%v.length][0])>20),w=v[_],b=v[(_+1)%v.length],A=[...v.slice(_+1),...v.slice(0,_+1)],E=Math.sign(b[0]-w[0]);n.line([[on+E*2.75,w[1]],...A,[on-E*2.75,w[1]]],g,m,Ui)}});{let[u,p]=o(Fi,-Yn);n.line(Fi,u,p,Ui,!0)}for(let[u,p,g,m]of Ru)n.line([[u,p],[g,m]],-.065,.065,bu);let l=Au.slice(0,-4),c=l.length;n.line([[a.x0,-Ve+Yn],...l.slice(0),[a.x1,-Ve+Yn]],-.07,.07,bu),n.rect(a.line-.075,a.g0+.15,a.line+.075,a.g1-.15,Ui);let h=32+.07,d=32+Ve-Yn-.06;n.rect(Us-.25,h,Us+.25,d,Ui).rect(es-.25,h,es+.25,d,Ui).rect($t.x0+.85,h,$t.x0+1.15,d,Ui).rect($t.crest-1.15,h,$t.crest-.85,d,Ui);for(let u of ri)n.rect(u-.15,-32+.07,u+.15,-32+Ve-Yn-.06,bu);for(let u=0;u<4;u++){let p=u*Math.PI/2,g=Math.round(Math.cos(p)),m=Math.round(Math.sin(p)),v=(_,w,b,A)=>{let E=(I,y)=>[I*g-y*m,I*m+y*g],x=E(_,w),M=E(b,A);n.rect(Math.min(x[0],M[0]),Math.min(x[1],M[1]),Math.max(x[0],M[0]),Math.max(x[1],M[1]),Ui)};v(_i,-Ve+Yn+.06,_i+.3,-.07);for(let _=-3;_<3;_+=.9)v(8.6,_+.1,10.6,_+.55)}n.rect(gn.x0+4,-.05,gn.x1-4,.05,"#8a8d92"),t.add(n.mesh(e,-5))}props(t,e,n){let i=this.at=new wu,r=new ae,a=e,o="DoHyeonS, sans-serif",l=Math.PI/2,c=0,f=-l,h=Math.PI,d=(y,S=256,T=128,R="#fff",L=null,D=100)=>i.cell(S,T,O=>{L&&(O.fillStyle=L,O.fillRect(0,0,S,T)),O.fillStyle=R,O.font=`400 ${D}px ${o}`,O.fillText(y,S/2,T/2+D*.05)}),u=y=>i.cell(124,124,S=>{S.translate(62,62),y(S)}),p=(y,S,T)=>{y.fillStyle=T,y.beginPath(),y.arc(0,0,S,0,7),y.fill()},g=(y,S,T,R=62)=>{y.fillStyle=T,y.font=`700 ${R}px PlexKR, sans-serif`,y.fillText(S,0,4)},m={start:d("\uCD9C\uBC1C"),end:d("\uC885\uB8CC"),stop:d("\uC815\uC9C0"),accT:d("\uAC00\uC18D"),s20:u(y=>{p(y,60,"#d92b20"),p(y,47,"#fff"),g(y,"20","#15181c")}),m20:u(y=>{p(y,60,"#fff"),p(y,57,"#1c57b5"),g(y,"20","#fff",58),y.fillRect(-32,32,64,6)}),slow:u(y=>{y.fillStyle="#d92b20",y.beginPath(),y.moveTo(-60,-50),y.lineTo(60,-50),y.lineTo(0,56),y.fill(),y.fillStyle="#fff",y.beginPath(),y.moveTo(-42,-40),y.lineTo(42,-40),y.lineTo(0,34),y.fill(),y.fillStyle="#15181c",y.font="700 25px PlexKR, sans-serif",y.fillText("\uCC9C\uCC9C\uD788",0,-22)}),up:u(y=>{y.fillStyle="#d92b20",y.beginPath(),y.moveTo(-60,52),y.lineTo(60,52),y.lineTo(0,-56),y.fill(),y.fillStyle="#f7d038",y.beginPath(),y.moveTo(-43,42),y.lineTo(43,42),y.lineTo(0,-34),y.fill(),y.fillStyle="#15181c",y.beginPath(),y.moveTo(-28,36),y.lineTo(28,36),y.lineTo(28,12),y.fill()}),park:u(y=>{y.fillStyle="#1c57b5",y.fillRect(-58,-58,116,116),g(y,"P","#fff",92)}),arr:["l","r","s"].reduce((y,S)=>(y[S]=i.cell(100,200,T=>{T.translate(50,100),S==="r"&&T.scale(-1,1),T.fillStyle=T.strokeStyle="#fff",T.lineWidth=15,T.beginPath(),S==="s"?(T.moveTo(0,95),T.lineTo(0,-40),T.stroke(),T.beginPath(),T.moveTo(-27,-30),T.lineTo(27,-30),T.lineTo(0,-96),T.fill()):(T.moveTo(14,95),T.lineTo(14,-25),T.lineTo(-14,-25),T.stroke(),T.beginPath(),T.moveTo(-10,-62),T.lineTo(-10,12),T.lineTo(-48,-25),T.fill())}),y),{})};i.floor(m.start,Us+2.2,33.62,2.2,1.9,l),i.floor(m.end,es-2.6,33.62,2.2,1.9,l),i.floor(m.stop,$t.x0+3.6,33.62,2,1.8,l),i.floor(m.accT,ri[0]+5,-32+Ze,2.2,2.2,l),i.floor(m.s20,es-24,33.62,1.5,2.6,l),i.floor(m.arr.l,Ze,16.8,1.1,3.4,c),i.floor(m.arr.s,-Ze,-16.8,1.1,3.4,h),i.floor(m.arr.s,17,Ze*-1,1.1,3.4,f),i.floor(m.arr.r,22,Ze*-1,1.1,3.4,f),i.floor(m.arr.s,-17,Ze,1.1,3.4,l),i.floor(m.arr.r,on+7,-Ze,1.1,3.4,f);let v=(y,S,T)=>a.box(y,T/2+.05,S,.07,T,.07,"#8d9297"),_=(y,S,T,R,L=2.1,D=.62)=>{v(S,T,L+.25),i.sign(y,S-Math.sin(R)*.06,L,T+Math.cos(R)*.06,D,D,R)},w=Ve+.7;_(m.s20,Us-5,32+w,l),_(m.up,$t.x0-3,32+w,l),_(m.park,on+4.4,-w,f),_(m.m20,ri[0]-1.5,-32+w,l),_(m.s20,ri[1]-8,-32+w,l),_(m.slow,es-7,32+w,l);let b=(y,S,T,R)=>{let L=d(y,360,74,"#15181c","#f7c62f",52),D=Math.round(Math.abs(Math.cos(R))),O=Math.round(Math.abs(Math.sin(R))),F=Ve+.5;for(let st of[-1,1])a.box(S+D*st*F,2.25,T+O*st*F,.14,4.5,.14,"#8d9297");a.box(S,4.42,T,D?2*F:.12,.12,O?2*F:.12,"#8d9297");let q=1.7,W=S+Math.cos(R)*q,$=T+Math.sin(R)*q;a.box(W,3.98,$,D?3.4:.07,.7,O?3.4:.07,"#5c6167"),i.sign(L,W-Math.sin(R)*.06,3.98,$+Math.cos(R)*.06,3.4,.7,R)};b("\uCD9C\uBC1C \uCF54\uC2A4",Us+.2,32,l),b("\uACBD\uC0AC\uB85C \uCF54\uC2A4",$t.x0-4.4,32,l),b("\uC2E0\uD638\uAD50\uCC28\uB85C",0,19.6,c),b("\uC9C1\uAC01\uC8FC\uCC28 \uCF54\uC2A4",on+9,0,f),b("\uAC00\uC18D \uCF54\uC2A4",ri[0]-.6,-32,l),b("\uC2E0\uD638\uAD50\uCC28\uB85C",0,-19.6,h),b("\uC885\uB8CC \uCF54\uC2A4",es,32,l);{let y=[[$t.x0,0],...$t.P.map(([T,R])=>[T,R+.5]),[$t.x1,0]],S=()=>new or(new pi(y.map(([T,R])=>new yt(T,R))),{depth:.2,bevelEnabled:!1});for(let T of[$t.z0-.2,$t.z1]){a.add(S(),new Dt().makeTranslation(0,0,T),"#c5c2ba");for(let R=0;R<$t.P.length-1;R+=2){let[L,D]=$t.P[R],[O,F]=$t.P[Math.min(R+2,$t.P.length-1)];O-L>.01&&a.bar(new B(L,D+.53,T+.1),new B(O,F+.53,T+.1),.1,R%4?"#24282e":"#f2b632")}}}this.heads=[],[[0,-1,c],[0,1,h],[-1,0,f],[1,0,l]].forEach(([y,S,T],R)=>{let L=Math.round(Math.cos(T)),D=Math.round(Math.sin(T)),O=11.4,F=y*O+L*4.3,q=S*O+D*4.3;a.box(F,2.1,q,.16,4.2,.16,"#6f757b"),a.box(F-L*1.4,3.95,q-D*1.4,Math.abs(L)*2.8+.1,.1,Math.abs(D)*2.8+.1,"#6f757b");let W=F-L*2.1,$=q-D*2.1;a.box(W,3.62,$,Math.abs(L)*1.62+.16,.46,Math.abs(D)*1.62+.16,"#22262b"),this.heads.push({x:W-y*.13,z:$-S*.13,rx:L,rz:D,th:T,ap:R<2?R:2})});let A="#d9d8d2",E="#4d6474";a.box(-42,5.4,54,46,10.8,12,A).box(-42,11,54,47,.5,13,"#8c9197").box(-42,.9,47.7,46.2,1.8,.4,"#8b7a6a");for(let y=0;y<3;y++)for(let S=0;S<14;S++)(y||Math.abs(S-6.5)>1.5)&&(a.box(-62.8+S*3.2,2.9+y*3.2,47.96,2.2,1.5,.1,E),n()<.55&&r.box(-62.8+S*3.2,2.9+y*3.2,47.9,2.1,1.4,.02,"#ffdf9a"));a.box(-42,3.2,46.6,9,.3,3,"#7b8086").box(-45.8,1.6,45.4,.25,3.2,.25,"#8c9197").box(-38.2,1.6,45.4,.25,3.2,.25,"#8c9197").box(-42,1.4,47.8,6,2.7,.1,"#2d3a46"),i.sign(d("\uAD11\uC548 \uC6B4\uC804\uBA74\uD5C8\uC2DC\uD5D8\uC7A5",620,90,"#13204d","#eef0ee",66),-42,11.9,47.6,13,1.9,h),a.box(12,3.2,44,3.4,6.4,3.4,A).box(12,7.4,44,5.6,2.2,5.6,"#3f5361").box(12,8.7,44,6.2,.35,6.2,"#8c9197").box(12,6.25,44,6,.25,6,"#8c9197"),r.box(12,7.3,41.16,5,1.3,.02,"#ffdf9a"),a.box(44,3,47,34,.25,6,"#5d7f9c");for(let y=0;y<6;y++)a.box(28+y*6.4,1.5,49.6,.16,3,.16,"#8c9197").box(28+y*6.4,1.5,44.4,.16,3,.16,"#8c9197");a.box(135,4.2,-26,58,8.4,18,"#e4e1da").box(135,7.4,-16.9,58.2,1.6,.3,"#2a6d4b").box(135,1.7,-16.9,26,3.2,.1,"#3a4d5a"),r.box(135,1.9,-16.82,25.6,2.6,.02,"#ffe7b0"),i.sign(d("\uAD11\uC548\uB9C8\uD2B8",300,90,"#fff","#2a6d4b",74),135,7.45,-16.68,5.2,1.5,c);for(let y of[108,135,162])a.box(y,3,13,.14,6,.14,"#6f757b").box(y,6,13,1.6,.1,.3,"#8d9297"),r.box(y,5.93,13,1.4,.04,.24,"#fff1c8");for(let[y,S]of[[-60,-38.5],[-30,-38.5],[20,-38.5],[55,-38.5],[-81.5,-12],[-81.5,16],[81.5,-12],[81.5,16],[-6,14],[6,-14],[30,5],[-55,5]])a.box(y,3.6,S,.13,7.2,.13,"#6f757b").box(y,7.2,S,1.4,.1,.24,"#8d9297"),r.box(y,7.13,S,1.2,.04,.2,"#fff1c8");let x=(y,S,T)=>{a.box(y,T*.7,S,.22*T,1.5*T,.22*T,"#6b5642");let R=new Ss(1.15*T,0),L=["#4f8447","#5c9150","#46793f","#6a9a52"][n()*4|0];a.add(R,new Dt().makeRotationY(n()*6).setPosition(y,2.3*T,S),L),a.add(R,new Dt().makeRotationY(n()*6).scale(new B(.7,.7,.7)).setPosition(y+.4*T,3.2*T,S),L)};for(let y=0;y<46;y++){let S=-110+y*6.8+n()*3;x(S,-42-n()*6,.9+n()*.5),(S<-70||S>66&&S<98)&&x(S,44+n()*8,.9+n()*.5)}for(let y=0;y<16;y++)x(-84-n()*7,-38+y*5,.9+n()*.5),x(87+n()*9,-38+y*5,.9+n()*.5);for(let[y,S]of[[-60,-22],[-52,-14],[-22,-22],[-16,-12],[-50,14],[-28,12],[-14,20],[18,-20],[38,-14],[58,-22],[22,12],[44,18],[60,12]])x(y,S,.6+n()*.25);for(let y=0;y<70;y++){let S=y/70*Math.PI*2;a.box(40+Math.cos(S)*178,1,Math.sin(S)*76,.1,2,.1,"#aab0b5")}for(let y=0;y<44;y++){let S=y/44*Math.PI*2+n()*.08,T=230+n()*330,R=36+n()*62,L=20+Math.cos(S)*T,D=Math.sin(S)*T,O=24+n()*22,F=-S+l+(n()-.5)*.5;a.box(L,R/2,D,O,R,12,["#d8d6cf","#cfd3d6","#e0dbd0","#c9ccd2"][y%4],F);for(let q=4;q<R-3;q+=3.2)if(a.box(L,q,D,O*.92,1.3,12.2,"#74889a",F),n()<.8)for(let W=0;W<3;W++){let $=(n()-.5)*O*.8;r.box(L+Math.cos(F)*$,q,D-Math.sin(F)*$,2,1.1,12.5,"#ffd98c",F)}a.box(L,R+1.4,D,O*.3,2.8,6,"#aeb1b4",F)}for(let y=0;y<16;y++){let S=y/16*Math.PI*2+n()*.2,T=900+n()*500,R=260+n()*240;a.add(new Ii(R,110+n()*150,9,1),new Dt().makeRotationY(n()*3).setPosition(Math.cos(S)*T,50,Math.sin(S)*T),["#55784f","#4d7049","#5d8056"][y%3])}let M=new Qt(a.geo(),Rn({side:de}));M.frustumCulled=!1,t.add(M),this.shm=new rn({uniforms:xr.uniforms,vertexShader:xr.vertexShader.replace("p.y=.02","p.y=.115"),fragmentShader:xr.fragmentShader,transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:0,stencilFunc:ya,stencilZPass:_a,side:de,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-6});let I=this.sh=new Qt(M.geometry,this.shm);I.frustumCulled=!1,I.renderOrder=-4,I.layers.set(1),t.add(I),this.glow=new Qt(r.geo(),mn()),this.glow.frustumCulled=!1,t.add(this.glow),i.build(t)}signals(t){let e=new Ms(.155,14),n=new Float32Array([-.13,0,0,0,-.12,0,0,.12,0,0,-.045,0,.13,-.045,0,.13,.045,0,0,-.045,0,.13,.045,0,0,.045,0]),i=new fe;i.setAttribute("position",new Ee(n,3)),i.setAttribute("normal",new Ee(new Float32Array(27),3));for(let a of[e,i])a.setAttribute("color",new Ee(new Float32Array(a.attributes.position.count*3).fill(1),3));this.lamp=new Ge(e,mn({side:de}),12),this.arrow=new Ge(i,mn({side:de}),4);let r=new Dt;this.heads.forEach((a,o)=>{let l=c=>r.makeRotationY(-a.th).setPosition(a.x+a.rx*(c-1.5)*.4,3.62,a.z+a.rz*(c-1.5)*.4);this.lamp.setMatrixAt(o*3,l(0)),this.lamp.setMatrixAt(o*3+1,l(1)),this.arrow.setMatrixAt(o,l(2)),this.lamp.setMatrixAt(o*3+2,l(3))}),this.sk="";for(let a of[this.lamp,this.arrow])a.frustumCulled=!1,t.add(a);this.setSignals(0)}setSignals(t){let e=[0,1,2].map(r=>pc(t,r)),n=e.join();if(n===this.sk)return;this.sk=n;let i=new Yt;this.heads.forEach((r,a)=>{let o=e[r.ap];this.lamp.setColorAt(a*3,i.set(o?"#3a1512":"#ff3524")),this.lamp.setColorAt(a*3+1,i.set(o===1?"#ffc21f":"#3a2f10")),this.arrow.setColorAt(a,i.set(o===2?"#35ff9a":"#0f2a1e")),this.lamp.setColorAt(a*3+2,i.set(o===2?"#35ff9a":"#0f2a1e"))}),this.lamp.instanceColor.needsUpdate=this.arrow.instanceColor.needsUpdate=!0}loop(){let t=xc([[Ze,-32+Ze,ss],[75-Ze,-32+Ze,ss],[75-Ze,-Ze,ss],[Ze,-Ze,ss]]).reverse(),e=0,n=t.map((i,r)=>{let a=t[(r+1)%t.length],o=e;return e+=Math.hypot(a[0]-i[0],a[1]-i[1]),o});return{P:t,cum:n,len:e}}setLot(t,e,n){for(let d of[...this.lotG.children])this.lotG.remove(d),d.userData.keep||d.geometry.dispose();let i=new Ca;for(let d of e)i.rect(...d);if(n){let[d,u,p,g]=n;i.line([[d,u],[p,u],[p,g],[d,g]],.1,.18,"#ff7a1a",!0)}i.p.length&&this.lotG.add(i.mesh(this.pm,-5));let r=[[33,47],[39,47],[52,47],[58,47]].map(([d,u])=>({x:d,z:u,th:0,c:"#f4c430"}));t=[...t,...r],this.roads.obs=t.map(d=>({x:d.x,z:d.z,th:d.th,hl:2.3,hw:.91})),this.mb||(this.mb=[Rn({side:de}),Rn({side:de})]);let a=t.length+1,o=new Ge(this.carG.body,this.mb[0],a),l=new Ge(this.carG.glass,this.mb[1],a),c=new Ge(this.carG.body,this.shm,a),f=new Dt,h=new Yt;t.forEach((d,u)=>{f.makeRotationY(-d.th).setPosition(d.x,0,d.z);for(let p of[o,l,c])p.setMatrixAt(u,f);o.setColorAt(u,h.set(d.c))}),o.setColorAt(a-1,h.set("#f4c430")),this.inst=[o,l,c],this.ti=a-1;for(let d of this.inst)d.frustumCulled=!1,d.userData.keep=!0,this.lotG.add(d);c.layers.set(1),c.renderOrder=-4,this.moveCar(0,null),this.lotG.updateMatrixWorld(!0)}moveCar(t,e){let n=this.tcar,{P:i,cum:r,len:a}=this.tpath,o=u=>{u=(u%a+a)%a;let p=r.length-1;for(;p&&r[p]>u;)p--;let g=i[p],m=i[(p+1)%i.length],v=Math.hypot(m[0]-g[0],m[1]-g[1])||1;return[ai(g[0],m[0],(u-r[p])/v),ai(g[1],m[1],(u-r[p])/v)]},l=4.6,c=!pc(this.time||0,2);if(n.x>14&&n.x<24&&Math.abs(n.z+Ze)<1&&c&&(l=Math.min(l,Math.max(0,(n.x-_i-3)*.6))),e){let u=e.x-n.x,p=e.z-n.z,g=u*Math.sin(n.th)-p*Math.cos(n.th),m=Math.abs(u*Math.cos(n.th)+p*Math.sin(n.th));g>0&&g<14&&m<2.4&&(l=Math.min(l,Math.max(0,(g-6.5)*.6)))}n.v+=Math.max(-4*t,Math.min(1.2*t,l-n.v)),n.s+=n.v*t;let f=o(n.s-1.3),h=o(n.s+1.3);n.x=(f[0]+h[0])/2,n.z=(f[1]+h[1])/2,n.th=Math.atan2(h[0]-f[0],-(h[1]-f[1]));let d=new Dt().makeRotationY(-n.th).setPosition(n.x,0,n.z);for(let u of this.inst)u.setMatrixAt(this.ti,d),u.instanceMatrix.needsUpdate=!0}update(t,e,n){this.time=e,this.setSignals(e),this.moveCar(t,n),this.glow.visible=xe.uNight.value>.2,this.sh.visible=this.inst[2].visible=xe.uSh.value.z>0}collide(t){let e=this.tcar,n=a=>{let o=Math.sin(a.th),l=Math.cos(a.th);return{x:a.x,z:a.z,f:[o,-l],r:[l,o],hl:2.3,hw:.91}},i=n(t),r=null;for(let a of[...this.roads.obs,e]){if(Math.hypot(a.x-t.x,a.z-t.z)>5.2)continue;let o=n(a),l=t.x-a.x,c=t.z-a.z,f=1e9,h=0,d=0;for(let[u,p]of[i.f,i.r,o.f,o.r]){let g=_=>_.hl*Math.abs(_.f[0]*u+_.f[1]*p)+_.hw*Math.abs(_.r[0]*u+_.r[1]*p),m=l*u+c*p,v=g(i)+g(o)-Math.abs(m);if(v<f){f=v;let _=Math.sign(m)||1;h=u*_,d=p*_}}if(f>0&&(!r||f>r.pen)){let u=-(h*i.f[0]+d*i.f[1]);r={nx:h,nz:d,pen:f,arm:Math.abs(u)>.7?Math.sign(u)*2.2:Math.max(-2,Math.min(2,(a.x-t.x)*i.f[0]+(a.z-t.z)*i.f[1])),ov:0}}}return r}};var Oi=Math.PI/2,Cu=2.29,y1=[1.38,1.38,-1.32,-1.32],Ep=[-.84,.84,-.84,.84],Tp=s=>Math.atan2(Math.sin(s),Math.cos(s)),gS=On.P.map((s,t)=>t/2),vc=[0,1,2,3,4,5,6,7].map(s=>On.leg(s)/2),M1=[0,1,2,3,4,5,6].map(s=>s?On.turn(s)/2:0),_c={1:-1,2:-1,3:1,5:1,6:-1},b1={1:"\uB2E4\uC74C \uC0BC\uAC70\uB9AC\uC5D0\uC11C \uC88C\uD68C\uC804",2:"\uC2E0\uD638\uB97C \uBCF4\uACE0 \uC88C\uD68C\uC804",3:"\uAE38 \uB05D\uC5D0\uC11C \uC6B0\uD68C\uC804",5:"\uB2E4\uC74C \uC0BC\uAC70\uB9AC\uC5D0\uC11C \uC6B0\uD68C\uC804",6:"\uAE38 \uB05D\uC5D0\uC11C \uC88C\uD68C\uC804"},Pa=[{n:"\uC9C1\uAC01\uC8FC\uCC28",d:"\uC2DC\uD5D8\uACFC \uB611\uAC19\uC740 T\uC790 \uCF54\uC2A4",h:"\uD655\uC778\uC120\uC5D0 \uB4B7\uBC14\uD034 \uB2FF\uAE30"},{n:"\uD6C4\uBA74\uC8FC\uCC28",d:"\uB9C8\uD2B8\uC5D0\uC11C \uB4A4\uB85C \uB123\uAE30"},{n:"\uC804\uBA74\uC8FC\uCC28",d:"\uB9C8\uD2B8\uC5D0\uC11C \uC55E\uC73C\uB85C \uB123\uAE30"},{n:"\uD3C9\uD589\uC8FC\uCC28",d:"\uAE38\uAC00\uC5D0 \uC120 \uCC28 \uC0AC\uC774\uC5D0 \uB123\uAE30"}],Pu=["\uC26C\uC6C0","\uBCF4\uD1B5","\uC5B4\uB824\uC6C0"],Iu=Math.round(On.len/(15/3.6)+40+120+300),S1=(s,t,[e,n,i,r])=>{let a=i-e,o=r-n,l=Math.max(0,Math.min(1,((s-e)*a+(t-n)*o)/(a*a+o*o)));return Math.hypot(s-e-a*l,t-n-o*l)},Os=s=>`${Math.floor(Math.max(0,s)/60)}:${String(Math.floor(Math.max(0,s)%60)).padStart(2,"0")}`,yc=class{constructor(t,e){this.c=t,this.k=e,this.guide=this.title="",this.limit=20}get test(){return this.kind==="exam"}get route(){return this.kind!=="park"}begin(t,e,n,i={}){Object.assign(this,{kind:t,type:i.type||0,level:i.level??1,car:e,st:n,ph:"ready",t:0,wait:0,score:100,log:[],s:0,over:null,belt:!1,lampOn:!1,arm:{},cd:{},turned:{},sigT:{"-1":-9,1:-9},ops:null,op:null,hill:{t:0,ok:!1,max:-1e9,back:0},acc:0,sig:{},bay:{n:0},sd:{on:!1,done:!1},off:0,hits:0,moves:0,lastG:"",parkT:0,overT:0,tip:0}),n.sig=0,n.haz=n.wip=n.hb=n.pb=!1,n.lights=!!i.dark,e.engine=!1,e.rpm=0,e.gear="P",e.cond=100,e.odo=0,this.route?(this.c.setLot(this.scenery(),this.stalls(2.5).lines),this.put(On.P[0][0],On.P[0][1],Oi),this.sdAt=[vc[2]+52,vc[5]+40,vc[6]+18][Math.random()*3|0]):this.setPark(),this.title=t==="exam"?"\uAE30\uB2A5\uC2DC\uD5D8":t==="course"?"\uCF54\uC2A4 \uC5F0\uC2B5":Pa[this.type].n}put(t,e,n){let i=this.c.roads.surface(t,e);this.car.reset(t,i.h,e,n)}say(t){this.k.say(t)}stalls(t){let e=[],n=[],i="#eef0ee",a=Math.floor(54/t);for(let o=0;o<=a;o++){let l=108+o*t;e.push([l-.06,3.25,l+.06,8.25,i],[l-.06,-8.25,l+.06,-3.25,i]),o<a&&n.push(l+t/2)}return e.push([108,8.19,108+a*t,8.31,i],[108,-8.31,108+a*t,-8.19,i]),{lines:e,xs:n}}scenery(t=-1,e=2.5){let{xs:n}=this.stalls(e),i=["#e8ebee","#23262b","#8a9098","#c9ccd0","#2456a6","#b3202a","#dcd7ca"],r=o=>{let l=Math.sin(o*12.98+this.type*3+this.level)*43758.5;return l-Math.floor(l)},a=[];return n.forEach((o,l)=>{for(let c of[0,1]){let f=c&&Math.abs(l-t)===1;c&&l===t||!f&&r(l*2+c)>.72||a.push({x:o+(r(l+c*50)-.5)*.16,z:(c?5.75:-5.75)+(r(l+9+c)-.5)*.3,th:(r(l+c*31)>.35?c?0:Math.PI:c?Math.PI:0)+(r(l+77)-.5)*.03,c:i[r(l*3+c)*i.length|0]})}}),a}setPark(){let t=this.type,e=this.level,n=[2.8,2.5,2.35][e],i,r,a=null;if(t===0)i=this.scenery(),r=this.stalls(2.5).lines,this.put(-22,-Ze,-Oi),this.goal=null;else if(t<3){let o=this.stalls(n),l=Math.floor(o.xs.length*.5),c=o.xs[l];i=this.scenery(l,n),r=o.lines,a=[c-n/2,3.25,c+n/2,8.25],this.put(c-15,t===1?.3:-1,Oi)}else{let o=[8,7,6.2][e],l=136,c=gn.z1-1.12;i=[...this.scenery(),{x:l+o/2+2.5,z:c,th:Oi,c:"#c9ccd0"},{x:l-o/2-2.5,z:c,th:Oi+.02,c:"#2456a6"},{x:l+o/2+8.4,z:c,th:Oi,c:"#23262b"}],r=[...this.stalls(2.5).lines];for(let f of[l-o/2,l+o/2])r.push([f-.06,gn.z1-2.2,f+.06,gn.z1-.1,"#eef0ee"]);r.push([l-o/2-6,gn.z1-2.26,l+o/2+12,gn.z1-2.14,"#eef0ee"]),a=[l-o/2,gn.z1-2.2,l+o/2,gn.z1],this.put(l-15,gn.z1-3.6,Oi)}this.goal=a,this.c.setLot(i,r,a)}minus(t,e){this.score=Math.max(0,this.score-t),this.log.push({n:t,m:e,t:this.t}),this.k.toast(`${e}  -${t}\uC810`,!0),this.k.tone("bad")}fail(t){this.over||(this.test?(this.over="fail",this.log.push({n:0,m:t,t:this.t,dq:!0}),this.k.tone("fail"),this.say(`${t}. \uC2E4\uACA9\uC785\uB2C8\uB2E4.`),this.end(t)):this.t-(this.cd["f"+t]??-99)>6&&(this.cd["f"+t]=this.t,this.log.push({n:0,m:t,t:this.t,dq:!0}),this.k.toast(`\uC2DC\uD5D8\uC774\uB77C\uBA74 \uC2E4\uACA9: ${t}`,!0),this.k.tone("bad")))}end(t){let e=!t&&this.score>=80;this.over=e?"pass":"fail",t||(this.k.tone(e?"pass":"fail"),this.say(this.test?e?`${this.score}\uC810, \uD569\uACA9\uC785\uB2C8\uB2E4.`:`${this.score}\uC810, \uBD88\uD569\uACA9\uC785\uB2C8\uB2E4.`:"\uCF54\uC2A4 \uC5F0\uC2B5\uC744 \uB9C8\uCCE4\uC2B5\uB2C8\uB2E4.")),this.k.done({kind:this.kind,ok:e,why:t,score:this.score,log:this.log,t:this.t})}once(t,e){let n=this.arm;if(e){let i=!n[t];return n[t]=1,n[t+"t"]=this.t,i}return n[t]&&this.t-n[t+"t"]>1&&(n[t]=0),!1}hit(t){if(!this.over){if(this.route){this.fail("\uCDA9\uB3CC");return}this.t-(this.cd.hit??-9)>1&&(this.cd.hit=this.t,this.hits++,this.k.toast("\uBD80\uB52A\uD614\uC5B4\uC694",!0),this.k.tone("bad"))}}n(t){return this.k.key(t)}key(t,e){return this.touch?`'${e}' \uBC84\uD2BC\uC73C\uB85C`:`${this.n(t)} \uD0A4\uB85C`}setBelt(){this.belt=!this.belt,this.k.toast(this.belt?"\uC548\uC804\uB760\uB97C \uB9F8\uC5B4\uC694":"\uC548\uC804\uB760\uB97C \uD480\uC5C8\uC5B4\uC694")}update(t,e,n){if(this.over)return;this.touch=n,this.t+=t;let{car:i,st:r}=this,a=Math.sin(i.th),o=Math.cos(i.th);this.v=Math.abs(i.v)*3.6,this.bx=i.x+a*Cu,this.bz=i.z-o*Cu,this.inp=e,this.wh=y1.map((l,c)=>[i.x+a*l+o*Ep[c],i.z-o*l+a*Ep[c]]),this.rearX=i.x-a*1.32,this.rearZ=i.z+o*1.32,r.sig&&(this.sigT[r.sig]=this.t),e.hand&&this.v<.3?this.handT=(this.handT||0)+t:e.hand||(this.handT=0),this.route?this.runExam(t):this.runPark(t)}sign(t,e=2){return this.t-this.sigT[t]<e}runExam(t){let{car:e,st:n}=this;if(this.ph==="ready"){if(this.guide=this.belt?e.engine?"":`${this.key("engine","\uC2DC\uB3D9")} \uC2DC\uB3D9\uC744 \uAC70\uC138\uC694`:`${this.key("belt","\uC548\uC804\uB760")} \uC548\uC804\uB760\uB97C \uB9E4\uC138\uC694`,this.t=0,!this.guide){this.ph="ops",this.wait=2.6,this.say("\uC2DC\uD5D8\uC744 \uC2DC\uC791\uD569\uB2C8\uB2E4. \uC548\uB0B4\uC5D0 \uB530\uB77C \uC870\uC791\uD558\uC138\uC694."),this.guide="\uC548\uB0B4\uC5D0 \uB530\uB77C \uC870\uC791\uD558\uC138\uC694";let r=["light","sig","wiper","gear"];for(let a=3;a;a--){let o=Math.random()*(a+1)|0;[r[a],r[o]]=[r[o],r[a]]}this.ops=r.slice(0,3)}return}if(this.test&&!this.belt)return this.fail("\uC548\uC804\uB760 \uBBF8\uCC29\uC6A9");if(this.ph!=="end"&&this.once("stall",!e.engine)&&this.ph!=="ready"&&this.minus(5,"\uC2DC\uB3D9 \uAEBC\uC9D0"),this.once("rpm",e.rpm>4e3)&&this.minus(5,"\uC5D4\uC9C4 \uD68C\uC804\uC218 4,000 \uCD08\uACFC"),this.ph==="ops"){this.runOps(t);return}if(this.t>Iu+this.overT+5&&(this.overT+=5,this.minus(3,"\uC9C0\uC815 \uC2DC\uAC04 \uCD08\uACFC")),this.lines(),this.over)return;if(this.ph==="go"){this.wait-=t,this.guide=this.v<1?`\uC67C\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uACE0 \uCD9C\uBC1C\uD558\uC138\uC694  ${Math.ceil(Math.max(0,this.wait))}`:"\uCD9C\uBC1C\uC120\uC744 \uC9C0\uB098\uC138\uC694",this.wait<0&&(this.wait=1e9,this.fail("30\uCD08 \uC548\uC5D0 \uCD9C\uBC1C\uD558\uC9C0 \uBABB\uD568")),this.bx>Us&&(this.ph="run",this.sign(-1,5)||this.minus(5,"\uCD9C\uBC1C\uD560 \uB54C \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C"));return}if(this.progress(t),this.over)return;let i=this.s;this.guide="",this.hillStep(t),this.turns(),this.signal(t),this.bayStep(t),this.accel(),this.sudden(t),!this.over&&(this.once("spd",this.v>20.6&&!this.inAcc)&&this.minus(3,"\uC2DC\uC18D 20 km \uCD08\uACFC"),i>vc[6]+4&&(this.title="\uC885\uB8CC \uCF54\uC2A4",this.guide||(this.guide=this.sign(1,1)?"\uC885\uB8CC\uC120\uC744 \uC9C0\uB098\uC138\uC694":"\uC624\uB978\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uACE0 \uC885\uB8CC\uC120\uC744 \uC9C0\uB098\uC138\uC694"),this.once("fin",!0)&&this.say("\uC885\uB8CC \uC9C0\uC810\uC785\uB2C8\uB2E4. \uC6B0\uCE21 \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uC138\uC694."),this.bx>es&&(this.sign(1,3)||this.minus(5,"\uC885\uB8CC\uD560 \uB54C \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C"),this.sd.on&&!this.sd.done&&!this.sd.failed&&this.minus(10,"\uB3CC\uBC1C\uC0C1\uD669 \uB300\uCC98"),this.ph="end",this.end())))}runOps(t){let{car:e,st:n}=this;if(Math.abs(e.v)>.6&&this.once("roll",!0)&&this.k.toast("\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uACE0 \uC788\uC73C\uC138\uC694"),!this.op){if((this.wait-=t)>0)return;let a=this.ops.shift();if(!a){this.ph="go",this.wait=30,n.sig=0,this.say("\uCD9C\uBC1C\uD558\uC138\uC694.");return}let o=Math.random()<.5?-1:1,l={light:["\uC804\uC870\uB4F1\uC744 \uCF1C\uACE0 \uC0C1\uD5A5\uB4F1\uC744 \uCF30\uB2E4\uAC00 \uB044\uC138\uC694",`${this.n("light")} \uC804\uC870\uB4F1, ${this.n("high")} \uC0C1\uD5A5\uB4F1`],sig:[`${o<0?"\uC67C\uCABD":"\uC624\uB978\uCABD"} \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uC138\uC694`,this.n(o<0?"left":"right")],wiper:["\uC640\uC774\uD37C\uB97C \uCF1C\uC138\uC694",this.n("wiper")],gear:["\uAE30\uC5B4\uB97C D\uB85C \uBC14\uAFE8\uB2E4\uAC00 \uB2E4\uC2DC P\uB85C \uBC14\uAFB8\uC138\uC694",`\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uACE0 ${this.n("gD")}, \uADF8\uB2E4\uC74C ${this.n("gP")}`]}[a];this.op={id:a,d:o,t:12,a:0,m:l[0],key:l[1]},n.sig=0,this.st.wip=!1,this.st.hb=!1,this.say(l[0]+".")}let i=this.op;i.t-=t,this.guide=`${i.m}${this.touch?"":` (${i.key})`}  ${Math.ceil(Math.max(0,i.t))}`;let r=!1;i.id==="light"?(n.lights&&this.st.hb&&(i.a=1),r=i.a&&!this.st.hb):i.id==="sig"?r=n.sig===i.d:i.id==="wiper"?r=this.st.wip:(e.gear==="D"&&(i.a=1),r=i.a&&e.gear==="P"),(r||i.t<0)&&(r?this.k.tone("ok"):this.minus(5,{light:"\uC804\uC870\uB4F1 \uC870\uC791",sig:"\uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC870\uC791",wiper:"\uC640\uC774\uD37C \uC870\uC791",gear:"\uAE30\uC5B4 \uC870\uC791"}[i.id]+" \uBABB \uD568"),this.op=null,this.wait=1.6,this.guide=r?"\uC88B\uC544\uC694":"",this.opEnd=!0),this.opEnd&&!this.op&&(this.opEnd=!1,i.id==="wiper"&&setTimeout(()=>this.st.wip=!1,1500))}progress(t){if(this.bay.in)return;let{car:e}=this,n=On.P,i=Math.round(this.s*2),r=i,a=1e9;for(let l=Math.max(0,i-16);l<Math.min(n.length,i+24);l++){let c=Math.hypot(n[l][0]-e.x,n[l][1]-e.z)+Math.abs(l-i)*.002;c<a&&(a=c,r=l)}this.s=r/2,this.k0=n[r][2];let o=Math.abs(e.x-on)<9&&e.z<2&&e.z>-20&&this.k0===2;a>4.5&&!o?(this.off+=t,this.off>.5&&(this.off=-4,this.test?this.fail("\uCF54\uC2A4 \uC774\uD0C8"):this.k.toast(this.touch?"\uCF54\uC2A4\uB97C \uBC97\uC5B4\uB0AC\uC5B4\uC694":`\uCF54\uC2A4\uB97C \uBC97\uC5B4\uB0AC\uC5B4\uC694. ${this.n("road")} \uD0A4\uB97C \uB204\uB974\uBA74 \uB3CC\uC544\uAC00\uC694`,!0))):this.off>0&&(this.off=0)}back(){let{car:t}=this;if(!this.route){this.setPark();return}if(this.test||this.ph!=="run")return;let e=Math.max(4,Math.round(this.s*2)-6),n=On.P[e],i=On.P[Math.min(e+1,On.P.length-1)];this.put(n[0],n[1],Math.atan2(i[0]-n[0],-(i[1]-n[1]))),this.bay.in=!1,this.s=e/2,this.hill.max=-1e9}lines(){let t=!1,e=!1,n=!1,i=(r,a)=>Math.abs(r-on)<3.4&&a<-2.4&&a>-8||r>yi.x0-1.4&&r<yi.gx+1.4&&a<=-5&&a>yi.top-1.4;for(let[r,a]of this.wh){if(this.c.roads.curb(r,a)<.03&&(n=!0),i(r,a)){a<-Ve+.1&&Fs(Au,r,a)>-.1&&(e=!0);continue}let o=-Fs(Fi,r,a);for(let l of rs)o=Math.min(o,Fs(l.full,r,a));if(o<Yn+.13)t=!0;else for(let l of Ru)if(S1(r,a,l)<.14){t=!0;break}}n&&!this.onHill()?this.once("curb",!0)&&this.fail("\uBC14\uD034\uAC00 \uC5F0\uC11D\uC5D0 \uB2FF\uC74C"):this.once("curb",!1),!this.over&&(this.once("lane",t)&&this.minus(15,"\uCC28\uB85C \uC774\uD0C8(\uC120 \uBC1F\uC74C)"),this.once("bayl",e)&&(this.kind==="park"?(this.hits++,this.k.toast("\uAC80\uC9C0\uC120\uC744 \uBC1F\uC558\uC5B4\uC694",!0),this.k.tone("bad")):this.minus(10,"\uC9C1\uAC01\uC8FC\uCC28 \uAC80\uC9C0\uC120 \uC811\uCD09")))}onHill(){return this.car.x>$t.x0&&this.car.x<$t.x1&&this.car.z>28}hillStep(t){if(this.k0!==0)return;let e=this.hill,n=this.bx,i=$t.x0+1,r=$t.crest-1;if(!(n<$t.x0-9)&&!(n>$t.x1+Cu)){if(this.title="\uACBD\uC0AC\uB85C \uCF54\uC2A4",this.once("hs",!0)&&this.say("\uACBD\uC0AC\uB85C \uAD6C\uAC04\uC785\uB2C8\uB2E4. \uC815\uC9C0 \uAD6C\uAC04\uC5D0 \uBA48\uCD94\uC138\uC694."),!e.ok){let a=n>i&&n<r;a&&this.v<.25?(e.t+=t,e.max=Math.max(e.max,n),this.guide=`\uBA48\uCD98 \uCC44\uB85C \uAE30\uB2E4\uB9AC\uC138\uC694  ${Math.max(1,Math.ceil(3-e.t))}`,e.t>=3&&(e.ok=!0,e.go=30,e.max=n,this.k.tone("ok"),this.say("\uCD9C\uBC1C\uD558\uC138\uC694."))):(this.guide=n<i?"\uC624\uB974\uB9C9 \uD770 \uC120 \uB450 \uC904 \uC0AC\uC774\uC5D0 \uBA48\uCD94\uC138\uC694":"\uC9C0\uAE08 \uBA48\uCD94\uC138\uC694",(!a||e.max<-1e8)&&(e.t=0)),n>r+.4&&(e.ok=!0,e.go=1e9,e.miss=!0,this.fail("\uACBD\uC0AC\uB85C\uC5D0\uC11C \uBA48\uCD94\uC9C0 \uC54A\uC74C"))}if(e.max>-1e8&&!e.miss){e.max=Math.max(e.max,n);let a=e.max-n;a>1&&!e.dq?(e.dq=!0,this.fail("\uACBD\uC0AC\uB85C\uC5D0\uC11C 1 m \uB118\uAC8C \uBC00\uB9BC")):a>.5&&!e.back&&(e.back=1,this.minus(10,"\uACBD\uC0AC\uB85C\uC5D0\uC11C 50 cm \uB118\uAC8C \uBC00\uB9BC"))}e.ok&&!e.miss&&n<$t.down&&(e.go-=t,this.guide=`\uB4A4\uB85C \uBC00\uB9AC\uC9C0 \uC54A\uAC8C \uCD9C\uBC1C\uD558\uC138\uC694  ${Math.max(0,Math.ceil(e.go))}`,e.go<0&&(e.go=1e9,this.fail("\uACBD\uC0AC\uB85C\uC5D0\uC11C 30\uCD08 \uC548\uC5D0 \uCD9C\uBC1C\uD558\uC9C0 \uBABB\uD568")))}}turns(){let t=this.s;for(let e in _c){let n=M1[e]-(e==2?5:1);if(!(this.turned[e]||t<n-24)){if(t<n){if(e==3&&!this.bay.done&&this.bay.n<1||this.k0===0&&this.bx<$t.down)break;let i=_c[e];this.title=e==2?"\uC2E0\uD638\uAD50\uCC28\uB85C":"\uCF54\uC2A4 \uC8FC\uD589",this.guide=`${i<0?"\u25C0 ":""}${b1[e]}${this.sign(i,1)?"":", \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uCF1C\uAE30"}${i>0?" \u25B6":""}`,this.arm["say"+e]||(this.arm["say"+e]=1,this.say(i<0?"\uC88C\uD68C\uC804\uD558\uC138\uC694.":"\uC6B0\uD68C\uC804\uD558\uC138\uC694."))}else this.turned[e]=1,this.sign(_c[e],3)||this.minus(5,_c[e]<0?"\uC88C\uD68C\uC804 \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C":"\uC6B0\uD68C\uC804 \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C");break}}}signal(t){var n;let e=this.st.time;for(let[i,r,a,o]of[[0,1,_i,-1],[1,5,-_i,1]]){let l=(n=this.sig)[i]||(n[i]={t:0});if(l.done||this.k0!==r)continue;let c=(a-this.bz)*o,f=pc(e,i);c>24||(this.title="\uC2E0\uD638\uAD50\uCC28\uB85C",c>-.05?(f!==2?(this.guide="\uC815\uC9C0\uC120 \uC55E\uC5D0\uC11C \uC2E0\uD638\uB97C \uAE30\uB2E4\uB9AC\uC138\uC694",this.v<.5&&c<10&&(this.overT+=t),l.t=0):(this.guide=i?"\uCD08\uB85D\uBD88\uC774\uC5D0\uC694. \uC9C1\uC9C4\uD558\uC138\uC694":"\uCD08\uB85D\uBD88\uC774\uC5D0\uC694. \uC88C\uD68C\uC804\uD558\uC138\uC694"+(this.sign(-1,1)?"":", \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uCF1C\uAE30"),this.v<.5&&(l.t+=t,l.t>20&&(l.t=-1e9,this.minus(5,"\uC2E0\uD638\uAD50\uCC28\uB85C\uC5D0\uC11C 20\uCD08 \uB118\uAC8C \uC815\uCC28")))),l.c=f,l.y=f===1?(l.y||0)+t:0):(l.done=!0,(f===0||f===1&&l.y>1.2)&&this.fail("\uC2E0\uD638 \uC704\uBC18(\uC815\uC9C0\uC120 \uB118\uC74C)")))}}bayStep(t){let e=this.bay,{car:n}=this;if(!(this.kind!=="park"&&this.k0!==2&&!e.in))if(!e.in&&!e.done&&n.x<on+26&&n.x>on-4&&n.z>-5&&(this.title="\uC9C1\uAC01\uC8FC\uCC28 \uCF54\uC2A4",this.guide="\uC624\uB978\uCABD \uB178\uB780 \uC120 \uC548\uC73C\uB85C \uB4E4\uC5B4\uAC00\uC138\uC694",this.once("bs",!0)&&this.say("\uC9C1\uAC01\uC8FC\uCC28 \uAD6C\uAC04\uC785\uB2C8\uB2E4.")),!e.in&&!e.done&&!e.n&&n.z<-4.6&&Math.abs(n.x-on)<4&&(e.in=!0,e.n=1,e.t=0,e.over=0),e.in){this.title="\uC9C1\uAC01\uC8FC\uCC28 \uCF54\uC2A4",e.t+=t;let i=this.rearZ>yi.g0&&this.rearZ<yi.g1&&Math.abs(Tp(n.th+Oi))<.5;if(!e.touch&&i&&this.rearX>yi.line-.16&&(e.touch=!0,this.k.tone("ok"),this.say("\uD655\uC778\uB418\uC5C8\uC2B5\uB2C8\uB2E4.")),e.touch&&!e.hand&&this.handT>.4&&(e.hand=!0,this.k.tone("ok")),this.guide=(e.touch?e.hand?this.inp.hand?this.touch?"'\uC0AC\uC774\uB4DC' \uBC84\uD2BC\uC744 \uB2E4\uC2DC \uB20C\uB7EC \uD478\uC138\uC694":`${this.n("hand")} \uD0A4\uB97C \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uCC28\uBE0C\uB808\uC774\uD06C\uB97C \uD478\uC138\uC694`:"\uC67C\uCABD\uC73C\uB85C \uB098\uAC00 \uB3C4\uB85C\uC5D0\uC11C \uC6B0\uD68C\uC804\uD558\uC138\uC694":this.touch?"\uBA48\uCD94\uACE0 '\uC0AC\uC774\uB4DC' \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694":`\uBA48\uCD94\uACE0 ${this.n("hand")} \uD0A4\uB85C \uC8FC\uCC28\uBE0C\uB808\uC774\uD06C\uB97C \uAC70\uC138\uC694`:i||n.x>on+1.2?"\uD770 \uD655\uC778\uC120\uC5D0 \uB4B7\uBC14\uD034\uAC00 \uB2FF\uC744 \uB54C\uAE4C\uC9C0 \uD6C4\uC9C4\uD558\uC138\uC694":n.z<-8.5?"\uD578\uB4E4\uC744 \uB3CC\uB824 \uC624\uB978\uCABD \uCC28\uACE0\uB85C \uD6C4\uC9C4\uD558\uC138\uC694":"\uCC28\uACE0\uB97C \uC9C0\uB098 \uC55E\uC73C\uB85C \uAC00\uC138\uC694")+`  ${Os(e.t)}`,e.t>120+e.over&&(e.over+=120,this.kind==="park"?this.k.toast("\uC2DC\uD5D8\uC774\uB77C\uBA74 \uC2DC\uAC04 \uCD08\uACFC -10\uC810",!0):this.minus(10,"\uC9C1\uAC01\uC8FC\uCC28 120\uCD08 \uCD08\uACFC")),n.z>-3.6&&(e.in=!1,e.done=!0,e.touch?e.hand||(this.kind==="park"?this.hits++:this.minus(10,"\uC8FC\uCC28\uBE0C\uB808\uC774\uD06C \uC548 \uAC78\uC74C")):this.fail("\uD655\uC778\uC120\uC5D0 \uB2FF\uC9C0 \uC54A\uACE0 \uB098\uC634"),!this.over&&this.kind!=="park")){this.k.toast(`\uC9C1\uAC01\uC8FC\uCC28 ${Os(e.t)}`);let r=0;On.P.forEach((a,o)=>{a[2]===2&&Math.abs(a[0]-n.x)<.3&&(r=o)}),r&&(this.s=r/2)}}else!e.done&&this.kind!=="park"&&n.x<on-8&&(e.done=!0,this.fail("\uC9C1\uAC01\uC8FC\uCC28\uB97C \uD558\uC9C0 \uC54A\uC74C"))}accel(){let t=this.bx;if(this.inAcc=this.k0===4&&t>ri[0]&&this.car.x<ri[1]+6,!(this.k0!==4||t>ri[1]+4)){if(t<ri[0]){this.title="\uAC00\uC18D \uCF54\uC2A4",this.guide="\uB178\uB780 \uC120\uBD80\uD130 \uC2DC\uC18D 20 km\uB97C \uB118\uAE30\uC138\uC694",this.once("as",!0)&&this.say("\uAC00\uC18D \uAD6C\uAC04\uC785\uB2C8\uB2E4. \uC18D\uB3C4\uB97C \uB192\uC774\uC138\uC694.");return}this.title="\uAC00\uC18D \uCF54\uC2A4",this.acc=Math.max(this.acc,this.v),t<ri[1]?this.guide=this.acc>20?"\uC88B\uC544\uC694. \uAD6C\uAC04 \uB05D\uC5D0\uC11C \uB2E4\uC2DC 20 km \uC544\uB798\uB85C \uC904\uC774\uC138\uC694":`\uB354 \uBC1F\uC73C\uC138\uC694  ${Math.round(this.v)} km/h`:this.arm.accd||(this.arm.accd=1,this.acc<=20&&this.minus(10,"\uAC00\uC18D \uAD6C\uAC04\uC5D0\uC11C \uC2DC\uC18D 20 km\uB97C \uB118\uC9C0 \uBABB\uD568"))}}sudden(t){let e=this.sd,{st:n,car:i}=this;if(e.done)return;if(!e.on){if(this.s>=this.sdAt&&this.s<this.sdAt+8&&this.v>5&&!this.bay.in)Object.assign(e,{on:!0,t:0,st:0,step:0});else return;this.k.tone("siren")}e.t+=t,this.lampOn=e.step<2,this.title="\uB3CC\uBC1C";let r=a=>{e.failed||(e.failed=!0,this.minus(10,a))};e.step===0?(this.guide="\uB3CC\uBC1C! \uBC14\uB85C \uBA48\uCD94\uC138\uC694",(e.b=(e.b||0)-t)<0&&(e.b=.5,this.k.tone("siren")),this.v<.4?e.step=1:e.t>2&&r("\uB3CC\uBC1C\uC0C1\uD669\uC5D0 2\uCD08 \uC548\uC5D0 \uBA48\uCD94\uC9C0 \uBABB\uD568"),e.t>8&&(e.done=!(this.lampOn=!1))):e.step===1?(e.st+=t,this.guide=`${this.key("haz","\uBE44\uC0C1\uB4F1")} \uBE44\uC0C1\uB4F1\uC744 \uCF1C\uC138\uC694`,n.haz?(e.step=2,e.st=0,e.odo=i.odo,this.k.tone("ok")):e.st>3&&(r("3\uCD08 \uC548\uC5D0 \uBE44\uC0C1\uB4F1\uC744 \uCF1C\uC9C0 \uC54A\uC74C"),(e.st>8||this.v>3)&&(e.done=!(this.lampOn=!1)))):(this.guide=n.haz?"\uBE44\uC0C1\uB4F1\uC744 \uB044\uACE0 \uCD9C\uBC1C\uD558\uC138\uC694":"\uCD9C\uBC1C\uD558\uC138\uC694",n.haz&&i.odo-e.odo>1&&r("\uBE44\uC0C1\uB4F1\uC744 \uB044\uC9C0 \uC54A\uACE0 \uCD9C\uBC1C"),i.odo-e.odo>1.5&&(e.done=!0))}runPark(t){let{car:e,st:n}=this,i=this.type;if(this.ph==="ready"){if(this.guide=e.engine?"":`${this.key("engine","\uC2DC\uB3D9")} \uC2DC\uB3D9\uC744 \uAC70\uC138\uC694`,this.t=0,this.guide)return;this.ph="run"}let r=e.v>.15?1:e.v<-.15?-1:0;if(r&&r!==this.lastG&&(this.lastG&&this.moves++,this.lastG=r),i===0){this.lines(),this.k0=2,this.guide="",this.bayStep(t),this.bay.done&&this.parkEnd();return}let{x0:a,z0:o,x1:l,z1:c}={x0:this.goal[0],z0:this.goal[1],x1:this.goal[2],z1:this.goal[3]},f=(a+l)/2,h=Math.sin(e.th),d=Math.cos(e.th),u=[[2.29,-.9],[2.29,.9],[-2.29,-.9],[-2.29,.9]].map(([b,A])=>[e.x+h*b+d*A,e.z-d*b+h*A]),p=0;for(let[b,A]of u)p=Math.max(p,a-b,b-l,o-A,i===3?0:A-c);let g=i===1?0:i===2?Math.PI:Oi,m=Tp(e.th-g),v=i===3?c-Math.max(...u.map(b=>b[1])):e.x-f;this.m={out:p,da:m,lat:v},i===3&&this.once("cb",this.wh.some(([b,A])=>this.c.roads.curb(b,A)<.02))&&this.hit(1);let _=Math.abs(m)*180/Math.PI,w=e.x-f;this.guide=p<.04&&_<12?this.v<.3?this.touch?"P\uB97C \uB20C\uB7EC \uC8FC\uCC28\uB97C \uB05D\uB0B4\uC138\uC694":`${this.n("gP")} \uD0A4\uB97C \uB20C\uB7EC \uAE30\uC5B4\uB97C P\uB85C \uBC14\uAFB8\uC138\uC694`:"\uC88B\uC544\uC694. \uCC9C\uCC9C\uD788 \uBA48\uCD94\uC138\uC694":i===1?_>50?w<3.2&&e.v>=0&&e.gear!=="R"?"\uC8FC\uD669 \uCE78\uC744 \uC9C0\uB098 \uC55E\uC73C\uB85C \uAC00\uC138\uC694":"R\uB85C \uBC14\uAFB8\uACE0 \uD578\uB4E4\uC744 \uC624\uB978\uCABD\uC73C\uB85C \uB3CC\uB824 \uD6C4\uC9C4\uD558\uC138\uC694":"\uAC70\uC6B8\uB85C \uC606 \uCC28 \uAC04\uACA9\uC744 \uBCF4\uBA70 \uB611\uBC14\uB85C \uD6C4\uC9C4\uD558\uC138\uC694":i===2?_>50?"\uBA40\uB9AC \uBD99\uC5B4\uC11C \uC624\uB978\uCABD\uC73C\uB85C \uD06C\uAC8C \uB3C4\uC138\uC694":"\uCC28\uB97C \uB611\uBC14\uB85C \uC138\uC6B0\uACE0 \uB4E4\uC5B4\uAC00\uC138\uC694":e.gear!=="R"&&_<8&&w<this.goal[2]-f+1.6?"\uC55E\uCC28 \uC606\uAE4C\uC9C0 \uB098\uB780\uD788 \uAC00\uC138\uC694":_<12&&v>1.2?"\uC624\uB978\uCABD\uC73C\uB85C \uB3CC\uB9AC\uBA70 \uD6C4\uC9C4\uD558\uC138\uC694":"\uB4A4\uAC00 \uB4E4\uC5B4\uAC00\uBA74 \uD578\uB4E4\uC744 \uC67C\uCABD\uC73C\uB85C \uB3CC\uB9AC\uC138\uC694",e.gear==="P"&&this.v<.2&&e.odo>3?(this.parkT+=t,this.parkT>.6&&(p<.04&&_<12?this.parkEnd():this.arm.po||(this.arm.po=1,this.k.toast(_>=12&&_<90&&p<.3?`\uCC28\uAC00 ${Math.round(_)}\xB0 \uAE30\uC6B8\uC5C8\uC5B4\uC694`:_>=90&&p<.04?i===1?"\uD6C4\uBA74\uC8FC\uCC28\uB294 \uB4A4\uB85C \uB123\uC5B4\uC57C \uD574\uC694":"\uC804\uBA74\uC8FC\uCC28\uB294 \uC55E\uC73C\uB85C \uB123\uC5B4\uC57C \uD574\uC694":p>2?"\uC8FC\uD669 \uCE78 \uC548\uC5D0 \uC138\uC6B0\uC138\uC694":`\uCE78 \uBC16\uC73C\uB85C ${Math.max(1,Math.round(p*100))} cm \uB098\uAC14\uC5B4\uC694`,!0)))):(this.parkT=0,this.arm.po=0)}parkEnd(){let t=this.type,e={kind:"park",type:t,level:this.level,hits:this.hits,moves:this.moves,t:this.t};t?(e.ang=Math.abs(this.m.da)*180/Math.PI,e.lat=t===3?Math.max(0,this.m.lat):Math.abs(this.m.lat)):(e.ok=!!this.bay.touch,e.bt=this.bay.t),e.stars=t?this.hits===0&&e.ang<3&&e.lat<(t===3?.35:.2)?3:this.hits<=1&&e.ang<7?2:1:e.ok?this.hits===0&&e.bt<=120?3:this.hits<=1?2:1:0,this.over="done",this.k.tone(e.stars?"pass":"fail"),this.say(e.stars?"\uC8FC\uCC28\uB97C \uB9C8\uCCE4\uC2B5\uB2C8\uB2E4.":"\uD655\uC778\uC120\uC5D0 \uB2FF\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4."),this.k.done(e)}};var ze=s=>document.querySelector(s),Ap=s=>[...document.querySelectorAll(s)],w1=[{n:"\uAE30\uB2A5\uC2DC\uD5D8 \uBCF4\uAE30",d:"2\uC885 \uBCF4\uD1B5 \uC790\uB3D9, 80\uC810 \uC774\uC0C1\uC774\uBA74 \uD569\uACA9"},{n:"\uCF54\uC2A4 \uC5F0\uC2B5",d:"\uC2E4\uACA9 \uC5C6\uC774 \uAC10\uC810 \uC774\uC720\uB97C \uBCF4\uBA70 \uB3CC\uAE30"}],Mc=class{constructor(t){this.g=t,this.on=!1,this.top=!0;try{this.rec=JSON.parse(localStorage.getItem("busan-drive-exam")||"{}")}catch{this.rec={}}let{S:e}=t;this.buildDash();for(let n of Ap("#tabs button"))n.onclick=()=>{e.tab=n.dataset.t,t.save(),t.syncMenu()}}sync(){ze("#result").hidden=!0;let{S:t,save:e,syncMenu:n}=this.g,i=t.tab,r=ze("#spots2");if(Ap("#tabs button").forEach(l=>l.setAttribute("aria-pressed",l.dataset.t===i)),ze("#spots").hidden=i!=="free",r.hidden=i==="free",ze("#startt").textContent=i==="free"?ze("#resume").hidden?"\uCD9C\uBC1C\uD558\uAE30":"\uC0C8\uB85C \uCD9C\uBC1C":i==="exam"&&!t.exam?"\uC2DC\uD5D8 \uC2DC\uC791":"\uC5F0\uC2B5 \uC2DC\uC791",i==="free")return;let a=i==="exam"?w1:Pa,o=i==="exam"?"exam":"park";if(r.replaceChildren(),a.forEach((l,c)=>{let f=document.createElement("li"),h=document.createElement("button"),d=document.createElement("small"),u=l.d;if(i==="exam"&&!c&&this.rec.best!==void 0&&(u+=` \xB7 \uCD5C\uACE0 ${this.rec.best}\uC810${this.rec.pass?" \uD569\uACA9":""}`),i==="park"){let p=this.rec["p"+c+(c?"-"+t.plevel:"")];p&&(u+=" \xB7 "+"\u2605".repeat(p))}h.textContent=l.n,d.textContent=u,h.append(d),h.setAttribute("aria-pressed",t[o]===c),h.onclick=()=>{t[o]=c,e(),n()},f.append(h),r.append(f)}),i==="park"&&t.park){let l=document.createElement("li");l.className="lvl",Pu.forEach((c,f)=>{let h=document.createElement("button");h.textContent=c,h.setAttribute("aria-pressed",t.plevel===f),h.onclick=()=>{t.plevel=f,e(),n()},l.append(h)}),r.append(l)}}buildDash(){let{cock:t}=this.g,e=Rn({side:de}),n=this.dash=new Ke;this.arms=[[-.58,.6],[.12,.56]].map(([a,o])=>{let l=new Ke,c=new Ke;return l.position.set(a,.93,-1.19),l.rotation.x=.98,c.add(new Qt(new ae().box(0,o/2,0,.012,o,.012,"#0b0d12").box(0,o*.62,-.006,.02,o*.72,.01,"#14171d").geo(),e)),l.add(c),n.add(l),c}),this.lampM=new Qt(new ae().box(0,.975,-.8,.16,.07,.06,"#ff2a1c").geo(),mn()),n.add(this.lampM,new Qt(new ae().box(0,.935,-.8,.19,.02,.08,"#14171d").geo(),e)),this.rrt=new sn(320,176,{depthBuffer:!0,stencilBuffer:!0});let i=this.rearQ=new Qt(new Be(.305,.168),new wn({map:this.rrt.texture}));i.position.set(.12,.9,-.7065);let r=i.geometry.attributes.uv;for(let a=0;a<4;a++)r.setX(a,1-r.getX(a));n.add(i),this.rcam=new We(82,320/176,.1,200),this.rcam.rotation.order="YXZ",this.rcam.layers.enable(1),t.g.add(n),this.lampM.visible=this.rearQ.visible=!1,this.wt=0}wipe(t){let e=this.wt%1;this.wt=this.g.st.wip||e>.02&&e+t*.85<1?e+t*.85:0;let n=(1-Math.cos(this.wt%1*Math.PI*2))/2;for(let i of this.arms)i.rotation.z=-1.5+n*1.75}build(){let{scene:t}=this.g;this.course=new gc(t),this.map=new mc(ze("#map")),this.x=new yc(this.course,{toast:this.g.toast,say:a=>this.say(a),key:this.g.key,tone:a=>this.tone(a),done:a=>{clearTimeout(this.rt),this.rt=setTimeout(()=>this.on&&this.result(a),a.kind==="park"?900:1800)}});let e=14,n=e*2+3,i=this.guideL=new Qt(new fe,new wn({vertexColors:!0,depthTest:!1,side:de})),r=[];for(let a=0;a<n;a++)r.push(a*4,a*4+1,a*4+2,a*4,a*4+2,a*4+3);for(let a of["position","color"])i.geometry.setAttribute(a,new Ee(new Float32Array(n*12),3));i.geometry.setIndex(r),i.frustumCulled=!1,i.renderOrder=20,i.visible=!1,this.course.scene.add(i),this.gn=e,this.ocam=new lr(-9,9,9,-9,1,60),this.ocam.layers.enable(1)}enter(){let{S:t,st:e,car:n,cock:i,model:r}=this.g;this.course||this.build(),this.on=!0,this.g.clear(),this.hist=[],n.roads=this.course.roads,this.home||(this.home=r.group.parent),this.course.scene.add(r.group),document.body.classList.add("examing"),ze("#result").hidden=!0,this.top=t.tab==="park",e.time=this.g.time(),this.x.begin(t.tab==="park"?"park":t.exam?"course":"exam",n,e,{type:t.park,level:t.park?t.plevel:1,dark:t.time!=="day"}),this.course.update(0,e.time,null),ze("#guide").textContent=""}leave(){if(clearTimeout(this.rt),ze("#result").hidden=!0,!this.on)return;let{car:t,model:e,roads:n,st:i}=this.g;this.on=!1,ze("#limit").style.display="",i.haz=i.high=!1,i.sig=0,t.roads=n,t.pf=null,t.surf=null,this.home.add(e.group),document.body.classList.remove("examing"),this.lampM.visible=this.rearQ.visible=!1,ze("#topv").style.display="none",ze("#guide").textContent="";try{speechSynthesis.cancel()}catch{}}get frozen(){return this.on&&!!this.x.over}back(){this.x.back(),this.g.clear()}say(t){let{S:e}=this.g;if(!(!e.sound||!e.voice||!window.speechSynthesis))try{let n=new SpeechSynthesisUtterance(t);n.lang="ko-KR",n.rate=1.05;let i=speechSynthesis.getVoices().find(r=>r.lang.replace("_","-").startsWith("ko"));i&&(n.voice=i),speechSynthesis.pending&&speechSynthesis.cancel(),speechSynthesis.speak(n)}catch{}}tone(t){if(!this.g.S.sound)return;let e={ok:[[880,.12,.12],[1320,.12,.18,120]],bad:[[330,.2,.16],[247,.2,.3,150]],siren:[[960,.2,.22],[720,.2,.24,230]],pass:[[660,.16,.15],[880,.16,.15,150],[1320,.16,.4,300]],fail:[[392,.2,.25],[262,.2,.5,240]]}[t]||[];for(let[n,i,r,a]of e)a?setTimeout(()=>this.g.snd.tick(n,i,r),a):this.g.snd.tick(n,i,r)}update(t){let{car:e,st:n,inp:i}=this.g;n.time=this.g.time(),this.x.update(t,i,!ze("#touch").hidden),this.course.update(t,n.time,e),this.lampM.visible=this.x.lampOn&&n.time*4%1<.6}ui(){let{x:t}=this,{car:e,S:n}=this.g;this.map.draw(e.x,e.z,e.th),ze("#rname").textContent=t.title;let i=ze("#limit");i.textContent=20,i.style.display=t.kind==="park"?"none":"",i.classList.toggle("over",Math.abs(e.v)*3.6>20.6&&!t.inAcc),ze("#score").textContent=t.kind==="park"?`${Os(t.t)} \xB7 ${t.type?"\uBD80\uB52A\uD798":"\uC2E4\uC218"} ${t.hits}`:t.ph==="ready"?"100\uC810\uC5D0\uC11C \uC2DC\uC791\uD574\uC694":`${t.score}\uC810 \xB7 \uB0A8\uC740 \uC2DC\uAC04 ${Os(Iu+t.overT-t.t)}`;let r=ze("#guide");r.textContent!==t.guide&&(r.textContent=t.guide)}render(){let{r:t,cam:e,cock:n,car:i,st:r,S:a,model:o,inp:l}=this.g,c=this.course.scene,f=a.view==="cockpit",h=t.getContext();if(this.f=(this.f||0)+1,o.update(i,r),o.group.visible=!0,f){n.renderMirrors(t,c,i,a.quality==="low"?this.f&1:a.quality==="high"?2:1,o);let p=i.gear==="R";this.rearQ.visible=p,p&&(a.quality==="high"||this.f&1)&&this.rear(t,c,i,l,o)}o.group.visible=a.view==="chase",t.clear(),f&&(h.depthRange(0,.02),t.render(n.scene,n.cam),h.depthRange(.02,1)),t.render(c,e),f&&h.depthRange(0,1);let d=ze("#topv"),u=this.top&&!this.x.over;if(d.style.display=u?"block":"none",u){let p=innerWidth,g=innerHeight,m=Math.round(Math.min(236,p*.27,g*.36)),v=p-16-m,_;this.tz!==m&&(this.tz=m,d.style.width=d.style.height=m+"px");let w=f&&g>520,b=w?ze("#touch").hidden?14:122:66,A=w?16:v;d.style.left=A+"px",d.style.top=b+"px",_=g-b-m;let E=this.ocam,x=Math.sin(i.th),M=-Math.cos(i.th);E.position.set(i.x,40,i.z),E.up.set(x,0,M),E.lookAt(i.x,0,i.z),E.updateMatrixWorld(),o.group.visible=!0;let I=this.course.sky;I&&(I.visible=!1);let y=xe.uFogD.value;xe.uFogD.value=1e6,t.setViewport(A,_,m,m),t.setScissor(A,_,m,m),t.setScissorTest(!0),t.clear(!0,!0,!0),t.render(c,E),t.setScissorTest(!1),t.setViewport(0,0,p,g),I&&(I.visible=!0),xe.uFogD.value=y,o.group.visible=a.view==="chase"}}rear(t,e,n,i,r){let a=this.rcam,o=Math.sin(n.th),l=Math.cos(n.th),c=(E,x)=>[n.x+o*x+l*E,n.z-l*x+o*E],[f,h]=c(0,-2.34);a.position.set(f,n.y+.98,h),a.rotation.set(-.62,-n.th+Math.PI,0),a.updateMatrixWorld();let d=this.guideL.geometry.attributes.position,u=this.guideL.geometry.attributes.color,p=i.steer*.6,g=Math.tan(p)/2.7,m=0,v=(E,x,M,I)=>{let y=Math.hypot(x[0]-E[0],x[1]-E[1])||1,S=-(x[1]-E[1])/y*I,T=(x[0]-E[0])/y*I;for(let[R,L]of[[E,1],[E,-1],[x,-1],[x,1]])d.setXYZ(m,R[0]+S*L,n.y+.03,R[1]+T*L),u.setXYZ(m++,...M)},_=(E,x)=>{let M=-g*x,I=Math.abs(g)<.001?[0,-x]:[(1-Math.cos(M))/g,Math.sin(M)/g];return c(I[0]+E*Math.cos(M)-1.02*Math.sin(M),-1.32+I[1]-E*Math.sin(M)-1.02*Math.cos(M))},w=[1,.2,.15],b=[1,.8,.2],A=[.3,1,.5];for(let E of[-.95,.95])for(let x=0;x<this.gn;x++){let M=.1+x*.28,I=M+.28;v(_(E,M),_(E,I),M<.6?w:M<1.7?b:A,.035)}for(let[E,x]of[[.5,w],[1.5,b],[3,A]])v(_(-.95,E),_(.95,E),x,.03);d.needsUpdate=u.needsUpdate=!0,r.group.visible=!1,this.guideL.visible=!0,t.setRenderTarget(this.rrt),t.clear(),t.render(e,a),t.setRenderTarget(null),this.guideL.visible=!1}result(t){let{S:e,start:n,menu:i}=this.g,r=ze("#result .sheet"),a=(h,d,u)=>{let p=document.createElement(h);return d&&(p.className=d),u!==void 0&&(p.textContent=u),p};r.replaceChildren();let o=a("div","top"),l=a("div"),c=a("div","bt"),f=(h,d)=>{let u=a("button","",h);return u.onclick=d,c.append(u),u};if(t.kind==="park"){let h="p"+t.type+(t.type?"-"+t.level:""),d=t.type<3?t.type+1:0;this.rec[h]=Math.max(this.rec[h]||0,t.stars),r.className="sheet"+(t.stars?"":" bad"),l.append(a("h3","",t.stars===3?"\uC644\uBCBD\uD574\uC694":t.stars===2?"\uC798\uD588\uC5B4\uC694":t.stars?"\uC8FC\uCC28 \uC644\uB8CC":"\uB2E4\uC2DC \uD574 \uBD10\uC694"),a("p","",Pa[t.type].n+(t.type?" \xB7 "+Pu[t.level]:"")));let u=a("div","stars","\u2605".repeat(t.stars));u.append(a("i","","\u2605".repeat(3-t.stars))),u.setAttribute("aria-label",`\uBCC4 ${t.stars}\uAC1C`),o.append(l,u);let p=a("ol"),g=(m,v)=>{let _=a("li");_.style.gridTemplateColumns="1fr auto",_.append(a("span","",m),a("span","",v)),p.append(_)};g("\uAC78\uB9B0 \uC2DC\uAC04",Os(t.t)),t.type?(g("\uAE30\uC6B8\uAE30",t.ang.toFixed(1)+"\xB0"),g(t.type===3?"\uC5F0\uC11D\uACFC \uAC70\uB9AC":"\uAC00\uC6B4\uB370\uC5D0\uC11C \uBC97\uC5B4\uB0A8",Math.round(t.lat*100)+" cm"),g("\uBD80\uB52A\uD798",t.hits+"\uBC88")):(g("\uD655\uC778\uC120",t.ok?"\uB2FF\uC74C":"\uC548 \uB2FF\uC74C"),g("\uAC80\uC9C0\uC120 \uC811\uCD09 \uB4F1 \uC2E4\uC218",t.hits+"\uBC88")),g("\uC55E\uB4A4\uB85C \uBC14\uAFBC \uD69F\uC218",t.moves+"\uBC88"),r.append(o,p,c),f("\uB2E4\uC2DC \uD558\uAE30",()=>n(!0)),f("\uB2E4\uC74C: "+Pa[d].n,()=>{e.park=d,this.g.save(),this.g.syncMenu(),n(!0)})}else{let h=t.kind==="exam";h&&(t.why||(this.rec.best=Math.max(this.rec.best||0,t.score)),t.ok&&(this.rec.pass=1)),r.className="sheet"+(t.ok?"":" bad"),l.append(a("h3","",h?t.ok?"\uD569\uACA9":t.why?"\uC2E4\uACA9":"\uBD88\uD569\uACA9":"\uC5F0\uC2B5 \uB05D"),a("p","",t.why||(h?"2\uC885 \uBCF4\uD1B5 \uC7A5\uB0B4 \uAE30\uB2A5\uC2DC\uD5D8":t.log.some(p=>p.dq)?"\uC2DC\uD5D8\uC774\uB77C\uBA74 \uC2E4\uACA9\uC774\uC5D0\uC694":t.ok?"\uC2DC\uD5D8\uC774\uB77C\uBA74 \uD569\uACA9\uC774\uC5D0\uC694":"\uC2DC\uD5D8\uC774\uB77C\uBA74 \uBD88\uD569\uACA9\uC774\uC5D0\uC694")));let d=a("div","big",String(t.score));d.append(a("small","","\uC810")),o.append(l,d);let u=a("ol");for(let p of t.log){let g=a("li");g.append(a("time","",Os(p.t)),a("span","",p.m),a("b","",p.dq?"\uC2E4\uACA9":`-${p.n}`)),u.append(g)}r.append(o),t.log.length?r.append(u):r.append(a("p","","\uAC10\uC810\uC774 \uD558\uB098\uB3C4 \uC5C6\uC5B4\uC694.")),r.append(c),f(h?"\uB2E4\uC2DC \uC2DC\uD5D8 \uBCF4\uAE30":"\uB2E4\uC2DC \uC5F0\uC2B5\uD558\uAE30",()=>n(!0)),h&&f(t.ok?"\uC8FC\uCC28 \uC5F0\uC2B5 \uD558\uAE30":"\uCF54\uC2A4 \uC5F0\uC2B5 \uD558\uAE30",()=>{t.ok?e.tab="park":e.exam=1,this.g.save(),this.g.syncMenu(),n(!0)})}f("\uBA54\uB274",()=>{ze("#result").hidden=!0,i()});try{localStorage.setItem("busan-drive-exam",JSON.stringify(this.rec))}catch{}ze("#result").hidden=!1,ze("#guide").textContent="",c.firstChild.focus()}};var Rp=[["\uC6B4\uC804",[["up","\uAC00\uC18D","ArrowUp","KeyW"],["dn","\uBE0C\uB808\uC774\uD06C","ArrowDown","KeyS"],["lt","\uD578\uB4E4 \uC67C\uCABD","ArrowLeft","KeyA"],["rt","\uD578\uB4E4 \uC624\uB978\uCABD","ArrowRight","KeyD"],["engine","\uC2DC\uB3D9","KeyE"],["gup","\uAE30\uC5B4 \uC5C5","ShiftLeft","ShiftRight"],["gdn","\uAE30\uC5B4 \uB2E4\uC6B4","KeyQ"],["gP","\uAE30\uC5B4 P","Digit1"],["gR","\uAE30\uC5B4 R","Digit2"],["gN","\uAE30\uC5B4 N","Digit3"],["gD","\uAE30\uC5B4 D","Digit4"],["hand","\uC8FC\uCC28 \uBE0C\uB808\uC774\uD06C","Space"],["eb","\uC5D4\uC9C4 \uBE0C\uB808\uC774\uD06C","KeyB"],["cruise","\uD06C\uB8E8\uC988 \uCEE8\uD2B8\uB864","KeyT"],["belt","\uC548\uC804\uB760 (\uC2DC\uD5D8)","KeyV"]]],["\uB4F1\uD654\uC640 \uC18C\uB9AC",[["left","\uC67C\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1","BracketLeft"],["right","\uC624\uB978\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1","BracketRight"],["haz","\uBE44\uC0C1\uB4F1","KeyF"],["light","\uC804\uC870\uB4F1","KeyL"],["high","\uC0C1\uD5A5\uB4F1","KeyK"],["flash","\uD558\uC774\uBE54 (\uB204\uB974\uB294 \uB3D9\uC548)","KeyJ"],["horn","\uACBD\uC801","KeyH"],["wiper","\uC640\uC774\uD37C","KeyP"]]],["\uD654\uBA74",[["cam","\uC2DC\uC810 \uBC14\uAFB8\uAE30","KeyC"],["ll","\uC67C\uCABD \uBCF4\uAE30","KeyZ"],["lr","\uC624\uB978\uCABD \uBCF4\uAE30","KeyX"],["disp","\uACC4\uAE30\uD310 \uC815\uBCF4","KeyI"],["topv","\uC704\uC5D0\uC11C \uBCF4\uAE30 (\uC2DC\uD5D8\xB7\uC8FC\uCC28)","KeyY"],["road","\uB3C4\uB85C\uB85C \uB3CC\uC544\uAC00\uAE30","KeyR"],["mirror","\uAC70\uC6B8 \uACE0\uB974\uAE30","KeyG"]]],["\uAC70\uC6B8\uC744 \uACE0\uB978 \uB3D9\uC548",[["mi","\uAC70\uC6B8 \uC704\uB85C","KeyI"],["mk","\uAC70\uC6B8 \uC544\uB798\uB85C","KeyK"],["mj","\uAC70\uC6B8 \uC67C\uCABD","KeyJ"],["ml","\uAC70\uC6B8 \uC624\uB978\uCABD","KeyL"]]]],Lu=Rp.flatMap(([,s])=>s),Nu=new Set(["mi","mk","mj","ml"]),E1={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Space:"Space",ShiftLeft:"Shift",ShiftRight:"\uC624\uB978\uCABD Shift",ControlLeft:"Ctrl",ControlRight:"\uC624\uB978\uCABD Ctrl",BracketLeft:"[",BracketRight:"]",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backslash:"\\",Minus:"-",Equal:"=",Backquote:"`",Enter:"Enter",Tab:"Tab",CapsLock:"Caps",Backspace:"Backspace"},bc=s=>s?E1[s]||s.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"\uC22B\uC790\uD310 "):"\uC5C6\uC74C",T1=new Set(["Escape","MetaLeft","MetaRight","OSLeft","OSRight","AltLeft","AltRight","ContextMenu","F5","F11","F12"]),Sc=class{constructor(t,e,n){this.S=t,this.save=e,this.box=n,this.down=new Set,this.wait=null,this.bad="",(!t.keys||typeof t.keys!="object")&&(t.keys={}),this.index(),this.draw()}of(t){let e=Lu.find(n=>n[0]===t);return this.S.keys[t]||[e[2]||null,e[3]||null]}index(){this.map=new Map,this.mmap=new Map;for(let[t]of Lu)for(let e of this.of(t))e&&(Nu.has(t)?this.mmap:this.map).set(e,t);this.ctrl=[...this.map.keys()].some(t=>t.startsWith("Control"))}act(t,e){return e&&this.mmap.get(t)||this.map.get(t)}has(t,e){for(let n of this.down)if(this.act(n,e)===t)return!0;return!1}name(t){let[e,n]=this.of(t);return bc(e||n)}set(t,e,n){if(this.bad="",T1.has(n)){this.bad="\uC774 \uD0A4\uB294 \uBE0C\uB77C\uC6B0\uC800\uB098 \uBA54\uB274\uAC00 \uC4F0\uACE0 \uC788\uC5B4\uC11C \uACE0\uB97C \uC218 \uC5C6\uC5B4\uC694.";return}if(n)for(let[r,a]of Lu){if(Nu.has(r)!==Nu.has(t))continue;let o=[...this.of(r)],l=!1;o.forEach((c,f)=>{c===n&&!(r===t&&f===e)&&(o[f]=null,l=!0,r!==t&&(this.bad=`\u2018${a}\u2019\uC5D0 \uC788\uB358 ${bc(n)} \uD0A4\uB97C \uC62E\uACBC\uC5B4\uC694.`))}),l&&(this.S.keys[r]=o)}let i=[...this.of(t)];i[e]=n,this.S.keys[t]=i,n?.startsWith("Control")&&(this.bad+=" Ctrl\uC744 \uB204\uB978 \uCC44 W\uB97C \uB204\uB974\uBA74 \uBE0C\uB77C\uC6B0\uC800\uAC00 \uD0ED\uC744 \uB2EB\uC73C\uB824\uACE0 \uD574\uC694. \uAC00\uC18D\uC740 \u2191 \uD0A4\uB85C \uD558\uB294 \uAC8C \uC548\uC804\uD574\uC694."),this.index(),this.save()}listen(t){if(!this.wait)return!1;if(t.preventDefault(),t.repeat)return!0;let[e,n]=this.wait;return this.wait=null,t.code!=="Escape"&&this.set(e,n,t.code==="Backspace"||t.code==="Delete"?null:t.code),this.draw([e,n]),!0}stop(){this.wait&&(this.wait=null,this.draw())}draw(t){let e=this.box,n=(a,o,l)=>{let c=document.createElement(a);return o&&(c.className=o),l!==void 0&&(c.textContent=l),c};e.replaceChildren(),e.append(n("p","kh","\uCE78\uC744 \uB204\uB974\uACE0 \uC4F0\uACE0 \uC2F6\uC740 \uD0A4\uB97C \uB204\uB974\uC138\uC694. Backspace\uB294 \uBE44\uC6B0\uAE30, Esc\uB294 \uCDE8\uC18C\uC608\uC694."));let i=n("p","km",this.bad);i.setAttribute("role","status"),i.hidden=!this.bad;for(let[a,o]of Rp){let l=n("div","kt");l.append(n("b","",a),n("i","","\uAE30\uBCF8"),n("i","","\uBCF4\uC870"));for(let[c,f]of o)l.append(n("span","",f)),this.of(c).slice(0,2).forEach((h,d)=>{let u=this.wait&&this.wait[0]===c&&this.wait[1]===d,p=n("button",u?"w":h?"":"no",u?"\uD0A4 \uB204\uB974\uAE30":h?bc(h):"\uC5C6\uC74C");p.setAttribute("aria-label",`${f} ${d?"\uBCF4\uC870":"\uAE30\uBCF8"} \uD0A4: ${bc(h)}`),p.onclick=()=>{this.bad="",this.wait=[c,d],this.draw([c,d])},t&&t[0]===c&&t[1]===d&&(this.fb=p),l.append(p)});e.append(l)}let r=n("button","kr","\uCC98\uC74C \uD0A4 \uBC30\uCE58\uB85C \uB418\uB3CC\uB9AC\uAE30");if(r.onclick=()=>{this.S.keys={},this.wait=null,this.bad="\uCC98\uC74C \uD0A4 \uBC30\uCE58\uB85C \uB418\uB3CC\uB838\uC5B4\uC694.",this.index(),this.save(),this.draw()},e.append(r),this.fb){this.fb.focus({preventScroll:!0});let a=this.fb;if(this.fb=null,this.bad){i.style.gridColumn="1/-1";let o=a;for(;o.previousElementSibling&&o.tagName!=="SPAN";)o=o.previousElementSibling;o.before(i)}}else e.children[0].after(i)}};var _e=s=>document.querySelector(s),br=s=>[...document.querySelectorAll(s)],A1=129.1415,Dp=35.1535,R1=111320*Math.cos(Dp*Math.PI/180)*1.0012,C1=110950,Up=[{n:"\uAD11\uC548\uB9AC \uD574\uBCC0",d:"\uAD11\uC548\uB300\uAD50\uB97C \uBCF4\uBA70 \uD574\uBCC0\uB85C \uB2EC\uB9AC\uAE30",at:[129.1176,35.1518],road:"\uAD11\uC548\uD574\uBCC0\uB85C",h:30},{n:"\uAD11\uC548\uB300\uAD50",d:"\uBC14\uB2E4 \uC704 \uBCF5\uCE35 \uB2E4\uB9AC, \uD574\uC6B4\uB300 \uBC29\uD5A5",at:[129.1215,35.1405],road:"\uAD11\uC548\uB300\uB85C",h:40},{n:"\uD574\uC6B4\uB300 \uD574\uC218\uC695\uC7A5",d:"\uBC31\uC0AC\uC7A5 \uC606 \uD574\uC6B4\uB300\uD574\uBCC0\uB85C",at:[129.159,35.16],road:"\uD574\uC6B4\uB300\uD574\uBCC0\uB85C",h:80},{n:"\uB9C8\uB9B0\uC2DC\uD2F0",d:"\uCD08\uACE0\uCE35 \uBE4C\uB529 \uC0AC\uC774 \uBC14\uB451\uD310 \uAE38",at:[129.1435,35.158],road:"",h:120},{n:"\uC13C\uD140\uC2DC\uD2F0",d:"\uBCA1\uC2A4\uCF54\uC640 \uC601\uD654\uC758\uC804\uB2F9 \uC55E \uD070\uAE38",at:[129.13,35.17],road:"\uC13C\uD140\uB0A8\uB300\uB85C",h:60}],Fp=["#e8ebee","#23262b","#ff7a1a","#2456a6","#b3202a","#8fa39a"],P1=[["time","\uC2DC\uAC04",[["day","\uB0AE"],["dusk","\uB178\uC744"],["night","\uBC24"]]],["traffic","\uB2E4\uB978 \uCC28",[[0,"\uC5C6\uC74C"],[30,"\uC801\uAC8C"],[56,"\uBCF4\uD1B5"],[90,"\uB9CE\uC774"]]],["view","\uC2DC\uC810",[["cockpit","\uC6B4\uC804\uC11D"],["chase","\uB4A4\uC5D0\uC11C"],["hood","\uC55E"]]],["color","\uCC28 \uC0C9\uC0C1",Fp.map(s=>[s,s])],["rules","\uC704\uBC18 \uAC10\uC810",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["damage","\uCDA9\uB3CC \uD30C\uC190",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["touch","\uD130\uCE58 \uC870\uC791",[["auto","\uC790\uB3D9"],["on","\uCF1C\uAE30"],["off","\uB044\uAE30"]]],["pedal","\uD130\uCE58 \uD398\uB2EC",[["slide","\uC2AC\uB77C\uC774\uB4DC"],["button","\uBC84\uD2BC"]]],["quality","\uD654\uC9C8",[["auto","\uC790\uB3D9"],["low","\uB0AE\uC74C"],["mid","\uBCF4\uD1B5"],["high","\uB192\uC74C"]]],["mirror","\uAC70\uC6B8 \uD654\uC9C8",[[128,"\uB0AE\uC74C"],[256,"\uBCF4\uD1B5"],[384,"\uB192\uC74C"]]],["sound","\uC18C\uB9AC",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["turnlook","\uD68C\uC804\uD560 \uB54C \uC2DC\uC810",[[1,"\uB530\uB77C \uB3CC\uAE30"],[0,"\uACE0\uC815"]]],["fps","\uD504\uB808\uC784 \uD45C\uC2DC",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["voice","\uC548\uB0B4 \uC74C\uC131",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]]],Gt={time:"dusk",traffic:56,view:"cockpit",color:Fp[0],rules:1,damage:0,touch:"auto",pedal:"slide",quality:"auto",mirror:256,sound:1,turnlook:0,fps:0,spot:0,res:.95,tab:"free",exam:0,park:0,plevel:1,voice:1,keys:{}};try{let s=JSON.parse(localStorage.getItem("busan-drive")||"{}");for(let t in Gt)t in s&&(Gt[t]=s[t]);Gt.traffic={16:30,46:90}[Gt.traffic]??(Gt.traffic===30&&!s.v?56:Gt.traffic)}catch{}var Er=()=>{try{localStorage.setItem("busan-drive",JSON.stringify({...Gt,v:2}))}catch{}},ls=_e("#view"),vn;try{vn=new $l({canvas:ls,antialias:Gt.quality!=="low"&&!new URLSearchParams(location.search).has("noaa"),powerPreference:"high-performance",stencil:!0})}catch{throw _e("#err").textContent="\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C 3D \uD654\uBA74(WebGL)\uC744 \uCF24 \uC218 \uC5C6\uC5B4\uC694. \uD06C\uB86C \uC124\uC815\uC5D0\uC11C \uADF8\uB798\uD53D \uAC00\uC18D\uC744 \uCF1C \uC8FC\uC138\uC694.",new Error("no webgl")}vn.outputColorSpace=xs;vn.autoClear=!1;vn.info.autoReset=!1;var Bi=new Ai,De=new We(62,1,.4,9e3),La=new An;La.rotation.order="YXZ";De.rotation.order="YXZ";De.layers.enable(1);Bi.matrixWorldAutoUpdate=!0;var Op=_e("#gauge"),kn=new uc,le={thr:0,brk:0,steer:0,hand:!1},Ia,nn,Xe,ht,os,Qe,Sr,Bp,ke="load",En=0,as=1,Ec=0,Ac=!1,Z={lights:!1,sig:0,blinkL:!1,blinkR:!1,horn:!1,look:0,lookT:0,pitch:0,mir:-1,score:100,spdT:0,spdCd:0,hitCd:0,blinkOn:!1,turned:0},tn=new Sc(Gt,()=>Er(),_e("#keys"));Up.forEach((s,t)=>{let e=document.createElement("li"),n=document.createElement("button");n.innerHTML=`${s.n}<small>${s.d}</small>`,n.onclick=()=>{Gt.spot=t,Er(),Na()},e.append(n),_e("#spots").append(e)});for(let[s,t,e]of P1){let n=document.createElement("div");n.className="opt",n.innerHTML=`<span>${t}</span><div class="seg" role="group" aria-label="${t}"></div>`,e.forEach(([i,r],a)=>{let o=document.createElement("button");s==="color"?(o.className="sw",o.style.background=i,o.setAttribute("aria-label","\uC0C9\uC0C1 "+["\uD770\uC0C9","\uAC80\uC815","\uC8FC\uD669","\uD30C\uB791","\uBE68\uAC15","\uC5F0\uB179\uC0C9"][a])):o.textContent=r,o.dataset.v=i,o.onclick=()=>{Gt[s]=i,Er(),Na(),Rc(s)},n.lastChild.append(o)}),n.dataset.k=s,_e("#opts").append(n)}function Na(){br("#spots button").forEach((s,t)=>s.setAttribute("aria-pressed",t===Gt.spot)),ve?.sync(),br(".opt").forEach(s=>s.querySelectorAll("button").forEach(t=>t.setAttribute("aria-pressed",t.dataset.v===String(Gt[s.dataset.k]))))}var ve=null;Na();_e("#menu").classList.add("in");function Rc(s){if(!Xe)return;let t=!s;(t||s==="time")&&(up(Gt.time),(ke==="drive"||t)&&(Z.lights=Gt.time!=="day")),(t||s==="traffic")&&Sr.setCount(ve?.on?0:Gt.traffic),(t||s==="color")&&(os.setColor(Gt.color),Qe.setColor(Gt.color)),(t||s==="mirror"||s==="quality")&&Qe.setRes(Gt.quality==="low"?Math.min(Gt.mirror,192):Gt.mirror),(t||s==="quality")&&(as=Gt.quality==="auto"?Gt.res:1,xe.uFogD.value={low:1100,mid:1700,high:2400,auto:1700}[Gt.quality],zu()),(s==="view"||t)&&_e("#hud").classList.toggle("cock",Gt.view==="cockpit"),(t||s==="touch")&&zp(Gt.touch==="on"||Gt.touch==="auto"&&Ac),_e("#score").hidden=!Gt.rules&&!ve?.on,_e("#fps").hidden=!Gt.fps}function zp(s){_e("#touch").hidden=!s||ke!=="drive",document.body.classList.toggle("touching",s)}function zu(){let s=innerWidth,t=innerHeight,e={low:.75,mid:1,high:Math.min(devicePixelRatio,1.5),auto:1}[Gt.quality];vn.setPixelRatio(e*as),vn.setSize(s,t,!1);let n=s/t,i=n>=1.7?62:Math.min(82,2*Math.atan(Math.tan(31*Math.PI/180)*1.7/n)*180/Math.PI);for(let r of[De,Qe?.cam])r&&(r.aspect=n,r.fov=i,r.updateProjectionMatrix())}addEventListener("resize",zu);var Cp=0;function Bn(s,t){if(!s)return;let e=_e("#toast");e.textContent=s,e.className="on"+(t?" bad":""),clearTimeout(Cp),Cp=setTimeout(()=>e.className="",2600)}function Ou(s,t,e,n,i){let r=null,a=1e9,o={};for(let h of nn.edges)if(!(e?h.name!==e:h.cls>2)&&!(h.len<25||i!==void 0&&Math.abs(h.hi-i)>6))for(let d=12;d<h.len-8;d+=8){nn.at(h,d,o);let u=Math.hypot(o.x-s,o.z-t);for(let p of h.dir?[1]:[1,-1]){let g=Math.atan2(o.dx*p,-o.dz*p),m=n===void 0?0:(1-Math.cos(g-n))*80;u+m<a&&(a=u+m,r={e:h,s:d,dir:p,th:g})}}if(!r)return!1;nn.at(r.e,r.s,o);let l=nn.laneOff(r.e,r.e.lanes-1),c=o.dx*r.dir,f=o.dz*r.dir;return ht.reset(o.x-f*l,o.y,o.z+c*l,r.th),!0}function kp(){let s=Up[Gt.spot],t=(s.at[0]-A1)*R1,e=-(s.at[1]-Dp)*C1;Ou(t,e,s.road,s.h*Math.PI/180)||Ou(t,e,"",s.h*Math.PI/180)}function I1(){if(ve.on)return ve.back();let s=ht.y,t=null,e=1e9,n={};for(let l of nn.edges)if(!(l.cls>5))for(let c=4;c<l.len;c+=10){nn.at(l,c,n);let f=Math.hypot(n.x-ht.x,n.z-ht.z)+Math.abs(n.y-s)*6+l.cls;f<e&&(e=f,t={e:l,s:c,dir:l.dir||(n.dx*Math.sin(ht.th)-n.dz*Math.cos(ht.th)>=0?1:-1)})}let i=t.e;nn.at(i,t.s,n);let r=n.dx*t.dir,a=n.dz*t.dir,o=nn.laneOff(i,i.lanes-1);ht.reset(n.x-a*o,n.y,n.z+r*o,Math.atan2(r,-a)),Bn("\uAC00\uAE4C\uC6B4 \uB3C4\uB85C\uB85C \uC62E\uACBC\uC5B4\uC694")}function Cc(s){kn.init(),s&&(ve.leave(),Object.assign(Z,{pb:!1,hh:!1,haz:!1,wip:!1,hb:!1,cruise:0,ci:0,tt:0,gq:null})),s&&Gt.tab!=="free"?(Z.guide=3,ve.enter()):s&&(kp(),ht.engine=!1,ht.rpm=0,ht.gear="P",ht.cond=100,ht.odo=0,Z.score=100,Z.sig=0,Sr.cars.forEach(t=>t.dead=!0),En=0,Z.guide=0),tn.stop(),ke="drive",_e("#menu").hidden=!0,_e("#hud").hidden=!1,Rc(),ls.focus(),Ec=0}function Pc(){ke="menu",tn.down.clear(),Z.horn=!1,wr.thr=wr.brk=0,xn.id=zn=null,_e("#menu").hidden=!1,_e("#hud").hidden=!0,_e("#touch").hidden=!0,_e("#resume").hidden=ve.on&&!!ve.x.over,ve.sync()}_e("#start").onclick=()=>Cc(!0);_e("#resume").onclick=()=>Cc(!1);var zi={engine(){let s=ht.start(le.brk);Bn(s||"\uC2DC\uB3D9\uC744 \uAC78\uC5C8\uC5B4\uC694"),kn.tick(90,.25,.3)},gear(s){let t=ht.setGear(s,le.brk);Z.gq=t?{g:s,t:3}:null,Bn(t&&(/멈춘/.test(t)?`\uCC28\uAC00 \uBA48\uCD94\uBA74 ${s}\uB85C \uBC14\uB00C\uC5B4\uC694`:`\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uC73C\uBA74 ${s}${s==="N"?"\uC73C\uB85C":"\uB85C"} \uBC14\uB00C\uC5B4\uC694`)),t||kn.tick(220,.12,.05)},left(){Z.sig=Z.sig===-1?0:-1,Z.turned=0},right(){Z.sig=Z.sig===1?0:1,Z.turned=0},light(){Z.lights=!Z.lights},haz(){Z.haz=!Z.haz},wiper(){Z.wip=!Z.wip},high(){Z.hb=!Z.hb,Z.hb&&!Z.lights&&Bn("\uC804\uC870\uB4F1\uC744 \uCF1C\uC57C \uC0C1\uD5A5\uB4F1\uC774 \uCF1C\uC838\uC694")},belt(){ve.on&&ve.x.setBelt()},topv(){ve.on&&(ve.top=!ve.top)},disp(){Z.disp=((Z.disp||0)+1)%3},pbrake(){Z.pb=!Z.pb,kn.tick(Z.pb?140:190,.3,.07)},cruise(){Z.cruise?(Z.cruise=0,Z.ci=0,Bn("\uD06C\uB8E8\uC988\uB97C \uAED0\uC5B4\uC694")):ht.gear==="D"&&ht.v*3.6>=30?(Z.cruise=Math.round(ht.v*3.6),Z.ci=le.thr,Bn(`\uD06C\uB8E8\uC988 ${Z.cruise} km/h`)):Bn("\uC2DC\uC18D 30 km\uBD80\uD130 \uD06C\uB8E8\uC988\uB97C \uC4F8 \uC218 \uC788\uC5B4\uC694")},cam(){let s=["cockpit","chase","hood"];Gt.view=s[(s.indexOf(Gt.view)+1)%3],Er(),Na(),Rc("view")},menu:Pc,mirror(){Z.mir=Z.mir>=2?-1:Z.mir+1,Qe.mirrors.forEach((s,t)=>s.frame.visible=t===Z.mir),Bn(Z.mir<0?"\uAC70\uC6B8 \uC870\uC808 \uB05D":Qe.mirrors[Z.mir].n+" \uAC70\uC6B8: "+["mi","mj","mk","ml"].map(s=>tn.name(s)).join(" ")+"\uB85C \uAC01\uB3C4 \uC870\uC808")}},L1={...Object.fromEntries("PRND".split("").map(s=>["g"+s,()=>zi.gear(s)])),gup:()=>Pp(1),gdn:()=>Pp(-1),road:()=>I1(),hand(){Z.pb||Math.abs(ht.v)<.3?zi.pbrake():Z.hh=!0}};function Pp(s){let t="PRND"["PRND".indexOf(Z.gq?Z.gq.g:ht.gear)+s];t&&zi.gear(t)}addEventListener("keydown",s=>{if(tn.listen(s)||s.metaKey||s.altKey||s.ctrlKey&&!tn.ctrl)return;if(s.code==="Escape"){ke==="drive"?Pc():ke==="menu"&&!_e("#resume").hidden&&Cc(!1);return}if(ke!=="drive"||ve.frozen)return;let t=tn.act(s.code,Z.mir>=0);t&&(tn.down.add(s.code),s.preventDefault(),!s.repeat&&(L1[t]||zi[t])?.())});addEventListener("keyup",s=>{tn.down.delete(s.code)});addEventListener("beforeunload",s=>{tn.ctrl&&ke==="drive"&&s.preventDefault()});addEventListener("blur",()=>{tn.down.clear()});document.addEventListener("visibilitychange",()=>{document.hidden&&ke==="drive"&&Pc(),document.hidden?kn.a?.suspend():kn.a?.resume()});addEventListener("pointerdown",s=>{s.pointerType==="touch"&&!Ac&&(Ac=!0,Gt.touch==="auto"&&ke==="drive"&&zp(!0))},!0);document.addEventListener("contextmenu",s=>{s.target.closest("#touch,#view")&&s.preventDefault()});for(let s of br("#touch button,#tools button")){let t=s.dataset,e=()=>{t.g?zi.gear(t.g):zi[t.a](),ls.focus()};if(t.a==="horn"){let n=new Set;s.onpointerdown=i=>{n.add(i.pointerId),Z.horn=!0};for(let i of["pointerup","pointercancel","pointerleave"])s.addEventListener(i,r=>{n.delete(r.pointerId),n.size||(Z.horn=!1)});continue}s.addEventListener(t.a==="menu"?"pointerup":"pointerdown",n=>{n.button>0||(n.preventDefault(),s.classList.add("hit"),setTimeout(()=>s.classList.remove("hit"),140),e())}),s.onclick=n=>{n.detail===0&&n.pointerType!=="touch"&&e()}}var zn=null;ls.addEventListener("pointerdown",s=>{zn||(zn=[s.clientX,s.clientY,Z.look,Z.pitch,s.pointerId],ls.setPointerCapture(s.pointerId))});ls.addEventListener("pointermove",s=>{zn&&s.pointerId===zn[4]&&(Z.look=Math.max(-2.6,Math.min(2.6,zn[2]-(s.clientX-zn[0])*.005)),Z.pitch=Math.max(-.6,Math.min(.5,zn[3]+(s.clientY-zn[1])*.003)))});var Hp=s=>{zn&&s.pointerId===zn[4]&&(zn=null)};ls.addEventListener("pointerup",Hp);ls.addEventListener("pointercancel",Hp);var xn={id:null,a:0,ang:0};{let s=_e("#wheel"),t=e=>{let n=s.getBoundingClientRect();return Math.atan2(e.clientY-n.top-n.height/2,e.clientX-n.left-n.width/2)};s.onpointerdown=e=>{xn.id===null&&(xn.id=e.pointerId,xn.a=t(e),s.setPointerCapture(e.pointerId))},s.onpointermove=e=>{if(e.pointerId!==xn.id)return;let n=t(e),i=n-xn.a;i=Math.atan2(Math.sin(i),Math.cos(i)),xn.a=n,xn.ang=Math.max(-Ps,Math.min(Ps,xn.ang+i*180/Math.PI))},s.onpointerup=s.onpointercancel=s.onlostpointercapture=e=>{e.pointerId===xn.id&&(xn.id=null)}}var wr={thr:0,brk:0};for(let s of br(".ped")){let t=s.dataset.p,e=i=>{let r=s.getBoundingClientRect();wr[t]=Gt.pedal==="button"?1:Math.max(0,Math.min(1,(r.bottom-i.clientY)/r.height*1.15-.05))},n=null;s.onpointerdown=i=>{n===null&&(n=i.pointerId,s.setPointerCapture(n),e(i))},s.onpointermove=i=>{i.pointerId===n&&e(i)},s.onpointerup=s.onpointercancel=s.onlostpointercapture=i=>{i.pointerId===n&&(n=null,wr[t]=0)}}function N1(s){if(!Z.cruise)return;if(le.brk>.05||le.hand||ht.gear!=="D"||!ht.engine||ht.v<5){Z.cruise=0,Z.ci=0,Bn("\uD06C\uB8E8\uC988\uB97C \uAED0\uC5B4\uC694");return}let t=Z.cruise/3.6-ht.v;Z.ci=Math.max(0,Math.min(.7,(Z.ci||0)+t*s*.12)),t<-1.2&&(le.brk=Math.min(.25,(-t-1.2)*.08)),le.thr=Math.max(le.thr,Math.max(0,Math.min(.85,Z.ci+t*.28)))}function D1(s){let t=o=>tn.has(o,Z.mir>=0),e=(o,l,c)=>o+Math.max(-c,Math.min(c,l-o)),n=Math.abs(ht.v),i=t("up")?1:0,r=t("dn")?1:0;if(le.kt=e(le.kt||0,i,s*(i?le.kt<.4?2.4:.42:5)),le.kb=e(le.kb||0,r,s*(r?le.kb<.3?3:.75:6)),le.thr=Math.max(le.kt,wr.thr),le.brk=Math.max(le.kb,wr.brk),t("hand")||(Z.hh=!1),le.hand=Z.pb||!!Z.hh,le.eb=t("eb"),N1(s),Z.gq){let o=Z.gq;(o.t-=s)<0?Z.gq=null:ht.setGear(o.g,le.brk)||(Z.gq=null,kn.tick(220,.12,.05))}Z.pb&&le.thr>.25&&n<1&&ht.gear!=="P"&&En-(Z.pbT??-9)>4&&(Z.pbT=En,Bn("\uC8FC\uCC28 \uBE0C\uB808\uC774\uD06C\uAC00 \uAC78\uB824 \uC788\uC5B4\uC694"));let a=(t("rt")?1:0)-(t("lt")?1:0);if(xn.id!==null)le.steer=xn.ang/Ps;else{let o=1/(1+Math.pow(n/10,1.7)),l=Math.min(1,(Math.atan(2.7*5/Math.max(1,n*n))+Math.min(.02,n*.001))/.6),c=(Math.max(.045,o)+l)/2,f=a*c,h=a===0||a*le.steer<0,d=h?Math.max(1.1,Math.abs(le.steer)*3)*(n<.5&&!a?.25:1):.35+o*.95,u=h?a?.95:Math.min(.85,n*.11):.22+l*.55,p=(d+u)/2,g=f-le.steer,m=Math.max(-p,Math.min(p,g*10));le.sv=e(le.sv||0,m,s*(p*14+1.2)),le.steer=Math.max(-1,Math.min(1,le.steer+le.sv*s)),xn.ang=le.steer*Ps}if(Z.horn=t("horn")||Z.horn&&Ac,Z.lookT=t("ll")?1.05:t("lr")?-1.05:0,Z.mir>=0){let o=Qe.mirrors[Z.mir];o.dy=Math.max(-.5,Math.min(.5,o.dy+((t("mj")?1:0)-(t("ml")?1:0))*s*.25)),o.dp=Math.max(-.3,Math.min(.3,o.dp+((t("mi")?1:0)-(t("mk")?1:0))*s*.2))}}function Tc(s,t){Gt.rules&&(Z.score=Math.max(0,Z.score-s),Bn(`${t}  -${s}\uC810`,!0),kn.tick(160,.3,.35))}var wc=null;function U1(s){let t=Math.sin(ht.th),e=-Math.cos(ht.th),n=nn.nearest(ht.x,ht.z,ht.y,1.5,t,e);if(Z.road=n,!n)return;let i=n.e,r=Math.abs(ht.v)*3.6;Z.spdCd-=s,r>i.spd+10?(Z.spdT+=s,Z.spdT>2.5&&Z.spdCd<=0&&(Tc(5,`\uACFC\uC18D: \uC81C\uD55C\uC18D\uB3C4 ${i.spd}`),Z.spdCd=12)):Z.spdT=0;let a=n.dx*t+n.dz*e,o=a>=0?1:-1,l=null;for(let c of i.sig)if(c.dir===o&&Math.abs(a)>.7){let f=(o>0?i.len-n.s:n.s)-c.off-2.2;l={a:c,rem:f}}if(Math.abs(ht.v)<.8&&(Z.halt=En),Z.next=l&&l.rem>-2&&l.rem<150?l:null,l&&wc&&wc.a===l.a&&wc.rem>0&&l.rem<=0&&ht.v>.5){let c=Cs(l.a,En,{});Z.cross={a:l.a,s:c.s,l:c.l,r:c.r,th:ht.th,d:ht.odo,halt:En-(Z.halt??-9)<6}}if(wc=l,Z.cross){let c=Z.cross,f=ht.th-c.th;f=Math.atan2(Math.sin(f),Math.cos(f));let h=ht.odo-c.d,d="";f>.6?(c.a.rs?c.r||(d="\uC6B0\uD68C\uC804 \uC2E0\uD638 \uC704\uBC18"):!c.s&&c.l!==2&&!c.halt&&(d="\uBE68\uAC04\uBD88 \uC6B0\uD68C\uC804\uC740 \uBA48\uCDC4\uB2E4\uAC00 \uAC00\uC57C \uD574\uC694"),Z.cross=null):f<-.6?(c.l||c.a.perm&&c.s||(d=c.s?"\uC88C\uD68C\uC804 \uC2E0\uD638\uAC00 \uC544\uB2C8\uC5D0\uC694":"\uC2E0\uD638 \uC704\uBC18"),Z.cross=null):h>24&&(!c.s&&c.a.mv&2&&(d="\uC2E0\uD638 \uC704\uBC18"),Z.cross=null),d&&Tc(10,d)}i.dir&&Math.abs(ht.v)>4&&a*Math.sign(ht.v)<-.7&&Math.abs(n.lat)<i.w/2?(Z.wrong=(Z.wrong||0)+s,Z.wrong>2.5&&(Z.wrong=-8,Tc(10,"\uC5ED\uC8FC\uD589\uC774\uC5D0\uC694"))):Z.wrong>0&&(Z.wrong=0)}function F1(){let s=!_e("#touch").hidden,t=_e("#guide"),e="";if(Z.guide>=3){t.textContent="";return}ht.engine?ht.gear!=="D"&&ht.gear!=="R"?e=s?"\uBE0C\uB808\uC774\uD06C\uB97C \uB204\uB978 \uCC44 D\uB97C \uB204\uB974\uC138\uC694":`${tn.name("dn")} \uBE0C\uB808\uC774\uD06C\uB97C \uB204\uB978 \uCC44 ${tn.name("gD")} \uD0A4\uB97C \uB20C\uB7EC D\uB85C \uBC14\uAFB8\uC138\uC694`:ht.odo<6?e=s?"\uC561\uC140\uC744 \uBC00\uC5B4 \uC62C\uB9AC\uBA74 \uCD9C\uBC1C\uD574\uC694":`${tn.name("up")} \uD0A4\uB85C \uCD9C\uBC1C\uD558\uC138\uC694`:Z.guide=3:e=s?"\uC2DC\uB3D9 \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694":`${tn.name("engine")} \uD0A4\uB85C \uC2DC\uB3D9\uC744 \uAC70\uC138\uC694`,t.textContent!==e&&(t.textContent=e)}var Du=new B,O1=new B,Mr={x:0,y:0,z:0,th:0,on:!1};function B1(s){zn||(Z.lk=(Z.lk??0)+(Z.lookT-(Z.lk??0))*Math.min(1,s*9),Math.abs(ht.v)>3&&(Z.look*=1-Math.min(1,s*1.5),Z.pitch*=1-Math.min(1,s*1.5)));let t=Gt.turnlook&&Gt.view==="cockpit"&&ht.u>.5?-Math.sign(ht.steer)*Math.min(.42,Math.max(0,Math.abs(ht.steer)-.12)*.75):0;Z.auto=(Z.auto||0)+(t-(Z.auto||0))*Math.min(1,s*2.2);let e=Math.max(-5,Math.min(5,ht.lat)),n=Math.max(-7,Math.min(4,ht.ax)),i=Math.min(1,s*5);Z.hx=(Z.hx||0)+(-e*.007-(Z.hx||0))*i,Z.hz=(Z.hz||0)+(n*.009-(Z.hz||0))*i;let r=Z.look+(Z.lk||0)+Z.auto;if(Gt.view==="chase"){let a=ht.th-Mr.th;a=Math.atan2(Math.sin(a),Math.cos(a)),Mr.th+=Mr.on?a*Math.min(1,s*3.2):a,Mr.on=!0;let o=Mr.th-r*1.2,l=6.4+Math.abs(ht.v)*.035,c=2.5-Z.pitch*5;De.position.set(ht.x-Math.sin(o)*l,Math.max(ht.y+c,.5),ht.z+Math.cos(o)*l),De.lookAt(ht.x+Math.sin(o)*2,ht.y+1.15,ht.z-Math.cos(o)*2),De.updateMatrixWorld();return}Mr.on=!1,La.position.set(ht.x,ht.y,ht.z),La.rotation.set(ht.pitch,-ht.th,-ht.roll),La.updateMatrixWorld(),Gt.view==="hood"?Du.set(0,1.08,-1.2):Du.set(-.37-Math.sin(r)*.05+Z.hx,1.235,.06+Z.hz),Qe.cam.position.copy(Du),Qe.cam.rotation.set(Z.pitch-.07,r,0,"YXZ"),Qe.cam.updateMatrixWorld(),De.matrixWorld.multiplyMatrices(La.matrixWorld,Qe.cam.matrixWorld),De.matrixWorld.decompose(De.position,De.quaternion,O1)}var he={n:0,t:0,fps:60,slow:0,good:0};var Uu=0,Ip=0;function Gp(s){requestAnimationFrame(Gp);let t=Ec?(s-Ec)/1e3:.016;Ec=s;let e=Math.min(t,.06);if(vn.info.reset(),xe.uTime.value+=e,ke==="drive"&&ve.frozen)En+=e;else if(ke==="drive"){En+=e,D1(e);let n=Math.max(1,Math.ceil(e/.0125)),i=0;for(let o=0;o<n;o++)ht.step(e/n,le,Gt.damage),i=Math.max(i,ht.hit);ve.on||Sr.update(e,En,ht,os);let r=ve.on?ve.course.collide(ht):Sr.collide(ht,Xe.solid(ht.x,ht.z));if(r){ht.x+=r.nx*r.pen,ht.z+=r.nz*r.pen,nn.surface(ht.x,ht.z,ht.y).ok||(ht.x-=r.nx*r.pen,ht.z-=r.nz*r.pen);let l=ht.knock(r.nx,r.nz,r.ov,r.arm);l>.3&&(i=Math.max(i,l),ve.on?ve.x.hit(l):r.c.v=Math.max(0,r.c.v-l*.5),ve.on||(r.c.a=0),Gt.damage&&l>2.5&&(ht.cond=Math.max(0,ht.cond-l*1.6),ht.cond||(ht.engine=!1)))}Z.hitCd-=e,i>2.5&&Z.hitCd<=0&&(Z.hitCd=1.5,kn.tick(60,.6,.25),ve.on?ve.x.hit(i):Gt.rules&&Tc(5,"\uCDA9\uB3CC")),Gt.damage&&ht.cond<=0&&!Z.dead&&(Z.dead=!0,Bn("\uCC28\uAC00 \uACE0\uC7A5 \uB0AC\uC5B4\uC694. \uBA54\uB274\uC5D0\uC11C \uC0C8\uB85C \uCD9C\uBC1C\uD558\uC138\uC694",!0)),ht.cond>0&&(Z.dead=!1),Z.high=Z.lights&&!!Z.hb||tn.has("flash",Z.mir>=0),(ht.v>.3||ht.v<-.3)&&(Z.tt=(Z.tt||0)+e),ve.wipe(e),ve.on?ve.update(e):U1(e);let a=En*1.45%1<.5;(Z.sig||Z.haz)&&a!==Z.blinkOn&&kn.blink(a),Z.blinkOn=a,Z.blinkL=(Z.sig<0||!!Z.haz)&&a,Z.blinkR=(Z.sig>0||!!Z.haz)&&a,Z.sig!==Z.sg0&&(Z.sg0=Z.sig,Z.sth=ht.th),Z.sig&&((le.steer*Z.sig>.29||(ht.th-Z.sth)*Z.sig>.96)&&(Z.turned=1),Z.turned&&Math.abs(le.steer)<.03&&(Z.sig=0,Z.turned=0)),B1(e),Qe.wheel.rotation.z=-le.steer*Ps*Math.PI/180,kn.up(ht,!Gt.sound,Z.horn),xe.uCar.value.set(ht.x,ht.z,Math.sin(ht.th),-Math.cos(ht.th)),xe.uCarY.value=ht.y,xe.uBeam.value=Z.high?1.9:Z.lights?1:0}else if(Xe){En+=e,Ip+=e;let n=Xe.bridge,i=Ip*.035-.35;De.position.set(n.c.x-n.rt.x*-1*620*Math.cos(i)+n.ax.x*620*Math.sin(i),46,n.c.z+n.rt.z*620*Math.cos(i)+n.ax.z*620*Math.sin(i)),De.lookAt(n.c.x,58,n.c.z),De.rotateY(.3),De.updateMatrixWorld(),xe.uBeam.value=0,kn.up({rpm:0,thr:0,v:0},!0,!1)}if(Xe&&ke==="drive"&&ve.on)ve.render();else if(Xe){Xe.shadowOn=Gt.quality!=="low",Xe.cull(De.position.x,De.position.z,Gt.quality==="auto"&&he.far||1),Xe.updateSignals(En),Xe.updateProps(ke==="drive"?ht.x:De.position.x,ke==="drive"?ht.z:De.position.z,330);let n=ke==="drive"?ht.x:De.position.x,i=ke==="drive"?ht.z:De.position.z;Xe.updateStreet(n,i),Xe.updatePeople(e,n,i),Xe.pool.visible=xe.uNight.value>.2,Xe.sea.position.x=Math.round(De.position.x/100)*100,Xe.sea.position.z=Math.round(De.position.z/100)*100,os.group.visible=ke==="drive",ke==="drive"&&os.update(ht,Z);let r=ke==="drive"&&Gt.view==="cockpit",a=vn.getContext();r&&Qe.renderMirrors(vn,Bi,ht,Gt.quality==="low"||Gt.quality==="auto"&&he.half?(he.odd=!he.odd)?1:0:Gt.quality==="high"?2:1,os),os.group.visible=ke==="drive"&&Gt.view==="chase",vn.clear(),r&&(a.depthRange(0,.02),vn.render(Qe.scene,Qe.cam),a.depthRange(.02,1)),vn.render(Bi,De),r&&a.depthRange(0,1)}Uu+=e,ke==="drive"&&Uu>.05&&(Uu=0,Bu()),(t>.3||En<3)&&(he.n=he.t=0),he.n++,he.t+=t,he.t>1&&(he.fps=he.n/he.t,he.n=he.t=0,Gt.fps&&(_e("#fps").textContent=`${Math.round(he.fps)} fps \xB7 \uD574\uC0C1\uB3C4 ${Math.round(vn.getPixelRatio()*100)}% \xB7 \uADF8\uB9AC\uAE30 ${vn.info.render.calls}`),Gt.quality==="auto"&&Xe&&!document.hidden&&z1())}function z1(){let s=t=>{Gt.res=as=t,zu(),Er()};if(he.hold=Math.max(0,(he.hold||0)-1),he.fps<47){if(he.good=0,++he.slow<2)return;if(he.slow=0,!he.half){he.half=!0;return}if(he.was){let[t,e]=he.was;if(he.was=null,he.fps<e*1.06){s(t),he.far=.55,he.hold=30;return}}!he.hold&&as>.6&&(he.was=[as,he.fps],s(Math.max(.6,as-.1)))}else he.slow=0,he.was=null,he.fps>57&&++he.good>10&&(he.good=0,as<1?s(Math.min(1,as+.05)):he.far?he.far=0:he.half=!1)}var Lp="",Fu=0;function Bu(){if(Mp(Op,{rpm:ht.rpm,kmh:Math.abs(ht.v)*3.6,gear:ht.gear,g:ht.g,L:Z.blinkL,R:Z.blinkR,lights:Z.lights,high:Z.high,hand:le.hand||ht.gear==="P",odo:ht.odo,tt:Z.tt||0,disp:Z.disp||0,cruise:Z.cruise,on:ht.engine,dmg:Gt.damage,cond:ht.cond}),Gt.view==="cockpit"&&(Qe.gt.needsUpdate=!0,(Bu.n=(Bu.n||0)+1)%3===0&&(Qe.mt.needsUpdate=!0)),ve.on){ve.ui(),Np();return}Bp.draw(ht.x,ht.z,ht.th,ht.v);let s=Z.road?.e;if(s){let t=s.name||(s.link?"\uC5F0\uACB0\uB85C":"\uC774\uB984 \uC5C6\uB294 \uAE38");t!==Lp?++Fu>4&&(Lp=t,_e("#rname").textContent=t,Fu=0):Fu=0;let e=_e("#limit");e.textContent=s.spd,e.classList.toggle("over",Math.abs(ht.v)*3.6>s.spd+5)}Gt.rules&&(_e("#score").textContent=`\uC548\uC804 \uC810\uC218 ${Z.score}`),F1(),Np()}function Np(){if(!_e("#touch").hidden){_e("#wheelg").setAttribute("transform",`rotate(${le.steer*Ps})`);for(let s of br(".ped"))s.firstChild.style.height=le[s.dataset.p]*100+"%";for(let s of br("#tb [data-g]"))s.classList.toggle("on",s.dataset.g===ht.gear);for(let[s,t]of[["belt",ve.on&&ve.x.belt],["haz",Z.haz],["wiper",Z.wip],["high",Z.hb],["pbrake",Z.pb]])_e(`#tb3 [data-a=${s}]`).classList.toggle("on",!!t)}}(async()=>{try{Ia=await op("busan.bin?v=697f420b",s=>_e("#bar").style.width=s*90+"%"),nn=new jl(Ia),xe.uNz.value=_p(),xe.uSg.value=vu(),xe.uNm.value=_u(),Xe=fp(Ia,nn,Bi),yp(Ia,nn,Bi,Xe,Xe.clear),ht=new Ea(nn),os=new rc(Bi,Gt.color),Qe=new ac(Op,_e("#map")),Sr=new cc(nn,Bi),Bp=new hc(nn,Ia.meta.dom,_e("#map")),ve=new Mc({S:Gt,st:Z,inp:le,car:ht,cock:Qe,model:os,snd:kn,r:vn,cam:De,scene:Bi,roads:nn,act:zi,toast:Bn,menu:Pc,start:Cc,save:Er,syncMenu:Na,clear:()=>{tn.down.clear(),xn.ang=0,xn.id=null,le.steer=0},time:()=>En,key:s=>tn.name(s)}),document.fonts&&await Promise.race([Promise.all([document.fonts.load("78px DSEG","8"),document.fonts.load("30px DoHyeonS","\uBD80"),document.fonts.load("500 20px PlexKR","\uBD80")]),new Promise(s=>setTimeout(s,2500))]).catch(()=>{}),Xe.refont(),kp(),ke="menu",Rc(),_e("#bar").style.width=0,_e("#start").disabled=!1,ve.sync(),window.__g={X:ve,K:tn,get car(){return ht},S:Gt,st:Z,inp:le,roads:nn,traffic:Sr,r:vn,pf:he,place:Ou,get time(){return En},cam:De,cock:Qe,W:Xe,scene:Bi,act:zi,U:xe,sig:(s,t)=>Cs(s,t,{})}}catch(s){console.error(s),_e("#err").textContent="\uB9F5\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694. "+(s.message||"")}})();requestAnimationFrame(Gp);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
