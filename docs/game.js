var Jf=0,Ah=1,jf=2;var _a=1,Qf=2,_r=3,ns=0,ln=1,xe=2,Rs=0,yr=1,Mr=2,Rh=3,Ch=4,td=5;var Cs=100,ed=101,nd=102,id=103,sd=104,rd=200,ad=201,od=202,ld=203,Ph=204,Ih=205,cd=206,hd=207,ud=208,fd=209,dd=210,pd=211,md=212,gd=213,xd=214,Io=0,Lo=1,No=2,or=3,Do=4,Uo=5,Fo=6,Oo=7,Lh=0,vd=1,_d=2,_i=0,Nh=1,Dh=2,Uh=3,Fh=4,Oh=5,Bh=6,zh=7;var kh=300,Ui=301,is=302,ya=303,Ma=304,lr=1e3,pi=1001,Bo=1002,ke=1003,vl=1004;var Hh=1005;var Ke=1006,yd=1007;var Fi=1008;var kn=1009,Gh=1010,Vh=1011,br=1012,_l=1013,ri=1014,Hn=1015,ai=1016,yl=1017,Ml=1018,Ps=1020,Wh=35902,Xh=35899,qh=1021,Yh=1022,oi=1023,gi=1026,yi=1027,bl=1028,Sl=1029,ss=1030,wl=1031;var El=1033,ba=33776,Sa=33777,wa=33778,Ea=33779,Tl=35840,Al=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Ll=37496,Nl=37488,Dl=37489,Ta=37490,Ul=37491,Fl=37808,Ol=37809,Bl=37810,zl=37811,kl=37812,Hl=37813,Gl=37814,Vl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Zl=37820,$l=37821,Kl=36492,Jl=36494,jl=36495,Ql=36283,tc=36284,Aa=36285,ec=36286;var Xr=2300,zo=2301,Co=2302,gh=2303,xh=2400,vh=2401,_h=2402;var Md=3200;var Zh=0,bd=1,Oi="",Fn="srgb",bs="srgb-linear",qr="linear",Re="srgb";var Po=7680;var Ra=7682;var Ca=514;var Sd=519,wd=512,Ed=513,Td=514,$h=515,Ad=516,Rd=517,Kh=518,Jh=519,jh=35044;var Qh="300 es",Xn=2e3,Yr=2001;function pm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var mm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mm.Float16Array=Float16Array);function gm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Zr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Cd(){let s=Zr("canvas");return s.style.display="block",s}var ff={},cr=null;function $r(...s){let t="THREE."+s.shift();cr?cr("log",t,...s):console.log(t,...s)}function Pd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ie(...s){s=Pd(s);let t="THREE."+s.shift();if(cr)cr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function re(...s){s=Pd(s);let t="THREE."+s.shift();if(cr)cr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function mi(...s){let t=s.join(" ");t in ff||(ff[t]=!0,ie(...s))}function Id(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ld={[Io]:Io,[No]:Fo,[Do]:Do,[or]:Uo,[Lo]:Lo,[Fo]:No,[Oo]:Oo,[Uo]:or},xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vc=Math.PI/180,ko=180/Math.PI;function rs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[s&255]+dn[s>>8&255]+dn[s>>16&255]+dn[s>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ye(s,t,e){return Math.max(t,Math.min(e,s))}function xm(s,t){return(s%t+t)%t}function Wc(s,t,e){return(1-e)*s+e*t}function nc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function ic(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Dd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ru=class ru{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ru.prototype.isVector2=!0;var Ct=ru,mn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(h!==v||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);g=Math.sin(g*y)/T,o=Math.sin(o*y)/T,l=l*g+d*o,c=c*g+f*o,u=u*g+p*o,h=h*g+v*o}else{l=l*g+d*o,c=c*g+f*o,u=u*g+p*o,h=h*g+v*o;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-o*f,t[e+2]=c*p+u*f+o*d-l*h,t[e+3]=u*p-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},au=class au{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(df.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(df.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-r*i),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=i+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xc.copy(this).projectOnVector(t),this.sub(Xc)}reflect(t){return this.sub(Xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};au.prototype.isVector3=!0;var k=au,Xc=new k,df=new mn,ou=class ou{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],v=i[0],m=i[3],g=i[6],y=i[1],T=i[4],S=i[7],w=i[2],b=i[5],x=i[8];return r[0]=a*v+o*y+l*w,r[3]=a*m+o*T+l*b,r[6]=a*g+o*S+l*x,r[1]=c*v+u*y+h*w,r[4]=c*m+u*T+h*b,r[7]=c*g+u*S+h*x,r[2]=d*v+f*y+p*w,r[5]=d*m+f*T+p*b,r[8]=d*g+f*S+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,p=e*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=h*v,t[1]=(i*c-u*n)*v,t[2]=(o*n-i*a)*v,t[3]=d*v,t[4]=(u*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(t,e)),this}rotate(t){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-t)),this}translate(t,e){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ou.prototype.isMatrix3=!0;var oe=ou,qc=new oe,pf=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mf=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vm(){let s={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(i.r=Pi(i.r),i.g=Pi(i.g),i.b=Pi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(i.r=ar(i.r),i.g=ar(i.g),i.b=ar(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Oi?qr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[bs]:{primaries:t,whitePoint:n,transfer:qr,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),s}var _e=vm();function Pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ar(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var qs,Ho=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qs===void 0&&(qs=Zr("canvas")),qs.width=t.width,qs.height=t.height;let i=qs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_m=0,hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Yc(i[a].image)):r.push(Yc(i[a]))}else r=Yc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ho.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var ym=0,Zc=new k,Tn=class s extends xi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=pi,i=pi,r=Ke,a=Fi,o=oi,l=kn,c=s.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=rs(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lr:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lr:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=kh;Tn.DEFAULT_ANISOTROPY=1;var lu=class lu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ye(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(f+1)/2,w=(g+1)/2,b=(u+d)/4,x=(h+v)/4,M=(p+m)/4;return T>S&&T>w?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=b/n,r=x/n):S>w?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=b/i,r=M/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=x/r,i=M/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lu.prototype.isVector4=!0;var Ie=lu,Go=class extends xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Go{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Kr=class extends Tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends Tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xl=class xl{constructor(t,e,n,i,r,a,o,l,c,u,h,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,u,h,d,f,p,v,m)}set(t,e,n,i,r,a,o,l,c,u,h,d,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ys.setFromMatrixColumn(t,0).length(),r=1/Ys.setFromMatrixColumn(t,1).length(),a=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,f=a*h,p=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,v=c*h;e[0]=d+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,v=c*h;e[0]=d-v*o,e[4]=-a*h,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,f=a*h,p=o*u,v=o*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+v,e[1]=l*h,e[5]=v*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=v-d*h,e[8]=p*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-v*h}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+v,e[5]=a*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=o*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mm,t,bm)}lookAt(t,e,n){let i=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Yi.crossVectors(n,Dn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Yi.crossVectors(n,Dn)),Yi.normalize(),Ka.crossVectors(Dn,Yi),i[0]=Yi.x,i[4]=Ka.x,i[8]=Dn.x,i[1]=Yi.y,i[5]=Ka.y,i[9]=Dn.y,i[2]=Yi.z,i[6]=Ka.z,i[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],T=n[7],S=n[11],w=n[15],b=i[0],x=i[4],M=i[8],I=i[12],_=i[1],A=i[5],L=i[9],R=i[13],N=i[2],D=i[6],z=i[10],O=i[14],X=i[3],U=i[7],F=i[11],Z=i[15];return r[0]=a*b+o*_+l*N+c*X,r[4]=a*x+o*A+l*D+c*U,r[8]=a*M+o*L+l*z+c*F,r[12]=a*I+o*R+l*O+c*Z,r[1]=u*b+h*_+d*N+f*X,r[5]=u*x+h*A+d*D+f*U,r[9]=u*M+h*L+d*z+f*F,r[13]=u*I+h*R+d*O+f*Z,r[2]=p*b+v*_+m*N+g*X,r[6]=p*x+v*A+m*D+g*U,r[10]=p*M+v*L+m*z+g*F,r[14]=p*I+v*R+m*O+g*Z,r[3]=y*b+T*_+S*N+w*X,r[7]=y*x+T*A+S*D+w*U,r[11]=y*M+T*L+S*z+w*F,r[15]=y*I+T*R+S*O+w*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],y=l*f-c*d,T=o*f-c*h,S=o*d-l*h,w=a*f-c*u,b=a*d-l*u,x=a*h-o*u;return e*(v*y-m*T+g*S)-n*(p*y-m*w+g*b)+i*(p*T-v*w+g*x)-r*(p*S-v*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],y=e*o-n*a,T=e*l-i*a,S=e*c-r*a,w=n*l-i*o,b=n*c-r*o,x=i*c-r*l,M=u*v-h*p,I=u*m-d*p,_=u*g-f*p,A=h*m-d*v,L=h*g-f*v,R=d*g-f*m,N=y*R-T*L+S*A+w*_-b*I+x*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/N;return t[0]=(o*R-l*L+c*A)*D,t[1]=(i*L-n*R-r*A)*D,t[2]=(v*x-m*b+g*w)*D,t[3]=(d*b-h*x-f*w)*D,t[4]=(l*_-a*R-c*I)*D,t[5]=(e*R-i*_+r*I)*D,t[6]=(m*S-p*x-g*T)*D,t[7]=(u*x-d*S+f*T)*D,t[8]=(a*L-o*_+c*M)*D,t[9]=(n*_-e*L-r*M)*D,t[10]=(p*b-v*S+g*y)*D,t[11]=(h*S-u*b-f*y)*D,t[12]=(o*I-a*A-l*M)*D,t[13]=(e*A-n*I+i*M)*D,t[14]=(v*T-p*w-m*y)*D,t[15]=(u*w-h*T+d*y)*D,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,p=r*h,v=a*u,m=a*h,g=o*h,y=l*c,T=l*u,S=l*h,w=n.x,b=n.y,x=n.z;return i[0]=(1-(v+g))*w,i[1]=(f+S)*w,i[2]=(p-T)*w,i[3]=0,i[4]=(f-S)*b,i[5]=(1-(d+g))*b,i[6]=(m+y)*b,i[7]=0,i[8]=(p+T)*x,i[9]=(m-y)*x,i[10]=(1-(d+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ys.set(i[0],i[1],i[2]).length(),o=Ys.set(i[4],i[5],i[6]).length(),l=Ys.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ti.copy(this);let c=1/a,u=1/o,h=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,e.setFromRotationMatrix(ti),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Xn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Xn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Yr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Xn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Xn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Yr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};xl.prototype.isMatrix4=!0;var Gt=xl,Ys=new k,ti=new Gt,Mm=new k(0,0,0),bm=new k(1,1,1),Yi=new k,Ka=new k,Dn=new k,gf=new Gt,xf=new mn,qn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xf.setFromEuler(this),this.setFromQuaternion(xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sm=0,vf=new k,Zs=new mn,Ei=new Gt,Ja=new k,Ur=new k,wm=new k,Em=new mn,_f=new k(1,0,0),yf=new k(0,1,0),Mf=new k(0,0,1),bf={type:"added"},Tm={type:"removed"},$s={type:"childadded",child:null},$c={type:"childremoved",child:null},Kc=!0,Jc=!0,Cn=class s extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new k,e=new qn,n=new mn,i=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new oe}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Kc,this.matrixWorldAutoUpdate=Jc,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(_f,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(Mf,t)}translateOnAxis(t,e){return vf.copy(t).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_f,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(Mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ja.copy(t):Ja.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Ur,Ja,this.up):Ei.lookAt(Ja,Ur,this.up),this.quaternion.setFromRotationMatrix(Ei),i&&(Ei.extractRotation(i.matrixWorld),Zs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bf),$s.child=t,this.dispatchEvent($s),$s.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tm),$c.child=t,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bf),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc=t}};Cn.DEFAULT_UP=new k(0,1,0);var Qe=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},xs={h:0,s:0,l:0};function jc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=_e.workingColorSpace){if(t=xm(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jc(a,r,t+1/3),this.g=jc(a,r,t),this.b=jc(a,r,t-1/3)}return _e.colorSpaceToWorking(this,i),this}setStyle(t,e=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=Ud[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return _e.workingToColorSpace(pn.copy(this),t),Math.round(ye(pn.r*255,0,255))*65536+Math.round(ye(pn.g*255,0,255))*256+Math.round(ye(pn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(pn.copy(this),e);let n=pn.r,i=pn.g,r=pn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Fn){_e.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,i=pn.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(xs),ei.s===0&&(ei.h=xs.h),xs.s===0&&(xs.h=ei.h);let n=Wc(ei.h,xs.h,e),i=Wc(ei.s,xs.s,e),r=Wc(ei.l,xs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Jt;Jt.NAMES=Ud;var Ii=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new k,Ti=new k,Qc=new k,Ai=new k,Ks=new k,Js=new k,Sf=new k,th=new k,eh=new k,nh=new k,ih=new Ie,sh=new Ie,rh=new Ie,jr=class s{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ni.subVectors(t,e),i.cross(ni);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ni.subVectors(i,e),Ti.subVectors(n,e),Qc.subVectors(t,e);let a=ni.dot(ni),o=ni.dot(Ti),l=ni.dot(Qc),c=Ti.dot(Ti),u=Ti.dot(Qc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(t,e),sh.fromBufferAttribute(t,n),rh.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ih,r.x),a.addScaledVector(sh,r.y),a.addScaledVector(rh,r.z),a}static isFrontFacing(t,e,n,i){return ni.subVectors(n,e),Ti.subVectors(t,e),ni.cross(Ti).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ni.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ks.subVectors(i,n),Js.subVectors(r,n),th.subVectors(t,n);let l=Ks.dot(th),c=Js.dot(th);if(l<=0&&c<=0)return e.copy(n);eh.subVectors(t,i);let u=Ks.dot(eh),h=Js.dot(eh);if(u>=0&&h<=u)return e.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Ks,a);nh.subVectors(t,r);let f=Ks.dot(nh),p=Js.dot(nh);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Js,o);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return Sf.subVectors(r,i),o=(h-u)/(h-u+(f-p)),e.copy(i).addScaledVector(Sf,o);let g=1/(m+v+d);return a=v*g,o=d*g,e.copy(n).addScaledVector(Ks,a).addScaledVector(Js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fr),Qa.subVectors(this.max,Fr),js.subVectors(t.a,Fr),Qs.subVectors(t.b,Fr),tr.subVectors(t.c,Fr),!ah(Rm,js,Qs,tr,Qa)))return!1;Zi.subVectors(Qs,js),$i.subVectors(tr,Qs),vs.subVectors(js,tr);let e=[0,-Zi.z,Zi.y,0,-$i.z,$i.y,0,-vs.z,vs.y,Zi.z,0,-Zi.x,$i.z,0,-$i.x,vs.z,0,-vs.x,-Zi.y,Zi.x,0,-$i.y,$i.x,0,-vs.y,vs.x,0];return ah(e,js,Qs,tr,Qa)?(to.crossVectors(Zi,$i),e=[to.x,to.y,to.z],ah(e,js,Qs,tr,Qa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new k,new k,new k,new k,new k,new k,new k,new k],ii=new k,ja=new Yn,js=new k,Qs=new k,tr=new k,Zi=new k,$i=new k,vs=new k,Fr=new k,Qa=new k,to=new k,_s=new k,Rm=[1,0,0,0,1,0,0,0,1];function ah(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){_s.fromArray(s,r);let o=i.x*Math.abs(_s.x)+i.y*Math.abs(_s.y)+i.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),u=n.dot(_s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var $e=new k,eo=new Ct,Cm=0,Ce=class extends xi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jh,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dd(t,this.array)}};var Qr=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ta=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pm=new Yn,Or=new k,oh=new k,gn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Or,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(oh)),this.expandByPoint(Or.copy(t.center).sub(oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Im=0,Wn=new Gt,lh=new Cn,er=new k,Un=new Yn,Br=new Yn,fi=new k,no=new k,io=new k,he=class s extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pm(t)?ta:Qr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return lh.lookAt(t),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,Un.min),io.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(no.addVectors(Un.min,Br.min),io.addVectors(Un.max,Br.max),Un.expandByPoint(no),Un.expandByPoint(io)):(Un.expandByPoint(Br.min),Un.expandByPoint(Br.max))}Un.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)fi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(fi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)fi.fromBufferAttribute(o,c),l&&(er.fromBufferAttribute(t,c),fi.add(er)),i=Math.max(i,n.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new k,l[I]=new k;let u=new k,h=new k,d=new k,f=new Ct,p=new Ct,v=new Ct,m=new k,g=new k;function y(I,_,A){c[I]=c[_]=c[A]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,_),d.fromBufferAttribute(n,A),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,_),v.fromBufferAttribute(r,A),h.sub(u),d.sub(u),p.sub(f),v.sub(f);let L=1/(p.x*v.y-v.x*p.y);isFinite(L)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(L),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(L),o[I].add(m),o[_].add(m),o[A].add(m),l[I].add(g),l[_].add(g),l[A].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,_=T.length;I<_;++I){let A=T[I],L=A.start,R=A.count;for(let N=L,D=Math.min(t.count,L+R);N<D;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let S=new k,w=new k,b=new k,x=new k;function M(I){b.fromBufferAttribute(i,I),x.copy(b);let _=o[I];S.copy(_),S.sub(b.multiplyScalar(b.dot(_))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),w.crossVectors(x,_);let L=w.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,L)}for(let I=0,_=n.count;I<_;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,h=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fi.fromBufferAttribute(t,e),fi.normalize(),t.setXYZ(e,fi.x,fi.y,fi.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new Ce(d,u,h)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ea=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jh,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=rs()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var wn=new k,fr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?ic(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){$r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){$r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dd(t,this.data.array)}},ch=new k,Lm=new k,Nm=new oe,si=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ch.subVectors(n,e).cross(Lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ch),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Nm.getNormalMatrix(t),i=this.coplanarPoint(ch).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dm=0,Li=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=yr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ph,this.blendDst=Ih,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ci=new k,hh=new k,so=new k,ro=new k,dr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){hh.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),ro.copy(this.origin).sub(hh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(so),o=ro.dot(this.direction),l=-ro.dot(so),c=ro.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let v=1/u;h*=v,d*=v,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(hh).addScaledVector(so,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),i=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,y=n.y-a.y,T=n.z-a.z,S=Math.abs(l),w=Math.abs(c),b=Math.abs(u),x,M,I,_,A,L,R,N,D,z,O,X;if(S>=w&&S>=b?(I=l,L=h,D=p,X=g,l>=0?(x=c,M=u,_=d,A=f,R=v,N=m,z=y,O=T):(x=u,M=c,_=f,A=d,R=m,N=v,z=T,O=y)):w>=b?(I=c,L=d,D=v,X=y,c>=0?(x=u,M=l,_=f,A=h,R=m,N=p,z=T,O=g):(x=l,M=u,_=h,A=f,R=p,N=m,z=g,O=T)):(I=u,L=f,D=m,X=T,u>=0?(x=l,M=c,_=h,A=d,R=p,N=v,z=g,O=y):(x=c,M=l,_=d,A=h,R=v,N=p,z=y,O=g)),I===0)return null;let U=x/I,F=M/I,Z=1/I,Y=_-U*L,$=A-F*L,B=R-U*D,W=N-F*D,j=z-U*X,rt=O-F*X,J=j*W-rt*B,lt=Y*rt-$*j,Rt=B*$-W*Y;if(i){if(J<0||lt<0||Rt<0)return null}else if((J<0||lt<0||Rt<0)&&(J>0||lt>0||Rt>0))return null;let xt=J+lt+Rt;if(xt===0)return null;let Mt=Z*(J*L+lt*D+Rt*X);return(xt>0?Mt<0:Mt>0)?null:this.at(Mt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},An=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ef=new Gt,ys=new dr,ao=new gn,Tf=new k,oo=new k,lo=new k,co=new k,Af=new k,Rf=new k,Cf=new k,ho=new Ct,uo=new Ct,fo=new Ct,uh=new Ie,po=new Ie,Pf=new k,mo=new k,te=class extends Cn{constructor(t=new he,e=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){po.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(uh.fromBufferAttribute(a[c],e),o?po.addScaledVector(uh,h):po.addScaledVector(uh.sub(n),h))}n.add(po)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(ao.containsPoint(ys.origin)===!1&&(ys.intersectSphere(ao,Tf)===null||ys.origin.distanceToSquared(Tf)>(t.far-t.near)**2))&&(Ef.copy(r).invert(),ys.copy(t.ray).applyMatrix4(Ef),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,w=T;S<w;S+=3){let b=o.getX(S),x=o.getX(S+1),M=o.getX(S+2);i=go(this,g,t,n,c,u,h,b,x,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=o.getX(m),T=o.getX(m+1),S=o.getX(m+2);i=go(this,a,t,n,c,u,h,y,T,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,w=T;S<w;S+=3){let b=S,x=S+1,M=S+2;i=go(this,g,t,n,c,u,h,b,x,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=m,T=m+1,S=m+2;i=go(this,a,t,n,c,u,h,y,T,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Um(s,t,e,n,i,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ns,o),l===null)return null;mo.copy(o),mo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:s}}function go(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,oo),s.getVertexAttribute("position",l,lo),s.getVertexAttribute("position",c,co);let u=Um(s,t,e,n,oo,lo,co,Pf);if(u){let h=new k;jr.getBarycoord(Pf,oo,lo,co,h),i&&(s.getVertexAttribute("uv",o,ho),s.getVertexAttribute("uv",l,uo),s.getVertexAttribute("uv",c,fo),u.uv=new Ct().addScaledVector(ho,h.x).addScaledVector(uo,h.y).addScaledVector(fo,h.z)),r&&(s.getVertexAttribute("uv1",o,ho),s.getVertexAttribute("uv1",l,uo),s.getVertexAttribute("uv1",c,fo),u.uv1=new Ct().addScaledVector(ho,h.x).addScaledVector(uo,h.y).addScaledVector(fo,h.z)),a&&(s.getVertexAttribute("normal",o,Af),s.getVertexAttribute("normal",l,Rf),s.getVertexAttribute("normal",c,Cf),u.normal=new k().addScaledVector(Af,h.x).addScaledVector(Rf,h.y).addScaledVector(Cf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};jr.getNormal(oo,lo,co,d.normal),u.face=d,u.barycoord=h}return u}var Ss=class extends Tn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=ke,u=ke,h,d){super(null,a,o,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ji=class extends Ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},nr=new Gt,If=new Gt,xo=[],Lf=new Yn,Fm=new Gt,zr=new te,kr=new gn,qe=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),Lf.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(Lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),kr.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,nr),If.multiplyMatrices(n,nr),zr.matrixWorld=If,zr.raycast(t,xo);for(let a=0,o=xo.length;a<o;a++){let l=xo[a];l.instanceId=r,l.object=this,e.push(l)}xo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(i*this.count),i,this.count,bl,Hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ms=new gn,Om=new Ct(.5,.5),vo=new k,ws=class{constructor(t=new si,e=new si,n=new si,i=new si,r=new si,a=new si){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],T=r[13],S=r[14],w=r[15];if(i[0].setComponents(c-a,f-u,g-p,w-y).normalize(),i[1].setComponents(c+a,f+u,g+p,w+y).normalize(),i[2].setComponents(c+o,f+h,g+v,w+T).normalize(),i[3].setComponents(c-o,f-h,g-v,w-T).normalize(),n)i[4].setComponents(l,d,m,S).normalize(),i[5].setComponents(c-l,f-d,g-m,w-S).normalize();else if(i[4].setComponents(c-l,f-d,g-m,w-S).normalize(),e===Xn)i[5].setComponents(c+l,f+d,g+m,w+S).normalize();else if(e===Yr)i[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);let e=Om.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(vo.x=i.normal.x>0?t.max.x:t.min.x,vo.y=i.normal.y>0?t.max.y:t.min.y,vo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nf=new Gt,Wo=class s{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Nf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ws),n[i].setFromProjectionMatrix(Nf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ws),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Xo=class extends Li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},qo=new k,Yo=new k,Df=new Gt,Hr=new dr,_o=new gn,fh=new k,Uf=new k,Zo=class extends Cn{constructor(t=new he,e=new Xo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)qo.fromBufferAttribute(e,i-1),Yo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=qo.distanceTo(Yo);t.setAttribute("lineDistance",new Qt(n,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;Df.copy(i).invert(),Hr.copy(t.ray).applyMatrix4(Df);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){let g=u.getX(v),y=u.getX(v+1),T=yo(this,t,Hr,l,g,y,v);T&&e.push(T)}if(this.isLineLoop){let v=u.getX(p-1),m=u.getX(f),g=yo(this,t,Hr,l,v,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){let g=yo(this,t,Hr,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=yo(this,t,Hr,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yo(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(qo.fromBufferAttribute(o,i),Yo.fromBufferAttribute(o,r),e.distanceSqToSegment(qo,Yo,fh,Uf)>n)return;fh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(fh);if(!(c<t.near||c>t.far))return{distance:c,point:Uf.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Ff=new k,Of=new k,na=class extends Zo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Ff.fromBufferAttribute(e,i),Of.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ff.distanceTo(Of);t.setAttribute("lineDistance",new Qt(n,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $o=class extends Li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bf=new Gt,yh=new dr,Mo=new gn,bo=new k,ia=class extends Cn{constructor(t=new he,e=new $o){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(i),Mo.radius+=r,t.ray.intersectsSphere(Mo)===!1)return;Bf.copy(i).invert(),yh.copy(t.ray).applyMatrix4(Bf);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,v=f;p<v;p++){let m=c.getX(p);bo.fromBufferAttribute(h,m),zf(bo,m,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,v=f;p<v;p++)bo.fromBufferAttribute(h,p),zf(bo,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zf(s,t,e,n,i,r,a){let o=yh.distanceSqToPoint(s);if(o<e){let l=new k;yh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var sa=class extends Tn{constructor(t=[],e=Ui,n,i,r,a,o,l,c,u){super(t,e,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xn=class extends Tn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends Tn{constructor(t,e,n=ri,i,r,a,o=ke,l=ke,c,u=gi,h=1){if(u!==gi&&u!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ra=class extends Ni{constructor(t,e=ri,n=Ui,i,r,a=ke,o=ke,l,c=gi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,i,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},aa=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zn=class s extends he{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2));function p(v,m,g,y,T,S,w,b,x,M,I){let _=S/x,A=w/M,L=S/2,R=w/2,N=b/2,D=x+1,z=M+1,O=0,X=0,U=new k;for(let F=0;F<z;F++){let Z=F*A-R;for(let Y=0;Y<D;Y++){let $=Y*_-L;U[v]=$*y,U[m]=Z*T,U[g]=N,c.push(U.x,U.y,U.z),U[v]=0,U[m]=0,U[g]=b>0?1:-1,u.push(U.x,U.y,U.z),h.push(Y/x),h.push(1-F/M),O+=1}}for(let F=0;F<M;F++)for(let Z=0;Z<x;Z++){let Y=d+Z+D*F,$=d+Z+D*(F+1),B=d+(Z+1)+D*(F+1),W=d+(Z+1)+D*F;l.push(Y,$,W),l.push($,B,W),X+=6}o.addGroup(f,X,I),f+=X,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Es=class s extends he{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,u=new Ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},On=class s extends he{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,v=[],m=n/2,g=0;y(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(f,2));function y(){let S=new k,w=new k,b=0,x=(e-t)/n;for(let M=0;M<=r;M++){let I=[],_=M/r,A=_*(e-t)+t;for(let L=0;L<=i;L++){let R=L/i,N=R*l+o,D=Math.sin(N),z=Math.cos(N);w.x=A*D,w.y=-_*n+m,w.z=A*z,h.push(w.x,w.y,w.z),S.set(D,x,z).normalize(),d.push(S.x,S.y,S.z),f.push(R,1-_),I.push(p++)}v.push(I)}for(let M=0;M<i;M++)for(let I=0;I<r;I++){let _=v[I][M],A=v[I+1][M],L=v[I+1][M+1],R=v[I][M+1];(t>0||I!==0)&&(u.push(_,A,R),b+=3),(e>0||I!==r-1)&&(u.push(A,L,R),b+=3)}c.addGroup(g,b,0),g+=b}function T(S){let w=p,b=new Ct,x=new k,M=0,I=S===!0?t:e,_=S===!0?1:-1;for(let L=1;L<=i;L++)h.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),p++;let A=p;for(let L=0;L<=i;L++){let N=L/i*l+o,D=Math.cos(N),z=Math.sin(N);x.x=I*z,x.y=m*_,x.z=I*D,h.push(x.x,x.y,x.z),d.push(0,_,0),b.x=D*.5+.5,b.y=z*.5*_+.5,f.push(b.x,b.y),p++}for(let L=0;L<i;L++){let R=w+L,N=A+L;S===!0?u.push(N,N+1,R):u.push(N+1,N,R),M+=3}c.addGroup(g,M,S===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Di=class s extends On{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ko=class s extends he{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),u(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let T=new k,S=new k,w=new k;for(let b=0;b<e.length;b+=3)f(e[b+0],T),f(e[b+1],S),f(e[b+2],w),l(T,S,w,y)}function l(y,T,S,w){let b=w+1,x=[];for(let M=0;M<=b;M++){x[M]=[];let I=y.clone().lerp(S,M/b),_=T.clone().lerp(S,M/b),A=b-M;for(let L=0;L<=A;L++)L===0&&M===b?x[M][L]=I:x[M][L]=I.clone().lerp(_,L/A)}for(let M=0;M<b;M++)for(let I=0;I<2*(b-M)-1;I++){let _=Math.floor(I/2);I%2===0?(d(x[M][_+1]),d(x[M+1][_]),d(x[M][_])):(d(x[M][_+1]),d(x[M+1][_+1]),d(x[M+1][_]))}}function c(y){let T=new k;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(y),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function u(){let y=new k;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let S=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;a.push(S,1-w)}p(),h()}function h(){for(let y=0;y<a.length;y+=6){let T=a[y+0],S=a[y+2],w=a[y+4],b=Math.max(T,S,w),x=Math.min(T,S,w);b>.9&&x<.1&&(T<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,T){let S=y*3;T.x=t[S+0],T.y=t[S+1],T.z=t[S+2]}function p(){let y=new k,T=new k,S=new k,w=new k,b=new Ct,x=new Ct,M=new Ct;for(let I=0,_=0;I<r.length;I+=9,_+=6){y.set(r[I+0],r[I+1],r[I+2]),T.set(r[I+3],r[I+4],r[I+5]),S.set(r[I+6],r[I+7],r[I+8]),b.set(a[_+0],a[_+1]),x.set(a[_+2],a[_+3]),M.set(a[_+4],a[_+5]),w.copy(y).add(T).add(S).divideScalar(3);let A=m(w);v(b,_+0,y,A),v(x,_+2,T,A),v(M,_+4,S,A)}}function v(y,T,S,w){w<0&&y.x===1&&(a[T]=y.x-1),S.x===0&&S.z===0&&(a[T]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],d=n[i+1]-u,f=(a-u)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Ct:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,i=[],r=[],a=[],o=new k,l=new Gt;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ye(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ye(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends Bn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ct){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jo=class extends pr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function tu(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var kf=new k,Hf=new k,dh=new tu,ph=new tu,mh=new tu,jo=class extends Bn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new k){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(Hf.subVectors(i[0],i[1]).add(i[0]),c=Hf);let h=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(kf.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=kf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),dh.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,v,m),ph.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,v,m),mh.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(dh.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),ph.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),mh.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(dh.calc(l),ph.calc(l),mh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new k().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gf(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Bm(s,t){let e=1-s;return e*e*t}function zm(s,t){return 2*(1-s)*s*t}function km(s,t){return s*s*t}function Vr(s,t,e,n){return Bm(s,t)+zm(s,e)+km(s,n)}function Hm(s,t){let e=1-s;return e*e*e*t}function Gm(s,t){let e=1-s;return 3*e*e*s*t}function Vm(s,t){return 3*(1-s)*s*s*t}function Wm(s,t){return s*s*s*t}function Wr(s,t,e,n,i){return Hm(s,t)+Gm(s,e)+Vm(s,n)+Wm(s,i)}var oa=class extends Bn{constructor(t=new Ct,e=new Ct,n=new Ct,i=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ct){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wr(t,i.x,r.x,a.x,o.x),Wr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qo=class extends Bn{constructor(t=new k,e=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new k){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wr(t,i.x,r.x,a.x,o.x),Wr(t,i.y,r.y,a.y,o.y),Wr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},la=class extends Bn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends Bn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Bn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Vr(t,i.x,r.x,a.x),Vr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends Bn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Vr(t,i.x,r.x,a.x),Vr(t,i.y,r.y,a.y),Vr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(Gf(o,l.x,c.x,u.x,h.x),Gf(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Ct().fromArray(i))}return this}},Mh=Object.freeze({__proto__:null,ArcCurve:Jo,CatmullRomCurve3:jo,CubicBezierCurve:oa,CubicBezierCurve3:Qo,EllipseCurve:pr,LineCurve:la,LineCurve3:tl,QuadraticBezierCurve:ca,QuadraticBezierCurve3:el,SplineCurve:ha}),nl=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Mh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ji=class extends nl{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new la(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ca(this.currentPoint.clone(),new Ct(t,e),new Ct(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new oa(this.currentPoint.clone(),new Ct(t,e),new Ct(n,i),new Ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ha(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new pr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vi=class extends ji{constructor(t){super(t),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ji().fromJSON(i))}return this}};function Xm(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Fd(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Km(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let u=o,h=l;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return ua(r,a,e,o,l,c,0),a}function Fd(s,t,e,n,i){let r;if(i===o0(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Vf(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Vf(a/n|0,s[a],s[a+1],r);return r&&mr(r,r.next)&&(da(r),r=r.next),r}function Ts(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(mr(e,e.next)||ze(e.prev,e,e.next)===0)){if(da(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ua(s,t,e,n,i,r,a){if(!s)return;!a&&r&&e0(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Ym(s,n,i,r):qm(s)){t.push(l.i,s.i,c.i),da(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Zm(Ts(s),t),ua(s,t,e,n,i,r,2)):a===2&&$m(s,t,e,n,i,r):ua(Ts(s),t,e,n,i,r,1);break}}}function qm(s){let t=s.prev,e=s,n=s.next;if(ze(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(i,r,a),h=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Gr(i,o,r,l,a,c,p.x,p.y)&&ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ym(s,t,e,n){let i=s.prev,r=s,a=s.next;if(ze(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,h=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(u,h,d),v=Math.max(o,l,c),m=Math.max(u,h,d),g=bh(f,p,t,e,n),y=bh(v,m,t,e,n),T=s.prevZ,S=s.nextZ;for(;T&&T.z>=g&&S&&S.z<=y;){if(T.x>=f&&T.x<=v&&T.y>=p&&T.y<=m&&T!==i&&T!==a&&Gr(o,u,l,h,c,d,T.x,T.y)&&ze(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=f&&S.x<=v&&S.y>=p&&S.y<=m&&S!==i&&S!==a&&Gr(o,u,l,h,c,d,S.x,S.y)&&ze(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=v&&T.y>=p&&T.y<=m&&T!==i&&T!==a&&Gr(o,u,l,h,c,d,T.x,T.y)&&ze(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=y;){if(S.x>=f&&S.x<=v&&S.y>=p&&S.y<=m&&S!==i&&S!==a&&Gr(o,u,l,h,c,d,S.x,S.y)&&ze(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Zm(s,t){let e=s;do{let n=e.prev,i=e.next.next;!mr(n,i)&&Bd(n,e,e.next,i)&&fa(n,i)&&fa(i,n)&&(t.push(n.i,e.i,i.i),da(e),da(e.next),e=s=i),e=e.next}while(e!==s);return Ts(e)}function $m(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&s0(a,o)){let l=zd(a,o);a=Ts(a,a.next),l=Ts(l,l.next),ua(a,t,e,n,i,r,0),ua(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Km(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Fd(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(i0(c))}i.sort(Jm);for(let r=0;r<i.length;r++)e=jm(i[r],e);return e}function Jm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function jm(s,t){let e=Qm(s,t);if(!e)return t;let n=zd(e,s);return Ts(n,n.next),Ts(e,e.next)}function Qm(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(mr(s,e))return e;do{if(mr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Od(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);fa(e,s)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&t0(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function t0(s,t){return ze(s.prev,s,t.prev)<0&&ze(t.next,s,s.next)<0}function e0(s,t,e,n){let i=s;do i.z===0&&(i.z=bh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,n0(i)}function n0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function bh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function i0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Od(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Gr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Od(s,t,e,n,i,r,a,o)}function s0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!r0(s,t)&&(fa(s,t)&&fa(t,s)&&a0(s,t)&&(ze(s.prev,s,t.prev)||ze(s,t.prev,t))||mr(s,t)&&ze(s.prev,s,s.next)>0&&ze(t.prev,t,t.next)>0)}function ze(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function mr(s,t){return s.x===t.x&&s.y===t.y}function Bd(s,t,e,n){let i=wo(ze(s,t,e)),r=wo(ze(s,t,n)),a=wo(ze(e,n,s)),o=wo(ze(e,n,t));return!!(i!==r&&a!==o||i===0&&So(s,e,t)||r===0&&So(s,n,t)||a===0&&So(e,s,n)||o===0&&So(e,t,n))}function So(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function wo(s){return s>0?1:s<0?-1:0}function r0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Bd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function fa(s,t){return ze(s.prev,s,s.next)<0?ze(s,t,s.next)>=0&&ze(s,s.prev,t)>=0:ze(s,t,s.prev)<0||ze(s,s.next,t)<0}function a0(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function zd(s,t){let e=Sh(s.i,s.x,s.y),n=Sh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vf(s,t,e,n){let i=Sh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function da(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Sh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function o0(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var wh=class{static triangulate(t,e,n=2){return Xm(t,e,n)}},En=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Wf(t),Xf(n,t);let a=t.length;e.forEach(Wf);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Xf(n,e[l]);let o=wh.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Wf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Xf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var gr=class s extends he{constructor(t=new vi([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Qt(i,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:l0,T,S=!1,w,b,x,M;if(g){T=g.getSpacedPoints(u),S=!0,d=!1;let et=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,et),b=new k,x=new k,M=new k}d||(m=0,f=0,p=0,v=0);let I=o.extractPoints(c),_=I.shape,A=I.holes;!En.isClockWise(_)&&(_=_.reverse());for(let et=0,gt=A.length;et<gt;et++){let _t=A[et];En.isClockWise(_t)&&(A[et]=_t.reverse())}function R(et){let _t=10000000000000001e-36,At=et[0];for(let wt=1;wt<=et.length;wt++){let kt=wt%et.length,Ft=et[kt],Lt=Ft.x-At.x,Bt=Ft.y-At.y,Xt=Lt*Lt+Bt*Bt,V=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(At.x),Math.abs(At.y)),Ee=_t*V*V;if(Xt<=Ee){et.splice(kt,1),wt--;continue}At=Ft}}R(_),A.forEach(R);let N=A.length,D=_;for(let et=0;et<N;et++){let gt=A[et];_=_.concat(gt)}function z(et,gt,_t){return gt||re("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(gt,_t)}let O=_.length;function X(et,gt,_t){let At,wt,kt,Ft=et.x-gt.x,Lt=et.y-gt.y,Bt=_t.x-et.x,Xt=_t.y-et.y,V=Ft*Ft+Lt*Lt,Ee=Ft*Xt-Lt*Bt;if(Math.abs(Ee)>Number.EPSILON){let se=Math.sqrt(V),me=Math.sqrt(Bt*Bt+Xt*Xt),Et=gt.x-Lt/se,Wt=gt.y+Ft/se,ct=_t.x-Xt/me,mt=_t.y+Bt/me,P=((ct-Et)*Xt-(mt-Wt)*Bt)/(Ft*Xt-Lt*Bt);At=Et+Ft*P-et.x,wt=Wt+Lt*P-et.y;let E=At*At+wt*wt;if(E<=2)return new Ct(At,wt);kt=Math.sqrt(E/2)}else{let se=!1;Ft>Number.EPSILON?Bt>Number.EPSILON&&(se=!0):Ft<-Number.EPSILON?Bt<-Number.EPSILON&&(se=!0):Math.sign(Lt)===Math.sign(Xt)&&(se=!0),se?(At=-Lt,wt=Ft,kt=Math.sqrt(V)):(At=Ft,wt=Lt,kt=Math.sqrt(V/2))}return new Ct(At/kt,wt/kt)}let U=[];for(let et=0,gt=D.length,_t=gt-1,At=et+1;et<gt;et++,_t++,At++)_t===gt&&(_t=0),At===gt&&(At=0),U[et]=X(D[et],D[_t],D[At]);let F=[],Z,Y=U.concat();for(let et=0,gt=N;et<gt;et++){let _t=A[et];Z=[];for(let At=0,wt=_t.length,kt=wt-1,Ft=At+1;At<wt;At++,kt++,Ft++)kt===wt&&(kt=0),Ft===wt&&(Ft=0),Z[At]=X(_t[At],_t[kt],_t[Ft]);F.push(Z),Y=Y.concat(Z)}let $;if(m===0)$=En.triangulateShape(D,A);else{let et=[],gt=[];for(let _t=0;_t<m;_t++){let At=_t/m,wt=f*Math.cos(At*Math.PI/2),kt=p*Math.sin(At*Math.PI/2)+v;for(let Ft=0,Lt=D.length;Ft<Lt;Ft++){let Bt=z(D[Ft],U[Ft],kt);lt(Bt.x,Bt.y,-wt),At===0&&et.push(Bt)}for(let Ft=0,Lt=N;Ft<Lt;Ft++){let Bt=A[Ft];Z=F[Ft];let Xt=[];for(let V=0,Ee=Bt.length;V<Ee;V++){let se=z(Bt[V],Z[V],kt);lt(se.x,se.y,-wt),At===0&&Xt.push(se)}At===0&&gt.push(Xt)}}$=En.triangulateShape(et,gt)}let B=$.length,W=p+v;for(let et=0;et<O;et++){let gt=d?z(_[et],Y[et],W):_[et];S?(x.copy(w.normals[0]).multiplyScalar(gt.x),b.copy(w.binormals[0]).multiplyScalar(gt.y),M.copy(T[0]).add(x).add(b),lt(M.x,M.y,M.z)):lt(gt.x,gt.y,0)}for(let et=1;et<=u;et++)for(let gt=0;gt<O;gt++){let _t=d?z(_[gt],Y[gt],W):_[gt];S?(x.copy(w.normals[et]).multiplyScalar(_t.x),b.copy(w.binormals[et]).multiplyScalar(_t.y),M.copy(T[et]).add(x).add(b),lt(M.x,M.y,M.z)):lt(_t.x,_t.y,h/u*et)}for(let et=m-1;et>=0;et--){let gt=et/m,_t=f*Math.cos(gt*Math.PI/2),At=p*Math.sin(gt*Math.PI/2)+v;for(let wt=0,kt=D.length;wt<kt;wt++){let Ft=z(D[wt],U[wt],At);lt(Ft.x,Ft.y,h+_t)}for(let wt=0,kt=A.length;wt<kt;wt++){let Ft=A[wt];Z=F[wt];for(let Lt=0,Bt=Ft.length;Lt<Bt;Lt++){let Xt=z(Ft[Lt],Z[Lt],At);S?lt(Xt.x,Xt.y+T[u-1].y,T[u-1].x+_t):lt(Xt.x,Xt.y,h+_t)}}}j(),rt();function j(){let et=i.length/3;if(d){let gt=0,_t=O*gt;for(let At=0;At<B;At++){let wt=$[At];Rt(wt[2]+_t,wt[1]+_t,wt[0]+_t)}gt=u+m*2,_t=O*gt;for(let At=0;At<B;At++){let wt=$[At];Rt(wt[0]+_t,wt[1]+_t,wt[2]+_t)}}else{for(let gt=0;gt<B;gt++){let _t=$[gt];Rt(_t[2],_t[1],_t[0])}for(let gt=0;gt<B;gt++){let _t=$[gt];Rt(_t[0]+O*u,_t[1]+O*u,_t[2]+O*u)}}n.addGroup(et,i.length/3-et,0)}function rt(){let et=i.length/3,gt=0;J(D,gt),gt+=D.length;for(let _t=0,At=A.length;_t<At;_t++){let wt=A[_t];J(wt,gt),gt+=wt.length}n.addGroup(et,i.length/3-et,1)}function J(et,gt){let _t=et.length;for(;--_t>=0;){let At=_t,wt=_t-1;wt<0&&(wt=et.length-1);for(let kt=0,Ft=u+m*2;kt<Ft;kt++){let Lt=O*kt,Bt=O*(kt+1),Xt=gt+At+Lt,V=gt+wt+Lt,Ee=gt+wt+Bt,se=gt+At+Bt;xt(Xt,V,Ee,se)}}}function lt(et,gt,_t){l.push(et),l.push(gt),l.push(_t)}function Rt(et,gt,_t){Mt(et),Mt(gt),Mt(_t);let At=i.length/3,wt=y.generateTopUV(n,i,At-3,At-2,At-1);yt(wt[0]),yt(wt[1]),yt(wt[2])}function xt(et,gt,_t,At){Mt(et),Mt(gt),Mt(At),Mt(gt),Mt(_t),Mt(At);let wt=i.length/3,kt=y.generateSideWallUV(n,i,wt-6,wt-3,wt-2,wt-1);yt(kt[0]),yt(kt[1]),yt(kt[3]),yt(kt[1]),yt(kt[2]),yt(kt[3])}function Mt(et){i.push(l[et*3+0]),i.push(l[et*3+1]),i.push(l[et*3+2])}function yt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return c0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Mh[i.type]().fromJSON(i)),new s(n,t.options)}},l0={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new Ct(r,a),new Ct(o,l),new Ct(c,u)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Ct(a,1-l),new Ct(c,1-h),new Ct(d,1-p),new Ct(v,1-g)]:[new Ct(o,1-l),new Ct(u,1-h),new Ct(f,1-p),new Ct(m,1-g)]}};function c0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var As=class s extends Ko{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Ye=class s extends he{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=t/o,d=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let y=g*d-a;for(let T=0;T<c;T++){let S=T*h-r;p.push(S,-y,0),v.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let T=y+c*g,S=y+c*(g+1),w=y+1+c*(g+1),b=y+1+c*g;f.push(T,S,b),f.push(S,w,b)}this.setIndex(f),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var pa=class s extends he{constructor(t=new vi([new Ct(0,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qt(i,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(a,2));function c(u){let h=i.length/3,d=u.extractPoints(e),f=d.shape,p=d.holes;En.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];En.isClockWise(y)===!0&&(p[m]=y.reverse())}let v=En.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){let y=f[m];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=v.length;m<g;m++){let y=v[m],T=y[0]+h,S=y[1]+h,w=y[2]+h;n.push(T,S,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return h0(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function h0(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var ma=class s extends he{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new k,d=new k,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],T=g/n,S=a+T*o,w=t*Math.cos(S),b=Math.sqrt(t*t-w*w),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let I=M/e,_=i+I*r;h.x=-b*Math.cos(_),h.y=w,h.z=b*Math.sin(_),p.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(I+x,1-T),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let T=u[g][y+1],S=u[g][y],w=u[g+1][y],b=u[g+1][y+1];(g!==0||a>0)&&f.push(T,S,b),(g!==n-1||l<Math.PI)&&f.push(S,w,b)}this.setIndex(f),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ga=class s extends he{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],h=[],d=new k,f=new k,p=new k;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=i;g++){let y=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/i),h.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){let g=(i+1)*v+m-1,y=(i+1)*(v-1)+m-1,T=(i+1)*(v-1)+m,S=(i+1)*v+m;l.push(g,y,S),l.push(y,T,S)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Is(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(qf(i))i.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(qf(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function vn(s){let t={};for(let e=0;e<s.length;e++){let n=Is(s[e]);for(let i in n)t[i]=n[i]}return t}function qf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function u0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function eu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var kd={clone:Is,merge:vn},f0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f0,this.fragmentShader=d0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=u0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(i.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},il=class extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var sl=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ir(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Eo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Qi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends Qi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case vh:r=t,o=2*e-n;break;case _h:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:a=t,l=2*n-e;break;case _h:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,T=(-1-f)*m+(1.5+f)*v+.5*p,S=f*m-f*v;for(let w=0;w!==o;++w)r[w]=g*a[u+w]+y*a[c+w]+T*a[l+w]+S*a[h+w];return r}},ol=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(i-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},ll=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},cl=class extends Qi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(i-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=f*d+p*2,y=h[g],T=h[g+1],S=t*d+p*2,w=u[S],b=u[S+1],x=m0(n,e,y,w,i);r[p]=Hd(x,v,T,b,m)}return r}};function Hd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function p0(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function m0(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Hd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=p0(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ir(e,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ir(t.times,Array),values:ir(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Eo(t.settings)&&(n.settings={inTangents:ir(t.settings.inTangents,Array),outTangents:ir(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case zo:e=this.InterpolantFactoryMethodLinear;break;case Co:e=this.InterpolantFactoryMethodSmooth;break;case gh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return gh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Eo(this.settings)&&(Yf(this.settings.inTangents,t),Yf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Eo(this.settings)&&(Zf(this.settings.inTangents,t),Zf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&gm(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Co,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(i)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let v=e[h+p];if(v!==e[d+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Eo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Yf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Zf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=zo;var ts=class extends zn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Xr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends zn{constructor(t,e,n,i){super(t,e,n,i)}};hl.prototype.ValueTypeName="color";var ul=class extends zn{constructor(t,e,n,i){super(t,e,n,i)}};ul.prototype.ValueTypeName="number";var fl=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let u=c+o;c!==u;c+=4)mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},xa=class extends zn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends zn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Xr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends zn{constructor(t,e,n,i){super(t,e,n,i)}};dl.prototype.ValueTypeName="vector";var pl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gd=new pl,ml=class{constructor(t){this.manager=t!==void 0?t:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var To=new k,Ao=new mn,di=new k,va=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(To,Ao,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,di.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(To,Ao,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,di.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ki=new k,$f=new Ct,Kf=new Ct,Xe=class extends va{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,$f,Kf),e.subVectors(Kf,$f)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xr=class extends va{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var sr=-90,rr=1,vr=class extends Cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xe(sr,rr,t,e);i.layers=this.layers,this.add(i);let r=new Xe(sr,rr,t,e);r.layers=this.layers,this.add(r);let a=new Xe(sr,rr,t,e);a.layers=this.layers,this.add(a);let o=new Xe(sr,rr,t,e);o.layers=this.layers,this.add(o);let l=new Xe(sr,rr,t,e);l.layers=this.layers,this.add(l);let c=new Xe(sr,rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gl=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var nu="\\[\\]\\.:\\/",g0=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",x0="[^"+nu.replace("\\.","")+"]",v0=/((?:WC+[\/:])*)/.source.replace("WC",iu),_0=/(WCOD+)?/.source.replace("WCOD",x0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),M0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),b0=new RegExp("^"+v0+_0+y0+M0+"$"),S0=["material","materials","bones","map"],Ro=["__proto__","constructor","prototype"],Eh=class{constructor(t,e,n){let i=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(g0,"")}static parseTrackName(t){let e=b0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);S0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ro.includes(n)||Ro.includes(e.objectIndex)||Ro.includes(i)||Ro.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=Eh;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hy=new Float32Array(1);var cu=class cu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};cu.prototype.isMatrix2=!0;var Th=cu;function su(s,t,e,n){let i=w0(n);switch(e){case qh:return s*t;case bl:return s*t/i.components*i.byteLength;case Sl:return s*t/i.components*i.byteLength;case ss:return s*t*2/i.components*i.byteLength;case wl:return s*t*2/i.components*i.byteLength;case Yh:return s*t*3/i.components*i.byteLength;case oi:return s*t*4/i.components*i.byteLength;case El:return s*t*4/i.components*i.byteLength;case ba:case Sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wa:case Ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Al:case Cl:return Math.max(s,16)*Math.max(t,8)/4;case Tl:case Rl:return Math.max(s,8)*Math.max(t,8)/2;case Pl:case Il:case Nl:case Dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ll:case Ta:case Ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Kl:case Jl:case jl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ql:case tc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Aa:case ec:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w0(s){switch(s){case kn:case Gh:return{byteLength:1,components:1};case br:case Vh:case ai:return{byteLength:2,components:1};case yl:case Ml:return{byteLength:2,components:4};case ri:case _l:case Hn:return{byteLength:4,components:1};case Wh:case Xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hp(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function T0(s){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=s.HALF_FLOAT;else if(u instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(s.bindBuffer(u,l),d.length===0)s.bufferSubData(u,0,h);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let v=d[f],m=d[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let m=d[p];s.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var A0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R0=`#ifdef USE_ALPHAHASH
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
#endif`,C0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N0=`#ifdef USE_AOMAP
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
#endif`,D0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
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
#endif`,F0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k0=`#ifdef USE_IRIDESCENCE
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
#endif`,H0=`#ifdef USE_BUMPMAP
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
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,K0=`#define PI 3.141592653589793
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
} // validated`,J0=`vec3 transformedNormal = objectNormal;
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
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dg=`#ifdef USE_GRADIENTMAP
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
}`,pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vg=`#ifdef USE_ANISOTROPY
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
#endif`,_g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sg=`PhysicalMaterial material;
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
#endif`,wg=`uniform sampler2D dfgLUT;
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
}`,Eg=`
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fg=`#if defined( USE_POINTS_UV )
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
#endif`,Og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`#ifdef USE_MORPHTARGETS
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
#endif`,Vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$g=`#ifdef USE_NORMALMAP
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
#endif`,Kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ux=`float getShadowMask() {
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
}`,fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ax=`uniform sampler2D t2D;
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform float backgroundBlurriness;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`#include <common>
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
}`,Nx=`#if DEPTH_PACKING == 3200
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
}`,Dx=`#define DISTANCE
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
}`,Ux=`#define DISTANCE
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`uniform float scale;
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
}`,zx=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define LAMBERT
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
}`,Wx=`#define MATCAP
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
}`,Xx=`#define MATCAP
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
}`,qx=`#define NORMAL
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
}`,Yx=`#define NORMAL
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
}`,Zx=`#define PHONG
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
}`,$x=`#define PHONG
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
}`,Kx=`#define STANDARD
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
}`,Jx=`#define STANDARD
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
}`,jx=`#define TOON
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
}`,Qx=`#define TOON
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
}`,tv=`uniform float size;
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
}`,ev=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,rv=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:A0,alphahash_pars_fragment:R0,alphamap_fragment:C0,alphamap_pars_fragment:P0,alphatest_fragment:I0,alphatest_pars_fragment:L0,aomap_fragment:N0,aomap_pars_fragment:D0,batching_pars_vertex:U0,batching_vertex:F0,begin_vertex:O0,beginnormal_vertex:B0,bsdfs:z0,iridescence_fragment:k0,bumpmap_pars_fragment:H0,clipping_planes_fragment:G0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:W0,clipping_planes_vertex:X0,color_fragment:q0,color_pars_fragment:Y0,color_pars_vertex:Z0,color_vertex:$0,common:K0,defaultnormal_vertex:J0,displacementmap_pars_vertex:j0,displacementmap_vertex:Q0,emissivemap_fragment:tg,emissivemap_pars_fragment:eg,colorspace_fragment:ng,colorspace_pars_fragment:ig,envmap_fragment:sg,envmap_common_pars_fragment:rg,envmap_pars_fragment:ag,envmap_pars_vertex:og,envmap_physical_pars_fragment:vg,envmap_vertex:lg,fog_vertex:cg,fog_pars_vertex:hg,fog_fragment:ug,fog_pars_fragment:fg,gradientmap_pars_fragment:dg,lightmap_pars_fragment:pg,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:xg,lights_toon_fragment:_g,lights_toon_pars_fragment:yg,lights_phong_fragment:Mg,lights_phong_pars_fragment:bg,lights_physical_fragment:Sg,lights_physical_pars_fragment:wg,lights_fragment_begin:Eg,lights_fragment_maps:Tg,lights_fragment_end:Ag,lightprobes_pars_fragment:Rg,logdepthbuf_fragment:Cg,logdepthbuf_pars_fragment:Pg,logdepthbuf_pars_vertex:Ig,logdepthbuf_vertex:Lg,map_fragment:Ng,map_pars_fragment:Dg,map_particle_fragment:Ug,map_particle_pars_fragment:Fg,metalnessmap_fragment:Og,metalnessmap_pars_fragment:Bg,morphinstance_vertex:zg,morphcolor_vertex:kg,morphnormal_vertex:Hg,morphtarget_pars_vertex:Gg,morphtarget_vertex:Vg,normal_fragment_begin:Wg,normal_fragment_maps:Xg,normal_pars_fragment:qg,normal_pars_vertex:Yg,normal_vertex:Zg,normalmap_pars_fragment:$g,clearcoat_normal_fragment_begin:Kg,clearcoat_normal_fragment_maps:Jg,clearcoat_pars_fragment:jg,iridescence_pars_fragment:Qg,opaque_fragment:tx,packing:ex,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:sx,dithering_pars_fragment:rx,roughnessmap_fragment:ax,roughnessmap_pars_fragment:ox,shadowmap_pars_fragment:lx,shadowmap_pars_vertex:cx,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:fx,skinning_pars_vertex:dx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:xx,tonemapping_fragment:vx,tonemapping_pars_fragment:_x,transmission_fragment:yx,transmission_pars_fragment:Mx,uv_pars_fragment:bx,uv_pars_vertex:Sx,uv_vertex:wx,worldpos_vertex:Ex,background_vert:Tx,background_frag:Ax,backgroundCube_vert:Rx,backgroundCube_frag:Cx,cube_vert:Px,cube_frag:Ix,depth_vert:Lx,depth_frag:Nx,distance_vert:Dx,distance_frag:Ux,equirect_vert:Fx,equirect_frag:Ox,linedashed_vert:Bx,linedashed_frag:zx,meshbasic_vert:kx,meshbasic_frag:Hx,meshlambert_vert:Gx,meshlambert_frag:Vx,meshmatcap_vert:Wx,meshmatcap_frag:Xx,meshnormal_vert:qx,meshnormal_frag:Yx,meshphong_vert:Zx,meshphong_frag:$x,meshphysical_vert:Kx,meshphysical_frag:Jx,meshtoon_vert:jx,meshtoon_frag:Qx,points_vert:tv,points_frag:ev,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},La=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new sa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Zn(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Rs});r.uniforms.tEquirect.value=e;let a=new te(i,r),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Ke),new vr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},ac=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vr(1,10,null),this._boxMesh=new te(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ui||t.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oc(s,t,e){return new La(s,{minFilter:Fi,generateMipmaps:t,type:ai,colorSpace:bs,depthBuffer:e})}function wr(s,t,e){return new on({name:s,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:ln,blending:Rs,depthTest:!1,depthWrite:!1})}function Vd(s){return wr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wd(s){return wr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var av=256,Xd=256,ov=512,fu=class{constructor(t){this._cubeMapGenerator=new ac(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(nc(6/r),16),av),o=Math.min(2*a,Xd),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=oc(a,!1,!1),n.texture.minFilter=Ke);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=lv());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ui||t.mapping===is?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(nc(i),Xd),ov);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function lv(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},bi={basic:{uniforms:vn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:vn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:vn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:vn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:vn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:vn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:vn([Ot.points,Ot.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:vn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:vn([Ot.common,Ot.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:vn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:vn([Ot.sprite,Ot.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:vn([Ot.common,Ot.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:vn([Ot.lights,Ot.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};bi.physical={uniforms:vn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var sc={r:0,b:0,g:0},cv=new Gt,up=new oe;up.set(-1,0,0,0,1,0,0,0,1);function hv(s,t,e,n,i,r){let a=new Jt(0),o=i===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,p=null;function v(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Ui||x===is||x===ya||x===Ma)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=t.get(b)}return b}function m(w){let b=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let M=w.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==M){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new fu(s)),x.renderTarget=p.fromTexture(b,M,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(w){let b=!1,x=v(w);x===null?T(a,o):x&&x.isColor&&(T(x,1),b=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(w,b){let x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new te(new Zn(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Is(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,I,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cv.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(up),c.material.toneMapped=_e.getTransfer(x.colorSpace)!==Re,(u!==x||h!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new te(new Ye(2,2),new on({name:"BackgroundMaterial",uniforms:Is(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=_e.getTransfer(x.colorSpace)!==Re,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,b){w.getRGB(sc,eu(s)),e.buffers.color.setClear(sc.r,sc.g,sc.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,T(a,o)},render:g,addToRenderList:y,dispose:S}}function uv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(A,L,R,N,D){let z=!1,O=h(A,N,R,L);r!==O&&(r=O,c(r.object)),z=f(A,N,R,D),z&&p(A,N,R,D),D!==null&&t.update(D,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,S(A,L,R,N),D!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return s.createVertexArray()}function c(A){return s.bindVertexArray(A)}function u(A){return s.deleteVertexArray(A)}function h(A,L,R,N){let D=N.wireframe===!0,z=n[L.id];z===void 0&&(z={},n[L.id]=z);let O=A.isInstancedMesh===!0?A.id:0,X=z[O];X===void 0&&(X={},z[O]=X);let U=X[R.id];U===void 0&&(U={},X[R.id]=U);let F=U[D];return F===void 0&&(F=d(l()),U[D]=F),F}function d(A){let L=[],R=[],N=[];for(let D=0;D<e;D++)L[D]=0,R[D]=0,N[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:R,attributeDivisors:N,object:A,attributes:{},index:null}}function f(A,L,R,N){let D=r.attributes,z=L.attributes,O=0,X=R.getAttributes();for(let U in X)if(X[U].location>=0){let Z=D[U],Y=z[U];if(Y===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor)),Z===void 0||Z.attribute!==Y||Y&&Z.data!==Y.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function p(A,L,R,N){let D={},z=L.attributes,O=0,X=R.getAttributes();for(let U in X)if(X[U].location>=0){let Z=z[U];Z===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor));let Y={};Y.attribute=Z,Z&&Z.data&&(Y.data=Z.data),D[U]=Y,O++}r.attributes=D,r.attributesNum=O,r.index=N}function v(){let A=r.newAttributes;for(let L=0,R=A.length;L<R;L++)A[L]=0}function m(A){g(A,0)}function g(A,L){let R=r.newAttributes,N=r.enabledAttributes,D=r.attributeDivisors;R[A]=1,N[A]===0&&(s.enableVertexAttribArray(A),N[A]=1),D[A]!==L&&(s.vertexAttribDivisor(A,L),D[A]=L)}function y(){let A=r.newAttributes,L=r.enabledAttributes;for(let R=0,N=L.length;R<N;R++)L[R]!==A[R]&&(s.disableVertexAttribArray(R),L[R]=0)}function T(A,L,R,N,D,z,O){O===!0?s.vertexAttribIPointer(A,L,R,D,z):s.vertexAttribPointer(A,L,R,N,D,z)}function S(A,L,R,N){v();let D=N.attributes,z=R.getAttributes(),O=L.defaultAttributeValues;for(let X in z){let U=z[X];if(U.location>=0){let F=D[X];if(F===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(F=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(F=A.instanceColor)),F!==void 0){let Z=F.normalized,Y=F.itemSize,$=t.get(F);if($===void 0)continue;let B=$.buffer,W=$.type,j=$.bytesPerElement,rt=W===s.INT||W===s.UNSIGNED_INT||F.gpuType===_l;if(F.isInterleavedBufferAttribute){let J=F.data,lt=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Rt=F.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let xt=0;xt<U.locationSize;xt++)g(U.location+xt,J.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xt=0;xt<U.locationSize;xt++)m(U.location+xt);s.bindBuffer(s.ARRAY_BUFFER,B);for(let xt=0;xt<U.locationSize;xt++)T(U.location+xt,Y/U.locationSize,W,Z,lt*j,(Rt+Y/U.locationSize*xt)*j,rt)}else{if(F.isInstancedBufferAttribute){for(let J=0;J<U.locationSize;J++)g(U.location+J,F.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let J=0;J<U.locationSize;J++)m(U.location+J);s.bindBuffer(s.ARRAY_BUFFER,B);for(let J=0;J<U.locationSize;J++)T(U.location+J,Y/U.locationSize,W,Z,Y*j,Y/U.locationSize*J*j,rt)}}else if(O!==void 0){let Z=O[X];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(U.location,Z);break;case 3:s.vertexAttrib3fv(U.location,Z);break;case 4:s.vertexAttrib4fv(U.location,Z);break;default:s.vertexAttrib1fv(U.location,Z)}}}}y()}function w(){I();for(let A in n){let L=n[A];for(let R in L){let N=L[R];for(let D in N){let z=N[D];for(let O in z)u(z[O].object),delete z[O];delete N[D]}}delete n[A]}}function b(A){if(n[A.id]===void 0)return;let L=n[A.id];for(let R in L){let N=L[R];for(let D in N){let z=N[D];for(let O in z)u(z[O].object),delete z[O];delete N[D]}}delete n[A.id]}function x(A){for(let L in n){let R=n[L];for(let N in R){let D=R[N];if(D[A.id]===void 0)continue;let z=D[A.id];for(let O in z)u(z[O].object),delete z[O];delete D[A.id]}}}function M(A){for(let L in n){let R=n[L],N=A.isInstancedMesh===!0?A.id:0,D=R[N];if(D!==void 0){for(let z in D){let O=D[z];for(let X in O)u(O[X].object),delete O[X];delete D[z]}delete R[N],Object.keys(R).length===0&&delete n[L]}}}function I(){_(),a=!0,r!==i&&(r=i,c(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function fv(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==oi&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==kn&&x!==Hn&&!M&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ie("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:S,maxSamples:w,samples:b}}function pv(s){let t=this,e=null,n=0,i=!1,r=!1,a=new si,o=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=s.get(h);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,T=y*4,S=g.clippingState||null;l.value=S,S=u(p,d,T,f);for(let w=0;w!==T;++w)S[w]=e[w];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,p){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,S=f;T!==v;++T,S+=4)a.copy(h[T]).applyMatrix4(y,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var qd=256,mv=3,gv=20,fp=256,dp=16,xv=3,vv=new k,_v=new Jt,lc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ac(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=vv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(_v));let m=new vr(n,i,u);return m.position.copy(o),m.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qd,nc(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===is?this._setSize(t.image.length===0?qd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=oc(t,!1,!1),n=Math.log2(t)-mv;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yv(),this._integrationMaterial=Mv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/dp);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-xv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(fp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=bv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function yv(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fp}u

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
	`)}function Mv(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dp}},`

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
	`)}function bv(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gv}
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
	`)}function Sv(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ya||f===Ma)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new La(p.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ya||f===Ma,v=f===Ui||f===is;if(p||v){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new lc(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new lc(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===ya?d.mapping=Ui:f===Ma&&(d.mapping=is),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function wv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&mi("WebGLRenderer: "+n+" extension not supported."),i}}}function Ev(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function h(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,T=m.count>=65535?ta:Qr,S=new T(Math.ceil(y/3)*6,1),w=S.array;if(v!==null){let x=v.array;g=v.version;for(let M=0,I=0;M<y;M+=3){let _=x[M+0],A=x[M+1],L=x[M+2];w[I++]=_,w[I++]=A,w[I++]=A,w[I++]=L,w[I++]=L,w[I++]=_}}else{g=m.version;for(let x=0,M=0;x<y;x+=3){let I=x+0,_=x+1,A=x+2;w[M++]=I,w[M++]=_,w[M++]=_,w[M++]=A,w[M++]=A,w[M++]=I}}S.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,S)}function d(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in i){let v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Tv(s,t,e){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){s.drawElements(n,d,r,h*a),e.update(d,n,1)}function c(h,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,h*a,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Av(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Rv(s,t,e){let n=new WeakMap,i=new Ie;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let S=o.attributes.position.count*T,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let b=new Float32Array(S*w*4*h),x=new Kr(b,S,w,h);x.type=Hn,x.needsUpdate=!0;let M=T*4;for(let _=0;_<h;_++){let A=m[_],L=g[_],R=y[_],N=S*w*4*_;for(let D=0;D<A.count;D++){let z=D*M;f===!0&&(i.fromBufferAttribute(A,D),b[N+z+0]=i.x,b[N+z+1]=i.y,b[N+z+2]=i.z,b[N+z+3]=0),p===!0&&(i.fromBufferAttribute(L,D),b[N+z+4]=i.x,b[N+z+5]=i.y,b[N+z+6]=i.z,b[N+z+7]=0),v===!0&&(i.fromBufferAttribute(R,D),b[N+z+8]=i.x,b[N+z+9]=i.y,b[N+z+10]=i.z,b[N+z+11]=R.itemSize===4?i.w:1)}}d={count:h,texture:x,size:new Ct(S,w)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Cv(s,t,e,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Pv={[Nh]:"LINEAR_TONE_MAPPING",[Dh]:"REINHARD_TONE_MAPPING",[Uh]:"CINEON_TONE_MAPPING",[Fh]:"ACES_FILMIC_TONE_MAPPING",[Bh]:"AGX_TONE_MAPPING",[zh]:"NEUTRAL_TONE_MAPPING",[Oh]:"CUSTOM_TONE_MAPPING"};function Iv(s,t,e,n,i,r){let a=new an(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new he;u.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let h=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new te(u,h),f=new xr(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,T=[],S=!1,w=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let M=0;M<T.length;M++){let I=T[M];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){T=b,S=T.length>0&&T[0].isRenderPass===!0;let x=a.width,M=a.height;T.length>0&&o===null&&(o=new an(x,M,{type:ai,depthBuffer:!1,stencilBuffer:!1}),l=new an(x,M,{type:ai,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&T.some(_=>_.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ni(x,M),r===!0&&(c.format=yi,c.type=Ps)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let _=0;_<T.length;_++){let A=T[_];A.setSize&&A.setSize(x,M),I&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===_i&&T.length===0)return!1;if(y=x,x!==null){let M=x.width,I=x.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return S===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=_i,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),M=(x-w)/1e3;w=x;let I=a,_=o;for(let A=0;A<T.length;A++){let L=T[A];L.enabled!==!1&&(L.render(b,_,I,M),L.needsSwap!==!1&&(I=_,_=_===o?l:o))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,h.defines={},_e.getTransfer(p)===Re&&(h.defines.SRGB_TRANSFER="");let A=Pv[v];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(y),b.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var pp=new Tn,mp=new Ni(1,1),gp=new ra(1),xp=new Kr,vp=new Vo,_p=new sa,Yd=[],Zd=[],$d=new Float32Array(16),Kd=new Float32Array(9),Jd=new Float32Array(4);function Er(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Yd[i];if(r===void 0&&(r=new Float32Array(i),Yd[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function tn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function en(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function hc(s,t){let e=Zd[t];e===void 0&&(e=new Int32Array(t),Zd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Lv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Nv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;s.uniform2fv(this.addr,t),en(e,t)}}function Dv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;s.uniform3fv(this.addr,t),en(e,t)}}function Uv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;s.uniform4fv(this.addr,t),en(e,t)}}function Fv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Jd.set(n),s.uniformMatrix2fv(this.addr,!1,Jd),en(e,n)}}function Ov(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Kd.set(n),s.uniformMatrix3fv(this.addr,!1,Kd),en(e,n)}}function Bv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;$d.set(n),s.uniformMatrix4fv(this.addr,!1,$d),en(e,n)}}function zv(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function kv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;s.uniform2iv(this.addr,t),en(e,t)}}function Hv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;s.uniform3iv(this.addr,t),en(e,t)}}function Gv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;s.uniform4iv(this.addr,t),en(e,t)}}function Vv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Wv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;s.uniform2uiv(this.addr,t),en(e,t)}}function Xv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;s.uniform3uiv(this.addr,t),en(e,t)}}function qv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;s.uniform4uiv(this.addr,t),en(e,t)}}function uc(s){return s.version===0&&(s.compareFunction=Jh,s.needsUpdate=!0),s}function Yv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=uc(mp):r=pp,e.setTexture2D(t||r,i)}function Zv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||vp,i)}function $v(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=uc(gp):r=_p,e.setTextureCube(t||r,i)}function Kv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||xp,i)}function Jv(s){switch(s){case 5126:return Lv;case 35664:return Nv;case 35665:return Dv;case 35666:return Uv;case 35674:return Fv;case 35675:return Ov;case 35676:return Bv;case 5124:case 35670:return zv;case 35667:case 35671:return kv;case 35668:case 35672:return Hv;case 35669:case 35673:return Gv;case 5125:return Vv;case 36294:return Wv;case 36295:return Xv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Kv}}function jv(s,t){s.uniform1fv(this.addr,t)}function Qv(s,t){let e=Er(t,this.size,2);s.uniform2fv(this.addr,e)}function t_(s,t){let e=Er(t,this.size,3);s.uniform3fv(this.addr,e)}function e_(s,t){let e=Er(t,this.size,4);s.uniform4fv(this.addr,e)}function n_(s,t){let e=Er(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function i_(s,t){let e=Er(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function s_(s,t){let e=Er(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function r_(s,t){s.uniform1iv(this.addr,t)}function a_(s,t){s.uniform2iv(this.addr,t)}function o_(s,t){s.uniform3iv(this.addr,t)}function l_(s,t){s.uniform4iv(this.addr,t)}function c_(s,t){s.uniform1uiv(this.addr,t)}function h_(s,t){s.uniform2uiv(this.addr,t)}function u_(s,t){s.uniform3uiv(this.addr,t)}function f_(s,t){s.uniform4uiv(this.addr,t)}function d_(s,t,e){let n=this.cache,i=t.length,r=hc(e,i);tn(n,r)||(s.uniform1iv(this.addr,r),en(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=uc(mp):a=pp;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function p_(s,t,e){let n=this.cache,i=t.length,r=hc(e,i);tn(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||vp,r[a])}function m_(s,t,e){let n=this.cache,i=t.length,r=hc(e,i);tn(n,r)||(s.uniform1iv(this.addr,r),en(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=uc(gp):a=_p;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function g_(s,t,e){let n=this.cache,i=t.length,r=hc(e,i);tn(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||xp,r[a])}function x_(s){switch(s){case 5126:return jv;case 35664:return Qv;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}var du=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jv(e.type)}},pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x_(e.type)}},mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},hu=/(\w+)(\])?(\[|\.)?/g;function jd(s,t){s.seq.push(t),s.map[t.id]=t}function v_(s,t,e){let n=s.name,i=n.length;for(hu.lastIndex=0;;){let r=hu.exec(n),a=hu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){jd(e,c===void 0?new du(o,s,t):new pu(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new mu(o),jd(e,h)),e=h}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);v_(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Qd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var __=37297,y_=0;function M_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var tp=new oe;function b_(s){_e._getMatrix(tp,_e.workingColorSpace,s);let t=`mat3( ${tp.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(s)){case qr:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ep(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+M_(s.getShaderSource(t),o)}else return r}function S_(s,t){let e=b_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var w_={[Nh]:"Linear",[Dh]:"Reinhard",[Uh]:"Cineon",[Fh]:"ACESFilmic",[Bh]:"AgX",[zh]:"Neutral",[Oh]:"Custom"};function E_(s,t){let e=w_[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rc=new k;function T_(){_e.getLuminanceCoefficients(rc);let s=rc.x.toFixed(4),t=rc.y.toFixed(4),e=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function R_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ia(s){return s!==""}function np(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ip(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(s){return s.replace(P_,I_)}function I_(s,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gu(e)}var L_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(s){return s.replace(L_,N_)}function N_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function rp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var D_={[_a]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function U_(s){return D_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var F_={[is]:"ENVMAP_MODE_REFRACTION"};function O_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":F_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var B_={[Lh]:"ENVMAP_BLENDING_MULTIPLY",[vd]:"ENVMAP_BLENDING_MIX",[_d]:"ENVMAP_BLENDING_ADD"};function z_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":B_[s.combine]||"ENVMAP_BLENDING_NONE"}function k_(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=U_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=O_(e),h=z_(e),d=A_(e),f=R_(r),p=i.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ia).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ia).join(`
`),m.length>0&&(m+=`
`)):(v=[rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),m=[rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?ge.tonemapping_pars_fragment:"",e.toneMapping!==_i?E_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,S_("linearToOutputTexel",e.outputColorSpace),T_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),a=gu(a),a=np(a,e),a=ip(a,e),o=gu(o),o=np(o,e),o=ip(o,e),a=sp(a),o=sp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+a,T=g+m+o,S=Qd(i,i.VERTEX_SHADER,y),w=Qd(i,i.FRAGMENT_SHADER,T);i.attachShader(p,S),i.attachShader(p,w),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(_){if(s.debug.checkShaderErrors){let A=i.getProgramInfoLog(p)||"",L=i.getShaderInfoLog(S)||"",R=i.getShaderInfoLog(w)||"",N=A.trim(),D=L.trim(),z=R.trim(),O=!0,X=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,S,w);else{let U=ep(i,S,"vertex"),F=ep(i,w,"fragment");re("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+N+`
`+U+`
`+F)}else N!==""?ie("WebGLProgram: Program Info Log:",N):(D===""||z==="")&&(X=!1);X&&(_.diagnostics={runnable:O,programLog:N,vertexShader:{log:D,prefix:v},fragmentShader:{log:z,prefix:m}})}i.deleteShader(S),i.deleteShader(w),x=new Sr(i,p),M=C_(i,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(p,__)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=w,this}var H_=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vu(t),e.set(t,n)),n}},vu=class{constructor(t){this.id=H_++,this.code=t,this.usedTimes=0}};function G_(s){return s===ss||s===Ta||s===Aa}function V_(s,t,e,n,i,r){let a=new Jr,o=new xu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,I,_,A,L){let R=_.fog,N=A.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?_.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||D,z),X=d[x.type],U=n.precision;x.precision!==null&&(U=n.getMaxPrecision(x.precision),U!==x.precision&&ie("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));let F=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Z=F!==void 0?F.length:0,Y=0;N.morphAttributes.position!==void 0&&(Y=1),N.morphAttributes.normal!==void 0&&(Y=2),N.morphAttributes.color!==void 0&&(Y=3);let $,B,W,j;if(X){let It=bi[X];$=It.vertexShader,B=It.fragmentShader}else{$=x.vertexShader,B=x.fragmentShader;let It=o.getVertexShaderStage(x),ne=o.getFragmentShaderStage(x);o.update(x,It,ne),W=It.id,j=ne.id}let rt=s.getRenderTarget(),J=s.state.buffers.depth.getReversed(),lt=A.isInstancedMesh===!0,Rt=A.isBatchedMesh===!0,xt=!!x.map,Mt=!!x.matcap,yt=!!O,et=yt&&O.isPMREMTexture===!0,gt=!!x.aoMap,_t=!!x.lightMap,At=!!x.bumpMap&&x.wireframe===!1,wt=!!x.normalMap,kt=!!x.displacementMap,Ft=!!x.emissiveMap,Lt=!!x.metalnessMap,Bt=!!x.roughnessMap,Xt=x.anisotropy>0,V=x.clearcoat>0,Ee=x.diffuseRoughness>0,se=x.dispersion>0,me=x.retroreflectivity>0,Et=x.iridescence>0,Wt=x.sheen>0,ct=x.transmission>0,mt=Xt&&!!x.anisotropyMap,P=V&&!!x.clearcoatMap,E=V&&!!x.clearcoatNormalMap,G=V&&!!x.clearcoatRoughnessMap,pt=Ee&&!!x.diffuseRoughnessMap,st=Et&&!!x.iridescenceMap,Q=Et&&!!x.iridescenceThicknessMap,vt=Wt&&!!x.sheenColorMap,at=Wt&&!!x.sheenRoughnessMap,dt=!!x.specularMap,Pt=!!x.specularColorMap,Vt=!!x.specularIntensityMap,H=ct&&!!x.transmissionMap,ht=ct&&!!x.thicknessMap,St=!!x.gradientMap,Tt=!!x.alphaMap,it=x.alphaTest>0,bt=!!x.alphaHash,Ht=!!x.extensions,ut=_i;x.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ut=s.toneMapping);let qt=et?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ut={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:$,fragmentShader:B,defines:x.defines,customVertexShaderID:W,customFragmentShaderID:j,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:Rt,batchingColor:Rt&&A._colorsTexture!==null,instancing:lt,instancingColor:lt&&A.instanceColor!==null,instancingMorph:lt&&A.morphTexture!==null,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:xt,matcap:Mt,envMap:yt,envMapMode:yt&&O.mapping,envMapPMREM:et,envMapMaxLod:et?qt.length-1:null,envMapSize:et?qt[0].width:null,aoMap:gt,lightMap:_t,bumpMap:At,normalMap:wt,displacementMap:kt,emissiveMap:Ft,normalMapObjectSpace:wt&&x.normalMapType===bd,normalMapTangentSpace:wt&&x.normalMapType===Zh,packedNormalMap:wt&&x.normalMapType===Zh&&G_(x.normalMap.format),metalnessMap:Lt,roughnessMap:Bt,anisotropy:Xt,anisotropyMap:mt,clearcoat:V,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Ee,diffuseRoughnessMap:pt,dispersion:se,retroreflection:me,iridescence:Et,iridescenceMap:st,iridescenceThicknessMap:Q,sheen:Wt,sheenColorMap:vt,sheenRoughnessMap:at,specularMap:dt,specularColorMap:Pt,specularIntensityMap:Vt,transmission:ct,transmissionMap:H,thicknessMap:ht,gradientMap:St,opaque:x.transparent===!1&&x.blending===yr&&x.alphaToCoverage===!1,alphaMap:Tt,alphaTest:it,alphaHash:bt,combine:x.combine,mapUv:xt&&f(x.map.channel),aoMapUv:gt&&f(x.aoMap.channel),lightMapUv:_t&&f(x.lightMap.channel),bumpMapUv:At&&f(x.bumpMap.channel),normalMapUv:wt&&f(x.normalMap.channel),displacementMapUv:kt&&f(x.displacementMap.channel),emissiveMapUv:Ft&&f(x.emissiveMap.channel),metalnessMapUv:Lt&&f(x.metalnessMap.channel),roughnessMapUv:Bt&&f(x.roughnessMap.channel),anisotropyMapUv:mt&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:at&&f(x.sheenRoughnessMap.channel),specularMapUv:dt&&f(x.specularMap.channel),specularColorMapUv:Pt&&f(x.specularColorMap.channel),specularIntensityMapUv:Vt&&f(x.specularIntensityMap.channel),transmissionMapUv:H&&f(x.transmissionMap.channel),thicknessMapUv:ht&&f(x.thicknessMap.channel),alphaMapUv:Tt&&f(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(wt||Xt),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!N.attributes.uv&&(xt||Tt),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&wt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:J,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:Y,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:xt&&x.map.isVideoTexture===!0&&_e.getTransfer(x.map.colorSpace)===Re,decodeVideoTextureEmissive:Ft&&x.emissiveMap.isVideoTexture===!0&&_e.getTransfer(x.emissiveMap.colorSpace)===Re,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xe,flipSided:x.side===ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ht&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&x.extensions.multiDraw===!0||Rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)M.push(I),M.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let M=d[x.type],I;if(M){let _=bi[M];I=kd.clone(_.uniforms)}else I=x.uniforms;return I}function T(x,M){let I=u.get(M);return I!==void 0?++I.usedTimes:(I=new k_(s,M,x,i),c.push(I),u.set(M,I)),I}function S(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:b}}function W_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function X_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ap(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function op(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,m,g){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},s[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,f,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let T=o(d,f,p,v,m,g);p.transmission>0?n.push(T):p.transparent===!0?i.push(T):e.push(T)}function c(d,f,p,v,m,g){let y=o(d,f,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function u(d,f){e.length>1&&e.sort(d||X_),n.length>1&&n.sort(f||ap),i.length>1&&i.sort(f||ap)}function h(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function q_(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new op,s.set(n,[a])):i>=r.length?(a=new op,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Y_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Jt};break;case"SpotLight":e={position:new k,direction:new k,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function Z_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var $_=0;function K_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function J_(s){let t=new Y_,e=Z_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new k,r=new Gt,a=new Gt;function o(c){let u=0,h=0,d=0,f=0,p=0,v=0,m=0,g=0,y=0,T=0,S=0,w=0,b=0,x=0,M=0,I=0;c.sort(K_);for(let A=0,L=c.length;A<L;A++){let R=c[A],N=R.color,D=R.intensity,z=R.distance,O=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ss?O=R.shadow.map.texture:O=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=N.r*D,h+=N.g*D,d+=N.b*D;else if(R.isSunLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let U=R.shadow,F=e.get(R);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[p]=F,n.sunShadowMap[p]=O;let Z=U.getViewportCount();for(let Y=0;Y<Z;Y++)n.sunShadowMatrix[v+Y]=U.getMatrix(Y),n.sunShadowCascade[v+Y]=U._cascadeData[Y];v+=Z,p++}n.sun[f]=X,f++}else if(R.isDirectionalLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let U=R.shadow,F=e.get(R);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,n.directionalShadow[m]=F,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=R.shadow.matrix,w++}n.directional[m]=X,m++}else if(R.isSpotLight){let X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(N).multiplyScalar(D),X.distance=z,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[y]=X;let U=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,U.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[y]=U.matrix,R.castShadow){let F=e.get(R);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,n.spotShadow[y]=F,n.spotShadowMap[y]=O,x++}y++}else if(R.isRectAreaLight){let X=t.get(R);X.color.copy(N).multiplyScalar(D),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[T]=X,T++}else if(R.isPointLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let U=R.shadow,F=e.get(R);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,F.shadowCameraNear=U.camera.near,F.shadowCameraFar=U.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=X,g++}else if(R.isHemisphereLight){let X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(D),X.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[S]=X,S++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let _=n.hash;(_.sunLength!==f||_.directionalLength!==m||_.pointLength!==g||_.spotLength!==y||_.rectAreaLength!==T||_.hemiLength!==S||_.numSunShadows!==p||_.numDirectionalShadows!==w||_.numPointShadows!==b||_.numSpotShadows!==x||_.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,_.sunLength=f,_.directionalLength=m,_.pointLength=g,_.spotLength=y,_.rectAreaLength=T,_.hemiLength=S,_.numSunShadows=p,_.numDirectionalShadows=w,_.numPointShadows=b,_.numSpotShadows=x,_.numSpotMaps=M,n.version=$_++)}function l(c,u){let h=0,d=0,f=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let S=c[y];if(S.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),h++}else if(S.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),d++}else if(S.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function lp(s){let t=new J_(s),e=[],n=[],i=[];function r(h){u.camera=h,e.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),i.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function j_(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new lp(s),t.set(i,[o])):r>=a.length?(o=new lp(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t1=`uniform sampler2D shadow_pass;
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
}`,e1=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],n1=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],cp=new Gt,Pa=new k,uu=new k;function i1(s,t,e){let n=new ws,i=new Ct,r=new Ct,a=new Ie,o=new sl,l=new rl,c={},u=e.maxTextureSize,h={[ns]:ln,[ln]:ns,[xe]:xe},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Q_,fragmentShader:t1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new he;p.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new te(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let g=this.type;this.render=function(b,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Qf&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);let I=s.getRenderTarget(),_=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Rs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let R=g!==this.type;R&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(D=>D.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,D=b.length;N<D;N++){let z=b[N],O=z.shadow;if(O===void 0){ie("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let X=O.getFrameExtents();i.multiply(X),r.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/X.x),i.x=r.x*X.x,O.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/X.y),i.y=r.y*X.y,O.mapSize.y=r.y));let U=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=U,O.map===null||R===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===_r){if(z.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new an(i.x,i.y,{format:ss,type:ai,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new Ni(i.x,i.y,Hn),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=gi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ke,O.map.depthTexture.magFilter=ke}else z.isPointLight?(O.map=new La(i.x),O.map.depthTexture=new ra(i.x,ri)):(O.map=new an(i.x,i.y),O.map.depthTexture=new Ni(i.x,i.y,ri)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=gi,this.type===_a?(O.map.depthTexture.compareFunction=U?Kh:$h,O.map.depthTexture.minFilter=Ke,O.map.depthTexture.magFilter=Ke):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ke,O.map.depthTexture.magFilter=ke);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let F=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();z.isPointLight!==!0&&O.updateMatrices(z,M);let Z=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let Y=0;Y<F;Y++){let $=O.getCamera(Y);if(z.isPointLight){let B=O.camera,W=O.matrix,j=z.distance||B.far;j!==B.far&&(B.far=j,B.updateProjectionMatrix()),Pa.setFromMatrixPosition(z.matrixWorld),B.position.copy(Pa),uu.copy(B.position),uu.add(e1[Y]),B.up.copy(n1[Y]),B.lookAt(uu),B.updateMatrixWorld(),W.makeTranslation(-Pa.x,-Pa.y,-Pa.z),cp.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),O._frustum.setFromProjectionMatrix(cp,B.coordinateSystem,B.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,Y),s.clear();else{Y===0&&(s.setRenderTarget(O.map),s.clear());let B=O.getViewport(Y);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),L.viewport(a)}n=O.getFrustum(Y),S(x,M,$,z,Z,this.type)}O.isPointLightShadow!==!0&&this.type===_r&&y(O,M),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(I,_,A)};function y(b,x){let M=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new an(i.x,i.y,{format:ss,type:ai}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,M,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,M,f,v,null)}function T(b,x,M,I){let _=null,A=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)_=A;else if(_=M.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=_.uuid,R=x.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let D=N[R];D===void 0&&(D=_.clone(),N[R]=D,x.addEventListener("dispose",w)),_=D}if(_.visible=x.visible,_.wireframe=x.wireframe,I===_r?_.side=x.shadowSide!==null?x.shadowSide:x.side:_.side=x.shadowSide!==null?x.shadowSide:h[x.side],_.alphaMap=x.alphaMap,_.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,_.map=x.map,_.clipShadows=x.clipShadows,_.clippingPlanes=x.clippingPlanes,_.clipIntersection=x.clipIntersection,_.displacementMap=x.displacementMap,_.displacementScale=x.displacementScale,_.displacementBias=x.displacementBias,_.wireframeLinewidth=x.wireframeLinewidth,_.linewidth=x.linewidth,M.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=s.properties.get(_);L.light=M}return _}function S(b,x,M,I,_,A){if(b.visible===!1)return;if(b.layers.test(_)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===_r)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let N=t.update(b),D=b.material;if(Array.isArray(D)){let z=N.groups;for(let O=0,X=z.length;O<X;O++){let U=z[O],F=D[U.materialIndex];if(F&&F.visible){let Z=T(b,F,I,A);b.onBeforeShadow(s,b,x,M,N,Z,U),s.renderBufferDirect(M,null,N,Z,b,U),b.onAfterShadow(s,b,x,M,N,Z,U)}}}else if(D.visible){let z=T(b,D,I,A);b.onBeforeShadow(s,b,x,M,N,z,null),s.renderBufferDirect(M,null,N,z,b,null),b.onAfterShadow(s,b,x,M,N,z,null)}}let R=b.children;for(let N=0,D=R.length;N<D;N++)S(R[N],x,M,I,_,A)}function w(b){b.target.removeEventListener("dispose",w);for(let M in c){let I=c[M],_=b.target.uuid;_ in I&&(I[_].dispose(),delete I[_])}}}function s1(s,t){function e(){let H=!1,ht=new Ie,St=null,Tt=new Ie(0,0,0,0);return{setMask:function(it){St!==it&&!H&&(s.colorMask(it,it,it,it),St=it)},setLocked:function(it){H=it},setClear:function(it,bt,Ht,ut,qt){qt===!0&&(it*=ut,bt*=ut,Ht*=ut),ht.set(it,bt,Ht,ut),Tt.equals(ht)===!1&&(s.clearColor(it,bt,Ht,ut),Tt.copy(ht))},reset:function(){H=!1,St=null,Tt.set(-1,0,0,0)}}}function n(){let H=!1,ht=!1,St=null,Tt=null,it=null;return{setReversed:function(bt){if(ht!==bt){let Ht=t.get("EXT_clip_control");bt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),ht=bt;let ut=it;it=null,this.setClear(ut)}},getReversed:function(){return ht},setTest:function(bt){bt?J(s.DEPTH_TEST):lt(s.DEPTH_TEST)},setMask:function(bt){St!==bt&&!H&&(s.depthMask(bt),St=bt)},setFunc:function(bt){if(ht&&(bt=Ld[bt]),Tt!==bt){switch(bt){case Io:s.depthFunc(s.NEVER);break;case Lo:s.depthFunc(s.ALWAYS);break;case No:s.depthFunc(s.LESS);break;case or:s.depthFunc(s.LEQUAL);break;case Do:s.depthFunc(s.EQUAL);break;case Uo:s.depthFunc(s.GEQUAL);break;case Fo:s.depthFunc(s.GREATER);break;case Oo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Tt=bt}},setLocked:function(bt){H=bt},setClear:function(bt){it!==bt&&(it=bt,ht&&(bt=1-bt),s.clearDepth(bt))},reset:function(){H=!1,St=null,Tt=null,it=null,ht=!1}}}function i(){let H=!1,ht=null,St=null,Tt=null,it=null,bt=null,Ht=null,ut=null,qt=null;return{setTest:function(Ut){H||(Ut?J(s.STENCIL_TEST):lt(s.STENCIL_TEST))},setMask:function(Ut){ht!==Ut&&!H&&(s.stencilMask(Ut),ht=Ut)},setFunc:function(Ut,It,ne){(St!==Ut||Tt!==It||it!==ne)&&(s.stencilFunc(Ut,It,ne),St=Ut,Tt=It,it=ne)},setOp:function(Ut,It,ne){(bt!==Ut||Ht!==It||ut!==ne)&&(s.stencilOp(Ut,It,ne),bt=Ut,Ht=It,ut=ne)},setLocked:function(Ut){H=Ut},setClear:function(Ut){qt!==Ut&&(s.clearStencil(Ut),qt=Ut)},reset:function(){H=!1,ht=null,St=null,Tt=null,it=null,bt=null,Ht=null,ut=null,qt=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,T=null,S=null,w=null,b=null,x=null,M=new Jt(0,0,0),I=0,_=!1,A=null,L=null,R=null,N=null,D=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,X=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(U)[1]),O=X>=1):U.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),O=X>=2);let F=null,Z={},Y=s.getParameter(s.SCISSOR_BOX),$=s.getParameter(s.VIEWPORT),B=new Ie().fromArray(Y),W=new Ie().fromArray($);function j(H,ht,St,Tt){let it=new Uint8Array(4),bt=s.createTexture();s.bindTexture(H,bt),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ht=0;Ht<St;Ht++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(ht,0,s.RGBA,1,1,Tt,0,s.RGBA,s.UNSIGNED_BYTE,it):s.texImage2D(ht+Ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,it);return bt}let rt={};rt[s.TEXTURE_2D]=j(s.TEXTURE_2D,s.TEXTURE_2D,1),rt[s.TEXTURE_CUBE_MAP]=j(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[s.TEXTURE_2D_ARRAY]=j(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),rt[s.TEXTURE_3D]=j(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(s.DEPTH_TEST),a.setFunc(or),wt(!1),kt(Ah),J(s.CULL_FACE),_t(Rs);function J(H){u[H]!==!0&&(s.enable(H),u[H]=!0)}function lt(H){u[H]!==!1&&(s.disable(H),u[H]=!1)}function Rt(H,ht){return H===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===ht&&d[s.READ_FRAMEBUFFER]===ht?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ht),d[s.DRAW_FRAMEBUFFER]=ht,d[s.READ_FRAMEBUFFER]=ht,!0):d[H]===ht?!1:(s.bindFramebuffer(H,ht),d[H]=ht,!0)}function xt(H){return H===s.FRAMEBUFFER&&(H=s.DRAW_FRAMEBUFFER),d[H]||null}function Mt(H,ht){let St=p,Tt=!1;if(H){St=f.get(ht),St===void 0&&(St=[],f.set(ht,St));let it=H.textures;if(St.length!==it.length||St[0]!==s.COLOR_ATTACHMENT0){for(let bt=0,Ht=it.length;bt<Ht;bt++)St[bt]=s.COLOR_ATTACHMENT0+bt;St.length=it.length,Tt=!0}}else St[0]!==s.BACK&&(St[0]=s.BACK,Tt=!0);Tt&&s.drawBuffers(St)}function yt(H){return v!==H?(s.useProgram(H),v=H,!0):!1}let et={[Cs]:s.FUNC_ADD,[ed]:s.FUNC_SUBTRACT,[nd]:s.FUNC_REVERSE_SUBTRACT};et[id]=s.MIN,et[sd]=s.MAX;let gt={[rd]:s.ZERO,[ad]:s.ONE,[od]:s.SRC_COLOR,[Ph]:s.SRC_ALPHA,[dd]:s.SRC_ALPHA_SATURATE,[ud]:s.DST_COLOR,[cd]:s.DST_ALPHA,[ld]:s.ONE_MINUS_SRC_COLOR,[Ih]:s.ONE_MINUS_SRC_ALPHA,[fd]:s.ONE_MINUS_DST_COLOR,[hd]:s.ONE_MINUS_DST_ALPHA,[pd]:s.CONSTANT_COLOR,[md]:s.ONE_MINUS_CONSTANT_COLOR,[gd]:s.CONSTANT_ALPHA,[xd]:s.ONE_MINUS_CONSTANT_ALPHA};function _t(H,ht,St,Tt,it,bt,Ht,ut,qt,Ut){if(H===Rs){m===!0&&(lt(s.BLEND),m=!1);return}if(m===!1&&(J(s.BLEND),m=!0),H!==td){if(H!==g||Ut!==_){if((y!==Cs||w!==Cs)&&(s.blendEquation(s.FUNC_ADD),y=Cs,w=Cs),Ut)switch(H){case yr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mr:s.blendFunc(s.ONE,s.ONE);break;case Rh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ch:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:re("WebGLState: Invalid blending: ",H);break}else switch(H){case yr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Rh:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",H);break}T=null,S=null,b=null,x=null,M.set(0,0,0),I=0,g=H,_=Ut}return}it=it||ht,bt=bt||St,Ht=Ht||Tt,(ht!==y||it!==w)&&(s.blendEquationSeparate(et[ht],et[it]),y=ht,w=it),(St!==T||Tt!==S||bt!==b||Ht!==x)&&(s.blendFuncSeparate(gt[St],gt[Tt],gt[bt],gt[Ht]),T=St,S=Tt,b=bt,x=Ht),(ut.equals(M)===!1||qt!==I)&&(s.blendColor(ut.r,ut.g,ut.b,qt),M.copy(ut),I=qt),g=H,_=!1}function At(H,ht){H.side===xe?lt(s.CULL_FACE):J(s.CULL_FACE);let St=H.side===ln;ht&&(St=!St),wt(St),H.blending===yr&&H.transparent===!1?_t(Rs):_t(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Tt=H.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Lt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function wt(H){A!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),A=H)}function kt(H){H!==Jf?(J(s.CULL_FACE),H!==L&&(H===Ah?s.cullFace(s.BACK):H===jf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):lt(s.CULL_FACE),L=H}function Ft(H){H!==R&&(O&&s.lineWidth(H),R=H)}function Lt(H,ht,St){H?(J(s.POLYGON_OFFSET_FILL),(N!==ht||D!==St)&&(N=ht,D=St,a.getReversed()&&(ht=-ht,St=-St),s.polygonOffset(ht,St))):lt(s.POLYGON_OFFSET_FILL)}function Bt(H){H?J(s.SCISSOR_TEST):lt(s.SCISSOR_TEST)}function Xt(H){H===void 0&&(H=s.TEXTURE0+z-1),F!==H&&(s.activeTexture(H),F=H)}function V(H,ht,St){St===void 0&&(F===null?St=s.TEXTURE0+z-1:St=F);let Tt=Z[St];Tt===void 0&&(Tt={type:void 0,texture:void 0},Z[St]=Tt),(Tt.type!==H||Tt.texture!==ht)&&(F!==St&&(s.activeTexture(St),F=St),s.bindTexture(H,ht||rt[H]),Tt.type=H,Tt.texture=ht)}function Ee(){let H=Z[F];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function se(){try{s.compressedTexImage2D(...arguments)}catch(H){re("WebGLState:",H)}}function me(){try{s.compressedTexImage3D(...arguments)}catch(H){re("WebGLState:",H)}}function Et(){try{s.texSubImage2D(...arguments)}catch(H){re("WebGLState:",H)}}function Wt(){try{s.texSubImage3D(...arguments)}catch(H){re("WebGLState:",H)}}function ct(){try{s.compressedTexSubImage2D(...arguments)}catch(H){re("WebGLState:",H)}}function mt(){try{s.compressedTexSubImage3D(...arguments)}catch(H){re("WebGLState:",H)}}function P(){try{s.texStorage2D(...arguments)}catch(H){re("WebGLState:",H)}}function E(){try{s.texStorage3D(...arguments)}catch(H){re("WebGLState:",H)}}function G(){try{s.texImage2D(...arguments)}catch(H){re("WebGLState:",H)}}function pt(){try{s.texImage3D(...arguments)}catch(H){re("WebGLState:",H)}}function st(H){return h[H]!==void 0?h[H]:s.getParameter(H)}function Q(H,ht){h[H]!==ht&&(s.pixelStorei(H,ht),h[H]=ht)}function vt(H){B.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),B.copy(H))}function at(H){W.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),W.copy(H))}function dt(H,ht){let St=c.get(ht);St===void 0&&(St=new WeakMap,c.set(ht,St));let Tt=St.get(H);Tt===void 0&&(Tt=s.getUniformBlockIndex(ht,H.name),s.uniformBlockBinding(ht,Tt,Tt),St.set(H,Tt))}function Pt(H,ht,St){let it=c.get(ht).get(H);l[it]!==St&&(s.bindBufferBase(s.UNIFORM_BUFFER,it,St),l[it]=St)}function Vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},F=null,Z={},d={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,T=null,S=null,w=null,b=null,x=null,M=new Jt(0,0,0),I=0,_=!1,A=null,L=null,R=null,N=null,D=null,B.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:lt,bindFramebuffer:Rt,getBoundFramebuffer:xt,drawBuffers:Mt,useProgram:yt,setBlending:_t,setMaterial:At,setFlipSided:wt,setCullFace:kt,setLineWidth:Ft,setPolygonOffset:Lt,setScissorTest:Bt,activeTexture:Xt,bindTexture:V,unbindTexture:Ee,compressedTexImage2D:se,compressedTexImage3D:me,texImage2D:G,texImage3D:pt,pixelStorei:Q,getParameter:st,updateUBOMapping:dt,uniformBlockBinding:Pt,texStorage2D:P,texStorage3D:E,texSubImage2D:Et,texSubImage3D:Wt,compressedTexSubImage2D:ct,compressedTexSubImage3D:mt,scissor:vt,viewport:at,reset:Vt}}function r1(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return m?new OffscreenCanvas(P,E):Zr("canvas")}function y(P,E,G){let pt=1,st=mt(P);if((st.width>G||st.height>G)&&(pt=G/Math.max(st.width,st.height)),pt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Q=Math.floor(pt*st.width),vt=Math.floor(pt*st.height);d===void 0&&(d=g(Q,vt));let at=E?g(Q,vt):d;return at.width=Q,at.height=vt,at.getContext("2d").drawImage(P,0,0,Q,vt),ie("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Q+"x"+vt+")."),at}else return"data"in P&&ie("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function T(P){return P.type===Hn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function S(P){s.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(P,E,G,pt,st,Q=!1){if(P!==null){if(s[P]!==void 0)return s[P];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let vt;pt&&(vt=t.get("EXT_texture_norm16"),vt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=E;if(E===s.RED&&(G===s.FLOAT&&(at=s.R32F),G===s.HALF_FLOAT&&(at=s.R16F),G===s.UNSIGNED_BYTE&&(at=s.R8),G===s.UNSIGNED_SHORT&&vt&&(at=vt.R16_EXT),G===s.SHORT&&vt&&(at=vt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(at=s.R8UI),G===s.UNSIGNED_SHORT&&(at=s.R16UI),G===s.UNSIGNED_INT&&(at=s.R32UI),G===s.BYTE&&(at=s.R8I),G===s.SHORT&&(at=s.R16I),G===s.INT&&(at=s.R32I)),E===s.RG&&(G===s.FLOAT&&(at=s.RG32F),G===s.HALF_FLOAT&&(at=s.RG16F),G===s.UNSIGNED_BYTE&&(at=s.RG8),G===s.UNSIGNED_SHORT&&vt&&(at=vt.RG16_EXT),G===s.SHORT&&vt&&(at=vt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(at=s.RG8UI),G===s.UNSIGNED_SHORT&&(at=s.RG16UI),G===s.UNSIGNED_INT&&(at=s.RG32UI),G===s.BYTE&&(at=s.RG8I),G===s.SHORT&&(at=s.RG16I),G===s.INT&&(at=s.RG32I)),E===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(at=s.RGB8UI),G===s.UNSIGNED_SHORT&&(at=s.RGB16UI),G===s.UNSIGNED_INT&&(at=s.RGB32UI),G===s.BYTE&&(at=s.RGB8I),G===s.SHORT&&(at=s.RGB16I),G===s.INT&&(at=s.RGB32I)),E===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(at=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(at=s.RGBA16UI),G===s.UNSIGNED_INT&&(at=s.RGBA32UI),G===s.BYTE&&(at=s.RGBA8I),G===s.SHORT&&(at=s.RGBA16I),G===s.INT&&(at=s.RGBA32I)),E===s.RGB&&(G===s.UNSIGNED_SHORT&&vt&&(at=vt.RGB16_EXT),G===s.SHORT&&vt&&(at=vt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(at=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(at=s.R11F_G11F_B10F)),E===s.RGBA){let dt=Q?qr:_e.getTransfer(st);G===s.FLOAT&&(at=s.RGBA32F),G===s.HALF_FLOAT&&(at=s.RGBA16F),G===s.UNSIGNED_BYTE&&(at=dt===Re?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&vt&&(at=vt.RGBA16_EXT),G===s.SHORT&&vt&&(at=vt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function x(P,E){let G;return P?E===null||E===ri||E===Ps?G=s.DEPTH24_STENCIL8:E===Hn?G=s.DEPTH32F_STENCIL8:E===br&&(G=s.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ri||E===Ps?G=s.DEPTH_COMPONENT24:E===Hn?G=s.DEPTH_COMPONENT32F:E===br&&(G=s.DEPTH_COMPONENT16),G}function M(P,E){return T(P)===!0||P.isFramebufferTexture&&P.minFilter!==ke&&P.minFilter!==Ke?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function I(P){let E=new WeakRef(P);n.get(P).__ref=E,p.add(E),v.register(P,E,E)}function _(P){let E=n.get(P).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function A(P){R(P.target)}function L(P){N(P.target)}function R(P){P.removeEventListener("dispose",A),_(P),z(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function N(P){P.removeEventListener("dispose",L),_(P),X(P)}function D(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):R(E))}p.clear(),h.clear()}function z(P){let E=n.get(P);if(E.__webglInit===void 0)return;let G=P.source,pt=f.get(G);if(pt){let st=pt[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&O(P),Object.keys(pt).length===0&&f.delete(G)}n.remove(P)}function O(P){let E=n.get(P);s.deleteTexture(E.__webglTexture);let G=P.source,pt=f.get(G);delete pt[E.__cacheKey],a.memory.textures--}function X(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&R(G),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let Q=0;Q<E.__webglFramebuffer[st].length;Q++)s.deleteFramebuffer(E.__webglFramebuffer[st][Q]);else s.deleteFramebuffer(E.__webglFramebuffer[st]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)s.deleteFramebuffer(E.__webglFramebuffer[st]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let st=0;st<E.__webglColorRenderbuffer.length;st++)E.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[st]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let pt=P.textures;for(let st=0,Q=pt.length;st<Q;st++){let vt=n.get(pt[st]);vt.__webglTexture&&(s.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(pt[st])}n.remove(P)}let U=0;function F(){U=0}function Z(){return U}function Y(P){U=P}function $(){let P=U;return P>=i.maxTextures&&ie("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),U+=1,P}function B(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function W(P,E){let G=n.get(P);if(P.isVideoTexture&&Wt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let pt=P.image;if(pt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(G,P,E);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+E)}function j(P,E){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){_t(G,P,E);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+E)}function rt(P,E){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){_t(G,P,E);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+E)}function J(P,E){let G=n.get(P);if(P.version>0&&G.__version!==P.version){At(G,P,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+E)}let lt={[lr]:s.REPEAT,[pi]:s.CLAMP_TO_EDGE,[Bo]:s.MIRRORED_REPEAT},Rt={[ke]:s.NEAREST,[vl]:s.NEAREST_MIPMAP_NEAREST,[Hh]:s.NEAREST_MIPMAP_LINEAR,[Ke]:s.LINEAR,[yd]:s.LINEAR_MIPMAP_NEAREST,[Fi]:s.LINEAR_MIPMAP_LINEAR},xt={[wd]:s.NEVER,[Jh]:s.ALWAYS,[Ed]:s.LESS,[$h]:s.LEQUAL,[Td]:s.EQUAL,[Kh]:s.GEQUAL,[Ad]:s.GREATER,[Rd]:s.NOTEQUAL};function Mt(P,E){let G=E.magFilter,pt=E.minFilter;if(E.type===Hn&&E.format!==gi&&E.format!==yi&&t.has("OES_texture_float_linear")===!1&&((G!==ke||pt!==ke&&pt!==vl)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ke,pt=pt!==ke&&pt!==Ke&&E.mipmaps.length>0?vl:ke),s.texParameteri(P,s.TEXTURE_WRAP_S,lt[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,lt[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,lt[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Rt[G]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Rt[pt]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,xt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ke||E.minFilter!==Hh&&E.minFilter!==Fi||E.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function yt(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",A),I(E));let pt=E.source,st=f.get(pt);st===void 0&&(st={},f.set(pt,st));let Q=B(E);if(Q!==P.__cacheKey){st[Q]===void 0&&(st[Q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),st[Q].usedTimes++;let vt=st[P.__cacheKey];vt!==void 0&&(st[P.__cacheKey].usedTimes--,vt.usedTimes===0&&O(E)),P.__cacheKey=Q,P.__webglTexture=st[Q].texture}return G}function et(P,E,G){return Math.floor(Math.floor(P/G)/E)}function gt(P,E,G,pt){let Q=P.updateRanges;if(Q.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,G,pt,E.data);else{Q.sort((Vt,H)=>Vt.start-H.start);let vt=0;for(let Vt=1;Vt<Q.length;Vt++){let H=Q[vt],ht=Q[Vt],St=H.start+H.count,Tt=et(ht.start,E.width,4),it=et(H.start,E.width,4);ht.start<=St+1&&Tt===it&&et(ht.start+ht.count-1,E.width,4)===Tt?H.count=Math.max(H.count,ht.start+ht.count-H.start):(++vt,Q[vt]=ht)}Q.length=vt+1;let at=e.getParameter(s.UNPACK_ROW_LENGTH),dt=e.getParameter(s.UNPACK_SKIP_PIXELS),Pt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Vt=0,H=Q.length;Vt<H;Vt++){let ht=Q[Vt],St=Math.floor(ht.start/4),Tt=Math.ceil(ht.count/4),it=St%E.width,bt=Math.floor(St/E.width),Ht=Tt,ut=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(s.TEXTURE_2D,0,it,bt,Ht,ut,G,pt,E.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,at),e.pixelStorei(s.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Pt)}}function _t(P,E,G){let pt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pt=s.TEXTURE_3D);let st=yt(P,E),Q=E.source;e.bindTexture(pt,P.__webglTexture,s.TEXTURE0+G);let vt=n.get(Q);if(Q.version!==vt.__version||st===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ut=_e.getPrimaries(_e.workingColorSpace),qt=E.colorSpace===Oi?null:_e.getPrimaries(E.colorSpace),Ut=E.colorSpace===Oi||ut===qt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let dt=y(E.image,!1,i.maxTextureSize);dt=ct(E,dt);let Pt=r.convert(E.format,E.colorSpace),Vt=r.convert(E.type),H=b(E.internalFormat,Pt,Vt,E.normalized,E.colorSpace,E.isVideoTexture);Mt(pt,E);let ht,St=E.mipmaps,Tt=E.isVideoTexture!==!0,it=vt.__version===void 0||st===!0,bt=Q.dataReady,Ht=M(E,dt);if(E.isDepthTexture)H=x(E.format===yi,E.type),it&&(Tt?e.texStorage2D(s.TEXTURE_2D,1,H,dt.width,dt.height):e.texImage2D(s.TEXTURE_2D,0,H,dt.width,dt.height,0,Pt,Vt,null));else if(E.isDataTexture)if(St.length>0){Tt&&it&&e.texStorage2D(s.TEXTURE_2D,Ht,H,St[0].width,St[0].height);for(let ut=0,qt=St.length;ut<qt;ut++)ht=St[ut],Tt?bt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,ht.width,ht.height,Pt,Vt,ht.data):e.texImage2D(s.TEXTURE_2D,ut,H,ht.width,ht.height,0,Pt,Vt,ht.data);E.generateMipmaps=!1}else Tt?(it&&e.texStorage2D(s.TEXTURE_2D,Ht,H,dt.width,dt.height),bt&&gt(E,dt,Pt,Vt)):e.texImage2D(s.TEXTURE_2D,0,H,dt.width,dt.height,0,Pt,Vt,dt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Tt&&it&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,H,St[0].width,St[0].height,dt.depth);for(let ut=0,qt=St.length;ut<qt;ut++)if(ht=St[ut],E.format!==oi)if(Pt!==null)if(Tt){if(bt)if(E.layerUpdates.size>0){let Ut=su(ht.width,ht.height,E.format,E.type);for(let It of E.layerUpdates){let ne=ht.data.subarray(It*Ut/ht.data.BYTES_PER_ELEMENT,(It+1)*Ut/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,It,ht.width,ht.height,1,Pt,ne)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,ht.width,ht.height,dt.depth,Pt,ht.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,H,ht.width,ht.height,dt.depth,0,ht.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?bt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,ht.width,ht.height,dt.depth,Pt,Vt,ht.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ut,H,ht.width,ht.height,dt.depth,0,Pt,Vt,ht.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Tt&&it&&e.texStorage2D(s.TEXTURE_2D,Ht,H,St[0].width,St[0].height);for(let ut=0,qt=St.length;ut<qt;ut++)ht=St[ut],E.format!==oi?Pt!==null?Tt?bt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,ht.width,ht.height,Pt,ht.data):e.compressedTexImage2D(s.TEXTURE_2D,ut,H,ht.width,ht.height,0,ht.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?bt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,ht.width,ht.height,Pt,Vt,ht.data):e.texImage2D(s.TEXTURE_2D,ut,H,ht.width,ht.height,0,Pt,Vt,ht.data)}else if(E.isDataArrayTexture)if(Tt){if(it&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,H,dt.width,dt.height,dt.depth),bt)if(E.layerUpdates.size>0){let ut=su(dt.width,dt.height,E.format,E.type);for(let qt of E.layerUpdates){let Ut=dt.data.subarray(qt*ut/dt.data.BYTES_PER_ELEMENT,(qt+1)*ut/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,qt,dt.width,dt.height,1,Pt,Vt,Ut)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Pt,Vt,dt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,H,dt.width,dt.height,dt.depth,0,Pt,Vt,dt.data);else if(E.isData3DTexture)Tt?(it&&e.texStorage3D(s.TEXTURE_3D,Ht,H,dt.width,dt.height,dt.depth),bt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Pt,Vt,dt.data)):e.texImage3D(s.TEXTURE_3D,0,H,dt.width,dt.height,dt.depth,0,Pt,Vt,dt.data);else if(E.isFramebufferTexture){if(it)if(Tt)e.texStorage2D(s.TEXTURE_2D,Ht,H,dt.width,dt.height);else{let ut=dt.width,qt=dt.height;for(let Ut=0;Ut<Ht;Ut++)e.texImage2D(s.TEXTURE_2D,Ut,H,ut,qt,0,Pt,Vt,null),ut>>=1,qt>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ut=s.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),dt.hasAttribute("drawable")||dt.setAttribute("drawable",""),dt.parentNode!==ut){ut.appendChild(dt),h.add(E),ut.onpaint=ne=>{let Ae=ne.changedElements;for(let rn of h)Ae.includes(rn.image)&&(rn.needsUpdate=!0)},ut.requestPaint();return}let qt;try{qt=ut.getElementImageDefaultSize(dt)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;ut.requestPaint();return}let Ut=Math.ceil(qt.width),It=Math.ceil(qt.height);if(Ut===0||It===0)return;(it||P.__width!==Ut||P.__height!==It)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ut,It,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Ut,P.__height=It),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,dt,{width:Ut,height:It}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(St.length>0){if(Tt&&it){let ut=mt(St[0]);e.texStorage2D(s.TEXTURE_2D,Ht,H,ut.width,ut.height)}for(let ut=0,qt=St.length;ut<qt;ut++)ht=St[ut],Tt?bt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,Pt,Vt,ht):e.texImage2D(s.TEXTURE_2D,ut,H,Pt,Vt,ht);E.generateMipmaps=!1}else if(Tt){if(it){let ut=mt(dt);e.texStorage2D(s.TEXTURE_2D,Ht,H,ut.width,ut.height)}bt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Pt,Vt,dt)}else e.texImage2D(s.TEXTURE_2D,0,H,Pt,Vt,dt);T(E)&&E.mipmapsAutoUpdate===!0&&S(pt),vt.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function At(P,E,G){if(E.image.length!==6)return;let pt=yt(P,E),st=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+G);let Q=n.get(st);if(st.version!==Q.__version||pt===!0){e.activeTexture(s.TEXTURE0+G);let vt=_e.getPrimaries(_e.workingColorSpace),at=E.colorSpace===Oi?null:_e.getPrimaries(E.colorSpace),dt=E.colorSpace===Oi||vt===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Pt=E.isCompressedTexture||E.image[0].isCompressedTexture,Vt=E.image[0]&&E.image[0].isDataTexture,H=[];for(let It=0;It<6;It++)!Pt&&!Vt?H[It]=y(E.image[It],!0,i.maxCubemapSize):H[It]=Vt?E.image[It].image:E.image[It],H[It]=ct(E,H[It]);let ht=H[0],St=r.convert(E.format,E.colorSpace),Tt=r.convert(E.type),it=b(E.internalFormat,St,Tt,E.normalized,E.colorSpace),bt=E.isVideoTexture!==!0,Ht=Q.__version===void 0||pt===!0,ut=st.dataReady,qt=M(E,ht);Mt(s.TEXTURE_CUBE_MAP,E);let Ut;if(E.isDepthTexture){if(it=x(E.format===yi,E.type),Ht)if(bt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,it,ht.width,ht.height);else for(let It=0;It<6;It++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,it,ht.width,ht.height,0,St,Tt,null)}else if(Pt){bt&&Ht&&e.texStorage2D(s.TEXTURE_CUBE_MAP,qt,it,ht.width,ht.height);for(let It=0;It<6;It++){Ut=H[It].mipmaps;for(let ne=0;ne<Ut.length;ne++){let Ae=Ut[ne];E.format!==oi?St!==null?bt?ut&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne,0,0,Ae.width,Ae.height,St,Ae.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne,it,Ae.width,Ae.height,0,Ae.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne,0,0,Ae.width,Ae.height,St,Tt,Ae.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne,it,Ae.width,Ae.height,0,St,Tt,Ae.data)}}}else{if(Ut=E.mipmaps,bt&&Ht){Ut.length>0&&qt++;let It=mt(H[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,qt,it,It.width,It.height)}for(let It=0;It<6;It++)if(Vt){bt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,H[It].width,H[It].height,St,Tt,H[It].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,it,H[It].width,H[It].height,0,St,Tt,H[It].data);for(let ne=0;ne<Ut.length;ne++){let rn=Ut[ne].image[It].image;bt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne+1,0,0,rn.width,rn.height,St,Tt,rn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne+1,it,rn.width,rn.height,0,St,Tt,rn.data)}}else{bt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,St,Tt,H[It]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,it,St,Tt,H[It]);for(let ne=0;ne<Ut.length;ne++){let Ae=Ut[ne];bt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne+1,0,0,St,Tt,Ae.image[It]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne+1,it,St,Tt,Ae.image[It])}}}T(E)&&E.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),Q.__version=st.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function wt(P,E,G,pt,st,Q){let vt=r.convert(G.format,G.colorSpace),at=r.convert(G.type),dt=b(G.internalFormat,vt,at,G.normalized,G.colorSpace),Pt=n.get(E),Vt=n.get(G);if(Vt.__renderTarget=E,!Pt.__hasExternalTextures){let H=Math.max(1,E.width>>Q),ht=Math.max(1,E.height>>Q);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,Q,dt,H,ht,E.depth,0,vt,at,null):e.texImage2D(st,Q,dt,H,ht,0,vt,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),Et(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,st,Vt.__webglTexture,0,me(E)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pt,st,Vt.__webglTexture,Q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function kt(P,E,G){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){let pt=E.depthTexture,st=pt&&pt.isDepthTexture?pt.type:null,Q=x(E.stencilBuffer,st),vt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Et(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me(E),Q,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,me(E),Q,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Q,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,P)}else{let pt=E.textures;for(let st=0;st<pt.length;st++){let Q=pt[st],vt=r.convert(Q.format,Q.colorSpace),at=r.convert(Q.type),dt=b(Q.internalFormat,vt,at,Q.normalized,Q.colorSpace);Et(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me(E),dt,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,me(E),dt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,dt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ft(P,E,G){let pt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(E.depthTexture);st.__renderTarget=E;let Q=pt?E.depthTexture.image[0]:E.depthTexture.image;(!st.__webglTexture||Q.width!==E.width||Q.height!==E.height)&&(Q.width=E.width,Q.height=E.height,E.depthTexture.needsUpdate=!0),pt?J(E.depthTexture,0):W(E.depthTexture,0);let vt=st.__webglTexture,at=me(E),dt=pt?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,Pt=E.depthTexture.format===yi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===gi)Et(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pt,dt,vt,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,Pt,dt,vt,0);else if(E.depthTexture.format===yi)Et(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pt,dt,vt,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,Pt,dt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Lt(P){let E=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let pt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),pt){let st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,pt.removeEventListener("dispose",st)};pt.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=pt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let pt=0;pt<6;pt++)Ft(E.__webglFramebuffer[pt],P,pt);else P.texture.mipmaps.length>0?Ft(E.__webglFramebuffer[0],P,0):Ft(E.__webglFramebuffer,P,0);else if(G){E.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[pt]),E.__webglDepthbuffer[pt]===void 0)E.__webglDepthbuffer[pt]=s.createRenderbuffer(),kt(E.__webglDepthbuffer[pt],P,!1);else{let st=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[pt];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,Q)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),kt(E.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bt(P,E,G){let pt=n.get(P);E!==void 0&&wt(pt.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Lt(P)}function Xt(P){let E=P.texture,G=n.get(P),pt=n.get(E);P.addEventListener("dispose",L),I(P);let st=P.textures,Q=P.isWebGLCubeRenderTarget===!0,vt=st.length>1;if(vt||(pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture()),pt.__version=E.version,a.memory.textures++),Q){G.__webglFramebuffer=[];for(let at=0;at<6;at++)if(E.mipmaps.length>0){G.__webglFramebuffer[at]=[];for(let dt=0;dt<E.mipmaps.length;dt++)G.__webglFramebuffer[at][dt]=s.createFramebuffer()}else G.__webglFramebuffer[at]=s.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let at=0;at<E.mipmaps.length;at++)G.__webglFramebuffer[at]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(vt)for(let at=0,dt=st.length;at<dt;at++){let Pt=n.get(st[at]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&Et(P)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let at=0;at<st.length;at++){let dt=st[at];G.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[at]);let Pt=r.convert(dt.format,dt.colorSpace),Vt=r.convert(dt.type),H=b(dt.internalFormat,Pt,Vt,dt.normalized,dt.colorSpace,P.isXRRenderTarget===!0),ht=me(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,H,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,G.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),kt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){e.bindTexture(s.TEXTURE_CUBE_MAP,pt.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,E);for(let at=0;at<6;at++)if(E.mipmaps.length>0)for(let dt=0;dt<E.mipmaps.length;dt++)wt(G.__webglFramebuffer[at][dt],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,dt);else wt(G.__webglFramebuffer[at],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);T(E)?S(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let at=0,dt=st.length;at<dt;at++){let Pt=st[at],Vt=n.get(Pt),H=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(H=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(H,Vt.__webglTexture),Mt(H,Pt),wt(G.__webglFramebuffer,P,Pt,s.COLOR_ATTACHMENT0+at,H,0),T(Pt)&&S(H)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,pt.__webglTexture),Mt(at,E),E.mipmaps.length>0)for(let dt=0;dt<E.mipmaps.length;dt++)wt(G.__webglFramebuffer[dt],P,E,s.COLOR_ATTACHMENT0,at,dt);else wt(G.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,at,0);T(E)?S(at):E.mipmaps.length>0&&s.texParameteri(at,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Lt(P)}function V(P){let E=P.textures;for(let G=0,pt=E.length;G<pt;G++){let st=E[G];if(T(st)&&st.mipmapsAutoUpdate===!0){let Q=w(P),vt=n.get(st).__webglTexture;e.bindTexture(Q,vt),S(Q),e.unbindTexture()}}}let Ee=[];function se(P){if(P.samples>0){if(Et(P)===!1){let E=P.textures,G=P.width,pt=P.height,st=s.COLOR_BUFFER_BIT,Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=n.get(P),at=E.length>1;if(at)for(let Pt=0;Pt<E.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Pt=0;Pt<E.length;Pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[Pt]);let Vt=n.get(E[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Vt,0)}s.blitFramebuffer(0,0,G,pt,0,0,G,pt,st,s.NEAREST),l===!0&&(Ee.length=0,Ee.push(s.COLOR_ATTACHMENT0+Pt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ee.push(Q),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let Pt=0;Pt<E.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,vt.__webglColorRenderbuffer[Pt]);let Vt=n.get(E[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,Vt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function me(P){return Math.min(i.maxSamples,P.samples)}function Et(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Wt(P){let E=a.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function ct(P,E){let G=P.colorSpace,pt=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==bs&&G!==Oi&&(_e.getTransfer(G)===Re?(pt!==oi||st!==kn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",G)),E}function mt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=F,this.getTextureUnits=Z,this.setTextureUnits=Y,this.setTexture2D=W,this.setTexture2DArray=j,this.setTexture3D=rt,this.setTextureCube=J,this.rebindTextures=Bt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Et,this.dispose=D}function a1(s,t){function e(n,i=Oi){let r,a=_e.getTransfer(i);if(n===kn)return s.UNSIGNED_BYTE;if(n===yl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gh)return s.BYTE;if(n===Vh)return s.SHORT;if(n===br)return s.UNSIGNED_SHORT;if(n===_l)return s.INT;if(n===ri)return s.UNSIGNED_INT;if(n===Hn)return s.FLOAT;if(n===ai)return s.HALF_FLOAT;if(n===qh)return s.ALPHA;if(n===Yh)return s.RGB;if(n===oi)return s.RGBA;if(n===gi)return s.DEPTH_COMPONENT;if(n===yi)return s.DEPTH_STENCIL;if(n===bl)return s.RED;if(n===Sl)return s.RED_INTEGER;if(n===ss)return s.RG;if(n===wl)return s.RG_INTEGER;if(n===El)return s.RGBA_INTEGER;if(n===ba||n===Sa||n===wa||n===Ea)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Il||n===Ll||n===Nl||n===Dl||n===Ta||n===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Il)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===Jl||n===jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Kl)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===tc||n===Aa||n===ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var o1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l1=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:o1,fragmentShader:l1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends xi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new _u,g={},y=e.getContextAttributes(),T=null,S=null,w=[],b=[],x=new Ct,M=null,I=null,_=new Xe;_.viewport=new Ie;let A=new Xe;A.viewport=new Ie;let L=[_,A],R=new gl,N=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let W=w[B];return W===void 0&&(W=new ur,w[B]=W),W.getTargetRaySpace()},this.getControllerGrip=function(B){let W=w[B];return W===void 0&&(W=new ur,w[B]=W),W.getGripSpace()},this.getHand=function(B){let W=w[B];return W===void 0&&(W=new ur,w[B]=W),W.getHandSpace()};function z(B){let W=b.indexOf(B.inputSource);if(W===-1)return;let j=w[W];j!==void 0&&(j.update(B.inputSource,B.frame,c||a),j.dispatchEvent({type:B.type,data:B.inputSource}))}function O(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",X);for(let B=0;B<w.length;B++){let W=b[B];W!==null&&(b[B]=null,w[B].disconnect(W))}N=null,D=null,m.reset();for(let B in g)delete g[B];if(t.setRenderTarget(T),f=null,d=null,h=null,i=null,S=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),I!==null){let B=I.camera;B.fov=I.fov,B.zoom=I.zoom,B.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(T=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",O),i.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,rt=null,J=null;y.depth&&(J=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=y.stencil?yi:gi,rt=y.stencil?Ps:ri);let lt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(lt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new an(d.textureWidth,d.textureHeight,{format:oi,type:kn,depthTexture:new Ni(d.textureWidth,d.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let j={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,j),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new an(f.framebufferWidth,f.framebufferHeight,{format:oi,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),$.setContext(i),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(B){for(let W=0;W<B.removed.length;W++){let j=B.removed[W],rt=b.indexOf(j);rt>=0&&(b[rt]=null,w[rt].disconnect(j))}for(let W=0;W<B.added.length;W++){let j=B.added[W],rt=b.indexOf(j);if(rt===-1){for(let lt=0;lt<w.length;lt++)if(lt>=b.length){b.push(j),rt=lt;break}else if(b[lt]===null){b[lt]=j,rt=lt;break}if(rt===-1)break}let J=w[rt];J&&J.connect(j)}}function U(B,W){W===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(W.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let W=B.near,j=B.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(j=m.depthFar)),R.near=A.near=_.near=W,R.far=A.far=_.far=j,(N!==R.near||D!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,D=R.far),R.layers.mask=B.layers.mask|6,_.layers.mask=R.layers.mask&-5,A.layers.mask=R.layers.mask&-3;let rt=B.parent,J=R.cameras;U(R,rt);for(let lt=0;lt<J.length;lt++)U(J[lt],rt);R.projectionMatrix.copy(_.projectionMatrix),R.projectionMatrixInverse.copy(_.projectionMatrixInverse),I===null&&B.isPerspectiveCamera&&(I={camera:B,fov:B.fov,zoom:B.zoom}),F(B,R,rt)};function F(B,W,j){j===null?B.matrix.copy(W.matrixWorld):(B.matrix.copy(j.matrixWorld),B.matrix.invert(),B.matrix.multiply(W.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(W.projectionMatrix),B.projectionMatrixInverse.copy(W.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ko*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(B){return g[B]};let Z=null;function Y(B,W){if(u=W.getViewerPose(c||a),p=W,u!==null){let j=u.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let rt=!1;j.length!==R.cameras.length&&(R.cameras.length=0,rt=!0);for(let xt=0;xt<j.length;xt++){let Mt=j[xt],yt=null;if(f!==null)yt=f.getViewport(Mt);else{let gt=h.getViewSubImage(d,Mt);yt=gt.viewport,xt===0&&(t.setRenderTargetTextures(S,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(S))}let et=L[xt];et===void 0&&(et=new Xe,et.layers.enable(xt),et.viewport=new Ie,L[xt]=et),et.matrix.fromArray(Mt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Mt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(yt.x,yt.y,yt.width,yt.height),xt===0&&(R.matrix.copy(et.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),rt===!0&&R.cameras.push(et)}let J=i.enabledFeatures;if(J&&J.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let xt=h.getDepthInformation(j[0]);xt&&xt.isValid&&xt.texture&&m.init(xt,i.renderState)}if(J&&J.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let xt=0;xt<j.length;xt++){let Mt=j[xt].camera;if(Mt){let yt=g[Mt];yt||(yt=new aa,g[Mt]=yt);let et=h.getCameraImage(Mt);yt.sourceTexture=et}}}}for(let j=0;j<w.length;j++){let rt=b[j],J=w[j];rt!==null&&J!==void 0&&J.update(rt,W,c||a)}Z&&Z(B,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),p=null}let $=new hp;$.setAnimationLoop(Y),this.setAnimationLoop=function(B){Z=B},this.dispose=function(){}}},c1=new Gt,yp=new oe;yp.set(-1,0,0,0,1,0,0,0,1);function h1(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,eu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ln&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ln&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),T=y.envMap,S=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(c1.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ln&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function u1(s,t,e,n){let i={},r={};function a(y,T){let S=T.program;n.uniformBlockBinding(y,S,i[y.id])}function o(y,T){let S=i[y.id];S===void 0&&(p(y),S=l(y),i[y.id]=S,y.addEventListener("dispose",m));let w=T.program;n.updateUBOMapping(y,w);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let T=s.createBuffer(),S=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,S,w),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(y){let T=i[y.id],S=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let b=0,x=S.length;b<x;b++){let M=S[b];if(Array.isArray(M))for(let I=0,_=M.length;I<_;I++)u(M[I],b,I,w);else u(M,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,T,S,w){if(d(y,T,S,w)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let I=0;I<x.length;I++){let _=x[I],A=v(_,!0);h(_,y.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,y.__data)}}function h(y,T,S){typeof y=="number"||typeof y=="boolean"?T[S]=y:y.isMatrix3?(T[S]=y.elements[0],T[S+1]=y.elements[1],T[S+2]=y.elements[2],T[S+3]=0,T[S+4]=y.elements[3],T[S+5]=y.elements[4],T[S+6]=y.elements[5],T[S+7]=0,T[S+8]=y.elements[6],T[S+9]=y.elements[7],T[S+10]=y.elements[8],T[S+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-S),S):y.toArray(T,S)}function d(y,T,S,w){let b=y.value,x=T+"_"+S;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let M=w[x],I=!1;for(let _=0;_<b.length;_++)f(b[_],M,_)===!0&&(I=!0);return I}return f(b,w,x)}function f(y,T,S){if(T[S]===void 0)return typeof y=="number"||typeof y=="boolean"?T[S]=y:ArrayBuffer.isView(y)?T[S]=y.slice():T[S]=y.clone(),!0;{let w=T[S];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return T[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let T=y.uniforms,S=0,w=16;for(let x=0,M=T.length;x<M;x++){let I=Array.isArray(T[x])?T[x]:[T[x]];for(let _=0,A=I.length;_<A;_++){let L=I[_],R=Array.isArray(L.value)?L.value:[L.value],N=Array.isArray(T[x])||Array.isArray(L.value),D=S;for(let O=0,X=R.length;O<X;O++){let U=R[O],F=v(U,N),Z=S%w,Y=Z%F.boundary,$=Z+Y;S+=Y,$!==0&&w-$<F.storage&&(S+=w-$),O===0&&(D=S),S+=F.storage}let z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((S-D)/Float32Array.BYTES_PER_ELEMENT),L.__offset=D}}let b=S%w;return b>0&&(S+=w-b),y.__size=S,y.__cache={},this}function v(y,T){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let T=y.target;T.removeEventListener("dispose",m),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:g}}var f1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function d1(){return Mi===null&&(Mi=new Ss(f1,16,16,ss,ai),Mi.name="DFG_LUT",Mi.minFilter=Ke,Mi.magFilter=Ke,Mi.wrapS=pi,Mi.wrapT=pi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var cc=class{constructor(t={}){let{canvas:e=Cd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=kn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,m=new Set([El,wl,Sl]),g=new Set([kn,ri,br,Ps,yl,Ml]),y=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,x=[],M=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1,L=null,R=null,N=null,D=null;this._outputColorSpace=Fn;let z=0,O=0,X=null,U=-1,F=null,Z=new Ie,Y=new Ie,$=null,B=new Jt(0),W=0,j=e.width,rt=e.height,J=1,lt=null,Rt=null,xt=new Ie(0,0,j,rt),Mt=new Ie(0,0,j,rt),yt=!1,et=new ws,gt=new Wo,_t=!1,At=!1,wt=new Gt,kt=new k,Ft=new Ie,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Xt(){return X===null?J:1}let V=n;function Ee(C,q){return e.getContext(C,q)}let se,me,Et,Wt,ct,mt,P,E,G,pt,st,Q,vt,at,dt,Pt,Vt,H,ht,St,Tt,it,bt;try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",It,!1),V===null){let q="webgl2";if(V=Ee(q,C),V===null)throw Ee(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(C){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",It,!1),re("WebGLRenderer: "+C.message),C}function Ht(){se=new wv(V),se.init(),Tt=new a1(V,se),me=new dv(V,se,t,Tt),Et=new s1(V,se),me.reversedDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),R=V.createFramebuffer(),N=V.createFramebuffer(),D=V.createFramebuffer(),Wt=new Av(V),ct=new W_,mt=new r1(V,se,Et,ct,me,Tt,Wt),P=new Sv(_),E=new T0(V),it=new uv(V,E),G=new Ev(V,E,Wt,it),pt=new Cv(V,G,E,it,Wt),H=new Rv(V,me,mt),dt=new pv(ct),st=new V_(_,P,se,me,it,dt),Q=new h1(_,ct),vt=new q_,at=new j_(se),Vt=new hv(_,P,Et,pt,p,l),Pt=new i1(_,pt,me),bt=new u1(V,Wt,me,Et),ht=new fv(V,se,Wt),St=new Tv(V,se,Wt),Wt.programs=st.programs,_.capabilities=me,_.extensions=se,_.properties=ct,_.renderLists=vt,_.shadowMap=Pt,_.state=Et,_.info=Wt}v!==kn&&(I=new Iv(v,e.width,e.height,o,i,r));let ut=new yu(_,V);this.xr=ut,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let C=se.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=se.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(C){C===void 0||C===J||(J=C,this.setSize(j,rt,!1))},this.getSize=function(C){return C.set(j,rt)},this.setSize=function(C,q,ot=!0){if(ut.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}j=C,rt=q,e.width=Math.floor(C*J),e.height=Math.floor(q*J),ot===!0&&(e.style.width=C+"px",e.style.height=q+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(j*J,rt*J).floor()},this.setDrawingBufferSize=function(C,q,ot){j=C,rt=q,J=ot,e.width=Math.floor(C*ot),e.height=Math.floor(q*ot),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,q)},this.setEffects=function(C){if(v===kn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let q=0;q<C.length;q++)if(C[q].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Z)},this.getViewport=function(C){return C.copy(xt)},this.setViewport=function(C,q,ot,tt){C.isVector4?xt.set(C.x,C.y,C.z,C.w):xt.set(C,q,ot,tt),Et.viewport(Z.copy(xt).multiplyScalar(Xt()).round())},this.getScissor=function(C){return C.copy(Mt)},this.setScissor=function(C,q,ot,tt){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,q,ot,tt),Et.scissor(Y.copy(Mt).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(C){Et.setScissorTest(yt=C)},this.setOpaqueSort=function(C){lt=C},this.setTransparentSort=function(C){Rt=C},this.getClearColor=function(C){return C.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,ot=!0){let tt=0;if(C){let nt=!1;if(X!==null){let Nt=X.texture.format;nt=m.has(Nt)}if(nt){let Nt=X.texture.type,Yt=g.has(Nt),Dt=Vt.getClearColor(),zt=Vt.getClearAlpha(),jt=Dt.r,ae=Dt.g,Me=Dt.b;Yt?(y[0]=jt,y[1]=ae,y[2]=Me,y[3]=zt,V.clearBufferuiv(V.COLOR,0,y)):(T[0]=jt,T[1]=ae,T[2]=Me,T[3]=zt,V.clearBufferiv(V.COLOR,0,T))}else tt|=V.COLOR_BUFFER_BIT}q&&(tt|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(tt|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&V.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",It,!1),I!==null&&I.dispose(),Vt.dispose(),vt.dispose(),at.dispose(),mt.dispose(),ct.dispose(),P.dispose(),pt.dispose(),G.dispose(),it.dispose(),bt.dispose(),st.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",bn),ut.removeEventListener("sessionend",Ue),jn.stop()};function qt(C){C.preventDefault(),$r("WebGLRenderer: Context Lost."),A=!0}function Ut(){$r("WebGLRenderer: Context Restored."),A=!1;let C=Wt.autoReset,q=Pt.enabled,ot=Pt.autoUpdate,tt=Pt.needsUpdate,nt=Pt.type;Ht(),Wt.autoReset=C,Pt.enabled=q,Pt.autoUpdate=ot,Pt.needsUpdate=tt,Pt.type=nt}function It(C){re("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ne(C){let q=C.target;q.removeEventListener("dispose",ne),Ae(q)}function Ae(C){rn(C),ct.remove(C)}function rn(C){let q=ct.get(C).programs;q!==void 0&&(q.forEach(function(ot){st.releaseProgram(ot)}),(C.isShaderMaterial||C.isNodeMaterial)&&st.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,ot,tt,nt,Nt){q===null&&(q=Lt);let Yt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Dt=um(C,q,ot,tt,nt);Et.setMaterial(tt,Yt);let zt=ot.index,jt=1;if(tt.wireframe===!0){if(zt=G.getWireframeAttribute(ot),zt===void 0)return;jt=2}let ae=ot.drawRange,Me=ot.attributes.position,Kt=ae.start*jt,ve=(ae.start+ae.count)*jt;Nt!==null&&(Kt=Math.max(Kt,Nt.start*jt),ve=Math.min(ve,(Nt.start+Nt.count)*jt)),zt!==null?(Kt=Math.max(Kt,0),ve=Math.min(ve,zt.count)):Me!=null&&(Kt=Math.max(Kt,0),ve=Math.min(ve,Me.count));let Ge=ve-Kt;if(Ge<0||Ge===1/0)return;it.setup(nt,tt,Dt,ot,zt);let Le,Pe=ht;if(zt!==null&&(Le=E.get(zt),Pe=St,Pe.setIndex(Le)),nt.isMesh)tt.wireframe===!0?(Et.setLineWidth(tt.wireframeLinewidth*Xt()),Pe.setMode(V.LINES)):Pe.setMode(V.TRIANGLES);else if(nt.isLine){let un=tt.linewidth;un===void 0&&(un=1),Et.setLineWidth(un*Xt()),nt.isLineSegments?Pe.setMode(V.LINES):nt.isLineLoop?Pe.setMode(V.LINE_LOOP):Pe.setMode(V.LINE_STRIP)}else nt.isPoints?Pe.setMode(V.POINTS):nt.isSprite&&Pe.setMode(V.TRIANGLES);if(nt.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Pe.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let un=nt._multiDrawStarts,Zt=nt._multiDrawCounts,Sn=nt._multiDrawCount,Te=zt?E.get(zt).bytesPerElement:1,ms=ct.get(tt).currentProgram.getUniforms();for(let fn=0;fn<Sn;fn++)ms.setValue(V,"_gl_DrawID",fn),Pe.render(un[fn]/Te,Zt[fn])}else if(nt.isInstancedMesh)Pe.renderInstances(Kt,Ge,nt.count);else if(ot.isInstancedBufferGeometry){let un=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Zt=Math.min(ot.instanceCount,un);Pe.renderInstances(Kt,Ge,Zt)}else Pe.render(Kt,Ge)};function Wi(C,q,ot,tt){L!==null&&C.isNodeMaterial&&L.setObject(tt,C),_t===!0&&dt.setState(C,ot,!1),C.transparent===!0&&C.side===xe&&C.forceSinglePass===!1?(C.side=ln,C.needsUpdate=!0,Dr(C,q,tt),C.side=ns,C.needsUpdate=!0,Dr(C,q,tt),C.side=xe):Dr(C,q,tt)}this.compile=function(C,q,ot=null){ot===null&&(ot=C),L!==null&&L.renderStart(C,q,ot),b=at.get(ot),b.init(q),M.push(b),ot.traverseVisible(function(nt){nt.isLight&&nt.layers.test(q.layers)&&(b.pushLight(nt),nt.castShadow&&b.pushShadow(nt))}),C!==ot&&C.traverseVisible(function(nt){nt.isLight&&nt.layers.test(q.layers)&&(b.pushLight(nt),nt.castShadow&&b.pushShadow(nt))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),At=this.localClippingEnabled,_t=dt.init(this.clippingPlanes,At),_t===!0&&dt.setGlobalState(this.clippingPlanes,q),L!==null&&Pt.render(b.state.shadowsArray,ot,q);let tt=new Set;return C.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Nt=nt.material;if(Nt)if(Array.isArray(Nt))for(let Yt=0;Yt<Nt.length;Yt++){let Dt=Nt[Yt];Wi(Dt,ot,q,nt),tt.add(Dt)}else Wi(Nt,ot,q,nt),tt.add(Nt)}),b=M.pop(),L!==null&&L.renderEnd(),tt},this.compileAsync=function(C,q,ot=null){let tt=this.compile(C,q,ot);return new Promise(nt=>{function Nt(){if(tt.forEach(function(Yt){let zt=ct.get(Yt).currentProgram;(zt===void 0||zt.isReady())&&tt.delete(Yt)}),tt.size===0){nt(C);return}setTimeout(Nt,10)}se.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let Vn=null;function Xi(C){Vn&&Vn(C)}function bn(){jn.stop()}function Ue(){jn.start()}let jn=new hp;jn.setAnimationLoop(Xi),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(C){Vn=C,ut.setAnimationLoop(C),C===null?jn.stop():jn.start()},ut.addEventListener("sessionstart",bn),ut.addEventListener("sessionend",Ue),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;L!==null&&L.renderStart(C,q);let ot=ut.enabled===!0&&ut.isPresenting===!0,tt=I!==null&&(X===null||ot)&&I.begin(_,X);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(q),q=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,q,X),b=at.get(C,M.length),b.init(q),b.state.textureUnits=mt.getTextureUnits(),M.push(b),wt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?gt.setFromArrayCamera(q):et.setFromProjectionMatrix(wt,Xn,q.reversedDepth),At=this.localClippingEnabled,_t=dt.init(this.clippingPlanes,At),w=vt.get(C,x.length),w.init(),x.push(w),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Yt=_.xr.getDepthSensingMesh();Yt!==null&&Xs(Yt,q,-1/0,_.sortObjects)}Xs(C,q,0,_.sortObjects),w.finish(),L!==null&&L.updateLights(b.state.lightsArray),_.sortObjects===!0&&w.sort(lt,Rt),Bt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Bt&&Vt.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),_t===!0&&dt.beginShadows();let nt=b.state.shadowsArray;if(Pt.render(nt,C,q),_t===!0&&dt.endShadows(),(tt&&I.hasRenderPass())===!1){let Yt=w.opaque,Dt=w.transmissive;if(b.setupLights(),q.isArrayCamera){let zt=q.cameras;if(Dt.length>0)for(let jt=0,ae=zt.length;jt<ae;jt++){let Me=zt[jt];rf(Yt,Dt,C,Me)}Bt&&Vt.render(C);for(let jt=0,ae=zt.length;jt<ae;jt++){let Me=zt[jt];sf(w,C,Me,Me.viewport)}}else Dt.length>0&&rf(Yt,Dt,C,q),Bt&&Vt.render(C),sf(w,C,q)}X!==null&&O===0&&(mt.updateMultisampleRenderTarget(X),mt.updateRenderTargetMipmap(X)),tt&&I.end(_),C.isScene===!0&&C.onAfterRender(_,C,q),it.resetDefaultState(),U=-1,F=null,M.pop(),M.length>0?(b=M[M.length-1],mt.setTextureUnits(b.state.textureUnits),_t===!0&&dt.setGlobalState(_.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,L!==null&&L.renderEnd()};function Xs(C,q,ot,tt){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)ot=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let Yt=q.isArrayCamera?gt:et;if(!C.frustumCulled||C.intersectsFrustum(Yt)){tt&&Ft.setFromMatrixPosition(C.matrixWorld).applyMatrix4(wt);let Dt=pt.update(C),zt=C.material;zt.visible&&w.push(C,Dt,zt,ot,Ft.z,null,q)}}else if(C.isMesh||C.isLine||C.isPoints){let Yt=q.isArrayCamera?gt:et;if(!C.frustumCulled||C.intersectsFrustum(Yt)){let Dt=pt.update(C),zt=C.material;if(tt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ft.copy(C.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Ft.copy(Dt.boundingSphere.center)),Ft.applyMatrix4(C.matrixWorld).applyMatrix4(wt)),Array.isArray(zt)){let jt=Dt.groups;for(let ae=0,Me=jt.length;ae<Me;ae++){let Kt=jt[ae],ve=zt[Kt.materialIndex];ve&&ve.visible&&w.push(C,Dt,ve,ot,Ft.z,Kt,q)}}else zt.visible&&w.push(C,Dt,zt,ot,Ft.z,null,q)}}}let Nt=C.children;for(let Yt=0,Dt=Nt.length;Yt<Dt;Yt++)Xs(Nt[Yt],q,ot,tt)}function sf(C,q,ot,tt){let{opaque:nt,transmissive:Nt,transparent:Yt}=C;b.setupLightsView(ot),_t===!0&&dt.setGlobalState(_.clippingPlanes,ot),tt&&Et.viewport(Z.copy(tt)),nt.length>0&&Za(nt,q,ot),Nt.length>0&&Za(Nt,q,ot),Yt.length>0&&Za(Yt,q,ot),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function rf(C,q,ot,tt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[tt.id]===void 0){let Kt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[tt.id]=new an(1,1,{generateMipmaps:!0,type:Kt?ai:kn,minFilter:Fi,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Nt=b.state.transmissionRenderTarget[tt.id],Yt=tt.viewport||Z;Nt.setSize(Yt.z*_.transmissionResolutionScale,Yt.w*_.transmissionResolutionScale);let Dt=_.getRenderTarget(),zt=_.getActiveCubeFace(),jt=_.getActiveMipmapLevel();_.setRenderTarget(Nt),_.getClearColor(B),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),Bt&&Vt.render(ot);let ae=_.toneMapping;_.toneMapping=_i;let Me=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),b.setupLightsView(tt),_t===!0&&dt.setGlobalState(_.clippingPlanes,tt),Za(C,ot,tt),mt.updateMultisampleRenderTarget(Nt),mt.updateRenderTargetMipmap(Nt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ve=0,Ge=q.length;ve<Ge;ve++){let Le=q[ve],{object:Pe,geometry:un,material:Zt,group:Sn}=Le;if(Zt.side===xe&&Pe.layers.test(tt.layers)){let Te=Zt.side;Zt.side=ln,Zt.needsUpdate=!0,af(Pe,ot,tt,un,Zt,Sn),Zt.side=Te,Zt.needsUpdate=!0,Kt=!0}}Kt===!0&&(mt.updateMultisampleRenderTarget(Nt),mt.updateRenderTargetMipmap(Nt))}_.setRenderTarget(Dt,zt,jt),_.setClearColor(B,W),Me!==void 0&&(tt.viewport=Me),_.toneMapping=ae}function Za(C,q,ot){let tt=q.isScene===!0?q.overrideMaterial:null;for(let nt=0,Nt=C.length;nt<Nt;nt++){let Yt=C[nt],{object:Dt,geometry:zt,group:jt}=Yt,ae=Yt.material;ae.allowOverride===!0&&tt!==null&&(ae=tt),Dt.layers.test(ot.layers)&&af(Dt,q,ot,zt,ae,jt)}}function af(C,q,ot,tt,nt,Nt){L!==null&&nt.isNodeMaterial&&L.setObject(C,nt),C.onBeforeRender(_,q,ot,tt,nt,Nt),C.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),nt.onBeforeRender(_,q,ot,tt,C,Nt),nt.transparent===!0&&nt.side===xe&&nt.forceSinglePass===!1?(nt.side=ln,nt.needsUpdate=!0,_.renderBufferDirect(ot,q,tt,nt,C,Nt),nt.side=ns,nt.needsUpdate=!0,_.renderBufferDirect(ot,q,tt,nt,C,Nt),nt.side=xe):_.renderBufferDirect(ot,q,tt,nt,C,Nt),C.onAfterRender(_,q,ot,tt,nt,Nt)}function of(C){let q=0;for(let ot of C)ot.texture!==null&&q++;return q}function Dr(C,q,ot){q.isScene!==!0&&(q=Lt);let tt=ct.get(C),nt=b.state.lights,Nt=b.state.shadowsArray,Yt=nt.state.version,Dt=st.getParameters(C,nt.state,Nt,q,ot,b.state.lightProbeGridArray),zt=st.getProgramCacheKey(Dt),jt=tt.programs;tt.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?q.environment:null,tt.fog=q.fog;let ae=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;tt.envMap=P.get(C.envMap||tt.environment,ae),tt.envMapRotation=tt.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,jt===void 0&&(C.addEventListener("dispose",ne),jt=new Map,tt.programs=jt,tt.programVariants=new Map);let Me=jt.get(zt);if(Me!==void 0){if(tt.currentProgram===Me&&tt.lightsStateVersion===Yt)return cf(C,Dt),Me}else Dt.uniforms=st.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,ot,Dt),C.onBeforeCompile(Dt,_),Me=st.acquireProgram(Dt,zt),jt.set(zt,Me),tt.uniforms=Dt.uniforms;let Kt=tt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Kt.clippingPlanes=dt.uniform),cf(C,Dt),tt.needsLights=dm(C),tt.lightsStateVersion=Yt,tt.needsLights&&(Kt.ambientLightColor.value=nt.state.ambient,Kt.sunLights.value=nt.state.sun,Kt.sunLightShadows.value=nt.state.sunShadow,Kt.directionalLights.value=nt.state.directional,Kt.directionalLightShadows.value=nt.state.directionalShadow,Kt.spotLights.value=nt.state.spot,Kt.spotLightShadows.value=nt.state.spotShadow,Kt.rectAreaLights.value=nt.state.rectArea,Kt.ltc_1.value=nt.state.rectAreaLTC1,Kt.ltc_2.value=nt.state.rectAreaLTC2,Kt.pointLights.value=nt.state.point,Kt.pointLightShadows.value=nt.state.pointShadow,Kt.hemisphereLights.value=nt.state.hemi,Kt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Kt.sunShadowCascade.value=nt.state.sunShadowCascade,Kt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Kt.spotLightMatrix.value=nt.state.spotLightMatrix,Kt.spotLightMap.value=nt.state.spotLightMap,Kt.pointShadowMatrix.value=nt.state.pointShadowMatrix),tt.numLightProbeGrids=of(b.state.lightProbeGridArray),tt.currentProgram=Me,tt.uniformsList=null,Me}function hm(C,q,ot,tt,nt){let Nt=ct.get(C),Yt=Nt.currentProgram.id+","+tt+","+nt,Dt=Nt.programVariants.get(Yt);return Dt===void 0?(Dt=Dr(C,q,ot),Nt.programVariants.set(Yt,Dt)):(Nt.currentProgram=Dt,Nt.uniformsList=null,Nt.outputColorSpace=tt,Nt.toneMapping=nt),Dt}function lf(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=Sr.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function cf(C,q){let ot=ct.get(C);ot.outputColorSpace=q.outputColorSpace,ot.batching=q.batching,ot.batchingColor=q.batchingColor,ot.instancing=q.instancing,ot.instancingColor=q.instancingColor,ot.instancingMorph=q.instancingMorph,ot.skinning=q.skinning,ot.morphTargets=q.morphTargets,ot.morphNormals=q.morphNormals,ot.morphColors=q.morphColors,ot.morphTargetsCount=q.morphTargetsCount,ot.numClippingPlanes=q.numClippingPlanes,ot.numIntersection=q.numClipIntersection,ot.vertexAlphas=q.vertexAlphas,ot.vertexTangents=q.vertexTangents,ot.toneMapping=q.toneMapping}function um(C,q,ot,tt,nt){q.isScene!==!0&&(q=Lt),mt.resetTextureUnits();let Nt=q.fog,Yt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?q.environment:null,Dt=X===null?_.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:_e.workingColorSpace,zt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,jt=P.get(tt.envMap||Yt,zt),ae=tt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Me=!!ot.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Kt=!!ot.morphAttributes.position,ve=!!ot.morphAttributes.normal,Ge=!!ot.morphAttributes.color,Le=_i;tt.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Le=_.toneMapping);let Pe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,un=Pe!==void 0?Pe.length:0,Zt=ct.get(tt),Sn=b.state.lights;if(_t===!0&&(At===!0||C!==F)){let Fe=C===F&&tt.id===U;dt.setState(tt,C,Fe)}let Te=!1,ms=!1;tt.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==Sn.state.version||nt.isBatchedMesh&&Zt.batching===!1||!nt.isBatchedMesh&&Zt.batching===!0||nt.isBatchedMesh&&Zt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Zt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Zt.instancing===!1||!nt.isInstancedMesh&&Zt.instancing===!0||nt.isSkinnedMesh&&Zt.skinning===!1||!nt.isSkinnedMesh&&Zt.skinning===!0||nt.isInstancedMesh&&Zt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Zt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Zt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Zt.instancingMorph===!1&&nt.morphTexture!==null||Zt.envMap!==jt||tt.fog===!0&&Zt.fog!==Nt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==dt.numPlanes||Zt.numIntersection!==dt.numIntersection)||Zt.vertexAlphas!==ae||Zt.vertexTangents!==Me||Zt.morphTargets!==Kt||Zt.morphNormals!==ve||Zt.morphColors!==Ge||Zt.morphTargetsCount!==un||Zt.numLightProbeGrids!==of(b.state.lightProbeGridArray)?Te=!0:(Zt.outputColorSpace!==Dt||Zt.toneMapping!==Le)&&(ms=!0):(Te=!0,Zt.__version=tt.version);let fn=Zt.currentProgram;(Te===!0||ms===!0)&&(fn=ms===!0?hm(tt,q,nt,Dt,Le):Dr(tt,q,nt),L&&tt.isNodeMaterial&&L.onUpdateProgram(tt,fn,Zt));let $a=!1,qi=!1,gs=!1,we=fn.getUniforms(),sn=Zt.uniforms;if(Et.useProgram(fn.program)&&($a=!0,qi=!0,gs=!0),tt.id!==U&&(U=tt.id,qi=!0),$a||F!==C){Et.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),we.setValue(V,"projectionMatrix",C.projectionMatrix),we.setValue(V,"viewMatrix",C.matrixWorldInverse);let je=we.map.cameraPosition;je!==void 0&&je.setValue(V,kt.setFromMatrixPosition(C.matrixWorld)),me.logarithmicDepthBuffer&&we.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&we.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),F!==C&&(F=C,qi=!0,gs=!0)}if(Zt.needsLights&&(Sn.state.sunShadowMap.length>0&&we.setValue(V,"sunShadowMap",Sn.state.sunShadowMap,mt),Sn.state.directionalShadowMap.length>0&&we.setValue(V,"directionalShadowMap",Sn.state.directionalShadowMap,mt),Sn.state.spotShadowMap.length>0&&we.setValue(V,"spotShadowMap",Sn.state.spotShadowMap,mt),Sn.state.pointShadowMap.length>0&&we.setValue(V,"pointShadowMap",Sn.state.pointShadowMap,mt)),nt.isSkinnedMesh){we.setOptional(V,nt,"bindMatrix"),we.setOptional(V,nt,"bindMatrixInverse");let Fe=nt.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),we.setValue(V,"boneTexture",Fe.boneTexture,mt))}nt.isBatchedMesh&&(we.setOptional(V,nt,"batchingTexture"),we.setValue(V,"batchingTexture",nt._matricesTexture,mt),we.setOptional(V,nt,"batchingIdTexture"),we.setValue(V,"batchingIdTexture",nt._indirectTexture,mt),we.setOptional(V,nt,"batchingColorTexture"),nt._colorsTexture!==null&&we.setValue(V,"batchingColorTexture",nt._colorsTexture,mt));let Qn=ot.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&H.update(nt,ot,fn),(qi||Zt.receiveShadow!==nt.receiveShadow)&&(Zt.receiveShadow=nt.receiveShadow,we.setValue(V,"receiveShadow",nt.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&q.environment!==null&&(sn.envMapIntensity.value=q.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=d1()),qi){if(we.setValue(V,"toneMappingExposure",_.toneMappingExposure),Zt.needsLights&&fm(sn,gs),Nt&&tt.fog===!0&&Q.refreshFogUniforms(sn,Nt),Q.refreshMaterialUniforms(sn,tt,J,rt,b.state.transmissionRenderTarget[C.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let Fe=S,je=0;for(let ui of b.state.lightProbeGridArray)ui.texture!==null&&(Fe.textures[je]=ui.texture,Fe.min[je]=ui.boundingBox.min,Fe.max[je]=ui.boundingBox.max,Fe.resolution[je]=ui.resolution,Fe.intensity[je]=ui.intensity,je++);for(let ui in Fe)Fe[ui].length=je;sn.probesSH.value=Fe.textures,sn.probesMin.value=Fe.min,sn.probesMax.value=Fe.max,sn.probesResolution.value=Fe.resolution,sn.probesIntensity.value=Fe.intensity}Sr.upload(V,lf(Zt),sn,mt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Sr.upload(V,lf(Zt),sn,mt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&we.setValue(V,"center",nt.center),we.setValue(V,"modelViewMatrix",nt.modelViewMatrix),we.setValue(V,"normalMatrix",nt.normalMatrix),we.setValue(V,"modelMatrix",nt.matrixWorld),tt.uniformsGroups!==void 0){let Fe=tt.uniformsGroups;for(let je=0,ui=Fe.length;je<ui;je++){let uf=Fe[je];bt.update(uf,fn),bt.bind(uf,fn)}}return fn}function fm(C,q){C.ambientLightColor.needsUpdate=q,C.sunLights.needsUpdate=q,C.sunLightShadows.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function dm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(C,q,ot){let tt=ct.get(C);tt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),ct.get(C.texture).__webglTexture=q,ct.get(C.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:ot,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){let ot=ct.get(C);ot.__webglFramebuffer=q,ot.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,ot=0){X=C,z=q,O=ot;let tt=null,nt=!1,Nt=!1;if(C){let Dt=ct.get(C);if(Dt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(V.FRAMEBUFFER,Dt.__webglFramebuffer),Z.copy(C.viewport),Y.copy(C.scissor),$=C.scissorTest,Et.viewport(Z),Et.scissor(Y),Et.setScissorTest($),U=-1;return}else if(Dt.__webglFramebuffer===void 0)mt.setupRenderTarget(C);else if(Dt.__hasExternalTextures)mt.rebindTextures(C,ct.get(C.texture).__webglTexture,ct.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ae=C.depthTexture;if(Dt.__boundDepthTexture!==ae){if(ae!==null&&ct.has(ae)&&(C.width!==ae.image.width||C.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(C)}}let zt=C.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Nt=!0);let jt=ct.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(jt[q])?tt=jt[q][ot]:tt=jt[q],nt=!0):C.samples>0&&mt.useMultisampledRTT(C)===!1?tt=ct.get(C).__webglMultisampledFramebuffer:Array.isArray(jt)?tt=jt[ot]:tt=jt,Z.copy(C.viewport),Y.copy(C.scissor),$=C.scissorTest}else Z.copy(xt).multiplyScalar(J).round(),Y.copy(Mt).multiplyScalar(J).round(),$=yt;if(ot!==0&&(tt=R),Et.bindFramebuffer(V.FRAMEBUFFER,tt)&&Et.drawBuffers(C,tt),Et.viewport(Z),Et.scissor(Y),Et.setScissorTest($),nt){let Dt=ct.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+q,Dt.__webglTexture,ot)}else if(Nt){let Dt=q;for(let zt=0;zt<C.textures.length;zt++){let jt=ct.get(C.textures[zt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+zt,jt.__webglTexture,ot,Dt)}}else if(C!==null&&ot!==0){let Dt=ct.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Dt.__webglTexture,ot)}U=-1};function hf(C){let q=ct.get(C);return(q.__readFormat!==C.format||q.__readType!==C.type)&&(q.__readFormat=C.format,q.__readType=C.type,q.__formatReadable=me.textureFormatReadable(C.format),q.__typeReadable=me.textureTypeReadable(C.type)),q}this.readRenderTargetPixels=function(C,q,ot,tt,nt,Nt,Yt,Dt=0){if(!(C&&C.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Yt!==void 0&&(zt=zt[Yt]),Array.isArray(zt)&&(zt=zt[0]),zt){let jt=Et.getBoundFramebuffer(V.READ_FRAMEBUFFER);Et.bindFramebuffer(V.READ_FRAMEBUFFER,zt);try{let ae=C.textures[Dt],Me=ae.format,Kt=ae.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Dt);let ve=hf(ae);if(ve.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-tt&&ot>=0&&ot<=C.height-nt&&V.readPixels(q,ot,tt,nt,Tt.convert(Me),Tt.convert(Kt),Nt)}finally{Et.bindFramebuffer(V.READ_FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(C,q,ot,tt,nt,Nt,Yt,Dt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Yt!==void 0&&(zt=zt[Yt]),Array.isArray(zt)&&(zt=zt[0]),zt)if(q>=0&&q<=C.width-tt&&ot>=0&&ot<=C.height-nt){let jt=Et.getBoundFramebuffer(V.READ_FRAMEBUFFER);Et.bindFramebuffer(V.READ_FRAMEBUFFER,zt);let ae=C.textures[Dt],Me=ae.format,Kt=ae.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Dt);let ve=hf(ae);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ge),V.bufferData(V.PIXEL_PACK_BUFFER,Nt.byteLength,V.STREAM_READ),V.readPixels(q,ot,tt,nt,Tt.convert(Me),Tt.convert(Kt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(V.READ_FRAMEBUFFER,jt);let Le=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Id(V,Le,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ge),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Nt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ge),V.deleteSync(Le),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,ot=0){let tt=Math.pow(2,-ot),nt=Math.floor(C.image.width*tt),Nt=Math.floor(C.image.height*tt),Yt=q!==null?q.x:0,Dt=q!==null?q.y:0;mt.setTexture2D(C,0),Et.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,ot,0,0,Yt,Dt,nt,Nt),Et.unbindTexture()},this.copyTextureToTexture=function(C,q,ot=null,tt=null,nt=0,Nt=0){let Yt,Dt,zt,jt,ae,Me,Kt,ve,Ge,Le=C.isCompressedTexture?C.mipmaps[Nt]:C.image;if(ot!==null)Yt=ot.max.x-ot.min.x,Dt=ot.max.y-ot.min.y,zt=ot.isBox3?ot.max.z-ot.min.z:1,jt=ot.min.x,ae=ot.min.y,Me=ot.isBox3?ot.min.z:0;else{let we=Math.pow(2,-nt);Yt=Math.floor(C.width*we),Dt=Math.floor(C.height*we),C.isDataArrayTexture?zt=Le.depth:C.isData3DTexture?zt=Math.floor(Le.depth*we):zt=1,jt=0,ae=0,Me=0}tt!==null?(Kt=tt.x,ve=tt.y,Ge=tt.z):(Kt=0,ve=0,Ge=0);let Pe=Tt.convert(q.format),un=Tt.convert(q.type),Zt;q.isData3DTexture?(mt.setTexture3D(q,0),Zt=V.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(mt.setTexture2DArray(q,0),Zt=V.TEXTURE_2D_ARRAY):(mt.setTexture2D(q,0),Zt=V.TEXTURE_2D),Et.activeTexture(V.TEXTURE0),Et.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,q.flipY),Et.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Et.pixelStorei(V.UNPACK_ALIGNMENT,q.unpackAlignment);let Sn=Et.getParameter(V.UNPACK_ROW_LENGTH),Te=Et.getParameter(V.UNPACK_IMAGE_HEIGHT),ms=Et.getParameter(V.UNPACK_SKIP_PIXELS),fn=Et.getParameter(V.UNPACK_SKIP_ROWS),$a=Et.getParameter(V.UNPACK_SKIP_IMAGES);Et.pixelStorei(V.UNPACK_ROW_LENGTH,Le.width),Et.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Le.height),Et.pixelStorei(V.UNPACK_SKIP_PIXELS,jt),Et.pixelStorei(V.UNPACK_SKIP_ROWS,ae),Et.pixelStorei(V.UNPACK_SKIP_IMAGES,Me);let qi=C.isDataArrayTexture||C.isData3DTexture,gs=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){let we=ct.get(C),sn=ct.get(q),Qn=ct.get(we.__renderTarget),Fe=ct.get(sn.__renderTarget);Et.bindFramebuffer(V.READ_FRAMEBUFFER,Qn.__webglFramebuffer),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let je=0;je<zt;je++)qi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ct.get(C).__webglTexture,nt,Me+je),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ct.get(q).__webglTexture,Nt,Ge+je)),V.blitFramebuffer(jt,ae,jt+Yt,ae+Dt,Kt,ve,Kt+Yt,ve+Dt,V.DEPTH_BUFFER_BIT,V.NEAREST);Et.bindFramebuffer(V.READ_FRAMEBUFFER,null),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(nt!==0||C.isRenderTargetTexture||ct.has(C)){let we=ct.get(C),sn=ct.get(q);Et.bindFramebuffer(V.READ_FRAMEBUFFER,N),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,D);for(let Qn=0;Qn<zt;Qn++)qi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,we.__webglTexture,nt,Me+Qn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,we.__webglTexture,nt),gs?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,sn.__webglTexture,Nt,Ge+Qn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,sn.__webglTexture,Nt),nt!==0?V.blitFramebuffer(jt,ae,jt+Yt,ae+Dt,Kt,ve,Kt+Yt,ve+Dt,V.COLOR_BUFFER_BIT,V.NEAREST):gs?V.copyTexSubImage3D(Zt,Nt,Kt,ve,Ge+Qn,jt,ae,Yt,Dt):V.copyTexSubImage2D(Zt,Nt,Kt,ve,jt,ae,Yt,Dt);Et.bindFramebuffer(V.READ_FRAMEBUFFER,null),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else gs?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(Zt,Nt,Kt,ve,Ge,Yt,Dt,zt,Pe,un,Le.data):q.isCompressedArrayTexture?V.compressedTexSubImage3D(Zt,Nt,Kt,ve,Ge,Le.width,Le.height,zt,Pe,Le.data):V.texSubImage3D(Zt,Nt,Kt,ve,Ge,Yt,Dt,zt,Pe,un,Le):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Nt,Kt,ve,Yt,Dt,Pe,un,Le.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Nt,Kt,ve,Le.width,Le.height,Pe,Le.data):V.texSubImage2D(V.TEXTURE_2D,Nt,Kt,ve,Yt,Dt,Pe,un,Le);Et.pixelStorei(V.UNPACK_ROW_LENGTH,Sn),Et.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Te),Et.pixelStorei(V.UNPACK_SKIP_PIXELS,ms),Et.pixelStorei(V.UNPACK_SKIP_ROWS,fn),Et.pixelStorei(V.UNPACK_SKIP_IMAGES,$a),Nt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&V.generateMipmap(Zt),Et.unbindTexture()},this.initRenderTarget=function(C){ct.get(C).__webglFramebuffer===void 0&&mt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?mt.setTextureCube(C,0):C.isData3DTexture?mt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?mt.setTexture2DArray(C,0):mt.setTexture2D(C,0),Et.unbindTexture()},this.resetState=function(){z=0,O=0,X=null,Et.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};_e.enabled=!1;var p1={u2:Uint16Array,i2:Int16Array,u1:Uint8Array,f4:Float32Array,u4:Uint32Array,i4:Int32Array};async function dc(s,t){let e=await fetch(s);if(!e.ok)throw new Error("\uB9F5 \uD30C\uC77C\uC744 \uBC1B\uC9C0 \uBABB\uD588\uC5B4\uC694 ("+e.status+")");let n=+e.headers.get("content-length")||3e6,i=[],r=0,a=e.body.getReader();for(;;){let{done:p,value:v}=await a.read();if(p)break;i.push(v),r+=v.length,t?.(Math.min(1,r/n))}let o=new Blob(i),l=new Uint8Array(await o.slice(0,2).arrayBuffer()),c;l[0]===31&&l[1]===139?c=await new Response(o.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():c=await o.arrayBuffer();let u=new DataView(c).getUint32(0,!0),h=JSON.parse(new TextDecoder().decode(new Uint8Array(c,4,u))),d=4+u;d+=(4-d%4)%4;let f={meta:h.meta};for(let p in h)if(p!=="meta"){let[v,m,g]=h[p];f[p]=new p1[g](c,d+v,m)}return f}function Mp(s){let t=s.ex.length,e=s.ep=new Float32Array(t*3),n=0,i=0;for(let o=0;o<t;o++)n+=s.ex[o],i+=s.ez[o],e[o*3]=n/50,e[o*3+1]=s.ey[o]/100,e[o*3+2]=i/50;let r=s.eh,a=r.length/11;for(let o=0;o<2;o++)for(let l=1;l<a;l++)r[o*a+l]+=r[o*a+l-1];return s.ex=s.ez=s.ey=null,s}function Mu(s,t){let e=new Path2D,n=s["m_"+t],i=0;for(let r of s["m_"+t+"_n"]){for(let a=0;a<r;a++,i+=2)e[a?"lineTo":"moveTo"](n[i]*3,n[i+1]*3);e.closePath()}return e}var fc=class{constructor(t){var f;this.D=t;let e=t.eh,n=t.ep;this.p=n,this.edges=[];let i=t.meta.nodes,r=this.out=Array.from({length:i},()=>[]),a=this.deg=new Uint8Array(i),o=this.none=[],l=e.length/11,c=n.length/3,u=this.cum=new Float32Array(c),h=this.tg=new Float32Array(c*2),d=this.sl=new Float32Array(c);this.blk=new Map,[this.ox,this.oz,this.bt]=t.meta.grid,this.byTile=new Map,this.tiles=new Map;for(let p=0,v=0;p<l;p++){let m=D=>e[D*l+p],g=m(2),y={i:p,a:m(0),b:m(1),o:v,n:g,dir:m(3),lanes:m(4),w:m(5)/100,lw:m(6)/100,name:t.meta.names[m(7)],spd:m(8),cls:m(9),link:m(10),sig:o,len:0,hi:0,low:!1,sl:!1,bay:void 0,wide:!1},T=1e9,S=-1e9,w=1e9,b=-1e9,x=0,M=0,I=0,_=0;u[v]=0;for(let D=0;D<g;D++){let z=(v+D)*3,O=n[z],X=n[z+1],U=n[z+2];Math.abs(X)>x&&(x=Math.abs(X)),X<-.06&&(y.low=!0),O<T&&(T=O),O>S&&(S=O),U<w&&(w=U),U>b&&(b=U);let F=0,Z=0,Y=0;D<g-1&&(F=n[z+3]-O,Z=n[z+5]-U,Y=Math.hypot(F,Z),u[v+D+1]=M+=Y,F/=Y||1,Z/=Y||1);let $=F+I,B=Z+_,W=Math.hypot($,B)||1;h[(v+D)*2]=$/W,h[(v+D)*2+1]=B/W,I=F,_=Z}if(y.len=M,y.hi=x,x>0){y.sl=!0;for(let D=0;D<g;D++){let z=v+Math.max(0,D-1),O=v+Math.min(g-1,D+1),X=v+D,U=(F,Z)=>(n[Z*3+1]-n[F*3+1])/(u[Z]-u[F]||1);if(D&&D<g-1){let F=u[X]-u[z],Z=u[O]-u[X];d[X]=(U(z,X)*Z+U(X,O)*F)/(F+Z||1)}else d[X]=U(z,O)}}this.edges.push(y),r[y.a].push([y,1]),y.dir||r[y.b].push([y,-1]),a[y.a]++,a[y.b]++;let A=y.w/2+2;for(let D=Math.floor((T-A)/512);D<=Math.floor((S+A)/512);D++)for(let z=Math.floor((w-A)/512);z<=Math.floor((b+A)/512);z++){let O=D*4096+z,X=this.blk.get(O);X||this.blk.set(O,X={a:D,b:z,e:[],g:null}),X.e.push(y)}let L=(v+(g>>1))*3,R=this.tkey(n[L],n[L+2]),N=this.byTile.get(R);N||this.byTile.set(R,N={e:[],s:[]}),N.e.push(y),v+=g}for(let p=0;p<t.by.length;p+=5)((f=this.edges[t.by[p]]).bay||(f.bay=[])).push({b:t.by[p+1],off:t.by[p+2],lb:t.by[p+3],lt:t.by[p+4]});for(let p of this.edges)p.bay?.length>1&&(p.wide=p.len-p.bay.reduce((v,m)=>v+m.off+m.lb,0)<110);this.signals=[];for(let p=0;p<t.sg.length;p+=4){let v={id:p/4,x:t.sg[p],z:t.sg[p+1],ap:[],xw:[]};for(let m=0;m<t.sg[p+3];m++){let g=(t.sg[p+2]+m)*8,y=this.edges[t.sa[g]],T=y.lanes+t.sa[g+6],S=[];for(let b=0;b<T;b++)S.push(t.sa[g+5]>>3*b&7);let w={e:y,dir:t.sa[g+1]?1:-1,ph:t.sa[g+2],off:t.sa[g+3],mv:t.sa[g+4],lanes:S,bay:t.sa[g+6],k:t.sa[g+7]%100/100,sp:t.sa[g+7]>=100,s:v};v.ap.push(w),y.sig===o?y.sig=[w]:y.sig.push(w)}this.signals.push(v);{let m=this.tkey(v.x,v.z),g=this.byTile.get(m);g||this.byTile.set(m,g={e:[],s:[]}),g.s.push(v)}}for(let p=0;p<t.xw.length;p+=4)this.signals[t.xw[p]].xw.push({e:this.edges[t.xw[p+1]],b:t.xw[p+2],off:t.xw[p+3]});for(let p of this.signals)this.plan(p)}legAng(t,e){let n={},i=Math.min(25,t.len*.8);this.at(t,e?t.len:0,n);let r=n.x,a=n.z;return this.at(t,e?t.len-i:i,n),Math.atan2(n.z-a,n.x-r)}turn(t,e){let n=e-this.legAng(t.e,t.dir>0)-Math.PI;return n=Math.atan2(Math.sin(n),Math.cos(n)),Math.abs(n)<.7?2:n>=.7&&n<2.6?4:n<=-.7&&n>-2.6?1:0}routes(t){let e={},n={};for(let i of t.s.xw){if(i.e===t.e||i.b&&i.e.dir)continue;let r=this.turn(t,i.ang);if(!r||!(t.mv&r))continue;let a=Math.abs(Math.cos(i.ang-this.legAng(t.e,t.dir>0))),o=(r===2?1-a:a)+(i.e.link?1:0);o>=n[r]||(n[r]=o,e[r]={e:i.e,dir:i.b?-1:1,s0:Math.min(Math.max(2,i.off-3),i.e.len*.7)})}return e}plan(t){for(let r of t.xw)r.ang=this.legAng(r.e,r.b);for(let r of t.ap)r.rt=this.routes(r);let e=t.phases=[],n=(r,a,o)=>{(r.length||a.length)&&e.push({S:new Set(r),L:new Set(a),d:o})};for(let r of[0,1]){let a=t.ap.filter(f=>f.ph===r),o=a.filter(f=>!(f.mv&2)),l=a.filter(f=>f.mv&2),c=l.filter(f=>f.mv&1),h=(l.some(f=>f.e.cls===1)?24:18)+t.id%4*2,d=c.some(f=>f.sp);if(l.length)if(!c.length)n(l,[],h);else if(!d&&c.every(f=>f.lanes[0]===1)){let f=c.length===1&&l.length>1?c:[];l.length===1?n(l,c,h):t.id%3?(n(l,[],h),n(f,c,11)):(n(f,c,11),n(l,[],h))}else if(!d&&l.every(f=>f.lanes.length===1)&&l.length>1)n(l,[],h),c.forEach(f=>f.perm=!0);else for(let f of l)n([f],f.mv&1?[f]:[],17);for(let f of o)n([],[f],14)}e.length===1&&e.push({S:new Set,L:new Set,d:14});for(let r of e)r.R=new Set;let i=0;for(let r of e)r.t=i,i+=r.d+4;t.cy=i,t.of=t.id*17.3%i;for(let r of t.xw)r.on=e.map(a=>!t.ap.some(o=>{let l=a.S.has(o),c=a.L.has(o);if(!l&&!c)return!1;if(Math.cos(this.legAng(o.e,o.dir>0)-r.ang)>.8)return!0;let u=this.turn(o,r.ang);return u===2&&l||u===1&&c}));for(let r of t.ap){if(r.rs=!1,r.lanes[r.lanes.length-1]!==4||!(r.mv&2)||!r.rt[4])continue;let a=t.xw.find(o=>o.e===r.rt[4].e);a&&(e.forEach((o,l)=>{!a.on[l]&&!t.ap.some(c=>c!==r&&(this.turn(c,a.ang)===2&&o.S.has(c)||this.turn(c,a.ang)===1&&(o.L.has(c)||c.perm&&o.S.has(c))))&&o.R.add(r)}),r.rs=e.some(o=>o.R.has(r)))}}inBay(t,e){return!!t.bay?.some(n=>(n.b?t.len-e:e)<n.off+n.lb+n.lt*.4)}bayAt(t,e){if(!t.bay)return 0;if(t.wide)return 1;let n=0;for(let i of t.bay){let r=i.b?t.len-e:e,a=(i.off+i.lb+i.lt-r)/i.lt;n=Math.max(n,a<0?0:a>1?1:a)}return n*n*(3-2*n)}hAt(t,e,n,i){let r=this.p,a=(t.o+e)*3+1,o=r[a],l=r[a+3];if(!t.sl)return o+(l-o)*n;let c=n*n,u=c*n;return o*(2*u-3*c+1)+l*(3*c-2*u)+i*(this.sl[t.o+e]*(u-2*c+n)+this.sl[t.o+e+1]*(u-c))}tkey(t,e){return Math.floor((t-this.ox)/this.bt)*1e3+Math.floor((e-this.oz)/this.bt)}cell(t,e){var u;let n=Math.floor(t/32),i=Math.floor(e/32),r=this.blk.get((n>>4)*4096+(i>>4));if(!r)return null;if(r.g)return r.g[(n&15)*16+(i&15)];let a=r.g=new Array(256).fill(null),o=this.p,l=r.a*16,c=r.b*16;for(let h of r.e)for(let d=0,f=h.o*3,p=h.w/2+2;d<h.n-1;d++,f+=3){let v=Math.max(0,Math.floor((Math.min(o[f],o[f+3])-p)/32)-l),m=Math.min(15,Math.floor((Math.max(o[f],o[f+3])+p)/32)-l),g=Math.max(0,Math.floor((Math.min(o[f+2],o[f+5])-p)/32)-c),y=Math.min(15,Math.floor((Math.max(o[f+2],o[f+5])+p)/32)-c);for(let T=v;T<=m;T++)for(let S=g;S<=y;S++)(a[u=T*16+S]||(a[u]=[])).push(h,d)}return a[(n&15)*16+(i&15)]}around(t,e,n){let i=new Set;for(let r=Math.floor((t-n)/512);r<=Math.floor((t+n)/512);r++)for(let a=Math.floor((e-n)/512);a<=Math.floor((e+n)/512);a++){let o=this.blk.get(r*4096+a);if(o)for(let l of o.e)i.add(l)}return i}each(t,e,n){let i=this.cell(t,e);if(!i)return;let r=this.p;for(let a=0;a<i.length;a+=2){let o=i[a],l=i[a+1],c=(o.o+l)*3,u=r[c+3]-r[c],h=r[c+5]-r[c+2],d=u*u+h*h||1,f=((t-r[c])*u+(e-r[c+2])*h)/d,p=f;f=f<0?0:f>1?1:f;let v=t-r[c]-u*f,m=e-r[c+2]-h*f,g=Math.sqrt(d),y=Math.hypot(v,m),T=-h*v+u*m>=0?1:-1;n(o,this.cum[o.o+l]+g*f,y*T,this.hAt(o,l,f,g),u/g,h/g,l===0&&p<0||l===o.n-2&&p>1?Math.abs(p-f)*g:0)}}nearest(t,e,n,i=1.2,r=0,a=0){let o=null,l=1e9;return this.each(t,e,(c,u,h,d,f,p)=>{if(Math.abs(d-n)>i)return;let v=Math.max(0,Math.abs(h)-c.w/2)*3+Math.abs(h)*.3+c.cls*.4;if(r||a){let m=f*r+p*a;v+=(1-(c.dir?m:Math.abs(m)))*4}v<l&&(l=v,o={e:c,s:u,lat:h,h:d,dx:f,dz:p})}),o}surface(t,e,n,i=0,r=0,a=null){let o=null,l=null,c=1e9,u=null,h=1e9,d=!1,f=0,p=0,v=null,m=null,g=0,y=0,T=0,S=0,w=0,b=0,x=()=>{if(!m)return;let M=m,I=T,_=Math.abs(g)-(M.w/2+(M.bay?1.5*this.bayAt(M,y):0)+(Math.abs(I)>.5?-.15:.3)),A=Math.abs(I-n),L={e:M,h:I,lat:g,over:_,dx:S,dz:w};if(M===a&&_<=.5&&b<=.25&&A<1&&(o=L),_<=0)if(A<.75)if(b>.25||M.dir&&I>.3&&S*i+w*r<-.6)(!v||A<Math.abs(v.h-n))&&(v=L);else{let R=Math.min(1.5,.02-_)**2;f+=I*R,p+=R,A<c&&(c=A,l=L)}else I>n&&I<n+2.4&&(d=!0);A<1.4&&_<h&&(h=_,u=L)};if(this.each(t,e,(M,I,_,A,L,R,N)=>{M!==m&&(x(),m=null),(!m||Math.abs(_)<Math.abs(g))&&(m=M,g=_,y=I,T=A,S=L,w=R,b=N)}),x(),o&&a.hi>.06&&(o.over<=0||l))return{ok:!0,h:o.h,road:o};if(l){if(l.e.hi>.06||n>.4)return{ok:!0,h:f/p,road:l};let M=l.over<-.3?0:this.raised(t,e);return{ok:!0,h:M*.14,road:l,raised:M>.02&&M<.98}}return v?{ok:!0,h:v.h,road:v}:n>.8||n<-.7?{ok:!1,rail:u,h:n}:d?{ok:!1,rail:null,h:n}:this.blocked(t,e)?{ok:!1,rail:null,h:0}:this.flat(t,e)}flat(t,e){let n=this.raised(t,e);return{ok:!0,h:n*.14,road:null,raised:n>.02&&n<.98,pave:n>.5}}raised(t,e){t-=this.ox+.5,e-=this.oz+.5;let n=Math.floor(t),i=Math.floor(e),r=t-n,a=e-i,o=this.bt,l=(u,h)=>{let d=Math.floor(u/o),f=Math.floor(h/o),p=this.tile(d*1e3+f)?.rz;return p?(u-=d*o,h-=f*o,p[h*188+(u>>3)]>>7-(u&7)&1):0},c=((l(n,i)*(1-r)+l(n+1,i)*r)*(1-a)+(l(n,i+1)*(1-r)+l(n+1,i+1)*r)*a-.5)/.4;return c<=0?0:c>=1?1:c}tile(t){return(t!==this.lk||!this.lt)&&(this.lk=t,this.lt=this.tiles.get(t)),this.lt}blocked(t,e){let n=this.tile(this.tkey(t,e));if(!n)return!this.D.meta.tiles[Math.floor((t-this.ox)/this.bt)+"_"+Math.floor((e-this.oz)/this.bt)];let i=Math.floor((t-this.ox)%this.bt/4),r=Math.floor((e-this.oz)%this.bt/4),a=r*375+i;return(n.mask[a>>3]>>7-(a&7)&1)===1}at(t,e,n){let i=this.p,r=this.cum,a=t.o;e=e<0?0:e>t.len?t.len:e;let o=0,l=t.n-1;for(;l-o>1;){let g=o+l>>1;r[a+g]<=e?o=g:l=g}let c=(t.o+o)*3,u=r[a+o+1]-r[a+o]||1,h=(e-r[a+o])/u;n.x=i[c]+(i[c+3]-i[c])*h,n.y=this.hAt(t,o,h,u),n.z=i[c+2]+(i[c+5]-i[c+2])*h;let d=this.tg,f=(a+o)*2,p=d[f]+(d[f+2]-d[f])*h,v=d[f+1]+(d[f+3]-d[f+1])*h,m=Math.sqrt(p*p+v*v)||1;return n.dx=p/m,n.dz=v/m,n}laneOff(t,e,n){let i=t.bay&&n!==void 0?1.5*this.bayAt(t,n):0;return e<0?this.inBay(t,n)?.1:.2+.5*t.lw+i:t.dir?-t.w/2+.4+(e+.5)*t.lw:t.lanes>1||t.cls<3?.2+(e+.5)*t.lw+i:t.w/4}},m1={s:0,l:0,left:0};function Ns(s,t,e=m1){let n=s.s,i=n.phases,r=(t+n.of)%n.cy,a=i.length-1;for(;a&&r<i[a].t;)a--;let o=i[a],l=i[(a+1)%i.length],c=r-o.t-o.d,u=h=>o[h].has(s)?c<0||l[h].has(s)?2:c<3?1:0:0;return e.s=u("S"),e.l=u("L"),e.r=s.rs?u("R"):0,e.left=-c,e}function bp(s,t,e,n){let i=s.phases,r=(e+s.of)%s.cy,a=i.length-1;for(;a&&r<i[a].t;)a--;let o=i[a],l=o.d-(r-o.t);return n.s=!t.on[a]||l<1||r-o.t<1?0:l>o.d*.55?2:1,n.left=Math.ceil(l-1),n}var Ne=s=>new Jt(s),wu={day:{top:Ne("#3f86cf"),hor:Ne("#c9dfe9"),fog:Ne("#bcd3df"),sun:Ne("#fff4dc"),sunD:new k(.5,.75,.45).normalize(),sh:[.5/.75,.45/.75,.34],amb:.62,dif:.5,tint:Ne("#ffffff"),night:0,sea:Ne("#2f6f93")},dusk:{top:Ne("#2b3a78"),hor:Ne("#f59a62"),fog:Ne("#b0849a"),sun:Ne("#ffb27a"),sunD:new k(-.85,.16,.3).normalize(),sh:[-1.7,.6,.24],amb:.5,dif:.5,tint:Ne("#e6cfd8"),night:.55,sea:Ne("#3c4a7a")},night:{top:Ne("#060a1e"),hor:Ne("#232c5c"),fog:Ne("#151c40"),sun:Ne("#8fa4e0"),sunD:new k(.4,.7,-.5).normalize(),sh:[0,0,0],amb:.27,dif:.13,tint:Ne("#aab6ec"),night:1,sea:Ne("#0c1534")}},ue={uTop:{value:Ne("#000")},uHor:{value:Ne("#000")},uFog:{value:Ne("#000")},uSun:{value:Ne("#fff")},uSunD:{value:new k(0,1,0)},uAmb:{value:1},uDif:{value:1},uTint:{value:Ne("#fff")},uNight:{value:0},uSea:{value:Ne("#000")},uTime:{value:0},uFogD:{value:1500},uCar:{value:new Ie},uCarY:{value:0},uBeam:{value:0},uNz:{value:null},uSg:{value:null},uNm:{value:null},uSh:{value:new k}};function Ap(s){let t=wu[s];ue.uTop.value.copy(t.top),ue.uHor.value.copy(t.hor),ue.uFog.value.copy(t.fog),ue.uSun.value.copy(t.sun),ue.uSunD.value.copy(t.sunD),ue.uAmb.value=t.amb,ue.uDif.value=t.dif,ue.uTint.value.copy(t.tint),ue.uNight.value=t.night,ue.uSea.value.copy(t.sea),ue.uSh.value.set(...t.sh)}var Sp=`
uniform vec3 uTop,uHor,uFog,uSun,uSunD,uTint,uSea,uSh; uniform float uAmb,uDif,uNight,uTime,uFogD,uCarY,uBeam; uniform vec4 uCar;
vec3 fogit(vec3 c,vec3 w){ float d=distance(w,cameraPosition); float f=1.-exp(-d/uFogD*sqrt(d/uFogD)); return mix(c,uFog,min(f,.9)); }
vec3 lit(vec3 c,vec3 n){ return c*(uTint*uAmb*(.8+.2*n.y)+uSun*uDif*max(dot(n,uSunD),0.))*1.25; }
float beam(vec3 w){ if(uBeam<.5) return 0.; vec2 d=w.xz-uCar.xy; float f=dot(d,uCar.zw); float s=abs(d.x*uCar.w-d.y*uCar.z);
  float b=smoothstep(1.5,7.,f)*(1.-smoothstep(22.*uBeam,60.*uBeam,f))*(1.-smoothstep(.35,1.,s/(2.2+f*.33))); return b*(1.-smoothstep(1.5,4.,abs(w.y-uCarY))); }`,De=(s,t,e={})=>new on({uniforms:{...ue,...e.uniforms||{}},vertexShader:Sp+s,fragmentShader:Sp+t,...e,...e.uniforms?{uniforms:{...ue,...e.uniforms}}:{}}),Da=`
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
 p=modelMatrix*p; vW=p.xyz; vN=mat3(modelMatrix)*n; gl_Position=projectionMatrix*viewMatrix*p; }`,Pn=(s={})=>De(Da,"varying vec3 vC,vN,vW; void main(){ vec3 n=normalize(vN); vec3 c=lit(vC,n)+vC*beam(vW)*uNight*.8; gl_FragColor=vec4(fogit(c,vW),1.); }",s),_n=(s={})=>De(Da,"varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(mix(vC,fogit(vC,vW),.45),1.); }",s),ce=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}add(t,e,n){let i=t,r=this.p.length/3,a=Ne(n),o=new k,l=new oe().getNormalMatrix(e),c=i.attributes.position,u=i.attributes.normal;for(let h=0;h<c.count;h++)o.fromBufferAttribute(c,h).applyMatrix4(e),this.p.push(o.x,o.y,o.z),o.fromBufferAttribute(u,h).applyMatrix3(l).normalize(),this.n.push(o.x,o.y,o.z),this.c.push(a.r,a.g,a.b);if(i.index)for(let h of i.index.array)this.i.push(r+h);else for(let h=0;h<c.count;h++)this.i.push(r+h);return this}box(t,e,n,i,r,a,o,l=0,c=0,u=0){return this.add(wp,new Gt().compose(new k(t,e,n),new mn().setFromEuler(new qn(c,l,u,"YXZ")),new k(i,r,a)),o)}bar(t,e,n,i){let r=e.clone().sub(t),a=r.length(),o=new mn().setFromUnitVectors(new k(0,1,0),r.normalize());return this.add(wp,new Gt().compose(t.clone().add(e).multiplyScalar(.5),o,new k(n,a,n)),i)}geo(){let t=new he;return t.setAttribute("position",new Qt(this.p,3)),t.setAttribute("normal",new Qt(this.n,3)),t.setAttribute("color",new Qt(this.c,3)),t.setIndex(this.i),t}},wp=new Zn(1,1,1);function bu(s,t,e,n,i,r=0){let a=t.attributes.position,o=t.index.array,l=new Map;for(let c=0;c<o.length;c+=3){let u=Math.floor((a.getX(o[c])+a.getX(o[c+1])+a.getX(o[c+2]))/3/n)*1e3+Math.floor((a.getZ(o[c])+a.getZ(o[c+1])+a.getZ(o[c+2]))/3/n),h=l.get(u);h||l.set(u,h=[]),h.push(o[c],o[c+1],o[c+2])}return Rp(s,t,e,[...l.values()],i,r)}function Rp(s,t,e,n,i,r=0){let a=0;for(let f of n)a+=f.length;let o=t.attributes.position,l=new(o.count<65536?Uint16Array:Uint32Array)(a),c=new Ce(l,1),u=[],h=new k,d=0;for(let f of n){l.set(f,d);let p=new he;for(let g in t.attributes)p.setAttribute(g,t.attributes[g]);p.setIndex(c),p.setDrawRange(d,f.length),d+=f.length;let v=new Yn;for(let g=0;g<f.length;g++){let y=f[g];v.expandByPoint(h.set(o.getX(y),o.getY(y),o.getZ(y)))}p.boundingSphere=v.getBoundingSphere(new gn);let m=new te(p,e);m.renderOrder=r,m.matrixAutoUpdate=!1,m.userData={c:p.boundingSphere.center,r:p.boundingSphere.radius,far:typeof i=="function"?i(v):i},s(m),u.push(m)}return u}var g1={transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:0,stencilFunc:Ca,stencilZPass:Ra,side:xe,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-6},Ar=De(`varying vec3 vW; void main(){ vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
 p=instanceMatrix*p;
#endif
 p=modelMatrix*p; p.xz-=uSh.xy*max(p.y,0.); p.y=.02; vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,"varying vec3 vW; void main(){ float f=1.-smoothstep(250.,520.,distance(vW,cameraPosition)); if(f<=0.) discard; gl_FragColor=vec4(.04,.06,.14,uSh.z*f); }",g1);function Na(s,t,e,n){let i=e;if(e.isInstancedMesh)i=new qe(e.geometry,Ar,1),i.instanceMatrix=e.instanceMatrix,i.frustumCulled=!1,i.userData.of=e;else{let r=new he;r.setAttribute("position",e.geometry.attributes.position),r.setIndex(e.geometry.index),r.setDrawRange(e.geometry.drawRange.start,e.geometry.drawRange.count);let a=e.geometry.boundingSphere;r.boundingSphere=new gn(a.center,a.radius+130),i=new te(r,Ar),i.matrixAutoUpdate=!1,i.userData={c:a.center,r:a.radius,far:n,sh:!0}}return i.renderOrder=-4,i.layers.set(1),s(i),e.isInstancedMesh&&t.shadows.push(i),i}var Su=`
uniform vec3 uPal[24]; uniform sampler2D uNz; varying vec2 vU; varying float vK; varying vec3 vW;
void main(){ int k=int(vK+.5); float u=vU.x;
 if(k==8 && mod(u,8.)>3.2) discard;
 if(k==10 && mod(u,1.)>.5) discard;
 if(k>16&&k<19&&!gl_FrontFacing) discard;
 vec3 c=uPal[k]; if(k>19&&k<22&&mod(u,6.)<.9) c=vec3(.92);
 vec3 n=vec3(0.,1.,0.); if(k==13) n=vec3(.3,.3,.3); if(k==14) n=vec3(0.,-1.,0.);
 vec3 n1=texture2D(uNz,vW.xz/5.3).rgb,n2=texture2D(uNz,vW.zx/47.).rgb;
 if(k==5||k==9) c*=.76+.3*n2.r+.2*n1.g; else if(k<4||k==11||k==16) c*=.72+.34*n2.r+.24*n1.g; else if(k>5&&k<11||k==20||k==21) c*=.8+.26*n1.g-.1*step(.62,n1.r); else c*=.86+.16*n2.r+.1*n1.g; if(k==4||k==19){ vec2 b=vW.xz/vec2(.42,.21); b.x+=.5*mod(floor(b.y),2.); vec2 bf=abs(fract(b)-.5); float nb=1.-smoothstep(6.,22.,distance(vW,cameraPosition)); c*=1.-nb*(.14*step(.45,max(bf.x*.98,bf.y))+.1*fract(sin(dot(floor(b),vec2(12.98,78.23)))*43758.5)); vec2 q=abs(fract(vW.xz/1.2)-.5); c*=1.-.13*step(.46,max(q.x,q.y))*(1.-smoothstep(10.,45.,distance(vW,cameraPosition))); }
 vec3 o=lit(c,n);
 o+=c*uNight*vec3(.30,.22,.13)*(k==5||k==4||k>14||k==6||k==7||k==8||k==10?1.:.25);
 if(k==23) o=c*1.1; if(k==22) o*=1.12; o+=c*vec3(1.35,1.25,1.05)*beam(vW)*(.12+uNight*.75)*(k>11&&k<15?.3:1.);
 gl_FragColor=vec4(fogit(o,vW),1.); }`,x1=["#a9a698","#7fa468","#e6d3a0","#b9b2a6","#aeaaa1","#3b3d42","#eef0ee","#f2b632","#eef0ee","#4a86a8","#eef0ee","#5f8a55","#c7ccd0","#a4a8ac","#6d7278","#d9d6ce","#6f9a58","#a9a69d","#a9a69d","#bdbab2","#d9637e","#1f9a63","#cfd6d2","#fff3d2"].map(Ne),Tr=2500,Ep=1150;function Cp(s,t,e,n){let i={shadows:[],near:[],far:[]},r=s.meta,[a,o,l]=r.grid,c=new te(new ma(4e3,24,12),De("varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=vec4(p.xy,p.w*.99999,p.w); }",`varying vec3 vD; float hh(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1.,0.)),f.x),mix(hh(i+vec2(0.,1.)),hh(i+1.),f.x),f.y); } void main(){ vec3 d=normalize(vD); float h=max(d.y,0.); vec3 c=mix(uHor,uTop,pow(min(h*1.9,1.),.55)); float s=max(dot(d,uSunD),0.); c+=uSun*(pow(s,350.)*.9+pow(s,9.)*.16)*(1.-uNight*.35);
     if(d.y>.03){ vec2 q=d.xz/(d.y+.12)*1.15+uTime*.004; float n=vn(q)*.55+vn(q*2.3+3.)*.28+vn(q*5.1)*.17; float k=smoothstep(.52,.8,n)*smoothstep(.03,.2,d.y); vec3 cc=mix(uFog*1.08,uSun*uTint,.55)*(1.-uNight*.62); c=mix(c,cc,k*(.75-.35*uNight)); }
     c=mix(uFog,c,smoothstep(-.01,.09,d.y)); vec3 q=floor(d*170.); float r=fract(sin(dot(q,vec3(12.98,78.2,37.7)))*43758.5); c+=step(.9975,r)*step(.9,uNight)*smoothstep(.08,.4,d.y)*.7; gl_FragColor=vec4(c,1.); }`,{side:ln,depthWrite:!1}));c.frustumCulled=!1,c.renderOrder=6,e.add(c);let u=De("varying vec3 vW; void main(){ vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",`varying vec3 vW; void main(){ vec3 v=normalize(cameraPosition-vW); float d=distance(vW,cameraPosition); float a=1.-smoothstep(60.,900.,d); vec2 p=vW.xz;
     vec3 n=normalize(vec3((sin(p.x*.21+uTime*.9)+sin(p.y*.33+p.x*.1+uTime*1.3))*.05*a,1.,(sin(p.y*.27-uTime*1.1)+sin(p.x*.4-p.y*.17+uTime))*.05*a));
     float f=pow(1.-max(dot(n,v),0.),4.); vec3 c=mix(uSea,mix(uHor,uTop,.35),f*.75); float s=max(dot(reflect(-v,n),uSunD),0.); c+=uSun*pow(s,90.)*.5; gl_FragColor=vec4(fogit(c,vW),1.); }`),h=new te(new he,u);h.frustumCulled=!1,h.matrixAutoUpdate=!1;let d=(U,F)=>{let Z=[],Y=[];for(let W=U-5;W<=U+5;W++)for(let j=F-5;j<=F+5;j++){if(x.get(W*1e3+j)?.seaOk)continue;let rt=a+W*l,J=o+j*l,lt=Z.length/3;Z.push(rt,-3,J,rt+l,-3,J,rt,-3,J+l,rt+l,-3,J+l),Y.push(lt,lt+2,lt+1,lt+1,lt+2,lt+3)}h.geometry.dispose();let B=h.geometry=new he;B.setAttribute("position",new Qt(Z,3)),B.setIndex(Y)};h.renderOrder=5,e.add(h);let f=De("varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }","varying vec3 vW; void main(){ gl_FragColor=vec4(fogit(lit(vec3(.52,.52,.5),vec3(0.,.6,.3)),vW),1.); }",{side:xe}),p={uPal:{value:x1}},v="attribute vec4 a; varying vec2 vU; varying float vK; varying vec3 vW; void main(){ vec4 p=modelMatrix*vec4(a.x/80.,a.w>14.5&&a.w<19.5&&a.w!=17.?.14:0.,a.y/80.,1.); vW=p.xyz; vU=vec2(a.z/50.,0.); vK=a.w; gl_Position=projectionMatrix*viewMatrix*p; }",m=De(v,Su,{uniforms:p,side:xe,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:16}),g=De(v,Su,{uniforms:p,side:xe,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-16}),y=U=>De(`attribute vec2 b; varying vec2 vU; varying float vK; varying vec3 vW; void main(){ vW=position+vec3(0.,${U?".03":"0."},0.); vU=vec2(b.x,0.); vK=b.y; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,Su,{uniforms:p,side:xe,...U?{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}:{}}),T=y(0),S=y(1),w=Pn(),b=De("varying vec3 vW,vN; void main(){ vW=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }","varying vec3 vW,vN; void main(){ vec3 n=normalize(vN); vec2 q=floor(vW.xz/9.); float r=fract(sin(dot(q,vec2(12.98,78.23)))*43758.5); vec3 c=mix(vec3(.30,.45,.27),vec3(.40,.53,.31),r*.6+.2*n.y); gl_FragColor=vec4(fogit(lit(c,normalize(n*vec3(2.2,1.,2.2))),vW),1.); }"),x=i.tiles=new Map,M=v1();function I(U,F,Z,Y,$,B,W,j,rt){let J=Z.length/3,lt=new Float32Array(J*3),Rt=new Float32Array(J*2),xt=new Uint32Array(J/4*6);for(let yt=0;yt<J;yt++)lt[yt*3]=Z[yt*3]/20+U.x,lt[yt*3+1]=Z[yt*3+1]/100,lt[yt*3+2]=Z[yt*3+2]/20+U.z,Rt[yt*2]=$?$[yt]/100:0,Rt[yt*2+1]=Y[yt>>2];for(let yt=0,et=0;yt<J;yt+=4)xt[et++]=yt,xt[et++]=yt+1,xt[et++]=yt+2,xt[et++]=yt+2,xt[et++]=yt+1,xt[et++]=yt+3;let Mt=new he;return Mt.setAttribute("position",new Ce(lt,3)),Mt.setAttribute("b",new Ce(Rt,2)),Mt.setIndex(new Ce(xt,1)),bu(F,Mt,B,j,W,rt)}function*_(U){let F=U.D,Z=B=>{e.add(B),U.far.push(B)},Y=U.x,$=U.z;if(F.tv){let B=[],W=[];for(let[j,rt,J,,lt,Rt]of F.meta.tiles){let xt=new Map,Mt=0;for(;Mt<Rt;Mt++){let yt=F.ti[lt+Mt],et=(J+yt)*4;if(F.tv[et+3]!==0)break;let gt=xt.get(yt);gt===void 0&&(xt.set(yt,gt=B.length/4),B.push(F.tv[et]+j*80,F.tv[et+1]+rt*80,F.tv[et+2],0)),W.push(gt)}}if(W.length){let j=new he;j.setAttribute("a",new Qt(B,4)),j.setIndex(W),j.boundingSphere=new gn(new k(Y+l/2,0,$+l/2),l*.72);let rt=new te(j,m);rt.renderOrder=-6,rt.matrixAutoUpdate=!1,Z(rt)}}if(F.wv){let B=[],W=[];for(let[J,lt,Rt,xt,Mt,yt]of F.meta.water){let et=B.length/3;for(let gt=Rt;gt<Rt+xt;gt++)B.push(F.wv[gt*2]/80+J,-3,F.wv[gt*2+1]/80+lt);for(let gt=Mt;gt<Mt+yt;gt++)W.push(et+F.wi[gt])}for(let J=0;J<W.length;J+=3){let lt=W[J]*3,Rt=W[J+1]*3,xt=W[J+2]*3;if((B[Rt]-B[lt])*(B[xt+2]-B[lt+2])-(B[Rt+2]-B[lt+2])*(B[xt]-B[lt])>0){let Mt=W[J+1];W[J+1]=W[J+2],W[J+2]=Mt}}let j=new he;j.setAttribute("position",new Qt(B,3)),j.setIndex(W),j.boundingSphere=new gn(new k(Y+l/2,-3,$+l/2),l*.72);let rt=new te(j,u);rt.renderOrder=5,rt.matrixAutoUpdate=!1,Z(rt)}if(U.seaOk=!0,i.seaAt=null,yield,F.coast){let B=[],W=F.coast;for(let J=0;J<W.length;J+=4){let lt=W[J],Rt=W[J+1],xt=W[J+2],Mt=W[J+3];B.push(lt,0,Rt,lt,-3.2,Rt,xt,0,Mt,xt,0,Mt,lt,-3.2,Rt,xt,-3.2,Mt)}let j=new he;j.setAttribute("position",new Qt(B,3)),j.computeBoundingSphere();let rt=new te(j,f);rt.renderOrder=4,rt.matrixAutoUpdate=!1,rt.userData={c:j.boundingSphere.center,r:j.boundingSphere.radius,far:2e3},Z(rt)}if(F.hm){let j=(Mt,yt)=>F.hm[yt*33+Mt]/10,rt=[],J=[],lt=[],Rt=new Int32Array(1089).fill(-1),xt=(Mt,yt)=>{let et=yt*33+Mt;if(Rt[et]<0){Rt[et]=rt.length/3;let gt=j(Mt,yt);rt.push(Y+(Mt-1)*50,gt>0?gt:-.6,$+(yt-1)*50);let _t=j(Mt-1,yt)-j(Mt+1,yt),At=j(Mt,yt-1)-j(Mt,yt+1),wt=Math.hypot(_t,100,At);J.push(_t/wt,100/wt,At/wt)}return Rt[et]};for(let Mt=1;Mt<31;Mt++)for(let yt=1;yt<31;yt++)if(Math.max(j(yt,Mt),j(yt+1,Mt),j(yt,Mt+1),j(yt+1,Mt+1))>.4){let et=xt(yt,Mt),gt=xt(yt+1,Mt),_t=xt(yt,Mt+1),At=xt(yt+1,Mt+1);lt.push(et,_t,gt,gt,_t,At)}if(lt.length){let Mt=new he;Mt.setAttribute("position",new Qt(rt,3)),Mt.setAttribute("normal",new Qt(J,3)),Mt.setIndex(lt),Mt.computeBoundingSphere();let yt=new te(Mt,b);yt.matrixAutoUpdate=!1,Z(yt)}}yield,F.ev&&(I(U,Z,F.ev,F.ek,null,T,W=>W.max.y>32?0:1800,500,0).forEach(W=>W.geometry.boundingSphere.center.y>1&&Na(Z,i,W,420)),yield),yield*Tp(F,U,Z,i,M,!1)}function*A(U){let F=U.D,Z=W=>{e.add(W),U.near.push(W)},Y=new ce;if(F.tv)for(let[W,j,rt,J,lt,Rt]of F.meta.tiles){let xt=F.ti.subarray(lt,lt+Rt),Mt=0;for(;Mt<Rt&&F.tv[(rt+xt[Mt])*4+3]===0;)Mt+=3;if(Mt>=Rt)continue;let yt=new he;yt.setAttribute("a",new Ce(F.tv.subarray(rt*4,(rt+J)*4),4)),yt.setIndex(new Ce(xt,1)),yt.setDrawRange(Mt,Rt-Mt),yt.boundingSphere=new gn(new k(330,0,330),440);let et=new te(yt,g);et.position.set(W,0,j),et.renderOrder=-5,et.matrixAutoUpdate=!1,et.updateMatrix(),et.userData={c:new k(W+330,0,j+330),r:440,far:1300},Z(et)}if(yield,F.mv&&(I(U,Z,F.mv,F.mk,F.mu,S,1100,500,1),yield),F.pill)for(let W=0;W<F.pill.length;W+=5){let[j,rt,J,lt,Rt]=F.pill.subarray(W,W+5);Y.box(j,(rt-4)/2,J,2,rt+4,2,"#9a9ea2",-lt),Y.box(j,rt-.5,J,2,1.1,Rt*.9,"#9a9ea2",-lt)}yield;let $=t.byTile.get(U.k),B={};if($){for(let W of $.e)if(W.hi>3&&W.len>25){for(let[j,rt]of[[W.a,1.5],[W.b,W.len-1.5]])if(t.deg[j]===1){if(t.at(W,rt,B),B.y<3)continue;let J=Math.atan2(B.dx,B.dz),lt=Math.round(W.w/1.2),Rt=Math.cos(J),xt=-Math.sin(J);for(let Mt=0;Mt<lt;Mt++){let yt=(Mt+.5-lt/2)*W.w/lt;Y.box(B.x+Rt*yt,B.y+.55,B.z+xt*yt,W.w/lt,1.1,.5,Mt%2?"#f4f1ea":"#e2622b",J)}}}}$?.s.length&&(yield*i.signalTile(U,$.s,Y,Z)),Y.i.length&&bu(Z,Y.geo(),w,500,900).forEach(j=>Na(Z,i,j,420)),yield,yield*Tp(F,U,Z,i,M,!0),yield*i.propTile(U,Z),yield*i.streetTile(U,$,Z)}let L=(U,F)=>{for(let Z of U[F])e.remove(Z),Z.geometry.dispose(),Z.dispose?.();U[F].length=0},R=(U,F,Z)=>Math.hypot(Math.max(U.x-F,0,F-U.x-l),Math.max(U.z-Z,0,Z-U.z-l)),N=0,D=1e9,z=1e9,O=[];i.err=0,i.stream=(U,F)=>{if(i.px=U,i.pz=F,Math.hypot(U-D,F-z)>60){D=U,z=F,O=[];for(let $=Math.floor((U-Tr-a)/l);$<=Math.floor((U+Tr-a)/l);$++)for(let B=Math.floor((F-Tr-o)/l);B<=Math.floor((F+Tr-o)/l);B++){let W=$*1e3+B,j=$+"_"+B;if(!r.tiles[j])continue;let rt=x.get(W);R(rt||{x:a+$*l,z:o+B*l},U,F)>Tr||(rt||x.set(W,rt={k:W,n:j,x:a+$*l,z:o+B*l,st:0,nst:0,far:[],near:[],lists:{}}),O.push(rt))}for(let $ of[...x.values()]){let B=R($,U,F);$.nst&&B>Ep+450&&(L($,"near"),$.nst=0,$.lists={},$.ng=null),B>Tr+700&&(L($,"far"),$.dead=!0,x.delete($.k),t.tiles.delete($.k),t.lk=null,i.seaAt=null)}}let Z=Math.floor((U-a)/l),Y=Math.floor((F-o)/l);i.seaAt!==Z*1e3+Y&&(i.seaAt=Z*1e3+Y,d(Z,Y));for(let $ of O)$.d=R($,U,F);O.sort(($,B)=>$.d-B.d);for(let $ of O){if(N>4)break;$.st||$.wait>performance.now()||($.st=1,N++,dc(n+"t/"+$.n+".bin?v="+r.tiles[$.n]).then(B=>{N--,i.err=0,!$.dead&&($.D=B,$.st=2,t.tiles.set($.k,B),t.lk=null)},()=>{N--,$.st=0,i.err++,$.wait=performance.now()+2500}))}},i.work=U=>{let F=performance.now();do{let Z=null;for(let $ of O)if(!$.dead){if($.st===2&&($.fg=_($),$.st=3),$.st===3){Z=[$,"fg"];break}if($.st===4&&$.d<Ep&&($.nst||($.ng=A($),$.nst=1),$.nst===1)){Z=[$,"ng"];break}}if(!Z)return!1;let Y=Z[0];Y[Z[1]].next().done&&(Z[1]==="fg"?Y.st=4:(Y.nst=2,i.fresh=!0),Y[Z[1]]=null)}while(performance.now()-F<U);return!0},i.ready=U=>{let F=0,Z=0;for(let Y of O)Y.d<U&&(F+=2,Z+=(Y.st===4)+(Y.nst===2));return F?Z/F:1},i.hill=(U,F)=>{let Z=x.get(t.tkey(U,F)),Y=Z?.D?.hm;if(!Y)return 0;let $=(U-Z.x)/50+1,B=(F-Z.z)/50+1,W=Math.floor($),j=Math.floor(B),rt=(J,lt)=>Y[lt*33+J]/10;return $-=W,B-=j,(rt(W,j)*(1-$)+rt(W+1,j)*$)*(1-B)+(rt(W,j+1)*(1-$)+rt(W+1,j+1)*$)*B},i.each=(U,F,Z,Y,$)=>{for(let B of x.values()){let W=B.lists[U];W&&R(B,F,Z)<Y+20&&W.each(F,Z,Y,$)}};let X=new ce;_1(t,e,X,i);{let U=F=>{e.add(F),i.far.push(F)};for(let F of bu(U,X.geo(),w,500,Z=>Z.max.y>32?0:900))Na(U,i,F,420)}return y1(t,i),M1(e,i),i.cull=(U,F,Z=1)=>{let Y=ue.uSh.value.z>0&&i.shadowOn!==!1,$=B=>{for(let W=0;W<B.length;W++){let j=B[W],rt=j.userData;rt.sh&&!Y?j.visible=!1:rt.far?j.visible=Math.hypot(rt.c.x-U,rt.c.z-F)-rt.r<rt.far*Z:rt.sh&&(j.visible=!0)}};$(i.far);for(let B of x.values())$(B.far),$(B.near);for(let B of i.shadows)B.visible=Y,Y&&(B.count=B.userData.of.count)},i}function*Tp(s,t,e,n,i,r){let a=s.bh,o=s.bp;if(!a)return;let l=a.length/4,c=t.prot=[],u=D=>a[D+2]===6===r,h=0;for(let D=0;D<a.length;D+=4)u(D)&&(h+=a[D+3]*(a[D+2]===4?6:5)+(a[D+2]===6||a[D+2]===0?40:0));if(!h)return;let d=t.x,f=t.z,p=t.k*977%6e4,v=r?375:750,m=new Map,g=new Float32Array(h*3),y=new Int8Array(h*4),T=new Uint8Array(h*4),S=new Uint16Array(h*4),w=0,b=0,x=[[.9,.88,.83],[.86,.87,.88],[.93,.91,.86],[.84,.8,.73],[.88,.83,.77],[.8,.82,.84]],M=[[.62,.36,.28],[.68,.45,.35],[.86,.83,.77],[.78,.77,.75],[.92,.9,.86],[.58,.57,.56],[.8,.72,.62],[.52,.34,.29],[.88,.86,.8],[.7,.72,.74]],I=[[.3,.52,.38],[.33,.56,.42],[.6,.6,.58],[.52,.52,.51],[.36,.5,.4]],_=0,A=(D,z,O,X,U,F,Z,Y,$,B,W)=>{let j=Math.min(255,Math.floor(_));return g[w*3]=D,g[w*3+1]=z,g[w*3+2]=O,y[w*4]=X*127,y[w*4+1]=U*127,y[w*4+2]=F*127,y[w*4+3]=Math.min(127,(_-j)*127),T[w*4]=Z[0]*255,T[w*4+1]=Z[1]*255,T[w*4+2]=Z[2]*255,T[w*4+3]=j,S[w*4]=Math.min(65535,Y*32),S[w*4+1]=Math.min(65535,$*32),S[w*4+2]=B,S[w*4+3]=W,w++},L=(D,z,O,X,U,F,Z,Y,$,B)=>{let W=Math.cos(Y),j=Math.sin(Y),rt=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([lt,Rt])=>[z+W*lt*U/2-j*Rt*F/2,O+j*lt*U/2+W*Rt*F/2]);_=0;for(let lt=0;lt<4;lt++){let Rt=rt[lt],xt=rt[(lt+1)%4],Mt=Math.hypot(xt[0]-Rt[0],xt[1]-Rt[1]),yt=(xt[1]-Rt[1])/Mt,et=-(xt[0]-Rt[0])/Mt,gt=A(Rt[0],X,Rt[1],yt,0,et,$,0,9,7,B);A(xt[0],X,xt[1],yt,0,et,$,0,9,7,B),A(Rt[0],X+Z,Rt[1],yt,0,et,$,0,9,7,B),A(xt[0],X+Z,xt[1],yt,0,et,$,0,9,7,B),D.push(gt,gt+2,gt+1,gt+1,gt+2,gt+3)}let J=A(rt[0][0],X+Z,rt[0][1],0,1,0,$,0,9,7,B);for(let lt=1;lt<4;lt++)A(rt[lt][0],X+Z,rt[lt][1],0,1,0,$,0,9,7,B);D.push(J,J+1,J+2,J,J+2,J+3)};for(let D=0;D<l;D++){D%60===59&&(yield);let z=D*4,O=(p+D)%65536;if(!u(z)){b+=a[z+3]*2;continue}let X=a[z],U=a[z+1],F=a[z+2],Z=a[z+3],Y=[],$=[];for(let Lt=0;Lt<Z;Lt++)Y.push(new Ct(o[b+Lt*2]/8+d,o[b+Lt*2+1]/8+f)),$.push(s.bf[b/2+Lt]);b+=Z*2;let B=Math.abs(Math.sin(O*127.1)*43758.5%1),W=B*97%1,j=x[Math.floor(B*6)],rt=X,J=X+U,lt=j,Rt=Math.floor((Y[0].x-d)/v)*100+Math.floor((Y[0].y-f)/v),xt=m.get(Rt);xt||m.set(Rt,xt=[]),F===1&&(j=B<.5?[.36,.5,.62]:[.45,.56,.62]),F===2&&(j=[.8,.84,.88]),F===3&&(j=[.88,.87,.85]),F===5&&(j=[.75,.83,.84]),lt=j.map(Lt=>Lt*.8),F===4&&(rt=24,J=30,j=lt=[.92,.93,.95]),F===6&&(j=M[Math.floor(B*10)],lt=I[Math.floor(W*5)]),En.area(Y)<0&&(Y.reverse(),$.reverse(),$.push($.shift()));let Mt=rt-(X>0?12:0),yt=32*Math.floor(Math.min(U,1e3)/2),et=0,gt=0,_t=0,At=0,wt=0;for(let Lt=0;Lt<Z;Lt++){let Bt=Y[Lt],Xt=Y[(Lt+1)%Z],V=Bt.distanceTo(Xt)||1,Ee=(Xt.y-Bt.y)/V,se=-(Xt.x-Bt.x)/V,me=F+16*$[Lt]+yt;_=V;let Et=A(Bt.x,Mt,Bt.y,Ee,0,se,j,V,0,me,O);if(A(Xt.x,Mt,Xt.y,Ee,0,se,j,0,0,me,O),A(Bt.x,J,Bt.y,Ee,0,se,j,V,J-rt,me,O),A(Xt.x,J,Xt.y,Ee,0,se,j,0,J-rt,me,O),xt.push(Et,Et+2,Et+1,Et+1,Et+2,Et+3),et+=V,V>gt&&(gt=V,_t=Math.atan2(Xt.y-Bt.y,Xt.x-Bt.x)),At+=Bt.x/Z,wt+=Bt.y/Z,F===6&&$[Lt]&&V>5&&W<.62&&X<1){let Wt=Math.min(4,Math.floor((U-3.4)/1.15));for(let ct=0;ct<Wt;ct++){if(Math.abs(Math.sin(O*3.3+Lt*7.1+ct*1.7)*999)%1<.2)continue;let P=(O*5+Lt*3+ct*11)%24+8,E=.9;c.push({x:Bt.x+(Xt.x-Bt.x)*.35/V+Ee*(.12+E/2),y:3.9+ct*1.12,z:Bt.y+(Xt.y-Bt.y)*.35/V+se*(.12+E/2),dx:(Xt.x-Bt.x)/V,dz:(Xt.y-Bt.y)/V,s:E,h:1.05,i:P})}}}_=0;let kt=Z===4?[[0,1,2],[0,2,3]]:En.triangulateShape(Y,[]),Ft=w;for(let Lt of Y)A(Lt.x,J,Lt.y,0,1,0,lt,0,0,F===4?14:10,O);for(let[Lt,Bt,Xt]of kt)xt.push(Ft+Lt,Ft+Bt,Ft+Xt);if(F===4){Ft=w;for(let Lt of Y)A(Lt.x,rt,Lt.y,0,-1,0,j,Lt.x+500,Lt.y+2500,15,O);for(let[Lt,Bt,Xt]of kt)xt.push(Ft+Lt,Ft+Bt,Ft+Xt)}if((F===6&&W<.72||F===0)&&gt>7){let Lt=!1;for(let Bt=0,Xt=Z-1;Bt<Z;Xt=Bt++)Y[Bt].y>wt!=Y[Xt].y>wt&&At<(Y[Xt].x-Y[Bt].x)*(wt-Y[Bt].y)/(Y[Xt].y-Y[Bt].y)+Y[Bt].x&&(Lt=!Lt);Lt&&(F===0?L(xt,At,wt,J,7,5,4.2,_t,j,O):(L(xt,At,wt,J,3.4,2.8,2.5,_t,j,O),B<.7&&L(xt,At+Math.cos(_t)*2.9,wt+Math.sin(_t)*2.9,J,1.5,1.5,1.5,_t,B<.35?[.9,.74,.2]:[.25,.47,.7],O)))}}let R={position:new Ce(g,3),normal:new Ce(y,4,!0),color:new Ce(T,4,!0),a:new Ce(S,4)};{let D=new Uint8Array(h);for(let z=0;z<w;z++)D[z]=Math.max(0,y[z*4+3])*2;R.nw=new Ce(D,1,!0)}yield;let N=new he;for(let D in R)N.setAttribute(D,R[D]);for(let D of Rp(e,N,i,[...m.values()],r?750:0))Na(e,n,D,r?300:450);yield}function v1(){return De("attribute vec4 a; attribute vec4 color; attribute float nw; varying vec4 vA; varying vec4 vC; varying vec3 vN,vW; void main(){ vA=vec4(a.xy/32.,a.zw); vC=color; vN=normal; vC.a=floor(color.a*255.+.5)+nw; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",`uniform sampler2D uNz,uSg,uNm; varying vec4 vA; varying vec4 vC; varying vec3 vN,vW; float h2(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); }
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
     gl_FragColor=vec4(fogit(o*(1.-uNight*.25*step(ty,5.5))+e,vW),1.); }`)}function _1(s,t,e,n){let[i,r]=[-3462.8,-2330],a=(_,A)=>[i+_*1.2195/.35,r+A*1.2195/.35],o=[[731,814],[695,861],[605,973],[569,1020]].map(_=>a(..._)),l={},c=o.map(([_,A])=>{let L=[];for(let R of s.edges)if(R.name==="\uAD11\uC548\uB300\uB85C"&&R.hi>15){let N=1e9,D=0;for(let z=0;z<R.len;z+=6){s.at(R,z,l);let O=Math.hypot(l.x-_,l.z-A);O<N&&(N=O,D=z)}N<60&&(s.at(R,D,l),L.push({...l,w:R.w}))}return L.sort((R,N)=>R.y-N.y),L});if(c.some(_=>_.length<2)){console.warn("bridge decks missing",c.map(_=>_.length));return}let u=(_,A,L)=>new k(_,A,L),h=c.map(_=>u((_[0].x+_[_.length-1].x)/2,0,(_[0].z+_[_.length-1].z)/2)),d=h[3].clone().sub(h[0]).normalize(),f=u(-d.z,0,d.x),p=-Math.atan2(d.z,d.x),v=Math.abs((c[1][0].x-c[1].at(-1).x)*f.x+(c[1][0].z-c[1].at(-1).z)*f.z),m=(v+11)/2+1.6,g="#dfe5ea",y=112,T=[];for(let _ of[1,2]){let A=h[_];for(let L of[-1,1]){let R=A.clone().addScaledVector(f,L*m);e.box(R.x,y/2-2,R.z,5,y+4,3.6,g,p);for(let N=8;N<y;N+=9)T.push(R.x,N,R.z,0)}for(let L of[33,62,88,108])e.box(A.x,L,A.z,3.6,4.5,m*2,g,p);e.box(A.x,1,A.z,26,6,m*2+18,"#a8adb0",p)}for(let _ of[0,3])e.box(h[_].x,7,h[_].z,34,17,m*2+4,"#b5b9bc",p);let S=(_,A,L,R,N,D)=>{for(let z of[-1,1]){let O=null;for(let X=0;X<=D;X++){let U=X/D,F=_.clone().lerp(A,U).addScaledVector(f,z*m);F.y=L+(R-L)*U-N*4*U*(1-U),O&&e.bar(O,F,.9,g),X&&X<D&&e.bar(F,u(F.x,25,F.z),.22,g),T.push(F.x,F.y+.8,F.z,1),O=F}}},w=(_,A)=>h[_].distanceTo(h[A]);S(h[1],h[2],y,y,y-32,Math.round(w(1,2)/14)),S(h[0],h[1],27,y,14,Math.round(w(0,1)/14)),S(h[2],h[3],y,27,14,Math.round(w(2,3)/14));let b=w(0,3),x=Math.round(b/13);for(let _ of[-1,1])for(let A=0;A<x;A++){let L=h[0].clone().addScaledVector(d,A*b/x).addScaledVector(f,_*(m-.8)),R=L.clone().addScaledVector(d,b/x),N=A%2;e.bar(u(L.x,N?24:17,L.z),u(R.x,N?17:24,R.z),.5,g),A%2&&T.push(L.x,26,L.z,2)}for(let _ of[-1,1])for(let A of[16.8,24]){let L=h[0].clone().addScaledVector(f,_*(m-.8)),R=h[3].clone().addScaledVector(f,_*(m-.8));e.bar(u(L.x,A,L.z),u(R.x,A,R.z),.8,g)}let M=new he;M.setAttribute("a",new Qt(T,4)),M.setAttribute("position",new Qt(T.filter((_,A)=>A%4<3),3));let I=new ia(M,De(`attribute vec4 a; varying vec3 vL; void main(){ vec4 p=viewMatrix*vec4(a.xyz,1.); gl_Position=projectionMatrix*p; gl_PointSize=clamp(900./-p.z,2.2,9.)*step(.3,uNight);
    float t=fract(uTime*.05+a.x*.0012+a.y*.002); vec3 r=.55+.45*cos(6.28*(t+vec3(0.,.33,.62))); vL=a.w<.5?mix(vec3(1.,.8,.5),r,.4):a.w<1.5?r:vec3(1.,.72,.35); }`,"varying vec3 vL; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vL*(1.2-d)*uNight,1.); }",{transparent:!0,blending:Mr,depthWrite:!1}));I.frustumCulled=!1,t.add(I),n.bridge={c:h[1].clone().lerp(h[2],.5),ax:d,rt:f}}function y1(s,t){let e={},n="#8b9197",i="#15181b",r,a,o,l,c,u,h=(R,N)=>{let D=!1;return s.each(R,N,(z,O,X,U,F,Z,Y)=>{U<1&&Y<.5&&Math.abs(X)<z.w/2+1.5*s.bayAt(z,O)+.5&&(D=!0)}),!D};t.clear=h;let d=(R,N,D,z,O,X,U,F)=>{let Z=-X,Y=O,$=Math.atan2(-O,-X),B=R.four&&!F,W=B?4:3,j=F?["r","y","R"]:B?["r","y","l","g"]:["r","y","g"],rt=U?.36:.46,J=U?.13:.17,lt=W*rt+.1,Rt={};U?u.box(N,D,z,.42,lt,.2,i,$):(u.box(N,D,z,lt,.5,.22,i,$),u.box(N+O*.13,D,z+X*.13,lt+.24,.74,.03,"#0c0e10",$)),j.forEach((xt,Mt)=>{let yt=(Mt-(W-1)/2)*rt,et=N+(U?0:Z*yt)-O*.125,gt=z+(U?0:Y*yt)-X*.125,_t=D-(U?yt:0);u.box(et-O*.13,_t+J+.015,gt-X*.13,J*1.9,.02,.26,i,$);let At=xt==="l"||xt==="R"?l:o;Rt[xt]=At.length,At.push([et,_t,gt,$,J,xt==="R"])}),r.push({a:R,ids:Rt,st:"",rs:F})},f=R=>{for(let N of R.ap){let D=N.e,z=N.dir>0?D.len-N.off:N.off;s.at(D,z,e);let O=e.dx*N.dir,X=e.dz*N.dir,U=e.x,F=e.z,Z=N.bay?1.5:0;N.four=!!(N.mv&1)&&!N.perm;let Y=N.lanes.length,$=s.laneOff(D,N.bay?-1:0,z),B=s.laneOff(D,D.lanes-1,z),W=D.w/2+Z+1.1,j,rt,J,lt=N.rt[2];if(lt){s.at(lt.e,lt.dir>0?lt.s0:lt.e.len-lt.s0,e),j=(e.x-U)*O+(e.z-F)*X+1.5;let kt=-(e.x-U)*X+(e.z-F)*O;W=Math.max(B+2,kt+lt.e.w/2+1.5*s.bayAt(lt.e,lt.dir>0?lt.s0:lt.e.len-lt.s0)+1.1)}else j=N.off*2+3;for(let kt=0;kt<14&&(rt=U+O*j-X*W,J=F+X*j+O*W,!h(rt,J));kt++)kt%3===2?j+=2.5:W+=1.2;let Rt=Math.atan2(-O,-X),xt=5.7,Mt=Math.min(W-1.2,Y>2?$+1:$-.2),yt=W-Mt;u.box(rt,3.3,J,.24,6.6,.24,n),u.box(rt+X*yt/2,xt+.42,J-O*yt/2,yt,.13,.13,n,Rt),u.box(rt+X*1.2,xt+.75,J-O*1.2,2.5,.06,.06,n,Rt,0,-.28);let et=kt=>[rt+X*(W-kt),xt,J-O*(W-kt)],gt=Y>2&&B-$>5?[$+1.1,B-.3]:[($+B)/2];for(let kt of gt){let[Ft,Lt,Bt]=et(Math.min(kt,W-1.4));d(N,Ft,Lt,Bt,O,X,!1)}if(N.perm){let[kt,Ft,Lt]=et(Math.min(gt[0]+1.35,W-.8));a.push([kt-O*.1,Ft,Lt-X*.1,Rt,0]),u.box(kt,Ft,Lt,.74,.74,.05,"#dfe3e6",Rt)}if(!N.rs)continue;let _t=D.w/2+Z+.8,At,wt;for(let kt=0;kt<8&&(At=U-O*.4-X*_t,wt=F-X*.4+O*_t,!h(At,wt));kt++)_t+=.9;u.box(At,1.9,wt,.13,3.8,.13,n),d(N,At-O*.18,3.1,wt-X*.18,O,X,!0,!0),a.push([At-O*.24,3.95,wt-X*.24,Rt,1]),u.box(At-O*.1,3.95,wt-X*.1,1.04,.4,.05,"#dfe3e6",Rt)}for(let N of R.xw){let D=N.e,z=N.b?D.len-N.off+4.2:N.off-4.2;if(z<0||z>D.len)continue;s.at(D,z,e);let O=D.w/2+1.5*s.bayAt(D,z)+.9,X=-e.dz,U=e.dx,F=e.x,Z=e.z;for(let Y of[-1,1]){let $=F+X*O*Y,B=Z+U*O*Y;if(!h($,B))continue;let W=X*Y,j=U*Y,rt=Math.atan2(-W,-j);u.box($,1.5,B,.1,3,.1,n),u.box($,2.75,B,.34,.7,.18,i,rt);let J=[o.length,o.length+1];for(let lt of[0,1])o.push([$-W*.1,2.91-lt*.32,B-j*.1,rt,.11]);c.push({s:R,x:N,ids:J,st:-1})}}},p=R=>(R.setAttribute("color",new Qt(new Array(R.attributes.position.count*3).fill(1),3)),R),v=new Gt,m=new Jt,g=new k,y=_n(),T=(R,N)=>{let D=new qe(R.clone(),y,Math.max(1,N.length));return D.count=N.length,N.forEach(([z,O,X,U,F,Z],Y)=>{v.makeRotationY(U),Z&&v.multiply(new Gt().makeRotationZ(Math.PI)),v.scale(g.set(F,F,F)).setPosition(z,O,X),D.setMatrixAt(Y,v),D.setColorAt(Y,m.set("#1a1a1a"))}),D},S=p(new Es(1,8)),w=p(new pa(new vi([[-1,0],[-.15,.8],[-.15,.32],[.95,.32],[.95,-.32],[-.15,-.32],[-.15,-.8]].map(([R,N])=>new Ct(R,N))))),b,x;{let R=document.createElement("canvas");R.width=R.height=128;let N=R.getContext("2d");N.fillStyle="#1c58b8",N.fillRect(0,0,128,128),N.strokeStyle="#fff",N.lineWidth=5,N.strokeRect(6,6,116,116),N.lineWidth=11,N.beginPath(),N.moveTo(86,74),N.lineTo(86,40),N.lineTo(48,40),N.stroke(),N.fillStyle="#fff",N.beginPath(),N.moveTo(26,40),N.lineTo(52,20),N.lineTo(52,60),N.fill(),N.font="bold 34px PlexKR, sans-serif",N.textAlign="center",N.fillText("\uBE44\uBCF4\uD638",64,110),b=new An({map:new xn(R)});let D=document.createElement("canvas");D.width=256,D.height=96;let z=D.getContext("2d");z.fillStyle="#fff",z.fillRect(0,0,256,96),z.strokeStyle="#111",z.lineWidth=5,z.strokeRect(5,5,246,86),z.fillStyle="#111",z.font="bold 42px PlexKR, sans-serif",z.textAlign="center",z.fillText("\uC6B0\uD68C\uC804 \uC2E0\uD638",128,63),x=new An({map:new xn(D)})}let M={r:"#ff3020",y:"#ffb31c",g:"#1fff8a",l:"#1fff8a"},I={r:"#34100e",y:"#33260d",g:"#0c2a1c",l:"#0c2a1c"},_={},A=0;t.updateSignals=R=>{if(t.t=R,!(A++%5))for(let N of t.tiles.values())N.sig&&N.near.length&&L(N.sig,R)};let L=({heads:R,walk:N,li:D,ai:z},O)=>{let X=!1;for(let U of R){if(Ns(U.a,O,_),U.rs){let W="R"+_.r;W!==U.st&&(U.st=W,X=!0,D.setColorAt(U.ids.r,m.set(_.r?I.r:M.r)),D.setColorAt(U.ids.y,m.set(_.r===1?M.y:I.y)),z.setColorAt(U.ids.R,m.set(_.r===2?M.l:I.l)));continue}let F=U.a.mv&2?_.s===2:_.l===2,Z=_.s===1||_.l===1&&_.s!==2,Y=U.a.four&&_.l===2,$={g:F&&!(Y&&!(U.a.mv&2)),l:Y,y:Z,r:!F&&!Z||Y&&_.s!==2&&!Z},B=($.r?"r":"")+($.y?"y":"")+($.l?"l":"")+($.g?"g":"");if(B!==U.st){U.st=B,X=!0;for(let W in U.ids)(W==="l"?z:D).setColorAt(U.ids[W],m.set($[W]?M[W]:I[W]))}}for(let U of N){bp(U.s,U.x,O,_);let F=_.s===1?O*2%2<1?1:3:_.s;F!==U.st&&(U.st=F,X=!0,D.setColorAt(U.ids[0],m.set(F?"#34100e":"#ff3020")),D.setColorAt(U.ids[1],m.set(F===1||F===2?"#1fff8a":"#0c2a1c")))}X&&(D.instanceColor.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0))};t.signalTile=function*(R,N,D,z){let O={heads:[],walk:[],li:null,ai:null},X=[],U=[],F=[],Z=0;for(let B of N)r=O.heads,c=O.walk,a=X,o=U,l=F,u=D,f(B),++Z%3===0&&(yield);let Y=B=>(B.count&&(B.computeBoundingSphere(),B.matrixAutoUpdate=!1,B.userData={c:B.boundingSphere.center,r:B.boundingSphere.radius,far:520},z(B)),B);O.li=Y(T(S,U)),O.ai=Y(T(w,F));let $=(B,W,j,rt)=>{let J=X.filter(Rt=>Rt[4]===B),lt=new qe(new Ye(W,j),rt,Math.max(1,J.length));lt.count=J.length,J.forEach(([Rt,xt,Mt,yt],et)=>lt.setMatrixAt(et,v.makeRotationY(yt).setPosition(Rt,xt,Mt))),Y(lt)};$(0,.7,.7,b),$(1,1,.37,x),R.sig=O,L(O,t.t||0)}}function M1(s,t){let e=(M,I,_,A)=>new On(M,I,_,A),n=(M,I,_)=>new Gt().makeTranslation(M,I,_),i=(M,I)=>{let _=new As(M,I),A=_.attributes.position;for(let L=0;L<A.count;L++){let R=A.getX(L),N=A.getY(L),D=A.getZ(L),z=1+.16*Math.sin(R*4.1+N*2.3)*Math.cos(D*3.7-N*3.1);A.setXYZ(L,R*z,N*z*.9,D*z)}return _.computeVertexNormals(),_},r=new ce().add(e(.12,.17,2.6,5),n(0,1.3,0),"#6b543f").add(i(1.75,1),n(0,3.9,0),"#527f40").add(i(1.15,1),n(.55,5,.3),"#648f4b").add(i(1,0),n(-.8,4.7,-.5),"#5a8845").geo(),a=new ce().add(e(.13,.2,6.4,5),n(0,3.2,0),"#8a7356");for(let M=0;M<7;M++)a.add(new Di(.42,2.6,3),new Gt().makeRotationY(M*.9).multiply(new Gt().makeTranslation(1.15,6.15,0)).multiply(new Gt().makeRotationZ(-1.95)),"#4f8a45");let o=new ce().add(e(.15,.2,2,5),n(0,1,0),"#5d4736").add(new Di(2.1,4.4,6),n(0,4,0),"#3f6d3f").add(new Di(1.5,3,6),n(0,6.2,0),"#4a7a45"),l=new ce().box(0,3.7,0,.14,7.4,.14,"#7f868d").box(0,7.4,-1,.1,.1,2.1,"#7f868d").geo(),c=new ce().box(0,7.32,-1.8,.3,.1,.75,"#ffffff").geo(),u=(M,I,_)=>{let A=new qe(M,I,_);return A.count=0,A.frustumCulled=!1,s.add(A),A},h=Pn(),d=560,f=[u(r,h,d),u(a.geo(),h,d),u(o.geo(),h,d)],p=u(l,h,260),v=u(c,De(Da,"varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(fogit(mix(lit(vec3(.8),vec3(0.,1.,0.)),vec3(1.,.86,.6),uNight),vW),1.); }"),260),m=u(new Ye(19,19).rotateX(-Math.PI/2).translate(0,.06,-2.6),De("varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vec4 p=instanceMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }","varying vec2 vU; varying vec3 vW; void main(){ float d=length(vU-.5)*2.; float a=max(1.-d,0.); a*=a; float f=1.-smoothstep(120.,260.,distance(vW,cameraPosition)); gl_FragColor=vec4(vec3(1.,.72,.38)*a*.42*uNight*f,1.); }",{transparent:!0,blending:Mr,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-12}),260);t.pool=m;let g=new Gt,y=new mn,T=new k,S=new k,w=new k(0,1,0);for(let M of[...f,p])Na(I=>s.add(I),t,M);let b=1e9,x=1e9;t.propTile=function*(M){let I=M.D.trees,_=M.D.lamps,A=t.Near;if(I){let L=[];for(let R=0;R<I.length;R+=3){let N=I[R]/16+M.x,D=I[R+1]/16+M.z;L.push({x:N,z:D,y:I[R+2]===2?t.hill(N,D):0,k:I[R+2],r:Math.abs(Math.sin(R*7.7))})}M.lists.tree=new A(L),yield}if(_){let L=[];for(let R=0;R<_.length;R+=4)L.push({x:_[R],y:_[R+1],z:_[R+2],a:Math.atan2(-Math.cos(_[R+3]),-Math.sin(_[R+3]))});M.lists.lamp=new A(L),yield}},t.updateProps=(M,I,_)=>{if(Math.hypot(M-b,I-x)<25&&!t.fresh)return;b=M,x=I;let A=[0,0,0];t.each("tree",M,I,_,R=>{let N=R.k;if(A[N]>=d)return;let D=.8+R.r*.5;g.compose(S.set(R.x,R.y,R.z),y.setFromAxisAngle(w,R.r*40),T.set(D,D,D)),f[N].setMatrixAt(A[N]++,g)}),f.forEach((R,N)=>{R.count=A[N],R.instanceMatrix.needsUpdate=!0});let L=0;t.each("lamp",M,I,_,R=>{L>=260||(g.makeRotationY(R.a).setPosition(R.x,R.y,R.z),p.setMatrixAt(L,g),v.setMatrixAt(L,g),m.setMatrixAt(L,g),L++)});for(let R of[p,v,m])R.count=L,R.instanceMatrix.needsUpdate=!0}}var xc=1.4800000000000002,Pp=.52,b1=.16,Rr=[1.38,1.38,-1.32,-1.32],Cr=[-.79,.79,-.79,.79],S1=[24e3,24e3,21500,21500],w1=[2150,2150,2e3,2e3],E1=[16e3,9500],Eu=1470*9.81*xc/2.7/2,Tu=1470*9.81*1.22/2.7/2,pc=.32,$n=[4.212,2.637,1.8,1.386,1,.772],T1=3.385,Au=3.195,Ip=.17,mc=[[0,90],[800,122],[1500,158],[2500,180],[3500,191],[4500,195],[5500,184],[6200,168],[6450,0],[9e3,0]],A1=.6,as=(s,t,e)=>s<t?t:s>e?e:s,Ru=(s,t,e)=>s+(t-s)*e,Lp=(s,t,e)=>(e=as((e-s)/(t-s),0,1),e*e*(3-2*e)),R1=s=>{for(let t=1;t<mc.length;t++)if(s<=mc[t][0]){let[e,n]=mc[t-1],[i,r]=mc[t];return n+(r-n)*(s-e)/(i-e)}return 0},gc=(s,t,e,n)=>{let i=n*t*(1.04-22e-6*t);return i>1?-i*Math.sin(1.35*Math.atan(e*t/(1.35*i)*s)):0},Ua=class{constructor(t){this.roads=t,this.reset(0,0,0,0),this.engine=!1,this.gear="P",this.cond=100,this.odo=0}get v(){return this.u}set v(t){if(this.u){let e=t/this.u;Math.abs(e)<3&&(this.w*=Math.min(1,Math.abs(e)),this.r*=Math.min(1,Math.abs(e)))}this.u=t}reset(t,e,n,i){Object.assign(this,{x:t,y:e,z:n,th:i,u:0,w:0,r:0,vy:0,pitch:0,pr:0,roll:0,rr:0,steer:0,wa:0,rpm:this.rpm>0&&this.engine?700:0,we:this.engine?74:0,g:0,ax:0,lat:0,hit:0,slip:0,thr:0,brk:0,te:0,pb:0,lock:0,sh:1,r0:$n[0],hold:0,af:0,ar:0,spin:0,surf:null,tcs:!1,abs:!1,pf:null}),this.gh=[e,e,e,e],this.gf=[e,e,e,e],this.wy=[0,0,0,0],this.fz=[Eu,Eu,Tu,Tu],this.fresh=!0}start(){return this.engine?(this.engine=!1,"\uC2DC\uB3D9\uC744 \uAED0\uC5B4\uC694"):this.cond<=0?"\uCC28\uAC00 \uACE0\uC7A5 \uB0AC\uC5B4\uC694. \uBA54\uB274\uC5D0\uC11C \uC218\uB9AC\uD558\uC138\uC694":(this.engine=!0,this.eng=0,this.gear==="D"&&(this.g=this.pick(),this.r0=$n[this.g],this.sh=1),this.we=135,this.rpm=1290,"")}setGear(t,e){return t===this.gear?"":this.gear==="P"&&e<.2?"\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uC740 \uCC44\uB85C \uAE30\uC5B4\uB97C \uBC14\uAFB8\uC138\uC694":t==="P"&&Math.abs(this.u)>1||t==="R"&&this.u>2||t==="D"&&this.u<-2?"\uCC28\uB97C \uBA48\uCD98 \uB4A4\uC5D0 \uBC14\uAFB8\uC138\uC694":(this.gear=t,this.g=t==="D"?this.pick():0,this.sh=1,this.r0=$n[this.g],this.hold=.75,this.since=9,this.lock=0,this.eng=0,"")}pick(){let t=Math.max(0,this.u)/pc*Au*9.549,e=0;for(;e<5&&t*$n[e]>2100;)e++;return e}shift(t){this.r0=this.ratio(),this.down=t<this.g,this.g=t,this.sh=0,this.hold=.75,this.since=0}ratio(){return this.gear==="R"?T1:Ru(this.r0,$n[this.g],Lp(0,1,this.sh))}drive(t,e){let n=this.engine,i=this.gear==="D"||this.gear==="R",r=this.we;this.te+=((n?e.thr:0)-this.te)*Math.min(1,t/.1);let a=r*9.549,o=1-Math.pow(1-this.te,1.5),l=-(14+r*.055)*(1-o);if(n?(l+=o*R1(a)*(this.cond>30?1:.55),a<760&&(l+=Math.min(90,(760-a)*.9))):l-=25,e.eb&&n&&i&&this.te<.05&&a>1200&&(l-=32),!i)return l-=r*.01,this.we=Math.max(0,r+l/Ip*t),a>4200&&o>.1&&(this.we=Math.min(this.we,440)),this.rpm=this.we*9.549,0;this.eng=Math.min(1,(this.eng||0)+t/.45);let c=this.gear==="R"?-1:1,u=this.ratio(),h=Math.max(0,this.u*c)/pc*u*Au;this.sh<1&&(this.sh=Math.min(1,this.sh+t/.34),l*=1-.45*Math.sin(Math.PI*this.sh)*($n[this.g]<this.r0?1:.5));let d=r>5?h/r:1,f,p=1;d<=1?(f=.00305*r*r*(d<.86?1-.22*d:.811*(1-d)/.14),p=1.95-.95*Math.min(1,d/.86)):f=-.0022*r*r*Math.min(1,(d-1)*3.5),n||(f*=.3);let v=e.eb&&this.gear==="D"&&this.u>4&&this.sh>=1||this.gear==="D"&&this.g>=2&&this.u>11&&this.te<.85&&this.sh>=1?1:0;this.lock+=as(v-this.lock,-t/.12,t/.5);let m=as((r-h)*7,-260,260)*this.lock;if(this.we=as(r+(l-f*this.eng-m)/Ip*t,n?45:0,690),this.rpm=this.we*9.549,this.gear==="D"&&e.eb){this.hold-=t;let g=h*9.549;this.sh>=1&&this.hold<=0&&(this.g>0&&g*$n[this.g-1]/$n[this.g]<3700?this.shift(this.g-1):g>5600&&this.g<5&&this.shift(this.g+1))}else if(this.gear==="D"){this.hold-=t,this.since=(this.since??9)+t;let g=h*9.549,y=this.te<.06;this.floor=this.te>.88?(this.floor||0)+t:0,this.lift=y?(this.lift||0)+t:0,this.press=y?0:(this.press||0)+t;let T=this.floor>1;(!y||this.lift>4)&&(this.qf=(this.qf||0)+(this.te-(this.qf||0))*Math.min(1,t/(this.te>(this.qf||0)?.45:1.8)));let S=T?this.te:this.qf;if(this.sh>=1&&this.hold<=0){let w=1600+S*1150+S*S*S*3100,b=1e3+S*450+S*S*450,x=$n[this.g-1]/$n[this.g];this.g<5&&!(e.brk>.1)&&(y?this.lift>.8&&g>4e3:g>w&&(this.press>2.5&&(!this.down||this.since>2.2)||this.since>6||g>Math.max(w+900,4200)))?this.shift(this.g+1):this.g>0&&(T&&g<3e3&&g*x<4700?this.shift(this.g>1&&g*$n[this.g-2]/$n[this.g]<3900?this.g-2:this.g-1):g<b&&g*x<w*.85&&(g<1e3||this.since>1.5)&&this.shift(this.g-1))}}else if(this.u<-9)return 0;return c*(p*f*this.eng+m)*u*Au*.93/pc}step(t,e,n){this.steer=e.steer;let i=this.wa=e.steer*A1,r=Math.sin(i),a=Math.cos(i),o=this.roads;this.thr=this.engine?e.thr:0,this.brk=e.brk,this.hit=0;let l=Math.sin(this.th),c=Math.cos(this.th),u=this.u,h=this.w,d=!this.surf?.road&&!this.surf?.pave,f=d?.72:1.02,p=Math.max(1,Math.ceil(t/.0034)),v=t/p,m=0,g=0;for(let w=0;w<p;w++){let b=0,x=0,M=0,I=this.wy,_=this.fz,A=this.cr||(this.cr=[0,0,0,0]);for(let Wt=0;Wt<4;Wt++){let ct=this.gf[Wt];this.gf[Wt]+=(this.gh[Wt]-ct)*Math.min(1,v*38);let mt=this.y+this.pitch*Rr[Wt]-this.roll*Cr[Wt],P=this.vy+this.pr*Rr[Wt]-this.rr*Cr[Wt];I[Wt]=this.gf[Wt]-mt,A[Wt]=(this.gf[Wt]-ct)/v-P}for(let Wt=0;Wt<4;Wt++){let ct=Wt^1,mt=Wt<2?Eu:Tu;_[Wt]=Math.max(0,mt+S1[Wt]*I[Wt]+w1[Wt]*A[Wt]+E1[Wt>>1]*(I[Wt]-I[ct])+(Math.abs(I[Wt])>.085?9e4*(I[Wt]-Math.sign(I[Wt])*.085):0));let P=_[Wt]-mt;b+=P,x+=P*Rr[Wt],M-=P*Cr[Wt]}m=(this.gf[0]+this.gf[1]-(this.gf[2]+this.gf[3]))/2/2.7,g=(this.gf[1]+this.gf[3]-(this.gf[0]+this.gf[2]))/2/1.58;let L=_[0]+_[1],R=_[2]+_[3],N=this.u,D=this.w,z=this.r,O=Math.abs(N),X=D+1.22*z,U=D-xc*z,F=Math.atan2(X*a-N*r,Math.max(.6,Math.abs(N*a+X*r))),Z=Math.atan2(U,Math.max(.6,O)),Y=Math.min(1,v*(O+1.5)/.45);this.af+=(F-this.af)*Y,this.ar+=(Z-this.ar)*Y;let $=e.hand&&O>.5,B=gc(this.af,_[0],11.2,f)+gc(this.af,_[1],11.2,f),W=(gc(this.ar,_[2],15,f)+gc(this.ar,_[3],15,f))*($?.42:1),j=this.drive(v,e),rt=(Wt,ct)=>f*ct*Math.sqrt(Math.max(.05,1-(Wt/Math.max(1,f*1.06*ct))**2)),J=rt(B,L),lt=rt(W,R);this.tcs=Math.abs(j)>J*.98&&O>.3,j=as(j,-J,J),this.pb+=(e.brk-this.pb)*Math.min(1,v/.07);let Rt=Math.pow(this.pb,1.25)*1470*10.2,xt=Math.min(Rt*.66,J*.97),Mt=Math.min(Rt*.34,lt*.95);this.abs=Rt*.66>J*.97&&O>2,e.hand&&(Mt=Math.max(Mt,R*.62*f)),this.gear==="P"&&(xt=Math.max(xt,L*.7));let yt=.39*N*O+Math.sign(N)*1470*9.81*(d?.06:.012)*Math.min(1,O*3),et=j*a-B*r+0-yt-1470*9.81*m,gt=B*a+j*r+W-1470*9.81*g,_t=N+(et/1470+z*D)*v,At=(xt+Mt)/1470*v;_t=Math.abs(_t)<=At?0:_t-Math.sign(_t)*At;let wt=-Math.sign(N)*xt,kt=D+(gt/1470-z*N)*v,Ft=z+(1.22*(B*a+(j+wt)*r)-xc*W)/2450*v,Lt=1-Lp(1.6,4.5,O);if(Lt>0){let Wt=_t*Math.tan(i)/2.7;Ft=Ru(Ft,Wt,Lt),kt=Ru(kt,Wt*xc,Lt)}_t===0&&(Ft=kt=0);let Bt=(_t-N)/v-z*D,Xt=(kt-D)/v+z*N;this.u=_t,this.w=kt,this.r=Ft;let V=1470*Pp*.78;this.vy+=b/1470*v,this.pr+=(x+V*Bt)/2300*v,this.rr+=(M-1470*Pp*Xt)/560*v,this.y+=this.vy*v,this.pitch+=this.pr*v,this.roll+=this.rr*v;let Ee=this.r*v/2,se=Math.sin(this.th+Ee),me=Math.cos(this.th+Ee),Et=this.w-this.r*b1;this.x+=(se*this.u+me*Et)*v,this.z+=(-me*this.u+se*Et)*v,this.th+=this.r*v,this.spin+=this.u*v/pc}this.odo+=Math.abs(this.u)*t,this.ax+=((this.u-u)/t-this.ax)*Math.min(1,t*9),this.lat+=(this.r*this.u-this.lat)*Math.min(1,t*9),this.slip=Math.max(0,(Math.max(Math.abs(this.af),Math.abs(this.ar))-.09)*5)*(Math.abs(this.u)>3?1:0)+(this.tcs||this.abs?.25:0)+(e.hand&&Math.abs(this.u)>3?.4:0);{let w=this.surf?.road?.e;if(w&&(w.hi>.06||this.pf)){let b=o.nearest(this.x,this.z,this.y,1.2,Math.sin(this.th),-Math.cos(this.th)),x=!1;this.pf&&b&&b.e!==this.pf&&o.each(this.x,this.z,(M,I,_,A,L,R,N)=>{M===this.pf&&N<.05&&Math.abs(_)<M.w/2-.3&&(x=!0)}),x||(this.pf=b&&b.e.hi>.06?b.e:null)}}l=Math.sin(this.th),c=Math.cos(this.th);let y=null,T=0,S=null;for(let w=0;w<4;w++){let b=this.x+l*Rr[w]*1.18+c*Cr[w],x=this.z-c*Rr[w]*1.18+l*Cr[w],M=o.surface(b,x,this.gh[w],l,-c,this.pf);if(M.ok){let I=Math.abs(this.u),_=this.go||(this.go=[0,0,0,0]),A=this.hb||(this.hb=[0,0,0,0]);if(this.fresh)_[w]=0;else if(M.road?.e?.hi>.06&&!M.raised){let L=A[w]-M.h;Math.abs(L)>.012+I*t*.2&&Math.abs(L)<.4&&(_[w]+=L)}_[w]*=Math.exp(-I*t/4),A[w]=M.h,this.gh[w]=M.h+_[w]+(I>1&&!M.raised?.0012*Math.sin(b*1.7+x*.9)+8e-4*Math.sin(b*3.1-x*3.7):0),(!S||M.road&&!S.road)&&(S=M)}else(!y||M.rail&&!y.rail)&&(y=M,T=w)}if(S&&(this.surf=S),this.fresh){this.fresh=!1;for(let w=0;w<4;w++)this.gf[w]=this.gh[w];this.pitch=(this.gh[0]-this.gh[2])/2.7,this.y=(this.gh[0]+this.gh[2])/2-this.pitch*.03}y&&this.bump(y,T,l,c),n&&this.hit>2.5&&(this.cond=Math.max(0,this.cond-(this.hit-2)*1.6),this.cond<=0&&(this.engine=!1))}knock(t,e,n,i){let r=Math.sin(this.th),a=Math.cos(this.th),o=t*r-e*a,l=t*a+e*r,c=this.u*o+this.w*l-n;if(c>=0)return 0;let u=-c*.62;return this.u+=u*o,this.w+=u*l,this.r=as(this.r+i*l*u*1470/2450*.6,-2.5,2.5),-c}bump(t,e,n,i){let r=Rr[e]*1.18,a=Cr[e],o=this.x+n*r+i*a,l=this.z-i*r+n*a,c=0,u=0,h=.06,d=t.rail;if(d&&d.over<3){let m=-Math.sign(d.lat);c=-d.dz*m,u=d.dx*m,h=as(d.over+.02,.02,.35)}else{for(let y=0;y<12;y++){let T=y*Math.PI/6;this.roads.surface(o+Math.cos(T)*2.6,l+Math.sin(T)*2.6,this.gh[e],n,-i).ok&&(c+=Math.cos(T),u+=Math.sin(T))}Math.hypot(c,u)<.3&&(c=this.x-o,u=this.z-l);let g=Math.hypot(c,u)||1;c/=g,u/=g}this.x+=c*h,this.z+=u*h;let f=c*n-u*i,p=c*i+u*n,v=(this.u-this.r*a)*f+(this.w+this.r*r)*p;if(v<0){this.hit=-v;let m=r*p-a*f,g=-v*1.12/(1/1470+m*m/2450),y=1-Math.min(.5,-v*.035+.004);this.u+=g*f/1470,this.w+=g*p/1470,this.r=as(this.r+m*g/2450,-2.5,2.5),this.u*=y,this.w*=y}}};var Ds=450;function Us(s,t=!0){let e=new ce,n=new ce,i=(h,d,f,p)=>{let v=h.length,m=[];for(let I of[-1,1])for(let[_,A]of h)m.push(new k(I*d(A,_),A,_));let g=[],y=(I,_,A)=>g.push(m[I],m[_],m[A]);for(let I=0;I<v;I++){let _=(I+1)%v;y(I,_,v+I),y(_,v+_,v+I)}for(let[I,_,A]of En.triangulateShape(h.map(([L,R])=>new Ct(L,R)),[]))y(I,_,A),y(v+I,v+A,v+_);let T=new he().setFromPoints(g);T.computeVertexNormals();let S=new k(0,.8,0),w=T.attributes.normal,b=T.attributes.position,x=new k,M=new k;for(let I=0;I<b.count;I+=3)if(x.fromBufferAttribute(b,I),M.fromBufferAttribute(w,I),x.sub(S),Math.abs(M.x)>.6?M.x*x.x<0:Math.abs(M.y)>.5?M.y*x.y<0&&x.y>.2:M.z*x.z<0)for(let _=0;_<3;_++)w.setXYZ(I+_,-M.x,-M.y,-M.z);p.add(T,new Gt,f)},r=h=>(d,f)=>h-Math.max(0,Math.abs(f)-1.75)**2*.42-Math.max(0,.5-d)*.16-Math.max(0,d-.72)*.1,a=(h=0)=>d=>.875-Math.max(0,d-.93)*.46+h,o=h=>{let d=[];for(let f=0;f<=6;f++){let p=Math.PI*f/6;d.push([h-Math.cos(p)*.4,.33+Math.sin(p)*.39])}return d};i([[-2.24,.3],...o(-1.38),...o(1.32),[2.22,.32],[2.3,.5],[2.29,.8],[2.2,.95],[1.6,1],[-.98,.97],[-1.6,.9],[-2.1,.77],[-2.27,.62],[-2.3,.45]],r(.91),s,e),i([[1.78,.97],[1.2,1.27],[.8,1.42],[.2,1.475],[-.25,1.45],[-.6,1.27],[-1.12,.95]],a(),s,e);let l="#18222d",c="#15181c",u="#24282e";i([[1.3,1],[.98,1.25],[.72,1.36],[.36,1.4],[.34,1]],a(.012),l,n),i([[.27,1],[.28,1.405],[-.2,1.39],[-.52,1.24],[-.86,1]],a(.012),l,n),i([[1.7,1.03],[1.2,1.29],[.86,1.415],[.84,1.38],[1.62,1]],h=>.8-Math.max(0,h-.93)*.5,l,n),i([[-1.05,1.005],[-.62,1.28],[-.32,1.435],[-.3,1.39],[-1,.98]],h=>.8-Math.max(0,h-.93)*.5,l,n),n.box(0,.36,0,1.5,.2,4.1,c).box(0,.4,-2.29,1.3,.17,.06,c).box(0,.62,-2.29,.84,.13,.05,u).box(0,.42,2.29,1.3,.16,.06,c).box(0,.67,2.31,.52,.12,.02,"#f1f3f2").box(0,.45,-2.325,.5,.11,.02,"#f1f3f2");for(let h of[-1,1])n.box(h*.905,.82,.62,.02,.03,.17,u).box(h*.905,.82,-.32,.02,.03,.17,u).box(h*.9,.62,.32,.012,.6,.014,"#50555c").box(h*.9,.36,-.03,.04,.1,1.95,c),e.box(h*.99,1,-.8,.2,.14,.13,s).box(h*.9,.96,-.8,.08,.04,.08,s);if(t)for(let h of[-.79,.79])for(let d of[-1.38,1.32])Pr(n,h,.32,d);return{body:e.geo(),glass:n.geo()}}function Pr(s,t,e,n,i=16){let r=(a=0)=>new Gt().makeTranslation(t+a,e,n);s.add(new On(.32,.32,.21,i).rotateZ(Math.PI/2),r(),"#17181b"),s.add(new On(.21,.21,.216,i).rotateZ(Math.PI/2),r(),"#7d848b");for(let a=0;a<5;a++)s.add(new Zn(.222,.19,.055),r().multiply(new Gt().makeRotationX(a*Math.PI*.4)).multiply(new Gt().makeTranslation(0,.1,0)),"#c9ced3");return s}var li=(s={})=>De(Da,"varying vec3 vC,vN,vW; void main(){ vec3 n=normalize(vN),v=normalize(cameraPosition-vW); if(dot(n,v)<0.) n=-n; vec3 c=lit(vC,n)+vC*beam(vW)*uNight*.8; vec3 r=reflect(-v,n); float f=pow(1.-max(dot(n,v),0.),3.); vec3 sk=r.y>0.?mix(uHor,uTop,min(r.y*1.6,1.)):mix(uHor*.5,vec3(.16)*uAmb,min(-r.y*5.,1.)); c=mix(c,sk,.07+.42*f); c+=uSun*uDif*pow(max(dot(r,uSunD),0.),60.)*.8; gl_FragColor=vec4(fogit(c,vW),1.); }",s);function yc(){let s=new ce,t=(e,n,i)=>{let r=[],a=e.length,o=(c,u)=>new k(c*(typeof n=="function"?n(e[u][1]):n),e[u][1],e[u][0]);for(let c=0;c<a;c++){let u=(c+1)%a;r.push(o(-1,c),o(-1,u),o(1,c),o(-1,u),o(1,u),o(1,c))}for(let c=1;c<a-1;c++)r.push(o(-1,0),o(-1,c+1),o(-1,c),o(1,0),o(1,c),o(1,c+1));let l=new he().setFromPoints(r);l.computeVertexNormals(),s.add(l,new Gt,i)};t([[-2.26,.3],[2.26,.3],[2.27,.92],[1.6,1],[-1,.97],[-2.2,.74]],.9,"#ffffff"),t([[-1.08,.96],[1.72,.98],[1.16,1.3],[.8,1.42],[-.3,1.42],[-.62,1.26]],e=>.87-Math.max(0,e-.93)*.46,"#18222d"),t([[-.4,1.4],[.86,1.4],[.72,1.475],[-.2,1.475]],.68,"#ffffff");for(let e of[-1.38,1.32])s.box(0,.32,e,1.78,.62,.62,"#17181b");return s.box(0,.82,2.24,1.6,.1,.1,"#a01c14").box(0,.68,-2.23,1.5,.1,.1,"#e9e6d8"),s.geo()}function Cu(){let s=new ce,t=new ce;for(let e of[-1,1])s.box(e*.62,.69,-2.21,.34,.1,.12,"#fff6dc"),t.box(e*.6,.82,2.25,.44,.1,.1,"#ff2a1c");return{head:s.geo(),tail:t.geo()}}var vc=class{constructor(t,e){let n=this.group=new Qe,{body:i,glass:r}=Us("#ffffff",!1),a=Cu();this.paint=li({side:xe}),this.body=new qe(i,this.paint,1),this.body.setMatrixAt(0,new Gt),this.setColor(e),this.head=new te(a.head,_n()),this.tail=new qe(a.tail,_n(),1),this.tail.setMatrixAt(0,new Gt),this.tail.setColorAt(0,new Jt("#555"));let o=u=>{let h=new ce;h.box(u*.86,.7,-2.14,.12,.13,.16,"#ffa21f").box(u*.88,.8,2.2,.08,.13,.1,"#ffa21f").box(u*1.05,1,-.82,.06,.05,.06,"#ffa21f");let d=new te(h.geo(),_n());return d.visible=!1,d};this.bl=[o(-1),o(1)];let l=Pn();this.wheels=[[-.79,-1.38],[.79,-1.38],[-.79,1.32],[.79,1.32]].map(([u,h])=>{let d=new Qe,f=new te(Pr(new ce,0,0,0).geo(),l);return d.position.set(u,.32,h),d.add(f),n.add(d),[d,f]}),n.add(this.body,new te(r,li({side:xe})),this.head,this.tail,...this.bl),n.traverse(u=>{u.frustumCulled=!1});let c=this.shadow=new te(new Ye(2.6,5.2).rotateX(-Math.PI/2).translate(0,.04,0),Fa);n.add(c),n.rotation.order="YXZ",t.add(n)}setColor(t){this.body.setColorAt(0,new Jt(t)),this.body.instanceColor.needsUpdate=!0}update(t,e){let n=this.group;n.position.set(t.x,t.y,t.z),n.rotation.set(t.pitch,-t.th,-t.roll),this.wheels.forEach(([i,r],a)=>{a<2&&(i.rotation.y=-(t.wa||0)),i.position.y=.32+Math.max(-.08,Math.min(.08,t.wy[a])),r.rotation.x=-(t.spin||0)%(Math.PI*2)}),this.head.visible=e.lights,this.bl[0].visible=e.blinkL,this.bl[1].visible=e.blinkR,this.tail.setColorAt(0,C1.set(t.brk>.05?"#ffffff":e.lights?"#b0b0b0":"#5a5a5a")),this.tail.instanceColor.needsUpdate=!0}},C1=new Jt,Fa=new on({vertexShader:`varying vec2 v; void main(){ v=uv*2.-1.; vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
p=instanceMatrix*p;
#endif
gl_Position=projectionMatrix*modelViewMatrix*p; }`,fragmentShader:"varying vec2 v; void main(){ float d=max(abs(v.x),abs(v.y)); gl_FragColor=vec4(0.,0.,0.,.5*(1.-smoothstep(.62,1.,d))); }",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-10}),_c=class{constructor(t,e){this.scene=new Ii;let n=this.g=new Qe;this.scene.add(n),this.cam=new Xe(62,1,.05,12);let i=new on({uniforms:ue,vertexShader:"attribute vec3 color; varying vec3 c; uniform float uAmb,uDif,uNight; uniform vec3 uTint,uSun; void main(){ vec3 n=normalize(mat3(modelMatrix)*normal); c=color*(uTint*uAmb*(.75+.25*n.y)+uSun*uDif*max(n.y*.8+n.z*.35,0.))*1.25+color*uNight*vec3(.25,.16,.1)*max(-n.z*-1.,0.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 c; void main(){ gl_FragColor=vec4(c,1.); }",side:xe}),r=new ce,a="#3b4154",o="#2a2e3d",l="#4a5063";this.paintB=null,r.box(0,.68,-.98,1.7,.46,.5,a).box(0,.9,-1.03,1.72,.05,.58,o,0,.05).box(.36,.845,-.725,.92,.014,.012,"#ff7a1a").box(-.74,.845,-.725,.18,.014,.012,"#ff7a1a"),r.box(-.37,1.022,-.7,.54,.018,.16,o,0,-.05).box(-.63,.925,-.69,.018,.2,.14,o).box(-.11,.925,-.69,.018,.2,.14,o),r.box(.12,.9,-.725,.33,.19,.03,"#0a0d18").box(.12,.755,-.728,.3,.05,.02,"#15181f").box(.04,.755,-.715,.02,.025,.02,"#ff7a1a").box(.12,.755,-.715,.06,.02,.02,"#7d8598").box(.2,.755,-.715,.02,.025,.02,"#7d8598").box(.55,.875,-.728,.26,.045,.02,"#15181f").box(.55,.865,-.72,.25,.006,.02,"#59617a").box(.55,.88,-.72,.25,.006,.02,"#59617a").box(-.75,.875,-.728,.12,.045,.02,"#15181f").box(.55,.7,-.728,.5,.16,.012,"#343a4c").box(.55,.765,-.72,.09,.015,.015,"#7d8598").box(.06,.56,-.5,.24,.3,.7,l).box(.06,.74,-.42,.03,.1,.03,o).box(.06,.8,-.42,.05,.05,.06,"#8a909c");for(let v of[-1,1])r.bar(new k(v*.82,.92,-1.2),new k(v*.64,1.47,-.38),.055,o),r.box(v*.87,.74,-.1,.08,.42,1.6,a).box(v*.85,.96,-.05,.1,.035,1.6,l),r.box(v*.68,1.45,.3,.06,.06,1.4,o),r.box(v*.9,.955,-.86,.16,.04,.08,o);r.box(0,1.49,-.3,1.36,.04,.2,o).box(0,1.52,.4,1.4,.03,1.4,"#4a4e59"),n.add(new te(r.geo(),i));let c=new ce;c.box(0,.86,-1.75,1.66,.06,1.05,"#ffffff",0,-.075),this.hoodCol=new Jt,this.hood=new te(c.geo(),i),n.add(this.hood);let u=new ce,h=new ga(.185,.017,7,28);u.add(h,new Gt,"#15171d").box(0,0,0,.13,.09,.035,o).box(.105,0,0,.12,.03,.02,"#5a606c").box(-.105,0,0,.12,.03,.02,"#5a606c").box(0,-.1,0,.03,.13,.02,"#5a606c").box(0,.185,0,.016,.036,.036,"#ff7a1a"),this.wheel=new Qe;let d=new Qe;d.position.set(-.37,.738,-.46),d.rotation.x=-.38,d.add(this.wheel),u.box(0,.01,.022,.075,.05,.02,"#3a4050").box(.075,.012,.014,.035,.03,.02,"#8a92a5").box(-.075,.012,.014,.035,.03,.02,"#8a92a5"),this.wheel.add(new te(u.geo(),i)),n.add(d),this.gt=new xn(t),this.gt.minFilter=Ke,this.gt.generateMipmaps=!1;let f=new te(new Ye(.49,.18375),new An({map:this.gt}));if(f.position.set(-.37,.925,-.655),f.rotation.x=-.25,n.add(f),e){this.mt=new xn(e),this.mt.minFilter=Ke,this.mt.generateMipmaps=!1,this.mt.repeat.set(1,.56),this.mt.offset.set(0,.16);let v=new te(new Ye(.305,.168),new An({map:this.mt}));v.position.set(.12,.9,-.708),n.add(v)}this.mirrors=[{n:"\uC67C\uCABD",p:[-.98,1,-.86],s:[.25,.165],ry:.42,yaw:-.2,pitch:-.05,cp:[-1,1.02,-.8],fov:26,a:1.5},{n:"\uC624\uB978\uCABD",p:[.83,1.01,-1.42],s:[.31,.19],ry:-.58,yaw:.2,pitch:-.05,cp:[1,1.02,-.8],fov:27,a:1.5},{n:"\uB8F8",p:[0,1.38,-.6],s:[.3,.085],ry:-.42,yaw:0,pitch:-.03,cp:[0,1.3,.9],fov:15,a:3.4}];let p=new Xe;for(let v of this.mirrors){v.cam=new Xe(v.fov,v.a,.4,450),v.cam.rotation.order="YXZ",v.dy=0,v.dp=0,v.rt=null,v.mesh=new te(new Ye(...v.s),new An({color:16777215})),v.mesh.position.set(...v.p),v.mesh.rotation.order="YXZ",v.mesh.rotation.y=v.ry;let m=v.mesh.geometry.attributes.uv;for(let T=0;T<4;T++)m.setX(T,1-m.getX(T));n.add(v.mesh);let g=new ce().box(0,0,-.035,v.s[0]+.028,v.s[1]+.026,.05,o).geo(),y=new te(g,i);y.position.copy(v.mesh.position),y.rotation.copy(v.mesh.rotation),n.add(y),v.frame=new te(new Ye(v.s[0]+.03,v.s[1]+.03),new An({color:"#ff7a1a"})),v.frame.position.z=-.003,v.frame.visible=!1,v.mesh.add(v.frame)}this.setRes(256),this.turn=0}setRes(t){for(let e of this.mirrors)e.rt?.dispose(),e.rt=t?new an(e.a>2?t*1.25|0:t,e.a>2?t*1.25/e.a|0:t/e.a|0,{depthBuffer:!0}):null,e.mesh.material.map=e.rt?.texture||null,e.mesh.material.color.set(t?"#ffffff":"#30384a"),e.mesh.material.needsUpdate=!0}setColor(t){let e=this.hood.geometry.attributes.color,n=new Jt(t);for(let i=0;i<e.count;i++)e.setXYZ(i,n.r,n.g,n.b);e.needsUpdate=!0}renderMirrors(t,e,n,i,r,a){let o=Math.cos(n.th),l=Math.sin(n.th);for(let c=0;c<i;c++){let u=this.mirrors[this.turn=(this.turn+1)%3];if(!u.rt)return;let[h,d,f]=u.cp;u.cam.position.set(n.x+o*h-l*f,n.y+d-n.pitch*f,n.z+l*h+o*f),u.cam.rotation.set(u.pitch+u.dp-n.pitch,-n.th+Math.PI+(u.yaw>0?-1:u.yaw<0?1:0)*-.1+u.dy,0),u.cam.updateMatrixWorld(),r.group.visible=u!==this.mirrors[2],t.setRenderTarget(u.rt),t.clear(),t.render(e,u.cam)}t.setRenderTarget(null)}};var P1=["#eef0f1","#e9ebec","#1b1d20","#7f858b","#b9bec3","#2b3c58","#e4e6e8","#3a3d42","#7d2a28","#53605a"],Mc=90,Np=95,I1={side:xe},Fs=(s,t,e)=>s<t?t:s>e?e:s,L1=[{n:"\uC2B9\uC6A9",wb:2.7,f:.9,len:4.6,rc:1.32,sc:[1,1,1],ax:[-1.38,1.32],tw:.79,wr:.32,a:1.7},{n:"SUV",wb:2.75,f:.92,len:4.7,rc:1.35,sc:[1.03,1.17,1.02],ax:[-1.38,1.32],tw:.79,wr:.37,a:1.6},{n:"\uACBD\uCC28",wb:2.4,f:.65,len:3.9,rc:1.15,sc:[.92,1.03,.86],ax:[-1.38,1.32],tw:.79,wr:.29,a:1.5},{n:"\uD2B8\uB7ED",wb:2.75,f:.85,len:5.2,rc:1.15,sc:[1,1,1],ax:[-1.6,1.15],tw:.74,wr:.33,a:1.2},{n:"\uBC84\uC2A4",wb:5.6,f:2.6,len:11,rc:2.6,sc:[1,1,1],ax:[-3,2.6],tw:1.02,wr:.48,a:.95},{n:"\uD654\uBB3C",wb:2.75,f:.85,len:5.1,rc:1.15,sc:[1,1,1],ax:[-1.6,1.15],tw:.74,wr:.33,a:1.25}];function N1(){let s=new ce;return s.box(0,1.15,-1.72,1.66,1.15,1.35,"#dfe3e6").box(0,1.75,-1.55,1.6,.3,1,"#dfe3e6").box(0,1.48,-2.36,1.45,.55,.12,"#17202a").box(0,1.5,-1.75,1.7,.45,.75,"#17202a").box(0,.55,-2.38,1.66,.3,.12,"#4a4f55").box(0,1.72,.75,1.74,1.86,3.4,"#f1f2f2").box(0,.7,.75,.9,.16,3.5,"#2b2e32").box(0,.52,2.42,1.6,.16,.08,"#3a3e43").box(0,1.7,2.46,.03,1.75,.02,"#b8bcbf").box(0,.72,2.46,.5,.12,.02,"#f0e9c0"),s.geo()}function D1(){let s=new ce,t="#2f6db5";s.box(0,.95,-1.72,1.66,.75,1.35,t).box(0,1.6,-1.58,1.58,.62,1.08,t).box(0,1.94,-1.55,1.5,.1,.95,t).box(0,1.6,-2.14,1.42,.5,.06,"#17202a").box(0,1.6,-1.68,1.62,.42,.62,"#17202a").box(0,.55,-2.4,1.66,.28,.12,"#3a3f45").box(0,.95,-2.41,1.3,.16,.03,"#22262b").box(0,.78,.82,1.74,.1,3.3,"#8b8f92").box(0,.62,.8,.9,.16,3.4,"#2b2e32").box(0,1.02,2.46,1.74,.4,.05,t).box(0,1.35,-.82,1.74,1.1,.06,t).box(0,.52,2.4,1.6,.12,.08,"#3a3e43").box(0,.7,2.49,.5,.12,.02,"#f0e9c0");for(let e of[-1,1])s.box(e*.86,1.02,.82,.05,.4,3.3,t);return s.box(-.3,1.15,.3,.9,.6,1.2,"#b98f5e").box(.35,1.05,1.4,.8,.42,.9,"#8f9a78").box(-.45,1,1.7,.5,.35,.6,"#c9c4b6"),s.geo()}function U1(){let s=new ce,t="#2c6fb7";s.box(0,1.72,0,2.46,2.5,10.9,t).box(0,3.05,.4,2.2,.3,8.4,"#e8ebee").box(0,.55,0,2.48,.35,10.92,"#2a2d33").box(0,1.95,-5.46,2.2,1.45,.06,"#141b24").box(0,2.82,-5.47,1.7,.22,.05,"#1c1510").box(0,2.82,-5.5,1.3,.13,.03,"#ffb24a").box(0,2.05,5.46,1.9,.9,.06,"#141b24").box(0,1,5.47,.55,.16,.03,"#f2c230");for(let e of[-1,1]){s.box(e*1.235,2.02,.1,.03,.95,9.9,"#141b24"),s.box(e*1.24,.95,0,.03,.14,10.8,"#e8ebee");for(let n=0;n<6;n++)s.box(e*1.245,2.02,-4+n*1.7,.03,.95,.09,t)}for(let e of[-4.35,.4])s.box(1.25,1.55,e,.03,1.95,1.15,"#1a222c");return s.geo()}var bc=class{constructor(t,e){this.r=t,this.near=[],this.nt=0,this.cars=[],this.n=0,this.tick=0;let{body:n,glass:i}=Us("#ffffff",!1),r=Cu(),a=(c,u,h=Mc)=>{let d=new qe(c,u,h);return d.frustumCulled=!1,d.count=0,e.add(d),d},o=li(I1);this.body=a(n,o),this.glass=a(i,o),this.low=a(yc(),li()),this.head=a(r.head,_n()),this.tail=a(r.tail,_n()),this.sh=a(new Ye(2.6,5.2).rotateX(-Math.PI/2).translate(0,.04,0),Fa),this.wh=a(Pr(new ce,0,0,0,10).geo(),Pn(),Mc*4),this.trk=a(N1(),li(),14),this.bus=a(U1(),li(),12),this.crg=a(D1(),li(),14),this.cap=a(new ce().box(0,1.55,.25,.3,.16,.62,"#ffd76a").geo(),_n(),20);let l=new ce;l.box(0,0,0,.2,.15,.12,"#ffa21f"),this.bl=a(l.geo(),_n(),Mc*2),this.o={},this.c=new Jt,this.e=new qn(0,0,0,"YXZ"),this.pt=Array.from({length:15},()=>({})),this.sg={},this.zero=new Gt().makeScale(0,0,0),this.m=new Gt,this.m2=new Gt,this.m3=new Gt,this.v=new k}setCount(t){for(this.n=Math.min(t,Mc);this.cars.length>this.n;)this.cars.pop();for(;this.cars.length<this.n;){let e=this.cars.length,n=e%12===7?4:e%11===4?3:e%9===2?5:e%4===1?1:e%7===5?2:0;this.cars.push({dead:!0,i:e,t:n,K:L1[n],k:0,tx:!n&&e%5===0,col:new Jt(!n&&e%5===0?["#d9dcdf","#f0871f","#f3f4f4"][e%3]:P1[e*7%10])})}for(let e of this.cars)e.b=!1;this.all=null,this.draw(0,0)}laneAt(t,e){let n=t.e;return this.r.laneOff(n,Math.min(t.lane,n.lanes-1),t.dir>0?e:n.len-e)}pose(t,e,n,i){if(t.cv){let a=t.cv,o=1;for(;o<a.length-1&&a[o][4]<e;)o++;let l=a[o-1],c=a[o],u=Fs((e-l[4])/(c[4]-l[4]||1),0,1),h=l[2]+(c[2]-l[2])*u,d=l[3]+(c[3]-l[3])*u,f=Math.hypot(h,d)||1;i.dx=h/f,i.dz=d/f,i.x=l[0]+(c[0]-l[0])*u-i.dz*n,i.z=l[1]+(c[1]-l[1])*u+i.dx*n;let p=e/t.len;return i.y=t.y0+(t.y1-t.y0)*p*p*(3-2*p),i}let r=t.e;return this.r.at(r,t.dir>0?e:r.len-e,i),i.dx*=t.dir,i.dz*=t.dir,i.x-=i.dz*n,i.z+=i.dx*n,i}curve(t,e){let n=this.pose(t,t.s1,this.laneAt(t,t.s1),{}),i=this.pose(e,e.s0,this.laneAt(e,e.s0),{}),r=[],a=0,o=n.dx*i.dz-n.dz*i.dx,l=i.x-n.x,c=i.z-n.z,u=(l*i.dz-c*i.dx)/(o||1),h=-(l*n.dz-c*n.dx)/(o||1),d=Math.abs(o)>.3&&u>1.5&&h>1.5,f=Math.atan2(Math.abs(o),n.dx*i.dx+n.dz*i.dz),p=d?Math.min(u,h,30*Math.tan(f/2)):0,v=d&&t.m===1&&t.a?.k||0;d&&!v&&(u-p>.02&&(r.push([n.x,n.z,n.dx,n.dz,0]),a=u-p,n.x+=n.dx*a,n.z+=n.dz*a),h-=p,i.x-=i.dx*h,i.z-=i.dz*h);let m=Math.hypot(i.x-n.x,i.z-n.z),g=d?p*.57:m*.39,y=r.length,T=v?u*v:g,S=v?h*v:g;v&&(h=0);for(let w=0;w<=12;w++){let b=w/12,x=1-b,M=x*x*x,I=3*x*x*b,_=3*x*b*b,A=b*b*b,L=M*n.x+I*(n.x+n.dx*T)+_*(i.x-i.dx*S)+A*i.x,R=M*n.z+I*(n.z+n.dz*T)+_*(i.z-i.dz*S)+A*i.z,N=x*x*n.dx*T+2*x*b*(i.x-i.dx*S-n.x-n.dx*T)+b*b*i.dx*S,D=x*x*n.dz*T+2*x*b*(i.z-i.dz*S-n.z-n.dz*T)+b*b*i.dz*S,z=Math.hypot(N,D)||1;w&&(a+=Math.hypot(L-r[w+y-1][0],R-r[w+y-1][1])),r.push([L,R,N/z,D/z,a])}return d&&h>.02&&(a+=h,r.push([i.x+i.dx*h,i.z+i.dz*h,i.dx,i.dz,a])),{cv:r,len:a,s0:0,s1:a,y0:n.y,y1:i.y,v:Math.min(t.e.spd,e.e.spd)/3.6,m:t.m,join:t.join,fork:t.fork}}choose(t,e,n){let i=t.e,r=i.sig.find(x=>x.dir===t.dir&&Object.keys(x.rt).length);if(t.s1=i.len,r){let x={1:1,2:e?6:3,4:e?.4:1},M=[1,2,4].filter(L=>r.rt[L]&&(!n||r.lanes[t.lane+r.bay]&L));if(!M.length)return!1;let I=0;for(let L of M)I+=x[L];I*=Math.random();let _=M[0];for(let L of M)if(I-=x[L],I<=0){_=L;break}let A=null;return r.lanes.forEach((L,R)=>{if(L&_){let N=R-r.bay,D=Math.abs(N-t.lane);(!A||D<A[1])&&(A=[N,D])}}),t.want=A?A[0]:t.lane,t.m=_,t.a=r,t.s1=Math.min(i.len,Math.max(t.s0+1,i.len-r.off)),t.nx=r.rt[_],!0}let a=t.dir>0?i.b:i.a,o=this.o;this.r.at(i,t.dir>0?i.len:0,o);let l=o.dx*t.dir,c=o.dz*t.dir,u=o.x,h=o.z,d=null,f=-1e9;for(let[x,M]of this.r.out[a]){if(x===i||(this.r.at(x,M>0?0:x.len,o),Math.hypot(o.x-u,o.z-h)>30))continue;let I=o.dx*M,_=o.dz*M,A=I*l+_*c;if(A<-.55||n&&(A<.75||x.link&&!i.link))continue;let L=A*1.4+(x.cls<3?2:x.cls*-.6)+(x.name===i.name?.7:0)+Math.random()*1.7-(e&&x.cls>2?6:0);L>f&&(f=L,d=[x,M,A,l*_-c*I])}if(!d&&n)return!1;if(!d){t.nx=null,t.want=t.lane;return}let[p,v,m,g]=d,y=m>.75?2:g>0?4:1,T=Math.min(i.len*.42,y===2?5:y===4?p.w/2+3:p.w/2+1.5),S=Math.min(p.len*.42,y===2?5:y===4?i.w/2+3:i.w/2+4);t.m=y,t.s1=Math.min(i.len,Math.max(t.s0+.5,i.len-T)),t.nx={e:p,dir:v,s0:S},t.want=y===1?0:y===4?i.lanes-1:Math.min(t.lane,i.lanes-1),p.link&&!i.link&&g>.05&&(t.want=i.lanes-1),t.join=!!i.link&&!p.link&&g<-.05,t.fork=p.link&&!i.link&&g>.05;let w=9,b=-1;for(let[x]of this.r.out[a])x!==i&&x!==p&&(b=Math.max(b,9-x.cls)),w=Math.min(w,x.cls);t.yield=y!==2&&p.cls<=i.cls&&i.cls>0||i.cls>w,t.join&&!i.sig.length&&(t.yield=!0),i.hi>1&&(t.yield=!1)}extend(t){for(;t.q.length<5;){let e=t.q[t.q.length-1];if(!e.nx)return;let n=e.nx,i=Math.max(0,e.want),r={e:n.e,dir:n.dir,s0:n.s0,lane:e.m===1?Math.min(Math.max(0,e.want+(e.a?.bay||0)),n.e.lanes-1):e.m===4||e.join?n.e.lanes-1:Math.min(i,n.e.lanes-1)};this.choose(r,t.t===4);let a={...e,lane:e.want};t.q.push(this.curve(a,r),r)}}ahead(t,e,n){let i=0,r=t.s+e,a=t.q;for(;i<a.length-1&&r>a[i].s1;)r-=a[i].s1,i++,r+=a[i].s0;let o=a[i];return this.pose(o,Math.min(r,o.s1),i?o.cv?0:this.laneAt(o,r):t.lat,n)}pick(t,e){let n=this.near;if(!n.length||Math.hypot(t-this.nx,e-this.nz)>60){n.length=0,this.nx=t,this.nz=e;let o=0,l=this.o;for(let c of this.r.around(t,e,430)){if(c.cls>2||c.link||c.len<=40)continue;let u=!1;for(let h of[.05,.5,.95])this.r.at(c,c.len*h,l),Math.hypot(l.x-t,l.z-e)<430&&(u=!0);u&&(o+=c.len*(c.lanes+(c.dir?0:c.lanes))*(c.cls===2?.8:1),n.push([c,o]))}this.nl=o}if(!n.length)return null;let i=Math.random()*this.nl,r=0,a=n.length-1;for(;r<a;){let o=r+a>>1;n[o][1]<i?r=o+1:a=o}return n[r][0]}spawn(t,e,n,i,r,a){let o=this.o;for(let l=0;l<12;l++){let c=this.pick(e,n);if(!c)break;let u=5+Math.random()*(c.len-10),h=c.dir||(Math.random()<.5?1:-1);this.r.at(c,u,o);let d=Math.hypot(o.x-e,o.z-n);if(d>400||d<(i?150:26)||i&&d<290&&((o.x-e)*r+(o.z-n)*a)/d>.4||t.t===4&&c.cls>1)continue;let f={e:c,dir:h,s0:0,lane:t.t===4?c.lanes-1:Math.random()*c.lanes|0},p=h>0?u:c.len-u;if(this.choose(f,t.t===4),!(p>f.s1-8)&&(Object.assign(t,{q:[f],s:p,v:c.spd/3.6*.75,a:0,stuck:0,go:0,wait:0,k:.86+Math.random()*.2,T:1.05+Math.random()*.6,sg:0,sgT:0,sw:2.2+Math.random()*1.2,spin:0,st:0,p:0,pp:0,ro:0,gp:0,gap:99,gv:0,vc:99,bk:0}),t.lat=this.laneAt(f,p),this.extend(t),this.pose(f,p,t.lat,o),!this.cars.some(v=>v!==t&&!v.dead&&Math.hypot(v.x-o.x,v.z-o.z)<9+(v.K.len+t.K.len)/2))){t.dead=!1,t.hx=o.dx,t.hz=o.dz,t.fx=o.x,t.fz=o.z,t.y=o.y,this.body3(t);return}}t.dead=!0}body3(t){let e=t.K.wb-t.K.rc;t.x=t.fx-t.hx*e,t.z=t.fz-t.hz*e}look(t,e){let i=t.v>11?4:3,r=this.pt;for(let l=0;l<14;l++)this.ahead(t,1.5+l*i,r[l]);let a=99,o=Math.atan2(t.hx,-t.hz);for(let l=1;l<14;l++){let c=Math.atan2(r[l].dx*r[l-1].dz-r[l].dz*r[l-1].dx,r[l].dx*r[l-1].dx+r[l].dz*r[l-1].dz),u=Math.abs(c)/Math.hypot(r[l].x-r[l-1].x,r[l].z-r[l-1].z);if(u>.004){let h=Math.sqrt(2.1/u);a=Math.min(a,Math.sqrt(h*h+2*1.4*Math.max(0,(l-1)*i)))}}t.vc=Math.max(a,2.4),t.gap=99,t.gv=0,t.by=null;for(let l of e){if(l===t||l.dead)continue;let c=l.x-t.fx,u=l.z-t.fz;if(Math.abs(c)>64||Math.abs(u)>64||Math.abs(l.y-t.y)>2.6||c*t.hx+u*t.hz<-2&&Math.hypot(c,u)>9)continue;let h=(l.K?l.K.len:4.6)/2;{let d=l.x-t.x,f=l.z-t.z,p=d*t.hx+f*t.hz,v=Math.abs(-d*t.hz+f*t.hx);if(!l.me&&v<1.8&&Math.abs(p)<(h+t.K.len/2)*.9&&l.hx*t.hx+l.hz*t.hz>.3&&(p>.8||Math.abs(p)<=.8&&t.i>l.i)){t.gap=.3,t.gv=0,t.by=l;continue}}for(let d=0;d<14;d++){let f=r[d],p=l.x-f.x,v=l.z-f.z,m=p*f.dx+v*f.dz,g=Math.abs(-p*f.dz+v*f.dx),y=l.hx*f.dx+l.hz*f.dz,T=Math.abs(y),S=T*h+(1-T)*.95,w=T*.92+Math.sqrt(1-T*T)*h;if(m>S+i||m<-S-1||g>w+.95||y<-.6&&!l.me)continue;let b=1.5+d*i+m-S-t.K.f;b>-2&&b<t.gap&&(t.gap=Math.max(.1,b),t.gv=Math.max(0,l.v*y),t.by=l);break}}}coming(t,e,n,i,r,a){for(let o of i){if(o===t||o.dead||Math.abs(o.y-t.y)>3||o.v<1)continue;let l=e-o.x,c=n-o.z,u=Math.hypot(l,c);if(u>r+o.v*2.2||u<3||(l*o.hx+c*o.hz)/u<.8)continue;let h=o.hx*t.hx+o.hz*t.hz;if(!(a?h>.8:h>-.6)&&!(h>.8))return!0}return!1}update(t,e,n){let i=this.m,r=Math.sin(n.th),a=-Math.cos(n.th),o=this.me||(this.me={me:!0});o.x=n.x,o.y=n.y,o.z=n.z,o.hx=r,o.hz=a,o.v=n.v;let l=this.all||(this.all=[]);l.length=0,l.push(o,...this.cars),this.tick++;let c=this.o,u=this.sg;for(let h of this.cars){if(h.dead&&((Math.random()<t*3||e<1)&&this.spawn(h,n.x,n.z,e>1.5,r,a),h.dead))continue;let d=(h.x-n.x)**2+(h.z-n.z)**2;((this.tick+h.i)%(d>32400?6:3)===0||h.gap===99&&h.vc===99)&&this.look(h,l);let f=h.q[0],p=h.K,v=(f.cv?Math.min(f.v,f.m===2?99:9):f.e.spd/3.6)*h.k,m=Math.min(v*(h.t>2?.9:1),h.vc),g=h.gap,y=h.gv;h.gap-=Math.max(0,h.v-h.gv)*t;let T=!1;if(h.hold>0){h.hold-=t;let Y=f.s1-h.s;m=Math.min(m,Y<9?.8:2+Y*.12)}if(!f.cv&&f.a){let Y=f.s1-h.s-p.f-.6;if(Y>-1.2&&Y<90){Ns(f.a,e,u);let $,B=!1;if(f.m===1)$=u.l===2||f.a.perm&&u.s===2,B=u.l===1,$&&u.l!==2&&Y<6&&(this.r.at(f.a.e,f.dir>0?f.a.e.len:0,c),this.coming(h,c.x,c.z,l,26,!1)&&($=!1));else if(f.m===2)$=u.s===2,B=u.s===1;else if(f.a.rs)$=u.r===2,B=u.r===1;else if($=u.s===2||u.s===1,!$&&h.v<.3&&Y<2.5&&(h.wait+=t),!$&&h.wait>1.2){let W=f.nx;this.r.at(W.e,W.dir>0?W.s0:W.e.len-W.s0,c),$=!this.coming(h,c.x,c.z,l,14,!0)}B&&h.v*h.v/5.6>Y-.3&&($=!0),!$&&Y>-.8&&Y<g&&(g=Math.max(.1,Y+1.7),y=0,T=!0)}}else if(!f.cv&&f.yield){let Y=f.s1-h.s-p.f;if(Y<24&&(m=Math.min(m,3+Math.max(0,Y)*.32),Y<5&&h.wait<9)){let $=f.dir>0?f.e.len:0;this.r.at(f.e,$,c),this.coming(h,c.x,c.z,l,12,!0)&&(h.wait+=t,Y>-.5&&Y<g&&(g=Math.max(.1,Y+1.7),y=0,T=!0))}}if(h.stuck>6&&Math.hypot(h.x-n.x,h.z-n.z)>70){h.dead=!0;continue}h.stuck>14&&h.by&&!h.by.me&&!T&&(g=99,h.stuck>16&&(h.stuck=0));let S=2.1,w=2+Math.max(0,h.v*h.T+h.v*(h.v-y)/(2*Math.sqrt(p.a*S))),b=p.a*(1-Math.pow(h.v/Math.max(m,.5),h.v>m?2:4)-(g<90?(w/Math.max(g,.3))**2:0));b=Fs(b,g<3?-8:-5.5,p.a),h.a+=Fs(b-h.a,-14*t,3.2*t),h.v<.4&&b<0&&(h.a=Math.min(h.a,b));let x=Math.max(0,h.v+h.a*t);x===0&&h.a<0&&(h.a=0);let M=x-h.v;if(h.v=x,h.ok=T||!!h.by&&g<6&&(h.by.me||h.by.ok),x<.3&&g<6&&!h.ok?h.stuck+=t:x>2&&(h.stuck=0),x>5&&(h.wait=0),h.s+=x*t,!f.cv){let Y=Math.min(f.want??f.lane,f.e.lanes-1),$=f.lane!==Y&&(f.lane>0||Y>=0||this.r.inBay(f.e,f.dir>0?Math.min(f.e.len,h.s+h.v*3.2+5):Math.max(0,f.e.len-h.s-h.v*3.2-5)))&&h.s>f.s0+6&&(f.m===2&&!f.fork||f.s1-h.s<200),B=f.s1-h.s;if($){let W=Math.sign(Y-f.lane);h.sg!==W&&(h.sg=W,h.sgT=0),h.sgT+=t}else Math.abs(h.lat-this.laneAt(f,h.s))<.5&&(h.sg=0,h.sgT=0);if($&&f.lane>=0&&B<16&&!f.kept&&(f.kept=!0,this.choose(f,h.t===4,!0)&&(f.want=f.lane,h.q.length=1,this.extend(h),h.sg=h.sgT=h.hold=0,$=!1)),$&&h.sgT>h.sw&&(this.tick+h.i)%9===0){let W=f.lane+Math.sign(Y-f.lane),j=Math.sign(W-f.lane)*f.e.lw,rt=!0;if(f.lane>=0&&W>=0)for(let J of l){if(J===h||J.dead)continue;let lt=J.x-h.x,Rt=J.z-h.z,xt=lt*h.hx+Rt*h.hz,Mt=-lt*h.hz+Rt*h.hx;if(Math.abs(Mt-j)<1.7&&xt>-9-J.v*.6&&xt<8){rt=!1;break}}W<0&&rt&&(rt=this.r.inBay(f.e,f.dir>0?h.s:f.e.len-h.s)),rt||W>=0&&f.s1-h.s<9&&(h.hw=(h.hw||0)+1)>24?(f.lane=W,h.hw=0,h.hold=0,h.sgT=h.sw-1.8):W>=0&&B<45&&(h.hold=.7)}else $&&Y>=0&&B<22&&(h.hold=.3)}let I=f.cv?0:this.laneAt(f,h.s),_=I-h.lat,A=Fs(_*1.1,-.16*x,.16*x);for(h.lv=(h.lv||0)+(A-(h.lv||0))*Math.min(1,t*3),h.lat+=h.lv*t,Math.abs(_)<.02&&Math.abs(h.lv)<.05&&(h.lat=I);h.s>f.s1;){if(h.q.length<2){h.dead=!0;break}let Y=h.lat-(f.cv?0:this.laneAt({...f,lane:f.want??f.lane},f.s1));h.s-=f.s1,h.q.shift(),f=h.q[0],h.s+=f.s0,h.lat=Y+(f.cv?0:this.laneAt(f,h.s)),this.extend(h)}if(h.dead)continue;if(this.pose(f,h.s,h.lat,c),f.cv&&Math.abs(h.lat)>.4){let Y=Math.hypot(c.x-h.fx,c.z-h.fz),$=x*t*1.15;Y>$&&Y<3&&(h.s=Math.max(f.s0,h.s-x*t*(1-$/Y)),this.pose(f,h.s,h.lat,c))}h.fx=c.x,h.fz=c.z,h.y+=(c.y-h.y)*Math.min(1,t*12);let L=h.fx-(h.x+h.hx*(p.wb-p.rc)-h.hx*p.wb),R=h.fz-(h.z+h.hz*(p.wb-p.rc)-h.hz*p.wb),N=Math.hypot(L,R)||1,D=L/N,z=R/N,O=h.hx*z-h.hz*D;h.hx=D,h.hz=z,this.body3(h);let X=Math.atan2(h.hx*c.dz-h.hz*c.dx,h.hx*c.dx+h.hz*c.dz);if(h.st+=(Fs(X,-.6,.6)-h.st)*Math.min(1,t*8),Math.hypot(h.x-n.x,h.z-n.z)>460){h.dead=!0;continue}let U=0;if(c.y>.05||Math.abs(h.gp)>.001){let Y=c.y;this.pose(f,Math.max(f.s0,h.s-p.wb),h.lat,c),U=Math.atan2(Y-c.y,Math.min(p.wb,Math.max(.5,h.s-f.s0))),h.s-f.s0<p.wb&&(U=h.gp)}h.gp+=(U-h.gp)*Math.min(1,t*6);let F=8.2,Z=Fs(t>0?M/t:0,-6,3)*.0062;h.pp+=((Z-h.p)*F*F-2*.45*F*h.pp)*t,h.p+=h.pp*t,h.ro+=(-Fs(t>0?O/t*x:0,-4,4)*(h.t===4?.013:.0085)-h.ro)*Math.min(1,t*5),h.spin+=x*t/p.wr,i.makeRotationFromEuler(this.e.set(h.gp+h.p,Math.atan2(-h.hx,-h.hz),-h.ro)).setPosition(h.x,h.y,h.z),(h.m||(h.m=new Gt)).copy(i),h.D2=d,h.b=h.a<-.5||x<.15}this.draw(n.x,n.z,e)}draw(t,e,n){let i={f:0,l:0,s:0,w:0,b:0,t3:0,t4:0,t5:0,c:0},r=this.m2,a=this.m3,o=this.v,l=this.c;for(let c of this.cars){if(c.dead||!c.m)continue;let u=c.K,h=c.m,[d,f,p]=u.sc,v=c.t>2,m=c.D2<Np*Np;if(r.copy(h).scale(o.set(d,f,p)),v){let w=c.t===3?this.trk:c.t===4?this.bus:this.crg,b="t"+c.t;if(i[b]>=(c.t===4?12:14))continue;w.setMatrixAt(i[b]++,h)}else m?(this.body.setMatrixAt(i.f,r),this.body.setColorAt(i.f,c.col),this.glass.setMatrixAt(i.f++,r)):(this.low.setMatrixAt(i.l,r),this.low.setColorAt(i.l++,c.col));if(c.tx&&m&&i.c<20&&this.cap.setMatrixAt(i.c++,r),v&&r.copy(h).scale(o.set(c.t===4?1.45:.98,c.t===4?1.12:1,u.len/4.55)),this.head.setMatrixAt(i.s,r),this.tail.setMatrixAt(i.s,r),this.tail.setColorAt(i.s,l.set(c.b?"#ffffff":"#6a6a6a")),this.sh.setMatrixAt(i.s++,r),m||v&&c.D2<26e3){let w=u.wr/.32,b=0;for(let x of u.ax)for(let M of[-1,1])a.makeRotationFromEuler(this.e.set(-c.spin%6.2832,b++<2?-c.st:0,0)).scale(o.set(1,w,w)).setPosition(M*u.tw*d,u.wr,x*(v?1:p)),r.multiplyMatrices(h,a),this.wh.setMatrixAt(i.w++,r)}let g=c.q[0],y=g.cv||c.s>g.s1-Math.max(45,c.v*4.5),T=!y||c.sg&&!g.cv?c.sg:g.m===1||g.join?-1:g.m===4||g.fork?1:0,S=(n*1.45+c.i*.37)%1<.5;if(T&&S&&c.D2<4e4)for(let w of[0,1])a.makeTranslation(T*(u.len>9?1.1:.76)*d,.78*f,(w?1:-1)*(u.len/2-.06)),r.multiplyMatrices(h,a),this.bl.setMatrixAt(i.b++,r)}for(let[c,u]of[[this.body,i.f],[this.glass,i.f],[this.low,i.l],[this.head,i.s],[this.tail,i.s],[this.sh,i.s],[this.wh,i.w],[this.bl,i.b],[this.trk,i.t3],[this.bus,i.t4],[this.crg,i.t5],[this.cap,i.c]])c.count=u,c.visible=u>0,u&&(c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0))}collide(t,e=[]){let n=Math.sin(t.th),i=-Math.cos(t.th);for(let r of[this.cars,e])for(let a of r){if(a.dead||Math.abs(a.x-t.x)>10||Math.abs(a.z-t.z)>10||Math.abs(a.y-t.y)>2)continue;let o=a.K.len/2-.95,l=Math.max(1,Math.round(o/1.2));for(let c of[-1.35,0,1.35])for(let u=-l;u<=l;u++){let h=o*u/l,d=t.x+n*c-a.x-a.hx*h,f=t.z+i*c-a.z-a.hz*h,p=Math.hypot(d,f),v=a.t===4?2.1:a.thin?1.02:1.82;if(p<v&&p>0)return{nx:d/p,nz:f/p,pen:v-p,ov:a.v*(a.hx*d+a.hz*f)/p,arm:c,c:a}}}return null}};var F1=["#eef0f1","#e9ebec","#1b1d20","#7f858b","#b9bec3","#2b3c58","#e4e6e8","#3a3d42","#7d2a28","#53605a"],Os=s=>{let t=Math.sin(s*127.1+3.7)*43758.5453;return t-Math.floor(t)},Sc=class{constructor(t,e=80){this.s=e,this.g=new Map,this.items=t,t.forEach(n=>{let i=this.k(n.x,n.z),r=this.g.get(i);r||this.g.set(i,r=[]),r.push(n)})}k(t,e){return Math.floor(t/this.s)*4096+Math.floor(e/this.s)}each(t,e,n,i){let r=Math.ceil(n/this.s),a=Math.floor(t/this.s),o=Math.floor(e/this.s);for(let l=-r;l<=r;l++)for(let c=-r;c<=r;c++){let u=this.g.get((a+l)*4096+o+c);if(u)for(let h of u){let d=(h.x-t)**2+(h.z-e)**2;d<n*n&&i(h,d)}}}},Pu=["30","40","50","60","70","80","bus","nopark","\uC57D\uAD6D","\uCE58\uACFC","\uCE74\uD398","PC\uBC29","\uB178\uB798\uBC29","\uB2F9\uAD6C","\uD5E4\uC5B4","\uAD6D\uBC25","\uBC00\uBA74","\uD638\uD504","\uB0B4\uACFC","\uD559\uC6D0","\uD69F\uC9D1","\uB124\uC77C","\uBD84\uC2DD","\uBAA8\uD154","\uC548\uACBD","\uD3B8\uC758\uC810","\uBD80\uB3D9\uC0B0","\uCE58\uD0A8","\uD55C\uC758\uC6D0","\uD0DC\uAD8C\uB3C4","\uB5A1\uC9D1","\uC138\uD0C1"];function Dp(){let s=document.createElement("canvas");s.width=1024,s.height=512;let t=s.getContext("2d");t.textAlign="center",t.textBaseline="middle";let e=["#c8202c","#1a7d45","#1e55a8","#f2c516","#ffffff","#e8641b","#2a2d33","#6b2f86"];Pu.forEach((i,r)=>{let a=r%8*128,o=(r>>3)*128,l=a+64,c=o+64;if(t.save(),r<6)t.fillStyle="#d21f26",t.beginPath(),t.arc(l,c,62,0,7),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(l,c,47,0,7),t.fill(),t.fillStyle="#111",t.font="bold 62px PlexKR, sans-serif",t.fillText(i,l,c+4);else if(i==="bus")t.fillStyle="#1e5fb4",t.fillRect(a,o,128,128),t.fillStyle="#fff",t.font="44px DoHyeonS, sans-serif",t.fillText("\uBC84\uC2A4",l,c-22),t.fillText("\uC815\uB958\uC7A5",l,c+26);else if(i==="nopark")t.fillStyle="#d21f26",t.beginPath(),t.arc(l,c,62,0,7),t.fill(),t.fillStyle="#1e5fb4",t.beginPath(),t.arc(l,c,48,0,7),t.fill(),t.strokeStyle="#d21f26",t.lineWidth=13,t.beginPath(),t.moveTo(l-34,c-34),t.lineTo(l+34,c+34),t.stroke();else{let u=e[r*5%8];t.fillStyle=u,t.fillRect(a,o,128,128),t.strokeStyle="rgba(0,0,0,.25)",t.lineWidth=6,t.strokeRect(a+3,o+3,122,122),t.fillStyle=u==="#ffffff"?"#c8202c":u==="#f2c516"?"#1b1b1b":"#fff";let h=i.length;t.font=(h<3?58:44)+"px DoHyeonS, sans-serif",h<3?t.fillText(i,l,c+3):(t.fillText(i.slice(0,h-1>>0>2?2:h-1),l,c-24),t.fillText(i.slice(h-1),l,c+28))}t.restore()});let n=new xn(s);return n.anisotropy=4,n}var Up=["\uD574\uC6B4\uB300 \uB3FC\uC9C0\uAD6D\uBC25","\uAD11\uC548\uB9AC \uBC00\uBA74","\uBC14\uB2E4\uC57D\uAD6D","\uD30C\uB3C4\uCE58\uACFC\uC758\uC6D0","\uCEE4\uD53C \uBCF6\uB294 \uC9D1","\uC6B0\uB9AC\uB3D9\uB124 \uB9C8\uD2B8","\uB3D9\uBC31 \uBD80\uB3D9\uC0B0","\uAC08\uB9E4\uAE30 \uD69F\uC9D1","\uC218\uC601 \uC548\uACBD","\uD574\uBCC0 \uD5E4\uC5B4","\uB0A8\uCC9C \uBD84\uC2DD","24\uC2DC \uD3B8\uC758\uC810","\uBBFC\uB77D \uD68C\uC13C\uD130","\uB2EC\uB9DE\uC774 \uBCA0\uC774\uCEE4\uB9AC","\uD589\uC6B4 \uBCF5\uAD8C","\uC624\uB959\uB3C4 \uB099\uC9C0","\uC13C\uD140 \uB0B4\uACFC","\uD2BC\uD2BC \uC815\uD615\uC678\uACFC","\uBC14\uB978 \uD55C\uC758\uC6D0","\uC601\uC7AC \uC218\uD559\uD559\uC6D0","\uD478\uB978 \uC601\uC5B4\uD559\uC6D0","\uD53C\uC544\uB178 \uAD50\uC2B5\uC18C","\uC2A4\uD0C0 PC\uBC29","\uAE08\uC601 \uB178\uB798\uC5F0\uC2B5\uC7A5","\uCD08\uB7C9 \uAC08\uBE44","\uAD6C\uD3EC \uAD6D\uC218","\uBD80\uC0B0 \uC5B4\uBB35","\uB3D9\uB798 \uD30C\uC804","\uC655 \uC871\uBC1C \uBCF4\uC308","\uBC14\uC0AD \uCE58\uD0A8","\uD654\uB355 \uD53C\uC790","\uACE8\uBAA9 \uD3EC\uCC28","\uC0C8\uB9C8\uC744 \uC2DD\uB2F9","\uD589\uBCF5 \uC138\uD0C1\uC18C","\uC5F4\uC1E0 \uB3C4\uC7A5","\uAF43\uC9D1 \uBD04\uB0A0","\uBB38\uAD6C \uC644\uAD6C","\uD734\uB300\uD3F0 \uD560\uC778\uB9E4\uC7A5","\uC790\uC804\uAC70 \uC218\uB9AC","\uD0C0\uC774\uC5B4 \uD720","\uC2A4\uD06C\uB9B0 \uACE8\uD504","\uD5EC\uC2A4 PT","\uD544\uB77C\uD14C\uC2A4","\uBC18\uB824\uB3D9\uBB3C\uBCD1\uC6D0","\uC2A4\uD130\uB514\uCE74\uD398","\uBB34\uC778 \uC544\uC774\uC2A4\uD06C\uB9BC","\uCEE4\uD2BC \uCE68\uAD6C","\uC778\uD14C\uB9AC\uC5B4 \uACF5\uC0AC"];function Iu(){let s=document.createElement("canvas");s.width=s.height=1024;let t=s.getContext("2d");t.textAlign="center",t.textBaseline="middle";let e=[["#c8202c","#fff"],["#ffffff","#c8202c"],["#1a7d45","#fff"],["#1e55a8","#fff"],["#f2c516","#222"],["#26292e","#ffd24a"],["#ffffff","#1c3f7a"],["#e8641b","#fff"],["#efe7d6","#5a3a22"],["#143d2c","#f3e9c8"],["#5c2a7a","#fff"]],n=1024/3;Up.forEach((r,a)=>{let o=a%3*n,l=Math.floor(a/3)*64,[c,u]=e[a*7%11];t.fillStyle=c,t.fillRect(o,l,n,64),t.fillStyle="rgba(0,0,0,.18)",t.fillRect(o,l+60,n,4),t.fillStyle=u;let h=46;do t.font=h+"px DoHyeonS, sans-serif";while(t.measureText(r).width>n-26&&(h-=2));t.fillText(r,o+n/2,l+34)});let i=new xn(s);return i.flipY=!1,i.anisotropy=4,i}function Lu(){let s=document.createElement("canvas");s.width=1024,s.height=128;let t=s.getContext("2d");t.fillStyle="#fff",t.font="118px DoHyeonS, sans-serif",t.textAlign="center",t.textBaseline="middle";for(let n=0;n<10;n++)t.fillText(n,n*93+46,70);t.fillText("\uB3D9",976,70);let e=new xn(s);return e.flipY=!1,e}function Fp(){let t=new Uint8Array(262144),e=(c,u)=>{let h=new Float32Array(c*c);for(let d=0;d<h.length;d++)h[d]=Os(d*1.37+u);return(d,f)=>{let p=d/256*c,v=f/256*c,m=Math.floor(p),g=Math.floor(v),y=(p-m)**2*(3-2*(p-m)),T=(v-g)**2*(3-2*(v-g)),S=(w,b)=>h[b%c*c+w%c];return(S(m,g)*(1-y)+S(m+1,g)*y)*(1-T)+(S(m,g+1)*(1-y)+S(m+1,g+1)*y)*T}},n=e(4,1),i=e(9,2),r=e(23,3),a=e(64,4),o=e(128,5);for(let c=0;c<256;c++)for(let u=0;u<256;u++){let h=(c*256+u)*4;t[h]=255*(n(u,c)*.4+i(u,c)*.35+r(u,c)*.25),t[h+1]=255*(a(u,c)*.4+o(u,c)*.35+Os(h)*.25),t[h+2]=255*(Math.abs(i(u,c)-.5)<.012+r(u,c)*.01?0:1),t[h+3]=255}let l=new Ss(t,256,256);return l.wrapS=l.wrapT=lr,l.magFilter=Ke,l.minFilter=Fi,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}function O1(){let s=new ce,t=[],e=(r,...a)=>{let o=s.p.length;s.box(...a);for(let l=o;l<s.p.length;l+=3)t.push(r)},n="#ffffff";e(0,0,1.17,0,.4,.56,.22,n),e(0,0,1.58,0,.19,.24,.2,"#d9a987"),e(0,0,1.68,.02,.22,.14,.24,"#1d1a19"),e(1,-.1,.46,0,.15,.9,.17,"#2c3140"),e(2,.1,.46,0,.15,.9,.17,"#2c3140"),e(3,-.25,1.14,0,.1,.56,.13,n),e(4,.25,1.14,0,.1,.56,.13,n);let i=s.geo();return i.setAttribute("limb",new Qt(t,1)),i}function Op(s,t,e,n){e.Near=Sc;let i=(ct,mt)=>({each:(P,E,G,pt)=>e.each(ct,P,E,G,pt)}),r=new Gt,a=new mn,o=new k(1,1,1),l=new k,c=new k(0,1,0),u=new Jt,h={},d={side:xe},f=(ct,mt,P,E=1)=>{let G=new qe(ct,mt,P);return G.frustumCulled=!1,G.count=0,G.layers.set(E),t.add(G),G},p=(ct,mt,P,E)=>r.compose(l.set(ct,mt,P),a.setFromAxisAngle(c,E),o),v=(...ct)=>{for(let mt of ct)mt.instanceMatrix.needsUpdate=!0,mt.instanceColor&&(mt.instanceColor.needsUpdate=!0)},m=Pn(),g=i("park"),y=Us("#ffffff",!1),T=new ce;for(let ct of[-.79,.79])for(let mt of[-1.38,1.32])Pr(T,ct,.32,mt,10);let S=li(d),w=f(y.body,S,26,0),b=f(y.glass,S,26,0),x=f(T.geo(),m,26,0),M=f(yc(),li(),420,0),I=f(new Ye(2.6,5.2).rotateX(-Math.PI/2).translate(0,.04,0),Fa,160),_=[[1,1,1],[1.03,1.17,1.02],[.92,1.03,.86],[1,1.02,1]],A=De("varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }","varying vec3 vW; void main(){ gl_FragColor=vec4(fogit(vec3(.09,.1,.12)+uHor*.12,vW),1.-smoothstep(70.,170.,distance(vW,cameraPosition))); }",{transparent:!0,depthWrite:!1}),L=i("po"),R=ct=>{let mt=new ce().add(new On(.13,.2,9.4,7),new Gt().makeTranslation(0,4.7,0),"#a7a59f").box(0,8.5,0,.1,.1,1.7,"#6d7276").box(0,7,0,.1,.1,.5,"#6d7276").box(0,1.1,0,.43,1.4,.43,"#8f8d86");return ct&&mt.add(new On(.3,.3,.85,8),new Gt().makeTranslation(.5,7.3,.35),"#8b9298").add(new On(.3,.3,.85,8),new Gt().makeTranslation(.5,7.3,-.35),"#8b9298"),mt.geo()},N=f(R(0),m,150),D=f(R(1),m,80),z=i("bs"),O=new ce,X="#5d666f";for(let ct of[-1.9,1.9])O.box(.62,1.25,ct,.09,2.5,.09,X).box(-.35,1.25,ct,.09,2.5,.09,X);O.box(.1,2.55,0,1.75,.12,4.5,"#dfe5ea").box(.1,2.68,0,1.5,.12,4.2,"#4a86b8").box(.64,1.3,0,.03,1.7,3.7,"#9fc0cf").box(.4,.48,0,.4,.08,2.8,"#a9744a").box(.4,.24,-1,.3,.44,.08,X).box(.4,.24,1,.3,.44,.08,X).box(.3,1.35,2,1,1.9,.1,"#2c3a55").box(.3,1.4,2.06,.84,1.6,.02,"#f2b25a").box(-.5,1.5,-2.7,.07,3,.07,X);let U=f(O.geo(),m,24),F=i("fence"),Z=i("posts"),Y=i("plates"),$=i("pole"),B=i("gantry");e.streetTile=function*(ct,mt,P){let E=ct.D,G=[],pt=[],st=[],Q=[],vt=[],at=[],dt=[],Pt=[],Vt=[],H=mt?.s||[],ht=mt?.e||[],St=ct.k%997;if(E.park)for(let it=0;it<E.park.length;it+=3){let bt=E.park[it+2],Ht=Os(it+St);G.push({x:E.park[it],z:E.park[it+1],y:e.hill(E.park[it],E.park[it+1]),hx:Math.cos(bt),hz:Math.sin(bt),c:F1[Math.floor(Ht*10)],k:Ht*77%1,v:0,a:0,t:0,K:{len:4.5}})}if(E.poles){let it=E.poles,bt=[];for(let ut=0;ut<it.length;ut+=6){let qt=it[ut],Ut=it[ut+1],It=Math.max(0,e.hill(qt,Ut)),ne={x:qt,z:Ut,y:It,a:it[ut+2],t:Os(ut+St)<.3};if(pt.push(ne),it[ut+5]<8){let Ae={x:it[ut+3],z:it[ut+4],y:Math.max(0,e.hill(it[ut+3],it[ut+4])),a:it[ut+5]};for(let[rn,Wi]of[[8.6,-.7],[8.6,.7],[7.1,0]]){let Vn=(bn,Ue)=>[bn.x-Math.sin(bn.a)*Wi,bn.y+rn,bn.z+Math.cos(bn.a)*Wi][Ue],Xi=null;for(let bn=0;bn<=4;bn++){let Ue=bn/4,jn=[0,1,2].map(Xs=>Vn(Ae,Xs)*(1-Ue)+Vn(ne,Xs)*Ue);jn[1]-=4*Ue*(1-Ue)*(rn>8?.55:.8),Xi&&bt.push(...Xi,...jn),Xi=jn}}}}let Ht=new Map;for(let ut=0;ut<bt.length;ut+=6){let qt=Math.floor(bt[ut]/300)+"_"+Math.floor(bt[ut+2]/300),Ut=Ht.get(qt);Ut||Ht.set(qt,Ut=[]);for(let It=0;It<6;It++)Ut.push(bt[ut+It])}for(let ut of Ht.values()){let qt=new he;qt.setAttribute("position",new Qt(ut,3)),qt.computeBoundingSphere();let Ut=new na(qt,A);Ut.matrixAutoUpdate=!1,Ut.layers.set(1),Ut.renderOrder=7,Ut.userData={c:qt.boundingSphere.center,r:qt.boundingSphere.radius,far:175},P(Ut)}}if(E.stops)for(let it=0;it<E.stops.length;it+=3)st.push({x:E.stops[it],z:E.stops[it+1],a:E.stops[it+2]});yield;for(let it of H)for(let bt of it.ap){let Ht=bt.e;if(Ht.hi>.06)continue;let ut=Ue=>bt.dir>0?Ht.len-Ue:Ue;if(!Ht.dir&&!bt.bay&&Os(it.id*7+bt.ph)<.6)for(let Ue=bt.off+2;Ue<Math.min(bt.off+24,Ht.len-12);Ue+=2)s.bayAt(Ht,ut(Ue))>.01||(s.at(Ht,ut(Ue),h),Q.push({x:h.x,z:h.z}));let qt=Ue=>bt.rt[Ue]?.e.name||"",Ut=qt(1),It=qt(2),ne=qt(4)||it.xw.find(Ue=>Ue.e!==bt.e&&!(Ue.b&&Ue.e.dir)&&!Ue.e.link&&s.turn(bt,Ue.ang)===4)?.e.name||"",Ae=Math.min(bt.off+75,Ht.len-14);if(Ht.cls>2||Ae<bt.off+38||!(Ut||ne))continue;s.at(Ht,ut(Ae),h);let rn=h.dx*bt.dir,Wi=h.dz*bt.dir,Vn=Ht.w/2+1.5*s.bayAt(Ht,ut(Ae))+.9,Xi=h.x-Wi*Vn,bn=h.z+rn*Vn;n(Xi,bn)&&dt.push({x:Xi,z:bn,dx:rn,dz:Wi,L:Ut,M:It||"",R:ne,w:Vn,in:Math.min(Vn-.6,Vn-s.laneOff(Ht,0,ut(Ae)))})}for(let it of ht)if(!(it.link||it.hi>.06||it.len<40)){if(!it.dir&&it.lanes>1&&it.cls===1&&it.len>80&&Os(it.name.length*3+it.name.charCodeAt(0))<.6)for(let bt=26;bt<it.len-28;bt+=2)s.bayAt(it,bt)>.01||(s.at(it,bt,h),vt.push({x:h.x,z:h.z,y:0,hx:h.dx,hz:h.dz,K:{len:2.2},thin:!0,v:0,a:0,ya:Math.atan2(-h.dx,-h.dz)}));if(it.cls<5&&it.len>110)for(let bt of it.dir?[1]:[1,-1]){s.at(it,bt>0?30:it.len-30,h);let ut=h.dx*bt,qt=h.dz*bt,Ut=it.w/2+1.5*s.bayAt(it,bt>0?30:it.len-30)+.7,It=h.x-qt*Ut,ne=h.z+ut*Ut;if(!n(It,ne))continue;let Ae=Pu.indexOf(String(it.spd));Ae<0||(Pt.push({x:It,z:ne}),at.push({x:It-ut*.06,y:2.6,z:ne-qt*.06,dx:ut,dz:qt,s:.72,i:Ae,one:1}),Os(it.i)<.4&&at.push({x:It-ut*.06,y:1.85,z:ne-qt*.06,dx:ut,dz:qt,s:.62,i:7,one:1}))}}for(let it of st)at.push({x:it.x+.4*Math.sin(it.a)-2.7*Math.cos(it.a),y:2.6,z:it.z-.4*Math.cos(it.a)-2.7*Math.sin(it.a),dx:Math.cos(it.a),dz:Math.sin(it.a),s:.7,i:6});for(let it of ct.prot||[])at.push(it);yield;for(let it of ht)(it.cls===1||it.cls===2)&&!it.link&&it.hi<.06&&it.len>30&&(s.at(it,it.len/2,h),Vt.push({x:h.x,z:h.z,e:it}));let Tt=(it,bt,Ht)=>{bt.length&&(ct.lists[it]=new Sc(bt,Ht))};Tt("park",G),Tt("po",pt),Tt("bs",st),Tt("posts",Q),Tt("fence",vt),Tt("plates",at),Tt("pole",Pt),Tt("gantry",dt,200),Tt("walk",Vt,150)};let W=f(new ce().box(0,.5,.95,.07,1,.07,"#e9ecec").box(0,.92,0,.05,.06,2,"#e9ecec").box(0,.55,0,.05,.05,2,"#e9ecec").box(0,.2,0,.05,.05,2,"#e9ecec").box(0,.56,0,.03,.7,.05,"#d5dada").box(0,.56,.5,.03,.7,.05,"#d5dada").box(0,.56,-.5,.03,.7,.05,"#d5dada").geo(),m,200),j=f(new ce().box(0,.4,0,.09,.8,.09,"#f0591c").box(0,.56,0,.1,.1,.1,"#f4f1ea").box(0,.72,0,.1,.08,.1,"#f4f1ea").box(0,.03,0,.26,.06,.26,"#2b2d30").geo(),m,160),rt=f(new ce().box(0,1.5,0,.07,3,.07,"#8b9197").geo(),m,60),J=De("attribute vec3 ic; varying vec2 vU; varying float vR; varying vec3 vW,vN; void main(){ vec4 p=instanceMatrix*vec4(position,1.); vW=p.xyz; vN=mat3(instanceMatrix)*normal; vU=(vec2(ic.x,3.-ic.y)+uv)/vec2(8.,4.); vR=ic.z; gl_Position=projectionMatrix*viewMatrix*p; }","uniform sampler2D uPl; varying vec2 vU; varying float vR; varying vec3 vW,vN; void main(){ if(vR>.5&&!gl_FrontFacing) discard; vec2 u=vU; vec4 c=texture2D(uPl,u); if(c.a<.5) discard; vec3 n=normalize(vN); vec3 o=lit(c.rgb,gl_FrontFacing?n:-n); o+=c.rgb*(beam(vW)*uNight+(vR<.5?.62*uNight:0.)); gl_FragColor=vec4(fogit(o,vW),1.); }",{uniforms:{uPl:{value:Dp()}},side:xe}),lt=new Ye(1,1),Rt=new Ji(new Float32Array(260*3),3);lt.setAttribute("ic",Rt);let xt=f(lt,J,260),Mt=new ce;Mt.box(0,3.6,0,.26,7.2,.26,"#8b9197");let yt=f(Mt.geo(),m,8),et=f(new ce().box(-.5,0,0,1,.14,.14,"#8b9197").geo(),m,8),gt=[];for(let ct=0;ct<6;ct++){let mt=document.createElement("canvas");mt.width=512,mt.height=288;let P=new xn(mt);P.anisotropy=4;let E=new te(new Zn(4.6,2.6,.08),[0,1,2,3,4,5].map(G=>G===4?De("varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }","uniform sampler2D uT; varying vec2 vU; varying vec3 vW; void main(){ vec3 c=texture2D(uT,vU).rgb; gl_FragColor=vec4(fogit(c*(uTint*(.55+.5*uAmb)+uSun*uDif*.35)+c*uNight*(.3+beam(vW)),vW),1.); }",{uniforms:{uT:{value:P}}}):m));E.geometry.setAttribute("color",new Qt(new Array(72).fill(.6),3)),E.visible=!1,E.layers.set(1),t.add(E),gt.push({me:E,cv:mt,tx:P,g:null})}let _t=(ct,mt)=>{ct.g=mt;let P=ct.cv.getContext("2d"),E=(at,dt,Pt,Vt,H,ht=46)=>{P.textAlign=H;do P.font=ht+"px DoHyeonS, sans-serif";while(P.measureText(at).width>Vt&&(ht-=2)>18);P.fillText(at,dt,Pt)},G=(at,dt,Pt)=>{P.save(),P.translate(at,dt),P.rotate(Pt),P.beginPath(),P.moveTo(0,-30),P.lineTo(24,6),P.lineTo(-24,6),P.fill(),P.restore()};P.fillStyle="#1b4f9c",P.fillRect(0,0,512,288),P.strokeStyle=P.fillStyle="#fff",P.lineWidth=5,P.strokeRect(9,9,494,270),P.lineWidth=20,P.textBaseline="middle";let pt=256,st=190;P.beginPath(),P.moveTo(pt,272),P.lineTo(pt,mt.M?112:st),mt.L&&(P.moveTo(pt,st),P.lineTo(pt-48,st)),mt.R&&(P.moveTo(pt,st),P.lineTo(pt+48,st)),P.stroke(),mt.M&&(G(pt,108,0),E(mt.M,pt,46,440,"center",52)),mt.L&&(G(pt-46,st,-Math.PI/2),E(mt.L,24,st-46,200,"left")),mt.R&&(G(pt+46,st,Math.PI/2),E(mt.R,488,st-46,200,"right")),ct.tx.needsUpdate=!0;let Q=Math.atan2(-mt.dx,-mt.dz),vt=Math.min(mt.in,mt.w*.62);ct.me.position.set(mt.x+mt.dz*vt-mt.dx*.12,6.4,mt.z-mt.dx*vt-mt.dz*.12),ct.me.rotation.y=Q},At=46,wt=i("walk"),kt=Array.from({length:At},(ct,mt)=>({i:mt,on:!1})),Ft=["#e9e6df","#23262d","#3f5f8f","#a33b3b","#6f7f5f","#d8b56a","#8892a6","#f3f3f3","#4a3f5e","#c97b9b"],Lt=O1(),Bt=new Ji(new Float32Array(At*2),2);Lt.setAttribute("ph",Bt);let Xt=f(Lt,De(`attribute vec3 color; attribute float limb; attribute vec2 ph; varying vec3 vC,vN,vW; void main(){ vC=color; if(color.r>.98) vC*=instanceColor; vec3 q=position; float a=0.; float s=sin(ph.x)*ph.y; if(limb>.5&&limb<1.5) a=s; if(limb>1.5&&limb<2.5) a=-s; if(limb>2.5&&limb<3.5) a=-s*.8; if(limb>3.5) a=s*.8; float h=limb>2.5?1.4:.92; if(limb>.5){ float y=q.y-h,z=q.z; q.y=h+y*cos(a)-z*sin(a); q.z=y*sin(a)+z*cos(a); } q.y+=abs(cos(ph.x))*.03*ph.y;
    vec4 p=instanceMatrix*vec4(q,1.); vW=p.xyz; vN=mat3(instanceMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*p; }`,"varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(fogit(lit(vC,normalize(vN))+vC*beam(vW)*uNight,vW),1.); }"),At);for(let ct=0;ct<At;ct++)Xt.setColorAt(ct,u.set(Ft[ct*7%10]));Xt.count=At;let V=(ct,mt,P,E)=>{let G=ct.e;ct.s+=ct.v*ct.d*mt,(ct.s<6||ct.s>G.len-6)&&(ct.d*=-1,ct.s=Math.max(6,Math.min(G.len-6,ct.s))),s.at(G,ct.s,h);let pt=ct.sd*(G.w/2+1.5*s.bayAt(G,ct.s)+ct.w);ct.x=h.x-h.dz*pt,ct.z=h.z+h.dx*pt,ct.th=Math.atan2(-h.dx*ct.d,-h.dz*ct.d)};e.updatePeople=(ct,mt,P)=>{let E=e._wk||(e._wk=[]);e._wt>0||(e._wt=1.2,E.length=0,wt.each(mt,P,230,G=>E.push(G.e))),e._wt-=ct;for(let G of kt){if(G.on&&(Math.abs(G.x-mt)>170||Math.abs(G.z-P)>170)&&(G.on=!1),!G.on&&E.length){let Q=E[Math.random()*E.length|0];Object.assign(G,{e:Q,s:6+Math.random()*(Q.len-12),d:Math.random()<.5?1:-1,sd:Math.random()<.5?1:-1,w:1.35+Math.random()*1.1,v:1+Math.random()*.5,on:!0,f:Math.random()*6,sc:.92+Math.random()*.14}),V(G,0);let vt=Math.hypot(G.x-mt,G.z-P);(vt>165||vt<25&&e._pi||!n(G.x,G.z))&&(G.on=!1)}if(!G.on){r.makeScale(0,0,0),Xt.setMatrixAt(G.i,r);continue}let pt=Math.hypot(G.x-mt,G.z-P),st=pt<3.2;st||(V(G,ct),G.f+=ct*G.v*4.6,(G.ck=(G.ck||0)+ct)>.5&&(G.ck=0,n(G.x,G.z)||(G.s-=G.v*G.d*.7,G.d*=-1,(G.tn=(G.tn||0)+1)>3&&(G.on=pt<60,G.tn=0)))),Bt.setXY(G.i,G.f,st?0:.55),r.compose(l.set(G.x,.14,G.z),a.setFromAxisAngle(c,G.th),o.set(G.sc,G.sc,G.sc)),Xt.setMatrixAt(G.i,r)}o.set(1,1,1),e._pi=!0,Xt.instanceMatrix.needsUpdate=!0,Bt.needsUpdate=!0};let Ee=1e9,se=1e9,me=[],Et=(ct,mt,P,E,G,pt)=>{let st=0;return ct.each(mt,P,E,(Q,vt)=>{st<G&&pt(Q,st++,vt)}),st};e.updateStreet=(ct,mt)=>{if(Math.hypot(ct-Ee,mt-se)<9&&!e.fresh)return;e.fresh=!1,Ee=ct,se=mt,me.length=0,g.each(ct,mt,260,(Q,vt)=>{Q.d=vt,me.push(Q)}),me.sort((Q,vt)=>Q.d-vt.d);let P=0,E=0;for(let Q of me){let vt=Q.k<.55?0:Q.k<.8?1:Q.k<.95?2:3,at=_[vt];r.compose(l.set(Q.x,Q.y,Q.z),a.setFromAxisAngle(c,Math.atan2(-Q.hx,-Q.hz)),o.set(...at)),E+P<160&&I.setMatrixAt(E+P,r),P<26&&Q.d<2500?(w.setMatrixAt(P,r),w.setColorAt(P,u.set(Q.c)),b.setMatrixAt(P,r),x.setMatrixAt(P++,r)):E<420&&(M.setMatrixAt(E,r),M.setColorAt(E++,u.set(Q.c)))}o.set(1,1,1),w.count=b.count=x.count=P,M.count=E,I.count=Math.min(160,E+P),v(w,b,x,M,I);let G=0,pt=0;L.each(ct,mt,190,Q=>{(Q.t?pt<80:G<150)&&(Q.t?D:N).setMatrixAt(Q.t?pt++:G++,p(Q.x,Q.y,Q.z,-Q.a))}),N.count=G,D.count=pt,v(N,D),U.count=Et(z,ct,mt,260,24,(Q,vt)=>U.setMatrixAt(vt,p(Q.x,.12,Q.z,Math.atan2(-Math.cos(Q.a),-Math.sin(Q.a))))),W.count=Et(F,ct,mt,170,200,(Q,vt)=>W.setMatrixAt(vt,p(Q.x,0,Q.z,Q.ya))),j.count=Et(Z,ct,mt,150,160,(Q,vt)=>j.setMatrixAt(vt,p(Q.x,0,Q.z,0))),rt.count=Et($,ct,mt,170,60,(Q,vt)=>rt.setMatrixAt(vt,p(Q.x,0,Q.z,0))),xt.count=Et(Y,ct,mt,150,260,(Q,vt)=>{r.compose(l.set(Q.x,Q.y,Q.z),a.setFromAxisAngle(c,Math.atan2(-Q.dx,-Q.dz)),o.set(Q.s,Q.h||Q.s,1)),xt.setMatrixAt(vt,r),Rt.setXYZ(vt,Q.i%8,Q.i>>3,Q.one?1:0)}),o.set(1,1,1),Rt.needsUpdate=!0,v(U,W,j,rt,xt);let st=[];B.each(ct,mt,260,(Q,vt)=>{Q.d=vt,st.push(Q)}),st.sort((Q,vt)=>Q.d-vt.d),st.length=Math.min(6,st.length);for(let Q of gt)st.includes(Q.g)||(Q.g=null,Q.me.visible=!1);for(let Q of st)if(!gt.some(vt=>vt.g===Q)){let vt=gt.find(at=>!at.g);_t(vt,Q),vt.me.visible=!0}st.forEach((Q,vt)=>{let at=Math.atan2(-Q.dx,-Q.dz);yt.setMatrixAt(vt,p(Q.x,0,Q.z,at)),r.compose(l.set(Q.x,6.9,Q.z),a.setFromAxisAngle(c,at),o.set(Math.min(Q.in,Q.w*.62)+1.6,1,1)),o.set(1,1,1),et.setMatrixAt(vt,r)}),yt.count=et.count=st.length,v(yt,et)};let Wt=[];e.solid=(ct,mt)=>(Wt.length=0,g.each(ct,mt,8,P=>Wt.push(P)),F.each(ct,mt,5,P=>Wt.push(P)),Wt),e.refont=()=>{let ct=(mt,P)=>{let E=mt.value;mt.value=P(),E?.dispose()};ct(ue.uSg,Iu),ct(ue.uNm,Lu),ct(J.uniforms.uPl,Dp);for(let mt of gt)mt.g&&_t(mt,mt.g)}}var NS=Up.join("")+Pu.join("")+"\uBC84\uC2A4\uC815\uB958\uC7A5\uB3D90123456789";function Bp(s,t){let e=s.getContext("2d"),n=768,i=288;e.clearRect(0,0,n,i);let r=e.createLinearGradient(0,0,0,i);r.addColorStop(0,"#0b1130"),r.addColorStop(1,"#141c48"),e.fillStyle=r,e.fillRect(0,0,n,i);let a=(h,d,f,p,v,m,g,y,T)=>{let S=Math.PI*.78,w=Math.PI*2.22,b=M=>S+(w-S)*M/p;e.lineCap="butt",e.lineWidth=5,e.strokeStyle="#2f3c78",e.beginPath(),e.arc(h,d,f,S,w),e.stroke(),T&&(e.strokeStyle="#e03a26",e.beginPath(),e.arc(h,d,f,b(T),w),e.stroke()),t.on&&(e.strokeStyle="#ff7a1a",e.beginPath(),e.arc(h,d,f,S,b(Math.min(g,p))),e.stroke()),e.fillStyle="#dfe6ff",e.strokeStyle="#dfe6ff",e.textAlign="center",e.textBaseline="middle",e.font="500 21px PlexKR";for(let M=0;M<=p+1e-6;M+=v){let I=Math.abs(M/m-Math.round(M/m))<1e-6,_=b(M),A=I?15:8;e.lineWidth=I?3:1.5,e.beginPath(),e.moveTo(h+Math.cos(_)*(f-5),d+Math.sin(_)*(f-5)),e.lineTo(h+Math.cos(_)*(f-5-A),d+Math.sin(_)*(f-5-A)),e.stroke(),I&&e.fillText(Math.round(M),h+Math.cos(_)*(f-37),d+Math.sin(_)*(f-37))}e.fillStyle="#8f9cd4",e.font="500 16px PlexKR",e.fillText(y,h,d+48);let x=b(Math.min(Math.max(g,0),p));e.strokeStyle="#ff7a1a",e.lineWidth=6,e.lineCap="round",e.beginPath(),e.moveTo(h-Math.cos(x)*14,d-Math.sin(x)*14),e.lineTo(h+Math.cos(x)*(f-24),d+Math.sin(x)*(f-24)),e.stroke(),e.fillStyle="#28356f",e.beginPath(),e.arc(h,d,13,0,7),e.fill()};a(138,156,122,8,.5,1,t.rpm/1e3,"x1000 rpm",6.3),a(630,156,122,200,10,40,t.kmh,"km/h"),e.textAlign="center",e.textBaseline="alphabetic",e.font="64px DSEG",e.fillStyle="#1b2554",e.fillText("888",384,134),e.textAlign="right",e.fillStyle=t.on?"#ffc46b":"#46528c",e.fillText(String(Math.round(t.kmh)),384+e.measureText("888").width/2,134),e.textAlign="center","PRND".split("").forEach((h,d)=>{let f=318+d*44,p=h===t.gear;p&&(e.fillStyle="#ff7a1a",e.fillRect(f-18,148,36,38)),e.font="30px DoHyeonS",e.fillStyle=p?"#160a02":"#7f8cc6",e.fillText(h==="D"&&p?"D"+(t.g+1):h,f,177)});let o=(h,d,f)=>{e.fillStyle=f?"#3dff9a":"#222d60",e.beginPath(),e.moveTo(h+d*24,42),e.lineTo(h,24),e.lineTo(h,60),e.fill()};o(296,-1,t.L),o(472,1,t.R),e.font="500 17px PlexKR";let l=(h,d,f,p)=>{e.fillStyle=f?p:"#2b3770",e.fillText(d,h,48)};l(352,t.high?"\uC0C1\uD5A5\uB4F1":"\uC804\uC870\uB4F1",t.lights,t.high?"#4f8dff":"#7fd0ff"),l(422,"\uC0AC\uC774\uB4DC",t.hand,"#ff5a45"),e.fillStyle="#8f9cd4",e.font="500 17px PlexKR",t.cruise&&(e.fillStyle="#ffb45c");let c=Math.floor((t.tt||0)/60),u=t.tt>1?t.odo/t.tt*3.6:0;e.fillText((t.cruise?`\uD06C\uB8E8\uC988 ${t.cruise} km/h`:t.disp===1?`\uC8FC\uD589 ${c}\uBD84 ${Math.floor((t.tt||0)%60)}\uCD08`:t.disp===2?`\uD3C9\uADE0 ${u.toFixed(0)} km/h`:(t.odo/1e3).toFixed(1)+" km")+(t.dmg?"   \uCC28 \uC0C1\uD0DC "+Math.ceil(t.cond)+"%":""),384,214)}var wc=class{constructor(t,e,n){this.c=e,this.r=t,this.land=n,this.k=.35,this.R=1250,this.x=this.z=1e9;let i=this.m=document.createElement("canvas");i.width=i.height=this.R*2*this.k}paint(t,e){this.x=t,this.z=e;let n=this.m.getContext("2d"),i=this.k,r=this.R,a=this.r.p;n.setTransform(1,0,0,1,0,0),n.fillStyle="#0a0f2a",n.fillRect(0,0,this.m.width,this.m.height),n.setTransform(i,0,0,i,(r-t)*i,(r-e)*i),n.fillStyle="#17204d",n.fill(this.land,"evenodd"),n.lineCap=n.lineJoin="round";let o=[new Path2D,new Path2D,new Path2D,new Path2D];for(let l of this.r.around(t,e,r)){let c=o[l.low?3:l.cls>=3?0:l.cls?1:2];for(let u=0;u<l.n;u++){let h=(l.o+u)*3;c[u?"lineTo":"moveTo"](a[h],a[h+2])}}for(let l of[3,0,1,2])n.strokeStyle=["#46528f","#c3cdf5","#ffb45c","#8a6a3c"][l],n.lineWidth=[1.6,4,4.4,4][l]/i,n.stroke(o[l])}draw(t,e,n,i){Math.hypot(t-this.x,e-this.z)>380&&this.paint(t,e);let r=this.c.getContext("2d"),a=340,o=Math.max(1.1,2.3-Math.abs(i)*.045);r.setTransform(1,0,0,1,0,0),r.fillStyle="#0a0f2a",r.fillRect(0,0,a,a),r.translate(a/2,a*.62),r.rotate(-n),r.scale(o,o),r.drawImage(this.m,-(t-this.x+this.R)*this.k,-(e-this.z+this.R)*this.k),r.setTransform(1,0,0,1,a/2,a*.62),r.fillStyle="#ff7a1a",r.strokeStyle="#0a0f2a",r.lineWidth=3,r.beginPath(),r.moveTo(0,-17),r.lineTo(12,13),r.lineTo(0,6),r.lineTo(-12,13),r.closePath(),r.stroke(),r.fill()}},Ec=class{init(){if(this.a){this.a.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.a=new t;this.m=e.createGain(),this.m.gain.value=.5,this.m.connect(e.destination);let n=this.f=e.createBiquadFilter();n.type="lowpass",n.frequency.value=300,this.eg=e.createGain(),this.eg.gain.value=0,n.connect(this.eg).connect(this.m),this.o=[["sawtooth",1,.3],["square",.5,.28],["sine",2,.18]].map(([l,c,u])=>{let h=e.createOscillator(),d=e.createGain();return h.type=l,d.gain.value=u,h.connect(d).connect(n),h.start(),[h,c]});let i=e.createBuffer(1,e.sampleRate,e.sampleRate),r=i.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=Math.random()*2-1;let a=e.createBufferSource();a.buffer=i,a.loop=!0;let o=this.nf=e.createBiquadFilter();o.type="bandpass",o.frequency.value=500,this.ng=e.createGain(),this.ng.gain.value=0,a.connect(o).connect(this.ng).connect(this.m),a.start(),this.hg=e.createGain(),this.hg.gain.value=0,this.hg.connect(this.m);for(let l of[415,523]){let c=e.createOscillator();c.type="square",c.frequency.value=l,c.connect(this.hg),c.start()}}up(t,e,n){if(!this.a)return;let i=this.a.currentTime,r=t.rpm;this.m.gain.setTargetAtTime(e?0:.5,i,.05);for(let[c,u]of this.o)c.frequency.setTargetAtTime(Math.max(12,r/30*u),i,.03);this.f.frequency.setTargetAtTime(150+r*.11+(t.te||0)*620,i,.05);let a=t.sh<1?.55:1;this.eg.gain.setTargetAtTime(r>200?(.055+(t.te||0)*.15+r*4e-6)*a:0,i,.05);let o=Math.min(1,Math.abs(t.vy||0)*3),l=Math.abs(t.v);this.ng.gain.setTargetAtTime(Math.min(.16,l*.0045)+o*Math.min(.2,l*.05)+Math.min(.25,(t.slip||0)*.6),i,.08),this.nf.frequency.setTargetAtTime(t.slip>.1?1300:350+l*14,i,.08),this.hg.gain.setTargetAtTime(n?.11:0,i,.01)}blink(t){this.tick(t?1250:900,.5,.045),this.tick(t?2600:1900,.22,.02)}tick(t,e=.1,n=.03){if(!this.a)return;let i=this.a.createOscillator(),r=this.a.createGain(),a=this.a.currentTime;i.frequency.value=t,r.gain.setValueAtTime(e,a),r.gain.exponentialRampToValueAtTime(.001,a+n),i.connect(r).connect(this.m),i.start(a),i.stop(a+n)}};var ls=[-75,0,75],cs=[-32,0,32],Ve=3.6,Je=1.625,Bs=6,Kn=.35,hs=7.975,zs=-58,os=50,Si=12.6,ci=[-62,-22],cn=-38,wi={x0:cn-1.75,x1:cn+1.75,gx:cn+6.75,g0:-11.4,g1:-8.4,top:-16.2,line:cn+5.75},yn={x0:104,x1:166,z0:-14,z1:23},hi=(s,t,e)=>s+(t-s)*e,zp=s=>new Jt(s),ee=(()=>{let t=[[1.7,0,.115],[7,.115,.115],[1.7,.115,0],[4,0,0],[1.2,0,-.08],[11.3,-.08,-.08],[1.2,-.08,0]],e=[[-46,0]],n=-46,i=0,r=[];for(let[a,o,l]of t){r.push(n);for(let c=1;c<=8;c++){let u=(c-1)/8,h=c/8;i+=a/8*hi(o,l,(u+h)/2),e.push([n+a*h,Math.abs(i)<.004?0:i])}n+=a}return{x0:-46,x1:n,P:e,crest:r[2],top:r[3],down:r[4],z0:32-Ve,z1:32+Ve}})();function B1(s){let t=ee.P;if(s<=ee.x0||s>=ee.x1)return 0;for(let e=1;e<t.length;e++)if(s<=t[e][0]){let[n,i]=t[e-1],[r,a]=t[e];return i+(a-i)*(s-n)/(r-n)}return 0}var Bu=(s,t)=>t>ee.z0-.5&&t<ee.z1+.5?B1(s):0;function Ic(s){let t=[],e=s.length;for(let n=0;n<e;n++){let[i,r,a]=s[n],[o,l]=s[(n+e-1)%e],[c,u]=s[(n+1)%e];if(!a){t.push([i,r]);continue}let h=Math.hypot(o-i,l-r),d=Math.hypot(c-i,u-r),f=(o-i)/h,p=(l-r)/h,v=(c-i)/d,m=(u-r)/d,g=i+(f+v)*a,y=r+(p+m)*a,T=Math.max(4,Math.round(a*1.6)),S=Math.atan2(-m,-v),w=Math.atan2(-p,-f),b=Math.atan2(Math.sin(w-S),Math.cos(w-S));for(let x=0;x<=T;x++){let M=S+b*x/T;t.push([g+Math.cos(M)*a,y+Math.sin(M)*a])}}return t}var zu=(s,t,e,n,i)=>Ic([[s,t,i],[e,t,i],[e,n,i],[s,n,i]]);function ks(s,t,e){let n=1e9,i=!1;for(let r=0,a=s.length-1;r<s.length;a=r++){let[o,l]=s[r],[c,u]=s[a],h=c-o,d=u-l,f=t-o,p=e-l,v=Math.max(0,Math.min(1,(f*h+p*d)/(h*h+d*d||1))),m=f-h*v,g=p-d*v;n=Math.min(n,m*m+g*g),l>e!=u>e&&t<(c-o)*(e-l)/(u-l)+o&&(i=!i)}return(i?-1:1)*Math.sqrt(n)}var us=[];for(let s=0;s<2;s++)for(let t=0;t<2;t++){let e=ls[s]+Ve,n=ls[s+1]-Ve,i=cs[t]+Ve,r=cs[t+1]-Ve,a=zu(e,i,n,r,Bs),o=wi,l=.55,c=s||t?a:Ic([[e,i,Bs],[n,i,Bs],[n,r,Bs],[o.x1+1.2,r,.6],[o.x1+1.2,o.g1+l,.3],[o.gx+l,o.g1+l,.3],[o.gx+l,o.g0-l,.3],[o.x1+l,o.g0-l,.3],[o.x1+l,o.top-l,.3],[o.x0-l,o.top-l,.3],[o.x0-l,r-2,.5],[o.x0-1.2,r,.6],[e,r,Bs]]);us.push({full:a,poly:c})}var zi=zu(ls[0]-Ve,cs[0]-Ve,ls[2]+Ve,cs[2]+Ve,Bs+2*Ve),Ba=zu(yn.x0,yn.z0,yn.x1,yn.z1,1),ku=(()=>{let s=wi,t=-Ve+Kn;return Ic([[s.x0,s.top,0],[s.x1,s.top,0],[s.x1,s.g0,1],[s.gx,s.g0,0],[s.gx,s.g1,0],[s.x1,s.g1,1],[s.x1,t,0],[s.x1,0,0],[s.x0,0,0],[s.x0,t,0]])})(),Hu=(()=>{let s=[];for(let n of cs)for(let i=0;i<2;i++){let r=n===0;s.push([ls[i]+(i&&r?Si:9.8),n,ls[i+1]-(!i&&r?Si:9.8),n])}for(let n of ls)for(let i=0;i<2;i++){let r=n===0;s.push([n,cs[i]+(i&&r?Si:9.8),n,cs[i+1]-(!i&&r?Si:9.8)])}let e=Bs+Ve;for(let[n,i]of[[0,0],[2,0],[0,2],[2,2]]){let r=n?-1:1,a=i?-1:1,o=ls[n]+r*e,l=cs[i]+a*e,c=null;for(let u=0;u<=8;u++){let h=Math.PI/2*u/8,d=[o-r*Math.cos(h)*e,l-a*Math.sin(h)*e];c&&s.push([...c,...d]),c=d}}return s})(),Gn=(()=>{let s=Je,t=[[-62,32+s],[s,32+s],[s,-s],[-75+s,-s],[-75+s,-32+s],[-s,-32+s],[-s,32+s],[66,32+s]],e=[[...t[0],0]],n=[];for(let o=1;o<t.length-1;o++){let[l,c]=t[o],[u,h]=t[o-1],[d,f]=t[o+1],p=Math.hypot(u-l,h-c),v=Math.hypot(d-l,f-c),m=(u-l)/p,g=(h-c)/p,y=(d-l)/v,T=(f-c)/v,S=l+(m+y)*hs,w=c+(g+T)*hs,b=Math.atan2(-T,-y),x=Math.atan2(Math.sin(Math.atan2(-g,-m)-b),Math.cos(Math.atan2(-g,-m)-b));for(let M=0;M<=26;M++){let I=b+x*M/26;e.push([S+Math.cos(I)*hs,w+Math.sin(I)*hs,M?o-.5:o])}}e.push([...t.at(-1),t.length-1]);let i=[],r=0,a=0;for(let o=1;o<e.length;o++){let[l,c]=e[o-1],[u,h,d]=e[o],f=Math.hypot(u-l,h-c);for(;a<=r+f;){let p=(a-r)/f;i.push([hi(l,u,p),hi(c,h,p),d%1?d:d-1]),a+=.5}r+=f}return{P:i,len:r,leg:o=>i.findIndex(l=>l[2]===o),turn:o=>i.findIndex(l=>l[2]===o-.5)}})(),Tc={cy:45,on:12,ye:3};function Rc(s,t){let e=(s%Tc.cy+Tc.cy)%Tc.cy,n=Math.floor(e/15),i=e%15;return n!==t?0:i<Tc.on?2:1}var Fu=class{constructor(){this.obs=[]}curb(t,e){if(t>yn.x0-12)return-ks(Ba,t,e);let n=-ks(zi,t,e);for(let i of us)n=Math.min(n,ks(i.poly,t,e));return n}surface(t,e){if(t<-110||t>200||e<-75||e>75)return{ok:!1,rail:null,h:0};if(t>ee.x0&&t<ee.x1&&(Math.abs(e-ee.z0+.1)<.22||Math.abs(e-ee.z1-.1)<.22))return{ok:!1,rail:null,h:0};let n=this.curb(t,e);if(n>.1)return{ok:!0,h:Bu(t,e),road:{e:{hi:0}}};let i=Math.min(1,(.1-n)/.1);return{ok:!0,h:i*.1,road:null,raised:i<1,pave:!1}}nearest(){return null}each(){}},Ac=["#0a0f2a","#46528f","#17204d"],Cc=class{constructor(t){this.c=t;let e=this.m=document.createElement("canvas"),n=this.k=4;this.o=[-100,-50],e.width=275*n,e.height=100*n;let i=e.getContext("2d");i.fillStyle=Ac[0],i.fillRect(0,0,e.width,e.height);let r=a=>{i.beginPath(),a.forEach(([o,l],c)=>i[c?"lineTo":"moveTo"]((o+100)*n,(l+50)*n)),i.closePath()};i.fillStyle=Ac[1],r(zi),i.fill(),r(Ba),i.fill(),i.fillStyle=Ac[2];for(let a of us)r(a.poly),i.fill();i.strokeStyle="#ffb45c",i.lineWidth=5,i.lineJoin="round",i.setLineDash([9,7]),i.beginPath(),Gn.P.forEach(([a,o],l)=>i[l?"lineTo":"moveTo"]((a+100)*n,(o+50)*n)),i.stroke()}draw(t,e,n){let i=this.c.getContext("2d"),r=340;i.setTransform(1,0,0,1,0,0),i.fillStyle=Ac[0],i.fillRect(0,0,r,r),i.translate(r/2,r*.62),i.rotate(-n),i.scale(1.35,1.35),i.drawImage(this.m,-(t-this.o[0])*this.k,-(e-this.o[1])*this.k),i.setTransform(1,0,0,1,r/2,r*.62),i.fillStyle="#ff7a1a",i.strokeStyle="#0a0f2a",i.lineWidth=3,i.beginPath(),i.moveTo(0,-17),i.lineTo(12,13),i.lineTo(0,6),i.lineTo(-12,13),i.closePath(),i.stroke(),i.fill()}},Nu="attribute vec3 color; varying vec3 vC,vW; void main(){ vC=color; vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",Du=`varying vec3 vC,vW; void main(){ float d=distance(vW,cameraPosition), g=fract(sin(dot(floor(vW.xz*3.),vec2(12.98,78.23)))*43758.5), g2=fract(sin(dot(floor(vW.xz*.6),vec2(12.98,78.23)))*43758.5);
 vec3 c=vC*(1.-.08*g*(1.-smoothstep(12.,50.,d))-.05*g2*(1.-smoothstep(60.,160.,d))); vec3 o=lit(c,vec3(0.,1.,0.))+c*uNight*vec3(.42,.36,.26)+c*vec3(1.35,1.25,1.05)*beam(vW)*(.12+uNight*.75); gl_FragColor=vec4(fogit(o,vW),1.); }`,Uu="#f2b632",Bi="#eef0ee",Oa="#4a4c50",za=class{constructor(){this.p=[],this.c=[]}tri(t,e,n,i){for(let[r,a]of[t,e,n])this.p.push(r,Bu(r,a),a),this.c.push(i.r,i.g,i.b)}quad(t,e,n,i,r){this.tri(t,e,n,r),this.tri(t,n,i,r)}rect(t,e,n,i,r){r=zp(r);let a=n>ee.x0&&t<ee.x1&&i>ee.z0&&e<ee.z1,o=a?Math.max(1,Math.ceil((n-t)/.4)):1;for(let l=0;l<o;l++){let c=hi(t,n,l/o),u=hi(t,n,(l+1)/o);this.quad([c,e],[u,e],[u,i],[c,i],r)}return this}line(t,e,n,i,r=!1){i=zp(i);let a=t.length,o=t.map((l,c)=>{let u=t[r?(c+a-1)%a:Math.max(0,c-1)],h=t[r?(c+1)%a:Math.min(a-1,c+1)],d=h[0]-u[0],f=h[1]-u[1],p=Math.hypot(d,f)||1;return[-f/p,d/p]});for(let l=0;l<(r?a:a-1);l++){let c=(l+1)%a,u=t[l],h=t[c],d=Math.hypot(h[0]-u[0],h[1]-u[1]),f=Math.max(1,u[1]>ee.z0&&u[1]<ee.z1+1?Math.ceil(d/.4):1);for(let p=0;p<f;p++){let v=(m,g)=>[hi(u[0]+o[l][0]*g,h[0]+o[c][0]*g,m),hi(u[1]+o[l][1]*g,h[1]+o[c][1]*g,m)];this.quad(v(p/f,e),v((p+1)/f,e),v((p+1)/f,n),v(p/f,n),i)}}return this}mesh(t,e){let n=new he;n.setAttribute("position",new Qt(this.p,3)),n.setAttribute("color",new Qt(this.c,3));let i=new te(n,t);return i.renderOrder=e,i.frustumCulled=!1,i}},Ou=class{constructor(){this.c=document.createElement("canvas"),this.c.width=this.c.height=1024,this.g=this.c.getContext("2d"),this.x=this.y=this.h=0,this.p={g:[],v:[]}}cell(t,e,n){this.x+t>1024&&(this.x=0,this.y+=this.h+2,this.h=0);let i=this.g;i.save(),i.translate(this.x,this.y),i.beginPath(),i.rect(0,0,t,e),i.clip(),i.textAlign="center",i.textBaseline="middle",n(i,t,e),i.restore();let r=[this.x/1024,1-(this.y+e)/1024,(this.x+t)/1024,1-this.y/1024];return this.x+=t+2,this.h=Math.max(this.h,e),r}put(t,e,n){let i=new k;for(let[r,a]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])i.set(r-.5,a-.5,0).applyMatrix4(n),this.p[t].push(i.x,i.y,i.z,hi(e[0],e[2],r),hi(e[1],e[3],a))}floor(t,e,n,i,r,a){this.put("g",t,new Gt().makeTranslation(e,Bu(e,n)+.012,n).multiply(new Gt().makeRotationY(-a)).multiply(new Gt().makeRotationX(-Math.PI/2)).scale(new k(i,r,1)))}sign(t,e,n,i,r,a,o){this.put("v",t,new Gt().makeTranslation(e,n,i).multiply(new Gt().makeRotationY(-o)).scale(new k(r,a,1)))}build(t){let e=new xn(this.c);e.anisotropy=4;for(let n of["g","v"]){let i=new ea(new Float32Array(this.p[n]),5),r=new he;r.setAttribute("position",new fr(i,3,0)),r.setAttribute("uv",new fr(i,2,3));let a=new te(r,De("varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",`uniform sampler2D uT; varying vec2 vU; varying vec3 vW; void main(){ vec4 t=texture2D(uT,vU); if(t.a<.02||!gl_FrontFacing) discard; vec3 c=t.rgb/max(t.a,.001); vec3 o=lit(c,vec3(0.,1.,0.))*${n==="v"?".95":"1."}+c*uNight*.35+c*beam(vW)*uNight*.6; gl_FragColor=vec4(fogit(o,vW),t.a); }`,{uniforms:{uT:{value:e}},transparent:!0,depthWrite:!1,side:xe,...n==="g"?{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}:{}}));a.frustumCulled=!1,a.renderOrder=n==="g"?-6:3,t.add(a)}}},kp=(s,t,e)=>{let n=new gr(s,{depth:t,bevelEnabled:!1,curveSegments:1});return n.rotateX(Math.PI/2),n.translate(0,t,0),n},Hp=s=>new vi(s.map(([t,e])=>new Ct(t,e))),Pc=class{constructor(t){let e=this.scene=new Ii;e.matrixWorldAutoUpdate=!0,this.roads=new Fu;let n=7,i=this.rnd=()=>(n=n*16807%2147483647)/2147483647;t.traverse(v=>{!this.sky&&v.isMesh&&v.renderOrder===6&&v.geometry.type==="SphereGeometry"&&(this.sky=new te(v.geometry,v.material),this.sky.renderOrder=6,this.sky.frustumCulled=!1,e.add(this.sky))});let r=De(Nu,Du,{side:xe,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:16}),a=De(Nu,Du,{side:xe,depthWrite:!1}),o=new za;o.rect(-100,-60,ee.x0,60,Oa).rect(ee.x0,-60,ee.x1,ee.z0,Oa).rect(ee.x0,ee.z0,ee.x1,ee.z1,Oa).rect(ee.x0,ee.z1,ee.x1,60,Oa).rect(ee.x1,-60,180,60,Oa),e.add(o.mesh(r,-8));let l=new ce,c=new Gt,u=Hp([[-900,-900],[900,-900],[900,900],[-900,900]]);u.holes.push(new ji(zi.map(([v,m])=>new Ct(v,m))),new ji(Ba.map(([v,m])=>new Ct(v,m)))),l.add(kp(u,.1),c,"#7f9f63");for(let v of us)l.add(kp(Hp(v.poly),.1),c,"#7ba561");let h=new te(l.geo(),De(Nu,Du,{side:xe}));h.frustumCulled=!1,h.renderOrder=-7,e.add(h);let d=new ce,f=(v,m)=>{for(let g=0;g<v.length;g++){let[y,T]=v[g],[S,w]=v[(g+1)%v.length],b=Math.hypot(S-y,w-T);if(b<.01)continue;let x=-(w-T)/b*m,M=(S-y)/b*m;d.box((y+S)/2+x*.075,.06,(T+w)/2+M*.075,b+.04,.13,.15,"#c9c7c0",-Math.atan2(w-T,S-y))}},p=v=>{let m=0;return v.forEach(([g,y],T)=>{let[S,w]=v[(T+1)%v.length];m+=g*w-S*y}),m>0?1:-1};for(let v of us)f(v.poly,p(v.poly));f(zi,-p(zi)),f(Ba,-p(Ba)),this.lines(e,a),this.props(e,d,i),this.signals(e),this.lotG=new Qe,e.add(this.lotG),this.pm=a,this.carG=Us("#ffffff"),this.cars=[],this.tcar={x:20,z:-32+Je,th:Math.PI/2,s:0,v:0},this.tpath=this.loop(),e.updateMatrixWorld(!0)}lines(t,e){let n=new za,i=Kn-.06,r=Kn+.06,a=wi,o=(f,p)=>{let v=(()=>{let m=0;return f.forEach(([g,y],T)=>{let[S,w]=f[(T+1)%f.length];m+=g*w-S*y}),m>0?-1:1})();return[v*p-.06,v*p+.06]};us.forEach((f,p)=>{let[v,m]=o(f.full,Kn);if(p)n.line(f.full,v,m,Bi,!0);else{let g=f.full,y=g.findIndex(([x,M],I)=>M>-5&&g[(I+1)%g.length][1]>-5&&Math.abs(x-g[(I+1)%g.length][0])>20),T=g[y],S=g[(y+1)%g.length],w=[...g.slice(y+1),...g.slice(0,y+1)],b=Math.sign(S[0]-T[0]);n.line([[cn+b*2.75,T[1]],...w,[cn-b*2.75,T[1]]],v,m,Bi)}});{let[f,p]=o(zi,-Kn);n.line(zi,f,p,Bi,!0)}for(let[f,p,v,m]of Hu)n.line([[f,p],[v,m]],-.065,.065,Uu);let l=ku.slice(0,-4),c=l.length;n.line([[a.x0,-Ve+Kn],...l.slice(0),[a.x1,-Ve+Kn]],-.07,.07,Uu),n.rect(a.line-.075,a.g0+.15,a.line+.075,a.g1-.15,Bi);let h=32+.07,d=32+Ve-Kn-.06;n.rect(zs-.25,h,zs+.25,d,Bi).rect(os-.25,h,os+.25,d,Bi).rect(ee.x0+.85,h,ee.x0+1.15,d,Bi).rect(ee.crest-1.15,h,ee.crest-.85,d,Bi);for(let f of ci)n.rect(f-.15,-32+.07,f+.15,-32+Ve-Kn-.06,Uu);for(let f=0;f<4;f++){let p=f*Math.PI/2,v=Math.round(Math.cos(p)),m=Math.round(Math.sin(p)),g=(y,T,S,w)=>{let b=(I,_)=>[I*v-_*m,I*m+_*v],x=b(y,T),M=b(S,w);n.rect(Math.min(x[0],M[0]),Math.min(x[1],M[1]),Math.max(x[0],M[0]),Math.max(x[1],M[1]),Bi)};g(Si,-Ve+Kn+.06,Si+.3,-.07);for(let y=-3;y<3;y+=.9)g(8.6,y+.1,10.6,y+.55)}n.rect(yn.x0+4,-.05,yn.x1-4,.05,"#8a8d92"),t.add(n.mesh(e,-5))}props(t,e,n){let i=this.at=new Ou,r=new ce,a=e,o="DoHyeonS, sans-serif",l=Math.PI/2,c=0,u=-l,h=Math.PI,d=(_,A=256,L=128,R="#fff",N=null,D=100)=>i.cell(A,L,z=>{N&&(z.fillStyle=N,z.fillRect(0,0,A,L)),z.fillStyle=R,z.font=`400 ${D}px ${o}`,z.fillText(_,A/2,L/2+D*.05)}),f=_=>i.cell(124,124,A=>{A.translate(62,62),_(A)}),p=(_,A,L)=>{_.fillStyle=L,_.beginPath(),_.arc(0,0,A,0,7),_.fill()},v=(_,A,L,R=62)=>{_.fillStyle=L,_.font=`700 ${R}px PlexKR, sans-serif`,_.fillText(A,0,4)},m={start:d("\uCD9C\uBC1C"),end:d("\uC885\uB8CC"),stop:d("\uC815\uC9C0"),accT:d("\uAC00\uC18D"),s20:f(_=>{p(_,60,"#d92b20"),p(_,47,"#fff"),v(_,"20","#15181c")}),m20:f(_=>{p(_,60,"#fff"),p(_,57,"#1c57b5"),v(_,"20","#fff",58),_.fillRect(-32,32,64,6)}),slow:f(_=>{_.fillStyle="#d92b20",_.beginPath(),_.moveTo(-60,-50),_.lineTo(60,-50),_.lineTo(0,56),_.fill(),_.fillStyle="#fff",_.beginPath(),_.moveTo(-42,-40),_.lineTo(42,-40),_.lineTo(0,34),_.fill(),_.fillStyle="#15181c",_.font="700 25px PlexKR, sans-serif",_.fillText("\uCC9C\uCC9C\uD788",0,-22)}),up:f(_=>{_.fillStyle="#d92b20",_.beginPath(),_.moveTo(-60,52),_.lineTo(60,52),_.lineTo(0,-56),_.fill(),_.fillStyle="#f7d038",_.beginPath(),_.moveTo(-43,42),_.lineTo(43,42),_.lineTo(0,-34),_.fill(),_.fillStyle="#15181c",_.beginPath(),_.moveTo(-28,36),_.lineTo(28,36),_.lineTo(28,12),_.fill()}),park:f(_=>{_.fillStyle="#1c57b5",_.fillRect(-58,-58,116,116),v(_,"P","#fff",92)}),arr:["l","r","s"].reduce((_,A)=>(_[A]=i.cell(100,200,L=>{L.translate(50,100),A==="r"&&L.scale(-1,1),L.fillStyle=L.strokeStyle="#fff",L.lineWidth=15,L.beginPath(),A==="s"?(L.moveTo(0,95),L.lineTo(0,-40),L.stroke(),L.beginPath(),L.moveTo(-27,-30),L.lineTo(27,-30),L.lineTo(0,-96),L.fill()):(L.moveTo(14,95),L.lineTo(14,-25),L.lineTo(-14,-25),L.stroke(),L.beginPath(),L.moveTo(-10,-62),L.lineTo(-10,12),L.lineTo(-48,-25),L.fill())}),_),{})};i.floor(m.start,zs+2.2,33.62,2.2,1.9,l),i.floor(m.end,os-2.6,33.62,2.2,1.9,l),i.floor(m.stop,ee.x0+3.6,33.62,2,1.8,l),i.floor(m.accT,ci[0]+5,-32+Je,2.2,2.2,l),i.floor(m.s20,os-24,33.62,1.5,2.6,l),i.floor(m.arr.l,Je,16.8,1.1,3.4,c),i.floor(m.arr.s,-Je,-16.8,1.1,3.4,h),i.floor(m.arr.s,17,Je*-1,1.1,3.4,u),i.floor(m.arr.r,22,Je*-1,1.1,3.4,u),i.floor(m.arr.s,-17,Je,1.1,3.4,l),i.floor(m.arr.r,cn+7,-Je,1.1,3.4,u);let g=(_,A,L)=>a.box(_,L/2+.05,A,.07,L,.07,"#8d9297"),y=(_,A,L,R,N=2.1,D=.62)=>{g(A,L,N+.25),i.sign(_,A-Math.sin(R)*.06,N,L+Math.cos(R)*.06,D,D,R)},T=Ve+.7;y(m.s20,zs-5,32+T,l),y(m.up,ee.x0-3,32+T,l),y(m.park,cn+4.4,-T,u),y(m.m20,ci[0]-1.5,-32+T,l),y(m.s20,ci[1]-8,-32+T,l),y(m.slow,os-7,32+T,l);let S=(_,A,L,R)=>{let N=d(_,360,74,"#15181c","#f7c62f",52),D=Math.round(Math.abs(Math.cos(R))),z=Math.round(Math.abs(Math.sin(R))),O=Ve+.5;for(let Z of[-1,1])a.box(A+D*Z*O,2.25,L+z*Z*O,.14,4.5,.14,"#8d9297");a.box(A,4.42,L,D?2*O:.12,.12,z?2*O:.12,"#8d9297");let X=1.7,U=A+Math.cos(R)*X,F=L+Math.sin(R)*X;a.box(U,3.98,F,D?3.4:.07,.7,z?3.4:.07,"#5c6167"),i.sign(N,U-Math.sin(R)*.06,3.98,F+Math.cos(R)*.06,3.4,.7,R)};S("\uCD9C\uBC1C \uCF54\uC2A4",zs+.2,32,l),S("\uACBD\uC0AC\uB85C \uCF54\uC2A4",ee.x0-4.4,32,l),S("\uC2E0\uD638\uAD50\uCC28\uB85C",0,19.6,c),S("\uC9C1\uAC01\uC8FC\uCC28 \uCF54\uC2A4",cn+9,0,u),S("\uAC00\uC18D \uCF54\uC2A4",ci[0]-.6,-32,l),S("\uC2E0\uD638\uAD50\uCC28\uB85C",0,-19.6,h),S("\uC885\uB8CC \uCF54\uC2A4",os,32,l);{let _=[[ee.x0,0],...ee.P.map(([L,R])=>[L,R+.5]),[ee.x1,0]],A=()=>new gr(new vi(_.map(([L,R])=>new Ct(L,R))),{depth:.2,bevelEnabled:!1});for(let L of[ee.z0-.2,ee.z1]){a.add(A(),new Gt().makeTranslation(0,0,L),"#c5c2ba");for(let R=0;R<ee.P.length-1;R+=2){let[N,D]=ee.P[R],[z,O]=ee.P[Math.min(R+2,ee.P.length-1)];z-N>.01&&a.bar(new k(N,D+.53,L+.1),new k(z,O+.53,L+.1),.1,R%4?"#24282e":"#f2b632")}}}this.heads=[],[[0,-1,c],[0,1,h],[-1,0,u],[1,0,l]].forEach(([_,A,L],R)=>{let N=Math.round(Math.cos(L)),D=Math.round(Math.sin(L)),z=11.4,O=_*z+N*4.3,X=A*z+D*4.3;a.box(O,2.1,X,.16,4.2,.16,"#6f757b"),a.box(O-N*1.4,3.95,X-D*1.4,Math.abs(N)*2.8+.1,.1,Math.abs(D)*2.8+.1,"#6f757b");let U=O-N*2.1,F=X-D*2.1;a.box(U,3.62,F,Math.abs(N)*1.62+.16,.46,Math.abs(D)*1.62+.16,"#22262b"),this.heads.push({x:U-_*.13,z:F-A*.13,rx:N,rz:D,th:L,ap:R<2?R:2})});let w="#d9d8d2",b="#4d6474";a.box(-42,5.4,54,46,10.8,12,w).box(-42,11,54,47,.5,13,"#8c9197").box(-42,.9,47.7,46.2,1.8,.4,"#8b7a6a");for(let _=0;_<3;_++)for(let A=0;A<14;A++)(_||Math.abs(A-6.5)>1.5)&&(a.box(-62.8+A*3.2,2.9+_*3.2,47.96,2.2,1.5,.1,b),n()<.55&&r.box(-62.8+A*3.2,2.9+_*3.2,47.9,2.1,1.4,.02,"#ffdf9a"));a.box(-42,3.2,46.6,9,.3,3,"#7b8086").box(-45.8,1.6,45.4,.25,3.2,.25,"#8c9197").box(-38.2,1.6,45.4,.25,3.2,.25,"#8c9197").box(-42,1.4,47.8,6,2.7,.1,"#2d3a46"),i.sign(d("\uAD11\uC548 \uC6B4\uC804\uBA74\uD5C8\uC2DC\uD5D8\uC7A5",620,90,"#13204d","#eef0ee",66),-42,11.9,47.6,13,1.9,h),a.box(12,3.2,44,3.4,6.4,3.4,w).box(12,7.4,44,5.6,2.2,5.6,"#3f5361").box(12,8.7,44,6.2,.35,6.2,"#8c9197").box(12,6.25,44,6,.25,6,"#8c9197"),r.box(12,7.3,41.16,5,1.3,.02,"#ffdf9a"),a.box(44,3,47,34,.25,6,"#5d7f9c");for(let _=0;_<6;_++)a.box(28+_*6.4,1.5,49.6,.16,3,.16,"#8c9197").box(28+_*6.4,1.5,44.4,.16,3,.16,"#8c9197");a.box(135,4.2,-26,58,8.4,18,"#e4e1da").box(135,7.4,-16.9,58.2,1.6,.3,"#2a6d4b").box(135,1.7,-16.9,26,3.2,.1,"#3a4d5a"),r.box(135,1.9,-16.82,25.6,2.6,.02,"#ffe7b0"),i.sign(d("\uAD11\uC548\uB9C8\uD2B8",300,90,"#fff","#2a6d4b",74),135,7.45,-16.68,5.2,1.5,c);for(let _ of[108,135,162])a.box(_,3,13,.14,6,.14,"#6f757b").box(_,6,13,1.6,.1,.3,"#8d9297"),r.box(_,5.93,13,1.4,.04,.24,"#fff1c8");for(let[_,A]of[[-60,-38.5],[-30,-38.5],[20,-38.5],[55,-38.5],[-81.5,-12],[-81.5,16],[81.5,-12],[81.5,16],[-6,14],[6,-14],[30,5],[-55,5]])a.box(_,3.6,A,.13,7.2,.13,"#6f757b").box(_,7.2,A,1.4,.1,.24,"#8d9297"),r.box(_,7.13,A,1.2,.04,.2,"#fff1c8");let x=(_,A,L)=>{a.box(_,L*.7,A,.22*L,1.5*L,.22*L,"#6b5642");let R=new As(1.15*L,0),N=["#4f8447","#5c9150","#46793f","#6a9a52"][n()*4|0];a.add(R,new Gt().makeRotationY(n()*6).setPosition(_,2.3*L,A),N),a.add(R,new Gt().makeRotationY(n()*6).scale(new k(.7,.7,.7)).setPosition(_+.4*L,3.2*L,A),N)};for(let _=0;_<46;_++){let A=-110+_*6.8+n()*3;x(A,-42-n()*6,.9+n()*.5),(A<-70||A>66&&A<98)&&x(A,44+n()*8,.9+n()*.5)}for(let _=0;_<16;_++)x(-84-n()*7,-38+_*5,.9+n()*.5),x(87+n()*9,-38+_*5,.9+n()*.5);for(let[_,A]of[[-60,-22],[-52,-14],[-22,-22],[-16,-12],[-50,14],[-28,12],[-14,20],[18,-20],[38,-14],[58,-22],[22,12],[44,18],[60,12]])x(_,A,.6+n()*.25);for(let _=0;_<70;_++){let A=_/70*Math.PI*2;a.box(40+Math.cos(A)*178,1,Math.sin(A)*76,.1,2,.1,"#aab0b5")}for(let _=0;_<44;_++){let A=_/44*Math.PI*2+n()*.08,L=230+n()*330,R=36+n()*62,N=20+Math.cos(A)*L,D=Math.sin(A)*L,z=24+n()*22,O=-A+l+(n()-.5)*.5;a.box(N,R/2,D,z,R,12,["#d8d6cf","#cfd3d6","#e0dbd0","#c9ccd2"][_%4],O);for(let X=4;X<R-3;X+=3.2)if(a.box(N,X,D,z*.92,1.3,12.2,"#74889a",O),n()<.8)for(let U=0;U<3;U++){let F=(n()-.5)*z*.8;r.box(N+Math.cos(O)*F,X,D-Math.sin(O)*F,2,1.1,12.5,"#ffd98c",O)}a.box(N,R+1.4,D,z*.3,2.8,6,"#aeb1b4",O)}for(let _=0;_<16;_++){let A=_/16*Math.PI*2+n()*.2,L=900+n()*500,R=260+n()*240;a.add(new Di(R,110+n()*150,9,1),new Gt().makeRotationY(n()*3).setPosition(Math.cos(A)*L,50,Math.sin(A)*L),["#55784f","#4d7049","#5d8056"][_%3])}let M=new te(a.geo(),Pn({side:xe}));M.frustumCulled=!1,t.add(M),this.shm=new on({uniforms:Ar.uniforms,vertexShader:Ar.vertexShader.replace("p.y=.02","p.y=.115"),fragmentShader:Ar.fragmentShader,transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:0,stencilFunc:Ca,stencilZPass:Ra,side:xe,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-6});let I=this.sh=new te(M.geometry,this.shm);I.frustumCulled=!1,I.renderOrder=-4,I.layers.set(1),t.add(I),this.glow=new te(r.geo(),_n()),this.glow.frustumCulled=!1,t.add(this.glow),i.build(t)}signals(t){let e=new Es(.155,14),n=new Float32Array([-.13,0,0,0,-.12,0,0,.12,0,0,-.045,0,.13,-.045,0,.13,.045,0,0,-.045,0,.13,.045,0,0,.045,0]),i=new he;i.setAttribute("position",new Ce(n,3)),i.setAttribute("normal",new Ce(new Float32Array(27),3));for(let a of[e,i])a.setAttribute("color",new Ce(new Float32Array(a.attributes.position.count*3).fill(1),3));this.lamp=new qe(e,_n({side:xe}),12),this.arrow=new qe(i,_n({side:xe}),4);let r=new Gt;this.heads.forEach((a,o)=>{let l=c=>r.makeRotationY(-a.th).setPosition(a.x+a.rx*(c-1.5)*.4,3.62,a.z+a.rz*(c-1.5)*.4);this.lamp.setMatrixAt(o*3,l(0)),this.lamp.setMatrixAt(o*3+1,l(1)),this.arrow.setMatrixAt(o,l(2)),this.lamp.setMatrixAt(o*3+2,l(3))}),this.sk="";for(let a of[this.lamp,this.arrow])a.frustumCulled=!1,t.add(a);this.setSignals(0)}setSignals(t){let e=[0,1,2].map(r=>Rc(t,r)),n=e.join();if(n===this.sk)return;this.sk=n;let i=new Jt;this.heads.forEach((r,a)=>{let o=e[r.ap];this.lamp.setColorAt(a*3,i.set(o?"#3a1512":"#ff3524")),this.lamp.setColorAt(a*3+1,i.set(o===1?"#ffc21f":"#3a2f10")),this.arrow.setColorAt(a,i.set(o===2?"#35ff9a":"#0f2a1e")),this.lamp.setColorAt(a*3+2,i.set(o===2?"#35ff9a":"#0f2a1e"))}),this.lamp.instanceColor.needsUpdate=this.arrow.instanceColor.needsUpdate=!0}loop(){let t=Ic([[Je,-32+Je,hs],[75-Je,-32+Je,hs],[75-Je,-Je,hs],[Je,-Je,hs]]).reverse(),e=0,n=t.map((i,r)=>{let a=t[(r+1)%t.length],o=e;return e+=Math.hypot(a[0]-i[0],a[1]-i[1]),o});return{P:t,cum:n,len:e}}setLot(t,e,n){for(let d of[...this.lotG.children])this.lotG.remove(d),d.userData.keep||d.geometry.dispose();let i=new za;for(let d of e)i.rect(...d);if(n){let[d,f,p,v]=n;i.line([[d,f],[p,f],[p,v],[d,v]],.1,.18,"#ff7a1a",!0)}i.p.length&&this.lotG.add(i.mesh(this.pm,-5));let r=[[33,47],[39,47],[52,47],[58,47]].map(([d,f])=>({x:d,z:f,th:0,c:"#f4c430"}));t=[...t,...r],this.roads.obs=t.map(d=>({x:d.x,z:d.z,th:d.th,hl:2.3,hw:.91})),this.mb||(this.mb=[Pn({side:xe}),Pn({side:xe})]);let a=t.length+1,o=new qe(this.carG.body,this.mb[0],a),l=new qe(this.carG.glass,this.mb[1],a),c=new qe(this.carG.body,this.shm,a),u=new Gt,h=new Jt;t.forEach((d,f)=>{u.makeRotationY(-d.th).setPosition(d.x,0,d.z);for(let p of[o,l,c])p.setMatrixAt(f,u);o.setColorAt(f,h.set(d.c))}),o.setColorAt(a-1,h.set("#f4c430")),this.inst=[o,l,c],this.ti=a-1;for(let d of this.inst)d.frustumCulled=!1,d.userData.keep=!0,this.lotG.add(d);c.layers.set(1),c.renderOrder=-4,this.moveCar(0,null),this.lotG.updateMatrixWorld(!0)}moveCar(t,e){let n=this.tcar,{P:i,cum:r,len:a}=this.tpath,o=f=>{f=(f%a+a)%a;let p=r.length-1;for(;p&&r[p]>f;)p--;let v=i[p],m=i[(p+1)%i.length],g=Math.hypot(m[0]-v[0],m[1]-v[1])||1;return[hi(v[0],m[0],(f-r[p])/g),hi(v[1],m[1],(f-r[p])/g)]},l=4.6,c=!Rc(this.time||0,2);if(n.x>14&&n.x<24&&Math.abs(n.z+Je)<1&&c&&(l=Math.min(l,Math.max(0,(n.x-Si-3)*.6))),e){let f=e.x-n.x,p=e.z-n.z,v=f*Math.sin(n.th)-p*Math.cos(n.th),m=Math.abs(f*Math.cos(n.th)+p*Math.sin(n.th));v>0&&v<14&&m<2.4&&(l=Math.min(l,Math.max(0,(v-6.5)*.6)))}n.v+=Math.max(-4*t,Math.min(1.2*t,l-n.v)),n.s+=n.v*t;let u=o(n.s-1.3),h=o(n.s+1.3);n.x=(u[0]+h[0])/2,n.z=(u[1]+h[1])/2,n.th=Math.atan2(h[0]-u[0],-(h[1]-u[1]));let d=new Gt().makeRotationY(-n.th).setPosition(n.x,0,n.z);for(let f of this.inst)f.setMatrixAt(this.ti,d),f.instanceMatrix.needsUpdate=!0}update(t,e,n){this.time=e,this.setSignals(e),this.moveCar(t,n),this.glow.visible=ue.uNight.value>.2,this.sh.visible=this.inst[2].visible=ue.uSh.value.z>0}collide(t){let e=this.tcar,n=a=>{let o=Math.sin(a.th),l=Math.cos(a.th);return{x:a.x,z:a.z,f:[o,-l],r:[l,o],hl:2.3,hw:.91}},i=n(t),r=null;for(let a of[...this.roads.obs,e]){if(Math.hypot(a.x-t.x,a.z-t.z)>5.2)continue;let o=n(a),l=t.x-a.x,c=t.z-a.z,u=1e9,h=0,d=0;for(let[f,p]of[i.f,i.r,o.f,o.r]){let v=y=>y.hl*Math.abs(y.f[0]*f+y.f[1]*p)+y.hw*Math.abs(y.r[0]*f+y.r[1]*p),m=l*f+c*p,g=v(i)+v(o)-Math.abs(m);if(g<u){u=g;let y=Math.sign(m)||1;h=f*y,d=p*y}}if(u>0&&(!r||u>r.pen)){let f=-(h*i.f[0]+d*i.f[1]);r={nx:h,nz:d,pen:u,arm:Math.abs(f)>.7?Math.sign(f)*2.2:Math.max(-2,Math.min(2,(a.x-t.x)*i.f[0]+(a.z-t.z)*i.f[1])),ov:0}}}return r}};var ki=Math.PI/2,Gu=2.29,z1=[1.38,1.38,-1.32,-1.32],Gp=[-.84,.84,-.84,.84],Vp=s=>Math.atan2(Math.sin(s),Math.cos(s)),kS=Gn.P.map((s,t)=>t/2),Lc=[0,1,2,3,4,5,6,7].map(s=>Gn.leg(s)/2),k1=[0,1,2,3,4,5,6].map(s=>s?Gn.turn(s)/2:0),Nc={1:-1,2:-1,3:1,5:1,6:-1},H1={1:"\uB2E4\uC74C \uC0BC\uAC70\uB9AC\uC5D0\uC11C \uC88C\uD68C\uC804",2:"\uC2E0\uD638\uB97C \uBCF4\uACE0 \uC88C\uD68C\uC804",3:"\uAE38 \uB05D\uC5D0\uC11C \uC6B0\uD68C\uC804",5:"\uB2E4\uC74C \uC0BC\uAC70\uB9AC\uC5D0\uC11C \uC6B0\uD68C\uC804",6:"\uAE38 \uB05D\uC5D0\uC11C \uC88C\uD68C\uC804"},ka=[{n:"\uC9C1\uAC01\uC8FC\uCC28",d:"\uC2DC\uD5D8\uACFC \uB611\uAC19\uC740 T\uC790 \uCF54\uC2A4",h:"\uD655\uC778\uC120\uC5D0 \uB4B7\uBC14\uD034 \uB2FF\uAE30"},{n:"\uD6C4\uBA74\uC8FC\uCC28",d:"\uB9C8\uD2B8\uC5D0\uC11C \uB4A4\uB85C \uB123\uAE30"},{n:"\uC804\uBA74\uC8FC\uCC28",d:"\uB9C8\uD2B8\uC5D0\uC11C \uC55E\uC73C\uB85C \uB123\uAE30"},{n:"\uD3C9\uD589\uC8FC\uCC28",d:"\uAE38\uAC00\uC5D0 \uC120 \uCC28 \uC0AC\uC774\uC5D0 \uB123\uAE30"}],Vu=["\uC26C\uC6C0","\uBCF4\uD1B5","\uC5B4\uB824\uC6C0"],Wu=Math.round(Gn.len/(15/3.6)+40+120+300),G1=(s,t,[e,n,i,r])=>{let a=i-e,o=r-n,l=Math.max(0,Math.min(1,((s-e)*a+(t-n)*o)/(a*a+o*o)));return Math.hypot(s-e-a*l,t-n-o*l)},Hs=s=>`${Math.floor(Math.max(0,s)/60)}:${String(Math.floor(Math.max(0,s)%60)).padStart(2,"0")}`,Dc=class{constructor(t,e){this.c=t,this.k=e,this.guide=this.title="",this.limit=20}get test(){return this.kind==="exam"}get route(){return this.kind!=="park"}begin(t,e,n,i={}){Object.assign(this,{kind:t,type:i.type||0,level:i.level??1,car:e,st:n,ph:"ready",t:0,wait:0,score:100,log:[],s:0,over:null,belt:!1,lampOn:!1,arm:{},cd:{},turned:{},sigT:{"-1":-9,1:-9},ops:null,op:null,hill:{t:0,ok:!1,max:-1e9,back:0},acc:0,sig:{},bay:{n:0},sd:{on:!1,done:!1},off:0,hits:0,moves:0,lastG:"",parkT:0,overT:0,tip:0}),n.sig=0,n.haz=n.wip=n.hb=n.pb=!1,n.lights=!!i.dark,e.engine=!1,e.rpm=0,e.gear="P",e.cond=100,e.odo=0,this.route?(this.c.setLot(this.scenery(),this.stalls(2.5).lines),this.put(Gn.P[0][0],Gn.P[0][1],ki),this.sdAt=[Lc[2]+52,Lc[5]+40,Lc[6]+18][Math.random()*3|0]):this.setPark(),this.title=t==="exam"?"\uAE30\uB2A5\uC2DC\uD5D8":t==="course"?"\uCF54\uC2A4 \uC5F0\uC2B5":ka[this.type].n}put(t,e,n){let i=this.c.roads.surface(t,e);this.car.reset(t,i.h,e,n)}say(t){this.k.say(t)}stalls(t){let e=[],n=[],i="#eef0ee",a=Math.floor(54/t);for(let o=0;o<=a;o++){let l=108+o*t;e.push([l-.06,3.25,l+.06,8.25,i],[l-.06,-8.25,l+.06,-3.25,i]),o<a&&n.push(l+t/2)}return e.push([108,8.19,108+a*t,8.31,i],[108,-8.31,108+a*t,-8.19,i]),{lines:e,xs:n}}scenery(t=-1,e=2.5){let{xs:n}=this.stalls(e),i=["#e8ebee","#23262b","#8a9098","#c9ccd0","#2456a6","#b3202a","#dcd7ca"],r=o=>{let l=Math.sin(o*12.98+this.type*3+this.level)*43758.5;return l-Math.floor(l)},a=[];return n.forEach((o,l)=>{for(let c of[0,1]){let u=c&&Math.abs(l-t)===1;c&&l===t||!u&&r(l*2+c)>.72||a.push({x:o+(r(l+c*50)-.5)*.16,z:(c?5.75:-5.75)+(r(l+9+c)-.5)*.3,th:(r(l+c*31)>.35?c?0:Math.PI:c?Math.PI:0)+(r(l+77)-.5)*.03,c:i[r(l*3+c)*i.length|0]})}}),a}setPark(){let t=this.type,e=this.level,n=[2.8,2.5,2.35][e],i,r,a=null;if(t===0)i=this.scenery(),r=this.stalls(2.5).lines,this.put(-22,-Je,-ki),this.goal=null;else if(t<3){let o=this.stalls(n),l=Math.floor(o.xs.length*.5),c=o.xs[l];i=this.scenery(l,n),r=o.lines,a=[c-n/2,3.25,c+n/2,8.25],this.put(c-15,t===1?.3:-1,ki)}else{let o=[8,7,6.2][e],l=136,c=yn.z1-1.12;i=[...this.scenery(),{x:l+o/2+2.5,z:c,th:ki,c:"#c9ccd0"},{x:l-o/2-2.5,z:c,th:ki+.02,c:"#2456a6"},{x:l+o/2+8.4,z:c,th:ki,c:"#23262b"}],r=[...this.stalls(2.5).lines];for(let u of[l-o/2,l+o/2])r.push([u-.06,yn.z1-2.2,u+.06,yn.z1-.1,"#eef0ee"]);r.push([l-o/2-6,yn.z1-2.26,l+o/2+12,yn.z1-2.14,"#eef0ee"]),a=[l-o/2,yn.z1-2.2,l+o/2,yn.z1],this.put(l-15,yn.z1-3.6,ki)}this.goal=a,this.c.setLot(i,r,a)}minus(t,e){this.score=Math.max(0,this.score-t),this.log.push({n:t,m:e,t:this.t}),this.k.toast(`${e}  -${t}\uC810`,!0),this.k.tone("bad")}fail(t){this.over||(this.test?(this.over="fail",this.log.push({n:0,m:t,t:this.t,dq:!0}),this.k.tone("fail"),this.say(`${t}. \uC2E4\uACA9\uC785\uB2C8\uB2E4.`),this.end(t)):this.t-(this.cd["f"+t]??-99)>6&&(this.cd["f"+t]=this.t,this.log.push({n:0,m:t,t:this.t,dq:!0}),this.k.toast(`\uC2DC\uD5D8\uC774\uB77C\uBA74 \uC2E4\uACA9: ${t}`,!0),this.k.tone("bad")))}end(t){let e=!t&&this.score>=80;this.over=e?"pass":"fail",t||(this.k.tone(e?"pass":"fail"),this.say(this.test?e?`${this.score}\uC810, \uD569\uACA9\uC785\uB2C8\uB2E4.`:`${this.score}\uC810, \uBD88\uD569\uACA9\uC785\uB2C8\uB2E4.`:"\uCF54\uC2A4 \uC5F0\uC2B5\uC744 \uB9C8\uCCE4\uC2B5\uB2C8\uB2E4.")),this.k.done({kind:this.kind,ok:e,why:t,score:this.score,log:this.log,t:this.t})}once(t,e){let n=this.arm;if(e){let i=!n[t];return n[t]=1,n[t+"t"]=this.t,i}return n[t]&&this.t-n[t+"t"]>1&&(n[t]=0),!1}hit(t){if(!this.over){if(this.route){this.fail("\uCDA9\uB3CC");return}this.t-(this.cd.hit??-9)>1&&(this.cd.hit=this.t,this.hits++,this.k.toast("\uBD80\uB52A\uD614\uC5B4\uC694",!0),this.k.tone("bad"))}}n(t){return this.k.key(t)}key(t,e){return this.touch?`'${e}' \uBC84\uD2BC\uC73C\uB85C`:`${this.n(t)} \uD0A4\uB85C`}setBelt(){this.belt=!this.belt,this.k.toast(this.belt?"\uC548\uC804\uB760\uB97C \uB9F8\uC5B4\uC694":"\uC548\uC804\uB760\uB97C \uD480\uC5C8\uC5B4\uC694")}update(t,e,n){if(this.over)return;this.touch=n,this.t+=t;let{car:i,st:r}=this,a=Math.sin(i.th),o=Math.cos(i.th);this.v=Math.abs(i.v)*3.6,this.bx=i.x+a*Gu,this.bz=i.z-o*Gu,this.inp=e,this.wh=z1.map((l,c)=>[i.x+a*l+o*Gp[c],i.z-o*l+a*Gp[c]]),this.rearX=i.x-a*1.32,this.rearZ=i.z+o*1.32,r.sig&&(this.sigT[r.sig]=this.t),e.hand&&this.v<.3?this.handT=(this.handT||0)+t:e.hand||(this.handT=0),this.route?this.runExam(t):this.runPark(t)}sign(t,e=2){return this.t-this.sigT[t]<e}runExam(t){let{car:e,st:n}=this;if(this.ph==="ready"){if(this.guide=this.belt?e.engine?"":`${this.key("engine","\uC2DC\uB3D9")} \uC2DC\uB3D9\uC744 \uAC70\uC138\uC694`:`${this.key("belt","\uC548\uC804\uB760")} \uC548\uC804\uB760\uB97C \uB9E4\uC138\uC694`,this.t=0,!this.guide){this.ph="ops",this.wait=2.6,this.say("\uC2DC\uD5D8\uC744 \uC2DC\uC791\uD569\uB2C8\uB2E4. \uC548\uB0B4\uC5D0 \uB530\uB77C \uC870\uC791\uD558\uC138\uC694."),this.guide="\uC548\uB0B4\uC5D0 \uB530\uB77C \uC870\uC791\uD558\uC138\uC694";let r=["light","sig","wiper","gear"];for(let a=3;a;a--){let o=Math.random()*(a+1)|0;[r[a],r[o]]=[r[o],r[a]]}this.ops=r.slice(0,3)}return}if(this.test&&!this.belt)return this.fail("\uC548\uC804\uB760 \uBBF8\uCC29\uC6A9");if(this.ph!=="end"&&this.once("stall",!e.engine)&&this.ph!=="ready"&&this.minus(5,"\uC2DC\uB3D9 \uAEBC\uC9D0"),this.once("rpm",e.rpm>4e3)&&this.minus(5,"\uC5D4\uC9C4 \uD68C\uC804\uC218 4,000 \uCD08\uACFC"),this.ph==="ops"){this.runOps(t);return}if(this.t>Wu+this.overT+5&&(this.overT+=5,this.minus(3,"\uC9C0\uC815 \uC2DC\uAC04 \uCD08\uACFC")),this.lines(),this.over)return;if(this.ph==="go"){this.wait-=t,this.guide=this.v<1?`\uC67C\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uACE0 \uCD9C\uBC1C\uD558\uC138\uC694  ${Math.ceil(Math.max(0,this.wait))}`:"\uCD9C\uBC1C\uC120\uC744 \uC9C0\uB098\uC138\uC694",this.wait<0&&(this.wait=1e9,this.fail("30\uCD08 \uC548\uC5D0 \uCD9C\uBC1C\uD558\uC9C0 \uBABB\uD568")),this.bx>zs&&(this.ph="run",this.sign(-1,5)||this.minus(5,"\uCD9C\uBC1C\uD560 \uB54C \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C"));return}if(this.progress(t),this.over)return;let i=this.s;this.guide="",this.hillStep(t),this.turns(),this.signal(t),this.bayStep(t),this.accel(),this.sudden(t),!this.over&&(this.once("spd",this.v>20.6&&!this.inAcc)&&this.minus(3,"\uC2DC\uC18D 20 km \uCD08\uACFC"),i>Lc[6]+4&&(this.title="\uC885\uB8CC \uCF54\uC2A4",this.guide||(this.guide=this.sign(1,1)?"\uC885\uB8CC\uC120\uC744 \uC9C0\uB098\uC138\uC694":"\uC624\uB978\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uACE0 \uC885\uB8CC\uC120\uC744 \uC9C0\uB098\uC138\uC694"),this.once("fin",!0)&&this.say("\uC885\uB8CC \uC9C0\uC810\uC785\uB2C8\uB2E4. \uC6B0\uCE21 \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uC138\uC694."),this.bx>os&&(this.sign(1,3)||this.minus(5,"\uC885\uB8CC\uD560 \uB54C \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C"),this.sd.on&&!this.sd.done&&!this.sd.failed&&this.minus(10,"\uB3CC\uBC1C\uC0C1\uD669 \uB300\uCC98"),this.ph="end",this.end())))}runOps(t){let{car:e,st:n}=this;if(Math.abs(e.v)>.6&&this.once("roll",!0)&&this.k.toast("\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uACE0 \uC788\uC73C\uC138\uC694"),!this.op){if((this.wait-=t)>0)return;let a=this.ops.shift();if(!a){this.ph="go",this.wait=30,n.sig=0,this.say("\uCD9C\uBC1C\uD558\uC138\uC694.");return}let o=Math.random()<.5?-1:1,l={light:["\uC804\uC870\uB4F1\uC744 \uCF1C\uACE0 \uC0C1\uD5A5\uB4F1\uC744 \uCF30\uB2E4\uAC00 \uB044\uC138\uC694",`${this.n("light")} \uC804\uC870\uB4F1, ${this.n("high")} \uC0C1\uD5A5\uB4F1`],sig:[`${o<0?"\uC67C\uCABD":"\uC624\uB978\uCABD"} \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uC138\uC694`,this.n(o<0?"left":"right")],wiper:["\uC640\uC774\uD37C\uB97C \uCF1C\uC138\uC694",this.n("wiper")],gear:["\uAE30\uC5B4\uB97C D\uB85C \uBC14\uAFE8\uB2E4\uAC00 \uB2E4\uC2DC P\uB85C \uBC14\uAFB8\uC138\uC694",`\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uACE0 ${this.n("gD")}, \uADF8\uB2E4\uC74C ${this.n("gP")}`]}[a];this.op={id:a,d:o,t:12,a:0,m:l[0],key:l[1]},n.sig=0,this.st.wip=!1,this.st.hb=!1,this.say(l[0]+".")}let i=this.op;i.t-=t,this.guide=`${i.m}${this.touch?"":` (${i.key})`}  ${Math.ceil(Math.max(0,i.t))}`;let r=!1;i.id==="light"?(n.lights&&this.st.hb&&(i.a=1),r=i.a&&!this.st.hb):i.id==="sig"?r=n.sig===i.d:i.id==="wiper"?r=this.st.wip:(e.gear==="D"&&(i.a=1),r=i.a&&e.gear==="P"),(r||i.t<0)&&(r?this.k.tone("ok"):this.minus(5,{light:"\uC804\uC870\uB4F1 \uC870\uC791",sig:"\uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC870\uC791",wiper:"\uC640\uC774\uD37C \uC870\uC791",gear:"\uAE30\uC5B4 \uC870\uC791"}[i.id]+" \uBABB \uD568"),this.op=null,this.wait=1.6,this.guide=r?"\uC88B\uC544\uC694":"",this.opEnd=!0),this.opEnd&&!this.op&&(this.opEnd=!1,i.id==="wiper"&&setTimeout(()=>this.st.wip=!1,1500))}progress(t){if(this.bay.in)return;let{car:e}=this,n=Gn.P,i=Math.round(this.s*2),r=i,a=1e9;for(let l=Math.max(0,i-16);l<Math.min(n.length,i+24);l++){let c=Math.hypot(n[l][0]-e.x,n[l][1]-e.z)+Math.abs(l-i)*.002;c<a&&(a=c,r=l)}this.s=r/2,this.k0=n[r][2];let o=Math.abs(e.x-cn)<9&&e.z<2&&e.z>-20&&this.k0===2;a>4.5&&!o?(this.off+=t,this.off>.5&&(this.off=-4,this.test?this.fail("\uCF54\uC2A4 \uC774\uD0C8"):this.k.toast(this.touch?"\uCF54\uC2A4\uB97C \uBC97\uC5B4\uB0AC\uC5B4\uC694":`\uCF54\uC2A4\uB97C \uBC97\uC5B4\uB0AC\uC5B4\uC694. ${this.n("road")} \uD0A4\uB97C \uB204\uB974\uBA74 \uB3CC\uC544\uAC00\uC694`,!0))):this.off>0&&(this.off=0)}back(){let{car:t}=this;if(!this.route){this.setPark();return}if(this.test||this.ph!=="run")return;let e=Math.max(4,Math.round(this.s*2)-6),n=Gn.P[e],i=Gn.P[Math.min(e+1,Gn.P.length-1)];this.put(n[0],n[1],Math.atan2(i[0]-n[0],-(i[1]-n[1]))),this.bay.in=!1,this.s=e/2,this.hill.max=-1e9}lines(){let t=!1,e=!1,n=!1,i=(r,a)=>Math.abs(r-cn)<3.4&&a<-2.4&&a>-8||r>wi.x0-1.4&&r<wi.gx+1.4&&a<=-5&&a>wi.top-1.4;for(let[r,a]of this.wh){if(this.c.roads.curb(r,a)<.03&&(n=!0),i(r,a)){a<-Ve+.1&&ks(ku,r,a)>-.1&&(e=!0);continue}let o=-ks(zi,r,a);for(let l of us)o=Math.min(o,ks(l.full,r,a));if(o<Kn+.13)t=!0;else for(let l of Hu)if(G1(r,a,l)<.14){t=!0;break}}n&&!this.onHill()?this.once("curb",!0)&&this.fail("\uBC14\uD034\uAC00 \uC5F0\uC11D\uC5D0 \uB2FF\uC74C"):this.once("curb",!1),!this.over&&(this.once("lane",t)&&this.minus(15,"\uCC28\uB85C \uC774\uD0C8(\uC120 \uBC1F\uC74C)"),this.once("bayl",e)&&(this.kind==="park"?(this.hits++,this.k.toast("\uAC80\uC9C0\uC120\uC744 \uBC1F\uC558\uC5B4\uC694",!0),this.k.tone("bad")):this.minus(10,"\uC9C1\uAC01\uC8FC\uCC28 \uAC80\uC9C0\uC120 \uC811\uCD09")))}onHill(){return this.car.x>ee.x0&&this.car.x<ee.x1&&this.car.z>28}hillStep(t){if(this.k0!==0)return;let e=this.hill,n=this.bx,i=ee.x0+1,r=ee.crest-1;if(!(n<ee.x0-9)&&!(n>ee.x1+Gu)){if(this.title="\uACBD\uC0AC\uB85C \uCF54\uC2A4",this.once("hs",!0)&&this.say("\uACBD\uC0AC\uB85C \uAD6C\uAC04\uC785\uB2C8\uB2E4. \uC815\uC9C0 \uAD6C\uAC04\uC5D0 \uBA48\uCD94\uC138\uC694."),!e.ok){let a=n>i&&n<r;a&&this.v<.25?(e.t+=t,e.max=Math.max(e.max,n),this.guide=`\uBA48\uCD98 \uCC44\uB85C \uAE30\uB2E4\uB9AC\uC138\uC694  ${Math.max(1,Math.ceil(3-e.t))}`,e.t>=3&&(e.ok=!0,e.go=30,e.max=n,this.k.tone("ok"),this.say("\uCD9C\uBC1C\uD558\uC138\uC694."))):(this.guide=n<i?"\uC624\uB974\uB9C9 \uD770 \uC120 \uB450 \uC904 \uC0AC\uC774\uC5D0 \uBA48\uCD94\uC138\uC694":"\uC9C0\uAE08 \uBA48\uCD94\uC138\uC694",(!a||e.max<-1e8)&&(e.t=0)),n>r+.4&&(e.ok=!0,e.go=1e9,e.miss=!0,this.fail("\uACBD\uC0AC\uB85C\uC5D0\uC11C \uBA48\uCD94\uC9C0 \uC54A\uC74C"))}if(e.max>-1e8&&!e.miss){e.max=Math.max(e.max,n);let a=e.max-n;a>1&&!e.dq?(e.dq=!0,this.fail("\uACBD\uC0AC\uB85C\uC5D0\uC11C 1 m \uB118\uAC8C \uBC00\uB9BC")):a>.5&&!e.back&&(e.back=1,this.minus(10,"\uACBD\uC0AC\uB85C\uC5D0\uC11C 50 cm \uB118\uAC8C \uBC00\uB9BC"))}e.ok&&!e.miss&&n<ee.down&&(e.go-=t,this.guide=`\uB4A4\uB85C \uBC00\uB9AC\uC9C0 \uC54A\uAC8C \uCD9C\uBC1C\uD558\uC138\uC694  ${Math.max(0,Math.ceil(e.go))}`,e.go<0&&(e.go=1e9,this.fail("\uACBD\uC0AC\uB85C\uC5D0\uC11C 30\uCD08 \uC548\uC5D0 \uCD9C\uBC1C\uD558\uC9C0 \uBABB\uD568")))}}turns(){let t=this.s;for(let e in Nc){let n=k1[e]-(e==2?5:1);if(!(this.turned[e]||t<n-24)){if(t<n){if(e==3&&!this.bay.done&&this.bay.n<1||this.k0===0&&this.bx<ee.down)break;let i=Nc[e];this.title=e==2?"\uC2E0\uD638\uAD50\uCC28\uB85C":"\uCF54\uC2A4 \uC8FC\uD589",this.guide=`${i<0?"\u25C0 ":""}${H1[e]}${this.sign(i,1)?"":", \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uCF1C\uAE30"}${i>0?" \u25B6":""}`,this.arm["say"+e]||(this.arm["say"+e]=1,this.say(i<0?"\uC88C\uD68C\uC804\uD558\uC138\uC694.":"\uC6B0\uD68C\uC804\uD558\uC138\uC694."))}else this.turned[e]=1,this.sign(Nc[e],3)||this.minus(5,Nc[e]<0?"\uC88C\uD68C\uC804 \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C":"\uC6B0\uD68C\uC804 \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C");break}}}signal(t){var n;let e=this.st.time;for(let[i,r,a,o]of[[0,1,Si,-1],[1,5,-Si,1]]){let l=(n=this.sig)[i]||(n[i]={t:0});if(l.done||this.k0!==r)continue;let c=(a-this.bz)*o,u=Rc(e,i);c>24||(this.title="\uC2E0\uD638\uAD50\uCC28\uB85C",c>-.05?(u!==2?(this.guide="\uC815\uC9C0\uC120 \uC55E\uC5D0\uC11C \uC2E0\uD638\uB97C \uAE30\uB2E4\uB9AC\uC138\uC694",this.v<.5&&c<10&&(this.overT+=t),l.t=0):(this.guide=i?"\uCD08\uB85D\uBD88\uC774\uC5D0\uC694. \uC9C1\uC9C4\uD558\uC138\uC694":"\uCD08\uB85D\uBD88\uC774\uC5D0\uC694. \uC88C\uD68C\uC804\uD558\uC138\uC694"+(this.sign(-1,1)?"":", \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uCF1C\uAE30"),this.v<.5&&(l.t+=t,l.t>20&&(l.t=-1e9,this.minus(5,"\uC2E0\uD638\uAD50\uCC28\uB85C\uC5D0\uC11C 20\uCD08 \uB118\uAC8C \uC815\uCC28")))),l.c=u,l.y=u===1?(l.y||0)+t:0):(l.done=!0,(u===0||u===1&&l.y>1.2)&&this.fail("\uC2E0\uD638 \uC704\uBC18(\uC815\uC9C0\uC120 \uB118\uC74C)")))}}bayStep(t){let e=this.bay,{car:n}=this;if(!(this.kind!=="park"&&this.k0!==2&&!e.in))if(!e.in&&!e.done&&n.x<cn+26&&n.x>cn-4&&n.z>-5&&(this.title="\uC9C1\uAC01\uC8FC\uCC28 \uCF54\uC2A4",this.guide="\uC624\uB978\uCABD \uB178\uB780 \uC120 \uC548\uC73C\uB85C \uB4E4\uC5B4\uAC00\uC138\uC694",this.once("bs",!0)&&this.say("\uC9C1\uAC01\uC8FC\uCC28 \uAD6C\uAC04\uC785\uB2C8\uB2E4.")),!e.in&&!e.done&&!e.n&&n.z<-4.6&&Math.abs(n.x-cn)<4&&(e.in=!0,e.n=1,e.t=0,e.over=0),e.in){this.title="\uC9C1\uAC01\uC8FC\uCC28 \uCF54\uC2A4",e.t+=t;let i=this.rearZ>wi.g0&&this.rearZ<wi.g1&&Math.abs(Vp(n.th+ki))<.5;if(!e.touch&&i&&this.rearX>wi.line-.16&&(e.touch=!0,this.k.tone("ok"),this.say("\uD655\uC778\uB418\uC5C8\uC2B5\uB2C8\uB2E4.")),e.touch&&!e.hand&&this.handT>.4&&(e.hand=!0,this.k.tone("ok")),this.guide=(e.touch?e.hand?this.inp.hand?this.touch?"'\uC0AC\uC774\uB4DC' \uBC84\uD2BC\uC744 \uB2E4\uC2DC \uB20C\uB7EC \uD478\uC138\uC694":`${this.n("hand")} \uD0A4\uB97C \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uCC28\uBE0C\uB808\uC774\uD06C\uB97C \uD478\uC138\uC694`:"\uC67C\uCABD\uC73C\uB85C \uB098\uAC00 \uB3C4\uB85C\uC5D0\uC11C \uC6B0\uD68C\uC804\uD558\uC138\uC694":this.touch?"\uBA48\uCD94\uACE0 '\uC0AC\uC774\uB4DC' \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694":`\uBA48\uCD94\uACE0 ${this.n("hand")} \uD0A4\uB85C \uC8FC\uCC28\uBE0C\uB808\uC774\uD06C\uB97C \uAC70\uC138\uC694`:i||n.x>cn+1.2?"\uD770 \uD655\uC778\uC120\uC5D0 \uB4B7\uBC14\uD034\uAC00 \uB2FF\uC744 \uB54C\uAE4C\uC9C0 \uD6C4\uC9C4\uD558\uC138\uC694":n.z<-8.5?"\uD578\uB4E4\uC744 \uB3CC\uB824 \uC624\uB978\uCABD \uCC28\uACE0\uB85C \uD6C4\uC9C4\uD558\uC138\uC694":"\uCC28\uACE0\uB97C \uC9C0\uB098 \uC55E\uC73C\uB85C \uAC00\uC138\uC694")+`  ${Hs(e.t)}`,e.t>120+e.over&&(e.over+=120,this.kind==="park"?this.k.toast("\uC2DC\uD5D8\uC774\uB77C\uBA74 \uC2DC\uAC04 \uCD08\uACFC -10\uC810",!0):this.minus(10,"\uC9C1\uAC01\uC8FC\uCC28 120\uCD08 \uCD08\uACFC")),n.z>-3.6&&(e.in=!1,e.done=!0,e.touch?e.hand||(this.kind==="park"?this.hits++:this.minus(10,"\uC8FC\uCC28\uBE0C\uB808\uC774\uD06C \uC548 \uAC78\uC74C")):this.fail("\uD655\uC778\uC120\uC5D0 \uB2FF\uC9C0 \uC54A\uACE0 \uB098\uC634"),!this.over&&this.kind!=="park")){this.k.toast(`\uC9C1\uAC01\uC8FC\uCC28 ${Hs(e.t)}`);let r=0;Gn.P.forEach((a,o)=>{a[2]===2&&Math.abs(a[0]-n.x)<.3&&(r=o)}),r&&(this.s=r/2)}}else!e.done&&this.kind!=="park"&&n.x<cn-8&&(e.done=!0,this.fail("\uC9C1\uAC01\uC8FC\uCC28\uB97C \uD558\uC9C0 \uC54A\uC74C"))}accel(){let t=this.bx;if(this.inAcc=this.k0===4&&t>ci[0]&&this.car.x<ci[1]+6,!(this.k0!==4||t>ci[1]+4)){if(t<ci[0]){this.title="\uAC00\uC18D \uCF54\uC2A4",this.guide="\uB178\uB780 \uC120\uBD80\uD130 \uC2DC\uC18D 20 km\uB97C \uB118\uAE30\uC138\uC694",this.once("as",!0)&&this.say("\uAC00\uC18D \uAD6C\uAC04\uC785\uB2C8\uB2E4. \uC18D\uB3C4\uB97C \uB192\uC774\uC138\uC694.");return}this.title="\uAC00\uC18D \uCF54\uC2A4",this.acc=Math.max(this.acc,this.v),t<ci[1]?this.guide=this.acc>20?"\uC88B\uC544\uC694. \uAD6C\uAC04 \uB05D\uC5D0\uC11C \uB2E4\uC2DC 20 km \uC544\uB798\uB85C \uC904\uC774\uC138\uC694":`\uB354 \uBC1F\uC73C\uC138\uC694  ${Math.round(this.v)} km/h`:this.arm.accd||(this.arm.accd=1,this.acc<=20&&this.minus(10,"\uAC00\uC18D \uAD6C\uAC04\uC5D0\uC11C \uC2DC\uC18D 20 km\uB97C \uB118\uC9C0 \uBABB\uD568"))}}sudden(t){let e=this.sd,{st:n,car:i}=this;if(e.done)return;if(!e.on){if(this.s>=this.sdAt&&this.s<this.sdAt+8&&this.v>5&&!this.bay.in)Object.assign(e,{on:!0,t:0,st:0,step:0});else return;this.k.tone("siren")}e.t+=t,this.lampOn=e.step<2,this.title="\uB3CC\uBC1C";let r=a=>{e.failed||(e.failed=!0,this.minus(10,a))};e.step===0?(this.guide="\uB3CC\uBC1C! \uBC14\uB85C \uBA48\uCD94\uC138\uC694",(e.b=(e.b||0)-t)<0&&(e.b=.5,this.k.tone("siren")),this.v<.4?e.step=1:e.t>2&&r("\uB3CC\uBC1C\uC0C1\uD669\uC5D0 2\uCD08 \uC548\uC5D0 \uBA48\uCD94\uC9C0 \uBABB\uD568"),e.t>8&&(e.done=!(this.lampOn=!1))):e.step===1?(e.st+=t,this.guide=`${this.key("haz","\uBE44\uC0C1\uB4F1")} \uBE44\uC0C1\uB4F1\uC744 \uCF1C\uC138\uC694`,n.haz?(e.step=2,e.st=0,e.odo=i.odo,this.k.tone("ok")):e.st>3&&(r("3\uCD08 \uC548\uC5D0 \uBE44\uC0C1\uB4F1\uC744 \uCF1C\uC9C0 \uC54A\uC74C"),(e.st>8||this.v>3)&&(e.done=!(this.lampOn=!1)))):(this.guide=n.haz?"\uBE44\uC0C1\uB4F1\uC744 \uB044\uACE0 \uCD9C\uBC1C\uD558\uC138\uC694":"\uCD9C\uBC1C\uD558\uC138\uC694",n.haz&&i.odo-e.odo>1&&r("\uBE44\uC0C1\uB4F1\uC744 \uB044\uC9C0 \uC54A\uACE0 \uCD9C\uBC1C"),i.odo-e.odo>1.5&&(e.done=!0))}runPark(t){let{car:e,st:n}=this,i=this.type;if(this.ph==="ready"){if(this.guide=e.engine?"":`${this.key("engine","\uC2DC\uB3D9")} \uC2DC\uB3D9\uC744 \uAC70\uC138\uC694`,this.t=0,this.guide)return;this.ph="run"}let r=e.v>.15?1:e.v<-.15?-1:0;if(r&&r!==this.lastG&&(this.lastG&&this.moves++,this.lastG=r),i===0){this.lines(),this.k0=2,this.guide="",this.bayStep(t),this.bay.done&&this.parkEnd();return}let{x0:a,z0:o,x1:l,z1:c}={x0:this.goal[0],z0:this.goal[1],x1:this.goal[2],z1:this.goal[3]},u=(a+l)/2,h=Math.sin(e.th),d=Math.cos(e.th),f=[[2.29,-.9],[2.29,.9],[-2.29,-.9],[-2.29,.9]].map(([S,w])=>[e.x+h*S+d*w,e.z-d*S+h*w]),p=0;for(let[S,w]of f)p=Math.max(p,a-S,S-l,o-w,i===3?0:w-c);let v=i===1?0:i===2?Math.PI:ki,m=Vp(e.th-v),g=i===3?c-Math.max(...f.map(S=>S[1])):e.x-u;this.m={out:p,da:m,lat:g},i===3&&this.once("cb",this.wh.some(([S,w])=>this.c.roads.curb(S,w)<.02))&&this.hit(1);let y=Math.abs(m)*180/Math.PI,T=e.x-u;this.guide=p<.04&&y<12?this.v<.3?this.touch?"P\uB97C \uB20C\uB7EC \uC8FC\uCC28\uB97C \uB05D\uB0B4\uC138\uC694":`${this.n("gP")} \uD0A4\uB97C \uB20C\uB7EC \uAE30\uC5B4\uB97C P\uB85C \uBC14\uAFB8\uC138\uC694`:"\uC88B\uC544\uC694. \uCC9C\uCC9C\uD788 \uBA48\uCD94\uC138\uC694":i===1?y>50?T<3.2&&e.v>=0&&e.gear!=="R"?"\uC8FC\uD669 \uCE78\uC744 \uC9C0\uB098 \uC55E\uC73C\uB85C \uAC00\uC138\uC694":"R\uB85C \uBC14\uAFB8\uACE0 \uD578\uB4E4\uC744 \uC624\uB978\uCABD\uC73C\uB85C \uB3CC\uB824 \uD6C4\uC9C4\uD558\uC138\uC694":"\uAC70\uC6B8\uB85C \uC606 \uCC28 \uAC04\uACA9\uC744 \uBCF4\uBA70 \uB611\uBC14\uB85C \uD6C4\uC9C4\uD558\uC138\uC694":i===2?y>50?"\uBA40\uB9AC \uBD99\uC5B4\uC11C \uC624\uB978\uCABD\uC73C\uB85C \uD06C\uAC8C \uB3C4\uC138\uC694":"\uCC28\uB97C \uB611\uBC14\uB85C \uC138\uC6B0\uACE0 \uB4E4\uC5B4\uAC00\uC138\uC694":e.gear!=="R"&&y<8&&T<this.goal[2]-u+1.6?"\uC55E\uCC28 \uC606\uAE4C\uC9C0 \uB098\uB780\uD788 \uAC00\uC138\uC694":y<12&&g>1.2?"\uC624\uB978\uCABD\uC73C\uB85C \uB3CC\uB9AC\uBA70 \uD6C4\uC9C4\uD558\uC138\uC694":"\uB4A4\uAC00 \uB4E4\uC5B4\uAC00\uBA74 \uD578\uB4E4\uC744 \uC67C\uCABD\uC73C\uB85C \uB3CC\uB9AC\uC138\uC694",e.gear==="P"&&this.v<.2&&e.odo>3?(this.parkT+=t,this.parkT>.6&&(p<.04&&y<12?this.parkEnd():this.arm.po||(this.arm.po=1,this.k.toast(y>=12&&y<90&&p<.3?`\uCC28\uAC00 ${Math.round(y)}\xB0 \uAE30\uC6B8\uC5C8\uC5B4\uC694`:y>=90&&p<.04?i===1?"\uD6C4\uBA74\uC8FC\uCC28\uB294 \uB4A4\uB85C \uB123\uC5B4\uC57C \uD574\uC694":"\uC804\uBA74\uC8FC\uCC28\uB294 \uC55E\uC73C\uB85C \uB123\uC5B4\uC57C \uD574\uC694":p>2?"\uC8FC\uD669 \uCE78 \uC548\uC5D0 \uC138\uC6B0\uC138\uC694":`\uCE78 \uBC16\uC73C\uB85C ${Math.max(1,Math.round(p*100))} cm \uB098\uAC14\uC5B4\uC694`,!0)))):(this.parkT=0,this.arm.po=0)}parkEnd(){let t=this.type,e={kind:"park",type:t,level:this.level,hits:this.hits,moves:this.moves,t:this.t};t?(e.ang=Math.abs(this.m.da)*180/Math.PI,e.lat=t===3?Math.max(0,this.m.lat):Math.abs(this.m.lat)):(e.ok=!!this.bay.touch,e.bt=this.bay.t),e.stars=t?this.hits===0&&e.ang<3&&e.lat<(t===3?.35:.2)?3:this.hits<=1&&e.ang<7?2:1:e.ok?this.hits===0&&e.bt<=120?3:this.hits<=1?2:1:0,this.over="done",this.k.tone(e.stars?"pass":"fail"),this.say(e.stars?"\uC8FC\uCC28\uB97C \uB9C8\uCCE4\uC2B5\uB2C8\uB2E4.":"\uD655\uC778\uC120\uC5D0 \uB2FF\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4."),this.k.done(e)}};var Be=s=>document.querySelector(s),Wp=s=>[...document.querySelectorAll(s)],V1=[{n:"\uAE30\uB2A5\uC2DC\uD5D8 \uBCF4\uAE30",d:"2\uC885 \uBCF4\uD1B5 \uC790\uB3D9, 80\uC810 \uC774\uC0C1\uC774\uBA74 \uD569\uACA9"},{n:"\uCF54\uC2A4 \uC5F0\uC2B5",d:"\uC2E4\uACA9 \uC5C6\uC774 \uAC10\uC810 \uC774\uC720\uB97C \uBCF4\uBA70 \uB3CC\uAE30"}],Uc=class{constructor(t){this.g=t,this.on=!1,this.top=!0;try{this.rec=JSON.parse(localStorage.getItem("busan-drive-exam")||"{}")}catch{this.rec={}}let{S:e}=t;this.buildDash();for(let n of Wp("#tabs button"))n.onclick=()=>{e.tab=n.dataset.t,t.save(),t.syncMenu()}}sync(){Be("#result").hidden=!0;let{S:t,save:e,syncMenu:n}=this.g,i=t.tab,r=Be("#spots2");if(Wp("#tabs button").forEach(l=>l.setAttribute("aria-pressed",l.dataset.t===i)),Be("#spots").hidden=Be("#pickmap").hidden=i!=="free",r.hidden=i==="free",Be("#startt").textContent=i==="free"?Be("#resume").hidden?"\uCD9C\uBC1C\uD558\uAE30":"\uC0C8\uB85C \uCD9C\uBC1C":i==="exam"&&!t.exam?"\uC2DC\uD5D8 \uC2DC\uC791":"\uC5F0\uC2B5 \uC2DC\uC791",i==="free")return;let a=i==="exam"?V1:ka,o=i==="exam"?"exam":"park";if(r.replaceChildren(),a.forEach((l,c)=>{let u=document.createElement("li"),h=document.createElement("button"),d=document.createElement("small"),f=l.d;if(i==="exam"&&!c&&this.rec.best!==void 0&&(f+=` \xB7 \uCD5C\uACE0 ${this.rec.best}\uC810${this.rec.pass?" \uD569\uACA9":""}`),i==="park"){let p=this.rec["p"+c+(c?"-"+t.plevel:"")];p&&(f+=" \xB7 "+"\u2605".repeat(p))}h.textContent=l.n,d.textContent=f,h.append(d),h.setAttribute("aria-pressed",t[o]===c),h.onclick=()=>{t[o]=c,e(),n()},u.append(h),r.append(u)}),i==="park"&&t.park){let l=document.createElement("li");l.className="lvl",Vu.forEach((c,u)=>{let h=document.createElement("button");h.textContent=c,h.setAttribute("aria-pressed",t.plevel===u),h.onclick=()=>{t.plevel=u,e(),n()},l.append(h)}),r.append(l)}}buildDash(){let{cock:t}=this.g,e=Pn({side:xe}),n=this.dash=new Qe;this.arms=[[-.58,.6],[.12,.56]].map(([a,o])=>{let l=new Qe,c=new Qe;return l.position.set(a,.93,-1.19),l.rotation.x=.98,c.add(new te(new ce().box(0,o/2,0,.012,o,.012,"#0b0d12").box(0,o*.62,-.006,.02,o*.72,.01,"#14171d").geo(),e)),l.add(c),n.add(l),c}),this.lampM=new te(new ce().box(0,.975,-.8,.16,.07,.06,"#ff2a1c").geo(),_n()),n.add(this.lampM,new te(new ce().box(0,.935,-.8,.19,.02,.08,"#14171d").geo(),e)),this.rrt=new an(320,176,{depthBuffer:!0,stencilBuffer:!0});let i=this.rearQ=new te(new Ye(.305,.168),new An({map:this.rrt.texture}));i.position.set(.12,.9,-.7065);let r=i.geometry.attributes.uv;for(let a=0;a<4;a++)r.setX(a,1-r.getX(a));n.add(i),this.rcam=new Xe(82,320/176,.1,200),this.rcam.rotation.order="YXZ",this.rcam.layers.enable(1),t.g.add(n),this.lampM.visible=this.rearQ.visible=!1,this.wt=0}wipe(t){let e=this.wt%1;this.wt=this.g.st.wip||e>.02&&e+t*.85<1?e+t*.85:0;let n=(1-Math.cos(this.wt%1*Math.PI*2))/2;for(let i of this.arms)i.rotation.z=-1.5+n*1.75}build(){let{scene:t}=this.g;this.course=new Pc(t),this.map=new Cc(Be("#map")),this.x=new Dc(this.course,{toast:this.g.toast,say:a=>this.say(a),key:this.g.key,tone:a=>this.tone(a),done:a=>{clearTimeout(this.rt),this.rt=setTimeout(()=>this.on&&this.result(a),a.kind==="park"?900:1800)}});let e=14,n=e*2+3,i=this.guideL=new te(new he,new An({vertexColors:!0,depthTest:!1,side:xe})),r=[];for(let a=0;a<n;a++)r.push(a*4,a*4+1,a*4+2,a*4,a*4+2,a*4+3);for(let a of["position","color"])i.geometry.setAttribute(a,new Ce(new Float32Array(n*12),3));i.geometry.setIndex(r),i.frustumCulled=!1,i.renderOrder=20,i.visible=!1,this.course.scene.add(i),this.gn=e,this.ocam=new xr(-9,9,9,-9,1,60),this.ocam.layers.enable(1)}enter(){let{S:t,st:e,car:n,cock:i,model:r}=this.g;this.course||this.build(),this.on=!0,this.g.clear(),this.hist=[],n.roads=this.course.roads,this.home||(this.home=r.group.parent),this.course.scene.add(r.group),document.body.classList.add("examing"),Be("#result").hidden=!0,this.top=t.tab==="park",e.time=this.g.time(),this.x.begin(t.tab==="park"?"park":t.exam?"course":"exam",n,e,{type:t.park,level:t.park?t.plevel:1,dark:t.time!=="day"}),this.course.update(0,e.time,null),Be("#guide").textContent=""}leave(){if(clearTimeout(this.rt),Be("#result").hidden=!0,!this.on)return;let{car:t,model:e,roads:n,st:i}=this.g;this.on=!1,Be("#limit").style.display="",i.haz=i.high=!1,i.sig=0,t.roads=n,t.pf=null,t.surf=null,this.home.add(e.group),document.body.classList.remove("examing"),this.lampM.visible=this.rearQ.visible=!1,Be("#topv").style.display="none",Be("#guide").textContent="";try{speechSynthesis.cancel()}catch{}}get frozen(){return this.on&&!!this.x.over}back(){this.x.back(),this.g.clear()}say(t){let{S:e}=this.g;if(!(!e.sound||!e.voice||!window.speechSynthesis))try{let n=new SpeechSynthesisUtterance(t);n.lang="ko-KR",n.rate=1.05;let i=speechSynthesis.getVoices().find(r=>r.lang.replace("_","-").startsWith("ko"));i&&(n.voice=i),speechSynthesis.pending&&speechSynthesis.cancel(),speechSynthesis.speak(n)}catch{}}tone(t){if(!this.g.S.sound)return;let e={ok:[[880,.12,.12],[1320,.12,.18,120]],bad:[[330,.2,.16],[247,.2,.3,150]],siren:[[960,.2,.22],[720,.2,.24,230]],pass:[[660,.16,.15],[880,.16,.15,150],[1320,.16,.4,300]],fail:[[392,.2,.25],[262,.2,.5,240]]}[t]||[];for(let[n,i,r,a]of e)a?setTimeout(()=>this.g.snd.tick(n,i,r),a):this.g.snd.tick(n,i,r)}update(t){let{car:e,st:n,inp:i}=this.g;n.time=this.g.time(),this.x.update(t,i,!Be("#touch").hidden),this.course.update(t,n.time,e),this.lampM.visible=this.x.lampOn&&n.time*4%1<.6}ui(){let{x:t}=this,{car:e,S:n}=this.g;this.map.draw(e.x,e.z,e.th),Be("#rname").textContent=t.title;let i=Be("#limit");i.textContent=20,i.style.display=t.kind==="park"?"none":"",i.classList.toggle("over",Math.abs(e.v)*3.6>20.6&&!t.inAcc),Be("#score").textContent=t.kind==="park"?`${Hs(t.t)} \xB7 ${t.type?"\uBD80\uB52A\uD798":"\uC2E4\uC218"} ${t.hits}`:t.ph==="ready"?"100\uC810\uC5D0\uC11C \uC2DC\uC791\uD574\uC694":`${t.score}\uC810 \xB7 \uB0A8\uC740 \uC2DC\uAC04 ${Hs(Wu+t.overT-t.t)}`;let r=Be("#guide");r.textContent!==t.guide&&(r.textContent=t.guide)}render(){let{r:t,cam:e,cock:n,car:i,st:r,S:a,model:o,inp:l}=this.g,c=this.course.scene,u=a.view==="cockpit",h=t.getContext();if(this.f=(this.f||0)+1,o.update(i,r),o.group.visible=!0,u){n.renderMirrors(t,c,i,a.quality==="low"?this.f&1:a.quality==="high"?2:1,o);let p=i.gear==="R";this.rearQ.visible=p,p&&(a.quality==="high"||this.f&1)&&this.rear(t,c,i,l,o)}o.group.visible=a.view==="chase",t.clear(),u&&(h.depthRange(0,.02),t.render(n.scene,n.cam),h.depthRange(.02,1)),t.render(c,e),u&&h.depthRange(0,1);let d=Be("#topv"),f=this.top&&!this.x.over;if(d.style.display=f?"block":"none",f){let p=innerWidth,v=innerHeight,m=Math.round(Math.min(236,p*.27,v*.36)),g=p-16-m,y;this.tz!==m&&(this.tz=m,d.style.width=d.style.height=m+"px");let T=u&&v>520,S=T?Be("#touch").hidden?14:122:66,w=T?16:g;d.style.left=w+"px",d.style.top=S+"px",y=v-S-m;let b=this.ocam,x=Math.sin(i.th),M=-Math.cos(i.th);b.position.set(i.x,40,i.z),b.up.set(x,0,M),b.lookAt(i.x,0,i.z),b.updateMatrixWorld(),o.group.visible=!0;let I=this.course.sky;I&&(I.visible=!1);let _=ue.uFogD.value;ue.uFogD.value=1e6,t.setViewport(w,y,m,m),t.setScissor(w,y,m,m),t.setScissorTest(!0),t.clear(!0,!0,!0),t.render(c,b),t.setScissorTest(!1),t.setViewport(0,0,p,v),I&&(I.visible=!0),ue.uFogD.value=_,o.group.visible=a.view==="chase"}}rear(t,e,n,i,r){let a=this.rcam,o=Math.sin(n.th),l=Math.cos(n.th),c=(b,x)=>[n.x+o*x+l*b,n.z-l*x+o*b],[u,h]=c(0,-2.34);a.position.set(u,n.y+.98,h),a.rotation.set(-.62,-n.th+Math.PI,0),a.updateMatrixWorld();let d=this.guideL.geometry.attributes.position,f=this.guideL.geometry.attributes.color,p=i.steer*.6,v=Math.tan(p)/2.7,m=0,g=(b,x,M,I)=>{let _=Math.hypot(x[0]-b[0],x[1]-b[1])||1,A=-(x[1]-b[1])/_*I,L=(x[0]-b[0])/_*I;for(let[R,N]of[[b,1],[b,-1],[x,-1],[x,1]])d.setXYZ(m,R[0]+A*N,n.y+.03,R[1]+L*N),f.setXYZ(m++,...M)},y=(b,x)=>{let M=-v*x,I=Math.abs(v)<.001?[0,-x]:[(1-Math.cos(M))/v,Math.sin(M)/v];return c(I[0]+b*Math.cos(M)-1.02*Math.sin(M),-1.32+I[1]-b*Math.sin(M)-1.02*Math.cos(M))},T=[1,.2,.15],S=[1,.8,.2],w=[.3,1,.5];for(let b of[-.95,.95])for(let x=0;x<this.gn;x++){let M=.1+x*.28,I=M+.28;g(y(b,M),y(b,I),M<.6?T:M<1.7?S:w,.035)}for(let[b,x]of[[.5,T],[1.5,S],[3,w]])g(y(-.95,b),y(.95,b),x,.03);d.needsUpdate=f.needsUpdate=!0,r.group.visible=!1,this.guideL.visible=!0,t.setRenderTarget(this.rrt),t.clear(),t.render(e,a),t.setRenderTarget(null),this.guideL.visible=!1}result(t){let{S:e,start:n,menu:i}=this.g,r=Be("#result .sheet"),a=(h,d,f)=>{let p=document.createElement(h);return d&&(p.className=d),f!==void 0&&(p.textContent=f),p};r.replaceChildren();let o=a("div","top"),l=a("div"),c=a("div","bt"),u=(h,d)=>{let f=a("button","",h);return f.onclick=d,c.append(f),f};if(t.kind==="park"){let h="p"+t.type+(t.type?"-"+t.level:""),d=t.type<3?t.type+1:0;this.rec[h]=Math.max(this.rec[h]||0,t.stars),r.className="sheet"+(t.stars?"":" bad"),l.append(a("h3","",t.stars===3?"\uC644\uBCBD\uD574\uC694":t.stars===2?"\uC798\uD588\uC5B4\uC694":t.stars?"\uC8FC\uCC28 \uC644\uB8CC":"\uB2E4\uC2DC \uD574 \uBD10\uC694"),a("p","",ka[t.type].n+(t.type?" \xB7 "+Vu[t.level]:"")));let f=a("div","stars","\u2605".repeat(t.stars));f.append(a("i","","\u2605".repeat(3-t.stars))),f.setAttribute("aria-label",`\uBCC4 ${t.stars}\uAC1C`),o.append(l,f);let p=a("ol"),v=(m,g)=>{let y=a("li");y.style.gridTemplateColumns="1fr auto",y.append(a("span","",m),a("span","",g)),p.append(y)};v("\uAC78\uB9B0 \uC2DC\uAC04",Hs(t.t)),t.type?(v("\uAE30\uC6B8\uAE30",t.ang.toFixed(1)+"\xB0"),v(t.type===3?"\uC5F0\uC11D\uACFC \uAC70\uB9AC":"\uAC00\uC6B4\uB370\uC5D0\uC11C \uBC97\uC5B4\uB0A8",Math.round(t.lat*100)+" cm"),v("\uBD80\uB52A\uD798",t.hits+"\uBC88")):(v("\uD655\uC778\uC120",t.ok?"\uB2FF\uC74C":"\uC548 \uB2FF\uC74C"),v("\uAC80\uC9C0\uC120 \uC811\uCD09 \uB4F1 \uC2E4\uC218",t.hits+"\uBC88")),v("\uC55E\uB4A4\uB85C \uBC14\uAFBC \uD69F\uC218",t.moves+"\uBC88"),r.append(o,p,c),u("\uB2E4\uC2DC \uD558\uAE30",()=>n(!0)),u("\uB2E4\uC74C: "+ka[d].n,()=>{e.park=d,this.g.save(),this.g.syncMenu(),n(!0)})}else{let h=t.kind==="exam";h&&(t.why||(this.rec.best=Math.max(this.rec.best||0,t.score)),t.ok&&(this.rec.pass=1)),r.className="sheet"+(t.ok?"":" bad"),l.append(a("h3","",h?t.ok?"\uD569\uACA9":t.why?"\uC2E4\uACA9":"\uBD88\uD569\uACA9":"\uC5F0\uC2B5 \uB05D"),a("p","",t.why||(h?"2\uC885 \uBCF4\uD1B5 \uC7A5\uB0B4 \uAE30\uB2A5\uC2DC\uD5D8":t.log.some(p=>p.dq)?"\uC2DC\uD5D8\uC774\uB77C\uBA74 \uC2E4\uACA9\uC774\uC5D0\uC694":t.ok?"\uC2DC\uD5D8\uC774\uB77C\uBA74 \uD569\uACA9\uC774\uC5D0\uC694":"\uC2DC\uD5D8\uC774\uB77C\uBA74 \uBD88\uD569\uACA9\uC774\uC5D0\uC694")));let d=a("div","big",String(t.score));d.append(a("small","","\uC810")),o.append(l,d);let f=a("ol");for(let p of t.log){let v=a("li");v.append(a("time","",Hs(p.t)),a("span","",p.m),a("b","",p.dq?"\uC2E4\uACA9":`-${p.n}`)),f.append(v)}r.append(o),t.log.length?r.append(f):r.append(a("p","","\uAC10\uC810\uC774 \uD558\uB098\uB3C4 \uC5C6\uC5B4\uC694.")),r.append(c),u(h?"\uB2E4\uC2DC \uC2DC\uD5D8 \uBCF4\uAE30":"\uB2E4\uC2DC \uC5F0\uC2B5\uD558\uAE30",()=>n(!0)),h&&u(t.ok?"\uC8FC\uCC28 \uC5F0\uC2B5 \uD558\uAE30":"\uCF54\uC2A4 \uC5F0\uC2B5 \uD558\uAE30",()=>{t.ok?e.tab="park":e.exam=1,this.g.save(),this.g.syncMenu(),n(!0)})}u("\uBA54\uB274",()=>{Be("#result").hidden=!0,i()});try{localStorage.setItem("busan-drive-exam",JSON.stringify(this.rec))}catch{}Be("#result").hidden=!1,Be("#guide").textContent="",c.firstChild.focus()}};var Xp=[["\uC6B4\uC804",[["up","\uAC00\uC18D","ArrowUp","KeyW"],["dn","\uBE0C\uB808\uC774\uD06C","ArrowDown","KeyS"],["lt","\uD578\uB4E4 \uC67C\uCABD","ArrowLeft","KeyA"],["rt","\uD578\uB4E4 \uC624\uB978\uCABD","ArrowRight","KeyD"],["engine","\uC2DC\uB3D9","KeyE"],["gup","\uAE30\uC5B4 \uC5C5","ShiftLeft","ShiftRight"],["gdn","\uAE30\uC5B4 \uB2E4\uC6B4","KeyQ"],["gP","\uAE30\uC5B4 P","Digit1"],["gR","\uAE30\uC5B4 R","Digit2"],["gN","\uAE30\uC5B4 N","Digit3"],["gD","\uAE30\uC5B4 D","Digit4"],["hand","\uC8FC\uCC28 \uBE0C\uB808\uC774\uD06C","Space"],["eb","\uC5D4\uC9C4 \uBE0C\uB808\uC774\uD06C","KeyB"],["cruise","\uD06C\uB8E8\uC988 \uCEE8\uD2B8\uB864","KeyT"],["belt","\uC548\uC804\uB760 (\uC2DC\uD5D8)","KeyV"]]],["\uB4F1\uD654\uC640 \uC18C\uB9AC",[["left","\uC67C\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1","BracketLeft"],["right","\uC624\uB978\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1","BracketRight"],["haz","\uBE44\uC0C1\uB4F1","KeyF"],["light","\uC804\uC870\uB4F1","KeyL"],["high","\uC0C1\uD5A5\uB4F1","KeyK"],["flash","\uD558\uC774\uBE54 (\uB204\uB974\uB294 \uB3D9\uC548)","KeyJ"],["horn","\uACBD\uC801","KeyH"],["wiper","\uC640\uC774\uD37C","KeyP"]]],["\uD654\uBA74",[["cam","\uC2DC\uC810 \uBC14\uAFB8\uAE30","KeyC"],["ll","\uC67C\uCABD \uBCF4\uAE30","KeyZ"],["lr","\uC624\uB978\uCABD \uBCF4\uAE30","KeyX"],["disp","\uACC4\uAE30\uD310 \uC815\uBCF4","KeyI"],["topv","\uC704\uC5D0\uC11C \uBCF4\uAE30 (\uC2DC\uD5D8\xB7\uC8FC\uCC28)","KeyY"],["road","\uB3C4\uB85C\uB85C \uB3CC\uC544\uAC00\uAE30","KeyR"],["mirror","\uAC70\uC6B8 \uACE0\uB974\uAE30","KeyG"],["atlas","\uC804\uCCB4 \uC9C0\uB3C4","KeyM"]]],["\uAC70\uC6B8\uC744 \uACE0\uB978 \uB3D9\uC548",[["mi","\uAC70\uC6B8 \uC704\uB85C","KeyI"],["mk","\uAC70\uC6B8 \uC544\uB798\uB85C","KeyK"],["mj","\uAC70\uC6B8 \uC67C\uCABD","KeyJ"],["ml","\uAC70\uC6B8 \uC624\uB978\uCABD","KeyL"]]]],Xu=Xp.flatMap(([,s])=>s),qu=new Set(["mi","mk","mj","ml"]),W1={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Space:"Space",ShiftLeft:"Shift",ShiftRight:"\uC624\uB978\uCABD Shift",ControlLeft:"Ctrl",ControlRight:"\uC624\uB978\uCABD Ctrl",BracketLeft:"[",BracketRight:"]",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backslash:"\\",Minus:"-",Equal:"=",Backquote:"`",Enter:"Enter",Tab:"Tab",CapsLock:"Caps",Backspace:"Backspace"},Fc=s=>s?W1[s]||s.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"\uC22B\uC790\uD310 "):"\uC5C6\uC74C",X1=new Set(["Escape","MetaLeft","MetaRight","OSLeft","OSRight","AltLeft","AltRight","ContextMenu","F5","F11","F12"]),Oc=class{constructor(t,e,n){this.S=t,this.save=e,this.box=n,this.down=new Set,this.wait=null,this.bad="",(!t.keys||typeof t.keys!="object")&&(t.keys={}),this.index(),this.draw()}of(t){let e=Xu.find(n=>n[0]===t);return this.S.keys[t]||[e[2]||null,e[3]||null]}index(){this.map=new Map,this.mmap=new Map;for(let[t]of Xu)for(let e of this.of(t))e&&(qu.has(t)?this.mmap:this.map).set(e,t);this.ctrl=[...this.map.keys()].some(t=>t.startsWith("Control"))}act(t,e){return e&&this.mmap.get(t)||this.map.get(t)}has(t,e){for(let n of this.down)if(this.act(n,e)===t)return!0;return!1}name(t){let[e,n]=this.of(t);return Fc(e||n)}set(t,e,n){if(this.bad="",X1.has(n)){this.bad="\uC774 \uD0A4\uB294 \uBE0C\uB77C\uC6B0\uC800\uB098 \uBA54\uB274\uAC00 \uC4F0\uACE0 \uC788\uC5B4\uC11C \uACE0\uB97C \uC218 \uC5C6\uC5B4\uC694.";return}if(n)for(let[r,a]of Xu){if(qu.has(r)!==qu.has(t))continue;let o=[...this.of(r)],l=!1;o.forEach((c,u)=>{c===n&&!(r===t&&u===e)&&(o[u]=null,l=!0,r!==t&&(this.bad=`\u2018${a}\u2019\uC5D0 \uC788\uB358 ${Fc(n)} \uD0A4\uB97C \uC62E\uACBC\uC5B4\uC694.`))}),l&&(this.S.keys[r]=o)}let i=[...this.of(t)];i[e]=n,this.S.keys[t]=i,n?.startsWith("Control")&&(this.bad+=" Ctrl\uC744 \uB204\uB978 \uCC44 W\uB97C \uB204\uB974\uBA74 \uBE0C\uB77C\uC6B0\uC800\uAC00 \uD0ED\uC744 \uB2EB\uC73C\uB824\uACE0 \uD574\uC694. \uAC00\uC18D\uC740 \u2191 \uD0A4\uB85C \uD558\uB294 \uAC8C \uC548\uC804\uD574\uC694."),this.index(),this.save()}listen(t){if(!this.wait)return!1;if(t.preventDefault(),t.repeat)return!0;let[e,n]=this.wait;return this.wait=null,t.code!=="Escape"&&this.set(e,n,t.code==="Backspace"||t.code==="Delete"?null:t.code),this.draw([e,n]),!0}stop(){this.wait&&(this.wait=null,this.draw())}draw(t){let e=this.box,n=(a,o,l)=>{let c=document.createElement(a);return o&&(c.className=o),l!==void 0&&(c.textContent=l),c};e.replaceChildren(),e.append(n("p","kh","\uCE78\uC744 \uB204\uB974\uACE0 \uC4F0\uACE0 \uC2F6\uC740 \uD0A4\uB97C \uB204\uB974\uC138\uC694. Backspace\uB294 \uBE44\uC6B0\uAE30, Esc\uB294 \uCDE8\uC18C\uC608\uC694."));let i=n("p","km",this.bad);i.setAttribute("role","status"),i.hidden=!this.bad;for(let[a,o]of Xp){let l=n("div","kt");l.append(n("b","",a),n("i","","\uAE30\uBCF8"),n("i","","\uBCF4\uC870"));for(let[c,u]of o)l.append(n("span","",u)),this.of(c).slice(0,2).forEach((h,d)=>{let f=this.wait&&this.wait[0]===c&&this.wait[1]===d,p=n("button",f?"w":h?"":"no",f?"\uD0A4 \uB204\uB974\uAE30":h?Fc(h):"\uC5C6\uC74C");p.setAttribute("aria-label",`${u} ${d?"\uBCF4\uC870":"\uAE30\uBCF8"} \uD0A4: ${Fc(h)}`),p.onclick=()=>{this.bad="",this.wait=[c,d],this.draw([c,d])},t&&t[0]===c&&t[1]===d&&(this.fb=p),l.append(p)});e.append(l)}let r=n("button","kr","\uCC98\uC74C \uD0A4 \uBC30\uCE58\uB85C \uB418\uB3CC\uB9AC\uAE30");if(r.onclick=()=>{this.S.keys={},this.wait=null,this.bad="\uCC98\uC74C \uD0A4 \uBC30\uCE58\uB85C \uB418\uB3CC\uB838\uC5B4\uC694.",this.index(),this.save(),this.draw()},e.append(r),this.fb){this.fb.focus({preventScroll:!0});let a=this.fb;if(this.fb=null,this.bad){i.style.gridColumn="1/-1";let o=a;for(;o.previousElementSibling&&o.tagName!=="SPAN";)o=o.previousElementSibling;o.before(i)}}else e.children[0].after(i)}};var Yu=[129.1415,35.1535],q1=111320*Math.cos(Yu[1]*Math.PI/180)*1.0012,Y1=110950,Zu=(s,t)=>[(s-Yu[0])*q1,-(t-Yu[1])*Y1],Z1=[["\uD574\uC6B4\uB300",129.16,35.163,1],["\uAD11\uC548\uB9AC",129.118,35.153,1],["\uC13C\uD140\uC2DC\uD2F0",129.131,35.169,1],["\uB9C8\uB9B0\uC2DC\uD2F0",129.1435,35.157],["\uC218\uC601",129.1145,35.1665],["\uAD11\uC548\uB300\uAD50",129.1275,35.1455],["\uC11C\uBA74",129.0593,35.1577,1],["\uBD80\uC0B0\uC5ED",129.0403,35.115,1],["\uB0A8\uD3EC\uB3D9",129.03,35.098,1],["\uC601\uB3C4",129.065,35.09,1],["\uD0DC\uC885\uB300",129.0845,35.053],["\uC624\uB959\uB3C4",129.124,35.101],["\uC5F0\uC0B0\uB3D9",129.0815,35.186],["\uB3D9\uB798",129.0785,35.205,1],["\uBD80\uC0B0\uB300",129.0845,35.23],["\uB178\uD3EC",129.095,35.2838,1],["\uB355\uCC9C",129.005,35.2105],["\uAD6C\uD3EC",128.997,35.205,1],["\uC0AC\uC0C1",128.985,35.1625,1],["\uAE40\uD574\uACF5\uD56D",128.9485,35.173,1],["\uD558\uB2E8",128.9667,35.1063,1],["\uB2E4\uB300\uD3EC",128.966,35.047,1],["\uBA85\uC9C0",128.925,35.093,1],["\uC1A1\uC815",129.2,35.1785,1],["\uAE30\uC7A5",129.2135,35.244,1],["\uC815\uAD00",129.18,35.325,1]],Jn=1500,$1=[["#ffb45c",5,15],["#d5dcfa",4,13],["#a3afe0",2.6,8],["#56639f",1.2,6]],Ha=(s,t,e)=>s<t?t:s>e?e:s,Bc=class{constructor(t,e){this.src=t,this.on=e,this.open=!1,this.car=null,this.pin=null,this.pt=new Map;let n=this.el=document.createElement("div");n.id="atlas",n.hidden=!0,n.setAttribute("role","dialog"),n.setAttribute("aria-label","\uC804\uCCB4 \uC9C0\uB3C4"),n.innerHTML='<canvas tabindex="0" aria-label="\uBD80\uC0B0 \uC9C0\uB3C4"></canvas><div class="at"><button data-m="close">\uB2EB\uAE30</button></div><div class="az"><button data-m="in" aria-label="\uD06C\uAC8C">+</button><button data-m="out" aria-label="\uC791\uAC8C">\u2212</button><button data-m="all">\uC804\uCCB4</button><button data-m="me">\uB0B4 \uCC28</button></div><div class="ag" hidden><span></span><button data-m="go">\uC5EC\uAE30\uC11C \uB2EC\uB9AC\uAE30</button></div>',document.body.append(n),this.c=n.querySelector("canvas"),this.box=n.querySelector(".ag");for(let a of n.querySelectorAll("button"))a.onclick=()=>this.act(a.dataset.m);let i=this.c;i.addEventListener("wheel",a=>{a.preventDefault(),this.zoom(Math.exp(-a.deltaY*.0015),a.offsetX,a.offsetY)},{passive:!1}),i.addEventListener("pointerdown",a=>{i.setPointerCapture(a.pointerId),this.pt.set(a.pointerId,[a.offsetX,a.offsetY]),this.pt.size===1?this.tap=[a.offsetX,a.offsetY]:this.tap=null}),i.addEventListener("pointermove",a=>{let o=this.pt.get(a.pointerId);if(!o)return;let l=a.offsetX,c=a.offsetY;if(this.pt.size===2){let u=[...this.pt].find(([f])=>f!==a.pointerId)[1],h=Math.hypot(o[0]-u[0],o[1]-u[1])||1,d=Math.hypot(l-u[0],c-u[1])||1;this.zoom(d/h,(l+u[0])/2,(c+u[1])/2),this.x-=(l-o[0])/2/this.k,this.z-=(c-o[1])/2/this.k}else this.tap&&Math.hypot(l-this.tap[0],c-this.tap[1])>7&&(this.tap=null),this.tap||(this.x-=(l-o[0])/this.k,this.z-=(c-o[1])/this.k);o[0]=l,o[1]=c,this.ask()});let r=a=>{this.pt.delete(a.pointerId)&&a.type==="pointerup"&&this.tap&&!this.pt.size&&this.pick(a.offsetX,a.offsetY)};i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r),addEventListener("resize",()=>this.open&&this.size())}build(){var h;let{roads:t}=this.src,e=t.p;this.cells=new Map;let n=(d,f)=>{let p=Math.floor(d/Jn)+"_"+Math.floor(f/Jn),v=this.cells.get(p);return v||this.cells.set(p,v={i:Math.floor(d/Jn),j:Math.floor(f/Jn),p:[null,null,null,null],n:[]}),v};for(let d of t.edges){let f=Math.min(3,d.cls),p=(d.o+(d.n>>1))*3,v=n(e[p],e[p+2]),m=(h=v.p)[f]||(h[f]=new Path2D);for(let g=0;g<d.n;g++){let y=(d.o+g)*3;m[g?"lineTo":"moveTo"](e[y],e[y+2])}d.name&&!d.link&&d.len>60&&v.n.push(d)}for(let d of this.cells.values())d.n.sort((f,p)=>f.cls-p.cls||p.len-f.len);let[i,r,a,o]=this.src.dom,l=this.lk=Math.min(.25,3e3/Math.max(a-i,o-r)),c=this.land=document.createElement("canvas");c.width=(a-i)*l,c.height=(o-r)*l;let u=c.getContext("2d");u.setTransform(l,0,0,l,-i*l,-r*l),this.src.land(u)}show(t){this.cells||this.build(),this.car=t,this.open=!0,this.el.querySelector("[data-m=me]").hidden=!t,this.el.hidden=!1,this.setPin(null),this.size(),(this.k===void 0||!t)&&this.fit(),t&&(this.x=t.x,this.z=t.z,this.k=Math.max(this.k,this.k0*2)),this.keep(),this.ask(),this.c.focus()}hide(){this.open=!1,this.el.hidden=!0,this.pt.clear()}size(){let t=Math.min(devicePixelRatio||1,2);this.w=innerWidth,this.h=innerHeight,this.r=t,this.c.width=this.w*t,this.c.height=this.h*t;let[e,n,i,r]=this.src.dom;this.k0=Math.min(this.w/(i-e),this.h/(r-n))*.94,this.ask()}fit(){let[t,e,n,i]=this.src.dom;this.x=(t+n)/2,this.z=(e+i)/2,this.k=this.k0}keep(){let[t,e,n,i]=this.src.dom;this.k=Ha(this.k,this.k0*.8,2.5),this.x=Ha(this.x,t,n),this.z=Ha(this.z,e,i)}zoom(t,e,n){let i=this.x+(e-this.w/2)/this.k,r=this.z+(n-this.h/2)/this.k;this.k*=t,this.keep(),this.x=i-(e-this.w/2)/this.k,this.z=r-(n-this.h/2)/this.k,this.ask()}act(t){if(t==="close")return this.on.close();if(t==="go")return this.pin&&this.on.go(this.pin);t==="in"||t==="out"?this.zoom(t==="in"?1.6:1/1.6,this.w/2,this.h/2):t==="all"?this.fit():this.car&&(this.x=this.car.x,this.z=this.car.z,this.k=Math.max(this.k,.22)),this.ask()}key(t){let e=90/this.k,n={ArrowLeft:[-e,0],ArrowRight:[e,0],ArrowUp:[0,-e],ArrowDown:[0,e]}[t.code];if(n)this.x+=n[0],this.z+=n[1],this.keep(),this.ask();else if(t.key==="+"||t.key==="=")this.act("in");else if(t.key==="-")this.act("out");else if(t.code==="Enter"&&this.pin&&t.target.tagName!=="BUTTON")this.act("go");else return!1;return t.preventDefault(),!0}pick(t,e){let n=this.x+(t-this.w/2)/this.k,i=this.z+(e-this.h/2)/this.k,{roads:r}=this.src,a=r.p,o=null,l=Math.max(60,26/this.k),c=Math.floor(n/Jn),u=Math.floor(i/Jn);for(let h of r.edges){let d=Math.min(3,h.cls),f=(h.o+(h.n>>1))*3;if(!(Math.abs(Math.floor(a[f]/Jn)-c)>1||Math.abs(Math.floor(a[f+2]/Jn)-u)>1||h.link||h.len<25||!this.seen(d)))for(let p=1;p<h.n;p++){let v=(h.o+p)*3,m=a[v-3],g=a[v-1],y=a[v]-m,T=a[v+2]-g,S=Ha(((n-m)*y+(i-g)*T)/(y*y+T*T||1),0,1),w=Math.hypot(n-m-y*S,i-g-T*S);w<l&&(l=w,o={x:m+y*S,z:g+T*S,e:h,s:r.cum[h.o+p-1]+Math.hypot(y,T)*S})}}this.setPin(o)}setPin(t){this.pin=t,this.box.hidden=!t,t&&(this.box.firstChild.textContent=t.e.name||"\uC774\uB984 \uC5C6\uB294 \uAE38"),this.ask()}seen(t){return t<2||t===2&&this.k>.035||this.k>.11}ask(){!this.rq&&this.open&&(this.rq=requestAnimationFrame(()=>{this.rq=0,this.open&&this.draw()}))}draw(){let t=this.c.getContext("2d"),{w:e,h:n,k:i,r}=this,a=w=>(w-this.x)*i+e/2,o=w=>(w-this.z)*i+n/2,[l,c,u,h]=this.src.dom;t.setTransform(r,0,0,r,0,0),t.fillStyle="#0a1233",t.fillRect(0,0,e,n),t.drawImage(this.land,a(l),o(c),(u-l)*i,(h-c)*i);let d=Math.floor((this.x-e/2/i)/Jn)-1,f=Math.floor((this.x+e/2/i)/Jn)+1,p=Math.floor((this.z-n/2/i)/Jn)-1,v=Math.floor((this.z+n/2/i)/Jn)+1,m=[...this.cells.values()].filter(w=>w.i>=d&&w.i<=f&&w.j>=p&&w.j<=v);t.setTransform(r*i,0,0,r*i,r*(e/2-this.x*i),r*(n/2-this.z*i)),t.lineCap=t.lineJoin="round";for(let w=3;w>=0;w--){if(!this.seen(w))continue;let[b,x,M]=$1[w],I=Math.max(M*.8,x*Ha(i/.25,.3,1)/i);for(let _ of i>.12&&w<3?[0,1]:[1]){t.strokeStyle=_?b:"#101842",t.lineWidth=_?I:I+2.4/i;for(let A of m)A.p[w]&&t.stroke(A.p[w])}}t.setTransform(r,0,0,r,0,0),t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";let g=[],y=(w,b,x,M,I,_)=>{t.font=M;let A=t.measureText(w).width/2+5,L=I/2+4;return b+A<0||b-A>e||x<-L||x>n+L||g.some(R=>Math.abs(R[0]-b)<R[2]+A&&Math.abs(R[1]-x)<R[3]+L)?!1:(g.push([b,x,A,L]),t.lineWidth=4,t.strokeStyle="rgba(10,15,42,.88)",t.strokeText(w,b,x),t.fillStyle=_,t.fillText(w,b,x),!0)};this.car&&g.push([a(this.car.x),o(this.car.z),14,14]);for(let[w,b,x,M]of[...Z1].sort((I,_)=>(_[3]||0)-(I[3]||0))){let[I,_]=Zu(b,x);if(I<l||I>u||_<c||_>h||!M&&i<.06)continue;let A=M?21:16;y(w,a(I),o(_),`400 ${A}px DoHyeonS,sans-serif`,A,"#eaeeff")}if(i>.1){let w={},b=new Map;for(let x=0;x<=(i>.5?3:i>.22?2:1);x++)for(let M of m)for(let I of M.n){if(Math.min(3,I.cls)!==x||I.len*i<(x?34:50))continue;this.src.roads.at(I,I.len/2,w);let _=a(w.x),A=o(w.z),L=b.get(I.name)||[];L.some(R=>Math.hypot(R[0]-_,R[1]-A)<260)||y(I.name,_,A,"500 13px PlexKR,sans-serif",13,"#ffd9a0")&&(L.push([_,A]),b.set(I.name,L))}}if(this.pin){let w=a(this.pin.x),b=o(this.pin.z);t.fillStyle="#fff",t.strokeStyle="#ff7a1a",t.lineWidth=4,t.beginPath(),t.arc(w,b,8,0,7),t.fill(),t.stroke()}this.car&&(t.save(),t.translate(a(this.car.x),o(this.car.z)),t.rotate(this.car.th),t.fillStyle="#ff7a1a",t.strokeStyle="#fff",t.lineWidth=2.5,t.beginPath(),t.moveTo(0,-14),t.lineTo(10,11),t.lineTo(0,5),t.lineTo(-10,11),t.closePath(),t.stroke(),t.fill(),t.restore());let T=[50,100,200,500,1e3,2e3,5e3,1e4].find(w=>w*i>60)||1e4,S=T*i;t.fillStyle="#eaeeff",t.fillRect(18,n-24,S,3),t.textAlign="left",t.font="500 13px PlexKR,sans-serif",t.fillText(T<1e3?T+" m":T/1e3+" km",18,n-36)}};function qp(s,t){return e=>{for(let[n,i]of[["land","#1d2856"],["green","#1c3d42"],["sand","#6d6650"],["out","#111a3d"]])e.fillStyle=i,e.fill(t(s,n),"evenodd")}}var le=s=>document.querySelector(s),Lr=s=>[...document.querySelectorAll(s)],tm=[{n:"\uAD11\uC548\uB9AC \uD574\uBCC0",d:"\uAD11\uC548\uB300\uAD50\uB97C \uBCF4\uBA70 \uD574\uBCC0\uB85C \uB2EC\uB9AC\uAE30",at:[129.1176,35.1518],road:"\uAD11\uC548\uD574\uBCC0\uB85C",h:30},{n:"\uAD11\uC548\uB300\uAD50",d:"\uBC14\uB2E4 \uC704 \uBCF5\uCE35 \uB2E4\uB9AC, \uD574\uC6B4\uB300 \uBC29\uD5A5",at:[129.1215,35.1405],road:"\uAD11\uC548\uB300\uB85C",h:40},{n:"\uD574\uC6B4\uB300 \uD574\uC218\uC695\uC7A5",d:"\uBC31\uC0AC\uC7A5 \uC606 \uD574\uC6B4\uB300\uD574\uBCC0\uB85C",at:[129.159,35.16],road:"\uD574\uC6B4\uB300\uD574\uBCC0\uB85C",h:80},{n:"\uB9C8\uB9B0\uC2DC\uD2F0",d:"\uCD08\uACE0\uCE35 \uBE4C\uB529 \uC0AC\uC774 \uBC14\uB451\uD310 \uAE38",at:[129.1435,35.158],road:"",h:120},{n:"\uC13C\uD140\uC2DC\uD2F0",d:"\uBCA1\uC2A4\uCF54\uC640 \uC601\uD654\uC758\uC804\uB2F9 \uC55E \uD070\uAE38",at:[129.13,35.17],road:"\uC13C\uD140\uB0A8\uB300\uB85C",h:60},{n:"\uC11C\uBA74",d:"\uBD80\uC0B0 \uD55C\uAC00\uC6B4\uB370, \uC911\uC559\uB300\uB85C",at:[129.059,35.156],road:"\uC911\uC559\uB300\uB85C",h:0},{n:"\uBD80\uC0B0\uC5ED",d:"\uC5ED \uC55E \uC911\uC559\uB300\uB85C\uC5D0\uC11C \uB0A8\uD3EC\uB3D9\uC73C\uB85C",at:[129.0405,35.115],road:"\uC911\uC559\uB300\uB85C",h:200},{n:"\uC601\uB3C4",d:"\uD0DC\uC885\uB300\uB85C \uAC00\uB294 \uD0DC\uC885\uB85C",at:[129.069,35.08],road:"\uD0DC\uC885\uB85C",h:150},{n:"\uB3D9\uB798",d:"\uCDA9\uB82C\uB300\uB85C\uC640 \uB3D9\uB798\uC5ED \uB458\uB808",at:[129.079,35.205],road:"\uCDA9\uB82C\uB300\uB85C",h:90},{n:"\uAE40\uD574\uACF5\uD56D",d:"\uACF5\uD56D \uC55E \uACF5\uD56D\uB85C",at:[128.953,35.172],road:"\uACF5\uD56D\uB85C",h:180},{n:"\uB2E4\uB300\uD3EC",d:"\uB099\uB3D9\uAC15 \uD558\uAD6C\uC640 \uB2E4\uB300\uB85C",at:[128.968,35.056],road:"\uB2E4\uB300\uB85C",h:180},{n:"\uAE30\uC7A5",d:"\uB3D9\uCABD \uBC14\uB2F7\uAC00\uB85C \uAC00\uB294 \uAE30\uC7A5\uB300\uB85C",at:[129.215,35.244],road:"\uAE30\uC7A5\uB300\uB85C",h:20}],em=["#e8ebee","#23262b","#ff7a1a","#2456a6","#b3202a","#8fa39a"],K1=[["time","\uC2DC\uAC04",[["day","\uB0AE"],["dusk","\uB178\uC744"],["night","\uBC24"]]],["traffic","\uB2E4\uB978 \uCC28",[[0,"\uC5C6\uC74C"],[30,"\uC801\uAC8C"],[56,"\uBCF4\uD1B5"],[90,"\uB9CE\uC774"]]],["view","\uC2DC\uC810",[["cockpit","\uC6B4\uC804\uC11D"],["chase","\uB4A4\uC5D0\uC11C"],["hood","\uC55E"]]],["color","\uCC28 \uC0C9\uC0C1",em.map(s=>[s,s])],["rules","\uC704\uBC18 \uAC10\uC810",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["damage","\uCDA9\uB3CC \uD30C\uC190",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["touch","\uD130\uCE58 \uC870\uC791",[["auto","\uC790\uB3D9"],["on","\uCF1C\uAE30"],["off","\uB044\uAE30"]]],["pedal","\uD130\uCE58 \uD398\uB2EC",[["slide","\uC2AC\uB77C\uC774\uB4DC"],["button","\uBC84\uD2BC"]]],["quality","\uD654\uC9C8",[["auto","\uC790\uB3D9"],["low","\uB0AE\uC74C"],["mid","\uBCF4\uD1B5"],["high","\uB192\uC74C"]]],["mirror","\uAC70\uC6B8 \uD654\uC9C8",[[128,"\uB0AE\uC74C"],[256,"\uBCF4\uD1B5"],[384,"\uB192\uC74C"]]],["sound","\uC18C\uB9AC",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["turnlook","\uD68C\uC804\uD560 \uB54C \uC2DC\uC810",[[1,"\uB530\uB77C \uB3CC\uAE30"],[0,"\uACE0\uC815"]]],["fps","\uD504\uB808\uC784 \uD45C\uC2DC",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["voice","\uC548\uB0B4 \uC74C\uC131",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]]],$t={time:"dusk",traffic:56,view:"cockpit",color:em[0],rules:1,damage:0,touch:"auto",pedal:"slide",quality:"auto",mirror:256,sound:1,turnlook:0,fps:0,spot:0,res:.95,tab:"free",exam:0,park:0,plevel:1,voice:1,keys:{}};try{let s=JSON.parse(localStorage.getItem("busan-drive")||"{}");for(let t in $t)t in s&&($t[t]=s[t]);$t.traffic={16:30,46:90}[$t.traffic]??($t.traffic===30&&!s.v?56:$t.traffic)}catch{}var Nr=()=>{try{localStorage.setItem("busan-drive",JSON.stringify({...$t,v:2}))}catch{}},Vi=le("#view"),Mn;try{Mn=new cc({canvas:Vi,antialias:$t.quality!=="low"&&!new URLSearchParams(location.search).has("noaa"),powerPreference:"high-performance",stencil:!0})}catch{throw le("#err").textContent="\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C 3D \uD654\uBA74(WebGL)\uC744 \uCF24 \uC218 \uC5C6\uC5B4\uC694. \uD06C\uB86C \uC124\uC815\uC5D0\uC11C \uADF8\uB798\uD53D \uAC00\uC18D\uC744 \uCF1C \uC8FC\uC138\uC694.",new Error("no webgl")}Mn.outputColorSpace=bs;Mn.autoClear=!1;Mn.info.autoReset=!1;var Hi=new Ii,He=new Xe(62,1,.4,9e3),Ga=new Cn;Ga.rotation.order="YXZ";He.rotation.order="YXZ";He.layers.enable(1);Hi.matrixWorldAutoUpdate=!0;var nm=le("#gauge"),Nn=new Ec,de={thr:0,brk:0,steer:0,hand:!1},Gs,Ze,Se,ft,ds,nn,Ws,im,be="load",Rn=0,fs=1,Vs=0,kc=!1,K={lights:!1,sig:0,blinkL:!1,blinkR:!1,horn:!1,look:0,lookT:0,pitch:0,mir:-1,score:100,spdT:0,spdCd:0,hitCd:0,blinkOn:!1,turned:0},We=new Oc($t,()=>Nr(),le("#keys"));tm.forEach((s,t)=>{let e=document.createElement("li"),n=document.createElement("button");n.innerHTML=`${s.n}<small>${s.d}</small>`,n.onclick=()=>{$t.spot=t,Nr(),qa()},e.append(n),le("#spots").append(e)});for(let[s,t,e]of K1){let n=document.createElement("div");n.className="opt",n.innerHTML=`<span>${t}</span><div class="seg" role="group" aria-label="${t}"></div>`,e.forEach(([i,r],a)=>{let o=document.createElement("button");s==="color"?(o.className="sw",o.style.background=i,o.setAttribute("aria-label","\uC0C9\uC0C1 "+["\uD770\uC0C9","\uAC80\uC815","\uC8FC\uD669","\uD30C\uB791","\uBE68\uAC15","\uC5F0\uB179\uC0C9"][a])):o.textContent=r,o.dataset.v=i,o.onclick=()=>{$t[s]=i,Nr(),qa(),Hc(s)},n.lastChild.append(o)}),n.dataset.k=s,le("#opts").append(n)}function qa(){Lr("#spots button").forEach((s,t)=>s.setAttribute("aria-pressed",t===$t.spot)),pe?.sync(),Lr(".opt").forEach(s=>s.querySelectorAll("button").forEach(t=>t.setAttribute("aria-pressed",t.dataset.v===String($t[s.dataset.k]))))}var pe=null;qa();le("#menu").classList.add("in");function Hc(s){if(!Se)return;let t=!s;(t||s==="time")&&(Ap($t.time),(be==="drive"||t)&&(K.lights=$t.time!=="day")),(t||s==="traffic")&&Ws.setCount(pe?.on?0:$t.traffic),(t||s==="color")&&(ds.setColor($t.color),nn.setColor($t.color)),(t||s==="mirror"||s==="quality")&&nn.setRes($t.quality==="low"?Math.min($t.mirror,192):$t.mirror),(t||s==="quality")&&(fs=$t.quality==="auto"?$t.res:1,ue.uFogD.value={low:1100,mid:1700,high:2400,auto:1700}[$t.quality],tf()),(s==="view"||t)&&le("#hud").classList.toggle("cock",$t.view==="cockpit"),(t||s==="touch")&&sm($t.touch==="on"||$t.touch==="auto"&&kc),le("#score").hidden=!$t.rules&&!pe?.on,le("#fps").hidden=!$t.fps}function sm(s){le("#touch").hidden=!s||be!=="drive",document.body.classList.toggle("touching",s)}function tf(){let s=innerWidth,t=innerHeight,e={low:.75,mid:1,high:Math.min(devicePixelRatio,1.5),auto:1}[$t.quality];Mn.setPixelRatio(e*fs),Mn.setSize(s,t,!1);let n=s/t,i=n>=1.7?62:Math.min(82,2*Math.atan(Math.tan(31*Math.PI/180)*1.7/n)*180/Math.PI);for(let r of[He,nn?.cam])r&&(r.aspect=n,r.fov=i,r.updateProjectionMatrix())}addEventListener("resize",tf);var Yp=0;function In(s,t){if(!s)return;let e=le("#toast");e.textContent=s,e.className="on"+(t?" bad":""),clearTimeout(Yp),Yp=setTimeout(()=>e.className="",2600)}function ju(s,t,e,n,i){let r=null,a=1e9,o={};for(let h of Ze.around(s,t,1500))if(!(h.cls>2||e&&h.name!==e)&&!(h.len<25||i!==void 0&&Math.abs(h.hi-i)>6||i===void 0&&h.low))for(let d=12;d<h.len-8;d+=8){Ze.at(h,d,o);let f=Math.hypot(o.x-s,o.z-t);for(let p of h.dir?[1]:[1,-1]){let v=Math.atan2(o.dx*p,-o.dz*p),m=n===void 0?0:(1-Math.cos(v-n))*80;f+m<a&&(a=f+m,r={e:h,s:d,dir:p,th:v})}}if(!r)return!1;Ze.at(r.e,r.s,o);let l=Ze.laneOff(r.e,r.e.lanes-1),c=o.dx*r.dir,u=o.dz*r.dir;return ft.reset(o.x-u*l,o.y,o.z+c*l,r.th),!0}function ef(){let s=tm[$t.spot],[t,e]=Zu(...s.at);ju(t,e,s.road,s.h*Math.PI/180)||ju(t,e,"",s.h*Math.PI/180)}function rm(s){let t=s.e,e=Math.max(8,Math.min(t.len-8,s.s)),n={};Ze.at(t,e,n);let i=Ze.laneOff(t,t.lanes-1);ft.reset(n.x-n.dz*i,n.y,n.z+n.dx*i,Math.atan2(n.dx,-n.dz))}var Wa=null,Xa="menu";function am(){!Se||pe.on||(Xa=be,be="map",We.stop(),We.down.clear(),K.horn=!1,ps.thr=ps.brk=0,hn.id=Ln=null,Nn.up({rpm:0,thr:0,v:0},!0,!1),Wa||(Wa=new Bc({dom:Gs.meta.dom,roads:Ze,land:qp(Gs,Mu)},{close:nf,go:J1})),Wa.show(Xa==="drive"?ft:null))}function nf(){Wa.hide(),be=Xa,Vs=0,be==="drive"?Vi.focus():le("#pickmap").focus()}function J1(s){let t=Xa;if(nf(),t!=="drive")return Ya(!0,s);rm(s),Object.assign(K,{cross:null,cruise:0,ci:0,sig:0,road:null}),Va=null,Ws.cars.forEach(e=>e.dead=!0),In((s.e.name||"\uACE0\uB978 \uAE38")+"\uC5D0\uC11C \uB2EC\uB824\uC694"),om(ft.x,ft.z)}le("#pickmap").onclick=am;function j1(){if(pe.on)return pe.back();let s=ft.y,t=null,e=1e9,n={};for(let l of Ze.around(ft.x,ft.z,600))if(!(l.cls>5))for(let c=4;c<l.len;c+=10){Ze.at(l,c,n);let u=Math.hypot(n.x-ft.x,n.z-ft.z)+Math.abs(n.y-s)*6+l.cls;u<e&&(e=u,t={e:l,s:c,dir:l.dir||(n.dx*Math.sin(ft.th)-n.dz*Math.cos(ft.th)>=0?1:-1)})}if(!t)return ef();let i=t.e;Ze.at(i,t.s,n);let r=n.dx*t.dir,a=n.dz*t.dir,o=Ze.laneOff(i,i.lanes-1);ft.reset(n.x-a*o,n.y,n.z+r*o,Math.atan2(r,-a)),In("\uAC00\uAE4C\uC6B4 \uB3C4\uB85C\uB85C \uC62E\uACBC\uC5B4\uC694")}function Ya(s,t){Nn.init(),s&&(pe.leave(),Object.assign(K,{pb:!1,hh:!1,haz:!1,wip:!1,hb:!1,cruise:0,ci:0,tt:0,gq:null})),s&&$t.tab!=="free"?(K.guide=3,pe.enter()):s&&(t?rm(t):ef(),ft.engine=!1,ft.rpm=0,ft.gear="P",ft.cond=100,ft.odo=0,K.score=100,K.sig=0,Ws.cars.forEach(e=>e.dead=!0),Rn=0,K.guide=0),We.stop(),be="drive",le("#menu").hidden=!0,le("#hud").hidden=!1,Hc(),Vi.focus(),Vs=0,pe.on||om(ft.x,ft.z)}function om(s,t){Se.stream(s,t),K.wait=Se.ready(260)<1,le("#wait").hidden=!K.wait}function Gc(){be="menu",le("#wait").hidden=!0,We.down.clear(),K.horn=!1,ps.thr=ps.brk=0,hn.id=Ln=null,le("#menu").hidden=!1,le("#hud").hidden=!0,le("#touch").hidden=!0,le("#resume").hidden=pe.on&&!!pe.x.over,pe.sync()}le("#start").onclick=()=>Ya(!0);le("#resume").onclick=()=>Ya(!1);var Gi={engine(){let s=ft.start(de.brk);In(s||"\uC2DC\uB3D9\uC744 \uAC78\uC5C8\uC5B4\uC694"),Nn.tick(90,.25,.3)},gear(s){let t=ft.setGear(s,de.brk);K.gq=t?{g:s,t:3}:null,In(t&&(/멈춘/.test(t)?`\uCC28\uAC00 \uBA48\uCD94\uBA74 ${s}\uB85C \uBC14\uB00C\uC5B4\uC694`:`\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uC73C\uBA74 ${s}${s==="N"?"\uC73C\uB85C":"\uB85C"} \uBC14\uB00C\uC5B4\uC694`)),t||Nn.tick(220,.12,.05)},left(){K.sig=K.sig===-1?0:-1,K.turned=0},right(){K.sig=K.sig===1?0:1,K.turned=0},light(){K.lights=!K.lights},haz(){K.haz=!K.haz},wiper(){K.wip=!K.wip},high(){K.hb=!K.hb,K.hb&&!K.lights&&In("\uC804\uC870\uB4F1\uC744 \uCF1C\uC57C \uC0C1\uD5A5\uB4F1\uC774 \uCF1C\uC838\uC694")},belt(){pe.on&&pe.x.setBelt()},topv(){pe.on&&(pe.top=!pe.top)},disp(){K.disp=((K.disp||0)+1)%3},pbrake(){K.pb=!K.pb,Nn.tick(K.pb?140:190,.3,.07)},cruise(){K.cruise?(K.cruise=0,K.ci=0,In("\uD06C\uB8E8\uC988\uB97C \uAED0\uC5B4\uC694")):ft.gear==="D"&&ft.v*3.6>=30?(K.cruise=Math.round(ft.v*3.6),K.ci=de.thr,In(`\uD06C\uB8E8\uC988 ${K.cruise} km/h`)):In("\uC2DC\uC18D 30 km\uBD80\uD130 \uD06C\uB8E8\uC988\uB97C \uC4F8 \uC218 \uC788\uC5B4\uC694")},cam(){let s=["cockpit","chase","hood"];$t.view=s[(s.indexOf($t.view)+1)%3],Nr(),qa(),Hc("view")},menu:Gc,atlas:am,mirror(){K.mir=K.mir>=2?-1:K.mir+1,nn.mirrors.forEach((s,t)=>s.frame.visible=t===K.mir),In(K.mir<0?"\uAC70\uC6B8 \uC870\uC808 \uB05D":nn.mirrors[K.mir].n+" \uAC70\uC6B8: "+["mi","mj","mk","ml"].map(s=>We.name(s)).join(" ")+"\uB85C \uAC01\uB3C4 \uC870\uC808")}},Q1={...Object.fromEntries("PRND".split("").map(s=>["g"+s,()=>Gi.gear(s)])),gup:()=>Zp(1),gdn:()=>Zp(-1),road:()=>j1(),hand(){K.pb||Math.abs(ft.v)<.3?Gi.pbrake():K.hh=!0}};function Zp(s){let t="PRND"["PRND".indexOf(K.gq?K.gq.g:ft.gear)+s];t&&Gi.gear(t)}addEventListener("keydown",s=>{if(We.listen(s))return;if(be==="map"){if(s.metaKey||s.altKey||s.ctrlKey)return;s.code==="Escape"||We.act(s.code,!1)==="atlas"?(s.preventDefault(),nf()):Wa.key(s);return}if(s.metaKey||s.altKey||s.ctrlKey&&!We.ctrl)return;if(s.code==="Escape"){be==="drive"?Gc():be==="menu"&&!le("#resume").hidden&&Ya(!1);return}if(be!=="drive"||pe.frozen)return;let t=We.act(s.code,K.mir>=0);t&&(We.down.add(s.code),s.preventDefault(),!s.repeat&&(Q1[t]||Gi[t])?.())});addEventListener("keyup",s=>{We.down.delete(s.code)});addEventListener("beforeunload",s=>{We.ctrl&&be==="drive"&&s.preventDefault()});addEventListener("blur",()=>{We.down.clear()});document.addEventListener("visibilitychange",()=>{document.hidden&&be==="drive"&&Gc(),document.hidden?Nn.a?.suspend():Nn.a?.resume()});addEventListener("pointerdown",s=>{s.pointerType==="touch"&&!kc&&(kc=!0,$t.touch==="auto"&&be==="drive"&&sm(!0))},!0);document.addEventListener("contextmenu",s=>{s.target.closest("#touch,#view")&&s.preventDefault()});for(let s of Lr("#touch button,#tools button")){let t=s.dataset,e=()=>{t.g?Gi.gear(t.g):Gi[t.a](),Vi.focus()};if(t.a==="horn"){let n=new Set;s.onpointerdown=i=>{n.add(i.pointerId),K.horn=!0};for(let i of["pointerup","pointercancel","pointerleave"])s.addEventListener(i,r=>{n.delete(r.pointerId),n.size||(K.horn=!1)});continue}s.addEventListener(t.a==="menu"?"pointerup":"pointerdown",n=>{n.button>0||(n.preventDefault(),s.classList.add("hit"),setTimeout(()=>s.classList.remove("hit"),140),e())}),s.onclick=n=>{n.detail===0&&n.pointerType!=="touch"&&e()}}var Ln=null;Vi.addEventListener("pointerdown",s=>{Ln||(Ln=[s.clientX,s.clientY,K.look,K.pitch,s.pointerId],Vi.setPointerCapture(s.pointerId))});Vi.addEventListener("pointermove",s=>{Ln&&s.pointerId===Ln[4]&&(K.look=Math.max(-2.6,Math.min(2.6,Ln[2]-(s.clientX-Ln[0])*.005)),K.pitch=Math.max(-.6,Math.min(.5,Ln[3]+(s.clientY-Ln[1])*.003)))});var lm=s=>{Ln&&s.pointerId===Ln[4]&&(Ln=null)};Vi.addEventListener("pointerup",lm);Vi.addEventListener("pointercancel",lm);var hn={id:null,a:0,ang:0};{let s=le("#wheel"),t=e=>{let n=s.getBoundingClientRect();return Math.atan2(e.clientY-n.top-n.height/2,e.clientX-n.left-n.width/2)};s.onpointerdown=e=>{hn.id===null&&(hn.id=e.pointerId,hn.a=t(e),s.setPointerCapture(e.pointerId))},s.onpointermove=e=>{if(e.pointerId!==hn.id)return;let n=t(e),i=n-hn.a;i=Math.atan2(Math.sin(i),Math.cos(i)),hn.a=n,hn.ang=Math.max(-Ds,Math.min(Ds,hn.ang+i*180/Math.PI))},s.onpointerup=s.onpointercancel=s.onlostpointercapture=e=>{e.pointerId===hn.id&&(hn.id=null)}}var ps={thr:0,brk:0};for(let s of Lr(".ped")){let t=s.dataset.p,e=i=>{let r=s.getBoundingClientRect();ps[t]=$t.pedal==="button"?1:Math.max(0,Math.min(1,(r.bottom-i.clientY)/r.height*1.15-.05))},n=null;s.onpointerdown=i=>{n===null&&(n=i.pointerId,s.setPointerCapture(n),e(i))},s.onpointermove=i=>{i.pointerId===n&&e(i)},s.onpointerup=s.onpointercancel=s.onlostpointercapture=i=>{i.pointerId===n&&(n=null,ps[t]=0)}}function ty(s){if(!K.cruise)return;if(de.brk>.05||de.hand||ft.gear!=="D"||!ft.engine||ft.v<5){K.cruise=0,K.ci=0,In("\uD06C\uB8E8\uC988\uB97C \uAED0\uC5B4\uC694");return}let t=K.cruise/3.6-ft.v;K.ci=Math.max(0,Math.min(.7,(K.ci||0)+t*s*.12)),t<-1.2&&(de.brk=Math.min(.25,(-t-1.2)*.08)),de.thr=Math.max(de.thr,Math.max(0,Math.min(.85,K.ci+t*.28)))}function ey(s){let t=o=>We.has(o,K.mir>=0),e=(o,l,c)=>o+Math.max(-c,Math.min(c,l-o)),n=Math.abs(ft.v),i=t("up")?1:0,r=t("dn")?1:0;if(de.kt=e(de.kt||0,i,s*(i?de.kt<.4?2.4:.42:5)),de.kb=e(de.kb||0,r,s*(r?de.kb<.3?3:.75:6)),de.thr=Math.max(de.kt,ps.thr),de.brk=Math.max(de.kb,ps.brk),t("hand")||(K.hh=!1),de.hand=K.pb||!!K.hh,de.eb=t("eb"),ty(s),K.gq){let o=K.gq;(o.t-=s)<0?K.gq=null:ft.setGear(o.g,de.brk)||(K.gq=null,Nn.tick(220,.12,.05))}K.pb&&de.thr>.25&&n<1&&ft.gear!=="P"&&Rn-(K.pbT??-9)>4&&(K.pbT=Rn,In("\uC8FC\uCC28 \uBE0C\uB808\uC774\uD06C\uAC00 \uAC78\uB824 \uC788\uC5B4\uC694"));let a=(t("rt")?1:0)-(t("lt")?1:0);if(hn.id!==null)de.steer=hn.ang/Ds;else{let o=1/(1+Math.pow(n/10,1.7)),l=Math.min(1,(Math.atan(2.7*5/Math.max(1,n*n))+Math.min(.02,n*.001))/.6),c=(Math.max(.045,o)+l)/2,u=a*c,h=a===0||a*de.steer<0,d=h?Math.max(1.1,Math.abs(de.steer)*3)*(n<.5&&!a?.25:1):.35+o*.95,f=h?a?.95:Math.min(.85,n*.11):.22+l*.55,p=(d+f)/2,v=u-de.steer,m=Math.max(-p,Math.min(p,v*10));de.sv=e(de.sv||0,m,s*(p*14+1.2)),de.steer=Math.max(-1,Math.min(1,de.steer+de.sv*s)),hn.ang=de.steer*Ds}if(K.horn=t("horn")||K.horn&&kc,K.lookT=t("ll")?1.05:t("lr")?-1.05:0,K.mir>=0){let o=nn.mirrors[K.mir];o.dy=Math.max(-.5,Math.min(.5,o.dy+((t("mj")?1:0)-(t("ml")?1:0))*s*.25)),o.dp=Math.max(-.3,Math.min(.3,o.dp+((t("mi")?1:0)-(t("mk")?1:0))*s*.2))}}function zc(s,t){$t.rules&&(K.score=Math.max(0,K.score-s),In(`${t}  -${s}\uC810`,!0),Nn.tick(160,.3,.35))}var Va=null;function ny(s){let t=Math.sin(ft.th),e=-Math.cos(ft.th),n=Ze.nearest(ft.x,ft.z,ft.y,1.5,t,e);if(K.road=n,!n)return;let i=n.e,r=Math.abs(ft.v)*3.6;K.spdCd-=s,r>i.spd+10?(K.spdT+=s,K.spdT>2.5&&K.spdCd<=0&&(zc(5,`\uACFC\uC18D: \uC81C\uD55C\uC18D\uB3C4 ${i.spd}`),K.spdCd=12)):K.spdT=0;let a=n.dx*t+n.dz*e,o=a>=0?1:-1,l=null;for(let c of i.sig)if(c.dir===o&&Math.abs(a)>.7){let u=(o>0?i.len-n.s:n.s)-c.off-2.2;l={a:c,rem:u}}if(Math.abs(ft.v)<.8&&(K.halt=Rn),K.next=l&&l.rem>-2&&l.rem<150?l:null,l&&Va&&Va.a===l.a&&Va.rem>0&&l.rem<=0&&ft.v>.5){let c=Ns(l.a,Rn,{});K.cross={a:l.a,s:c.s,l:c.l,r:c.r,th:ft.th,d:ft.odo,halt:Rn-(K.halt??-9)<6}}if(Va=l,K.cross){let c=K.cross,u=ft.th-c.th;u=Math.atan2(Math.sin(u),Math.cos(u));let h=ft.odo-c.d,d="";u>.6?(c.a.rs?c.r||(d="\uC6B0\uD68C\uC804 \uC2E0\uD638 \uC704\uBC18"):!c.s&&c.l!==2&&!c.halt&&(d="\uBE68\uAC04\uBD88 \uC6B0\uD68C\uC804\uC740 \uBA48\uCDC4\uB2E4\uAC00 \uAC00\uC57C \uD574\uC694"),K.cross=null):u<-.6?(c.l||c.a.perm&&c.s||(d=c.s?"\uC88C\uD68C\uC804 \uC2E0\uD638\uAC00 \uC544\uB2C8\uC5D0\uC694":"\uC2E0\uD638 \uC704\uBC18"),K.cross=null):h>24&&(!c.s&&c.a.mv&2&&(d="\uC2E0\uD638 \uC704\uBC18"),K.cross=null),d&&zc(10,d)}i.dir&&Math.abs(ft.v)>4&&a*Math.sign(ft.v)<-.7&&Math.abs(n.lat)<i.w/2?(K.wrong=(K.wrong||0)+s,K.wrong>2.5&&(K.wrong=-8,zc(10,"\uC5ED\uC8FC\uD589\uC774\uC5D0\uC694"))):K.wrong>0&&(K.wrong=0)}function iy(){let s=!le("#touch").hidden,t=le("#guide"),e="";if(K.guide>=3){t.textContent="";return}ft.engine?ft.gear!=="D"&&ft.gear!=="R"?e=s?"\uBE0C\uB808\uC774\uD06C\uB97C \uB204\uB978 \uCC44 D\uB97C \uB204\uB974\uC138\uC694":`${We.name("dn")} \uBE0C\uB808\uC774\uD06C\uB97C \uB204\uB978 \uCC44 ${We.name("gD")} \uD0A4\uB97C \uB20C\uB7EC D\uB85C \uBC14\uAFB8\uC138\uC694`:ft.odo<6?e=s?"\uC561\uC140\uC744 \uBC00\uC5B4 \uC62C\uB9AC\uBA74 \uCD9C\uBC1C\uD574\uC694":`${We.name("up")} \uD0A4\uB85C \uCD9C\uBC1C\uD558\uC138\uC694`:K.guide=3:e=s?"\uC2DC\uB3D9 \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694":`${We.name("engine")} \uD0A4\uB85C \uC2DC\uB3D9\uC744 \uAC70\uC138\uC694`,t.textContent!==e&&(t.textContent=e)}var $u=new k,sy=new k,Ir={x:0,y:0,z:0,th:0,on:!1};function $p(s){Ln||(K.lk=(K.lk??0)+(K.lookT-(K.lk??0))*Math.min(1,s*9),Math.abs(ft.v)>3&&(K.look*=1-Math.min(1,s*1.5),K.pitch*=1-Math.min(1,s*1.5)));let t=$t.turnlook&&$t.view==="cockpit"&&ft.u>.5?-Math.sign(ft.steer)*Math.min(.42,Math.max(0,Math.abs(ft.steer)-.12)*.75):0;K.auto=(K.auto||0)+(t-(K.auto||0))*Math.min(1,s*2.2);let e=Math.max(-5,Math.min(5,ft.lat)),n=Math.max(-7,Math.min(4,ft.ax)),i=Math.min(1,s*5);K.hx=(K.hx||0)+(-e*.007-(K.hx||0))*i,K.hz=(K.hz||0)+(n*.009-(K.hz||0))*i;let r=K.look+(K.lk||0)+K.auto;if($t.view==="chase"){let a=ft.th-Ir.th;a=Math.atan2(Math.sin(a),Math.cos(a)),Ir.th+=Ir.on?a*Math.min(1,s*3.2):a,Ir.on=!0;let o=Ir.th-r*1.2,l=6.4+Math.abs(ft.v)*.035,c=2.5-K.pitch*5;He.position.set(ft.x-Math.sin(o)*l,ft.y<-.6?Math.min(ft.y+Math.max(c,.6),ft.y+4):Math.max(ft.y+c,.5),ft.z+Math.cos(o)*l),He.lookAt(ft.x+Math.sin(o)*2,ft.y+1.15,ft.z-Math.cos(o)*2),He.updateMatrixWorld();return}Ir.on=!1,Ga.position.set(ft.x,ft.y,ft.z),Ga.rotation.set(ft.pitch,-ft.th,-ft.roll),Ga.updateMatrixWorld(),$t.view==="hood"?$u.set(0,1.08,-1.2):$u.set(-.37-Math.sin(r)*.05+K.hx,1.235,.06+K.hz),nn.cam.position.copy($u),nn.cam.rotation.set(K.pitch-.07,r,0,"YXZ"),nn.cam.updateMatrixWorld(),He.matrixWorld.multiplyMatrices(Ga.matrixWorld,nn.cam.matrixWorld),He.matrixWorld.decompose(He.position,He.quaternion,sy)}function ry(){if(pe?.on&&be==="drive")return;let s=be==="drive"||Xa==="drive"&&be==="map",t=Se.bridge,e=s?ft.x:t.c.x,n=s?ft.z:t.c.z;if(Se.stream(e,n),Se.work(K.wait?24:be==="menu"?8:fe.fps<40?2:3.5),K.wait&&s){let i=Se.ready(260);le("#wait b").textContent=Se.err>2?"\uC778\uD130\uB137\uC774 \uB04A\uACBC\uC5B4\uC694. \uB2E4\uC2DC \uBC1B\uB294 \uC911":"\uB458\uB808 \uAE38\uC744 \uBD88\uB7EC\uC624\uB294 \uC911",le("#wait i").style.width=i*100+"%",i>=1&&(K.wait=!1,le("#wait").hidden=!0,Math.abs(ft.v)<.1&&(ft.fresh=!0),Vs=0)}else be==="drive"&&Se.ready(1)<1&&(K.wait=!0,le("#wait").hidden=!1)}var Kp=0;function ay(){let s=be==="drive"&&!pe.on?Math.max(0,Math.min(1,(-ft.y-2)/3)):0;if(s===Kp&&!s)return;Kp=s;let t=wu[$t.time],e=t.night;ue.uAmb.value=t.amb+(.5-t.amb)*s,ue.uDif.value=t.dif*(1-s),ue.uTint.value.copy(t.tint).lerp(oy,s*(1-e*.4)),ue.uFog.value.copy(t.fog).lerp(ly,s*.8)}var oy=new Jt("#ffe6bd"),ly=new Jt("#6b5f4c"),fe={n:0,t:0,fps:60,slow:0,good:0};var Ku=0,Jp=0;function cm(s){if(requestAnimationFrame(cm),be==="map"){Vs=0;return}let t=Vs?(s-Vs)/1e3:.016;Vs=s;let e=Math.min(t,.06);if(Mn.info.reset(),ue.uTime.value+=e,Se&&ry(),be==="drive"&&!pe.on&&K.wait)$p(e);else if(be==="drive"&&pe.frozen)Rn+=e;else if(be==="drive"){Rn+=e,ey(e);let n=Math.max(1,Math.ceil(e/.0125)),i=0;for(let o=0;o<n;o++)ft.step(e/n,de,$t.damage),i=Math.max(i,ft.hit);pe.on||Ws.update(e,Rn,ft,ds);let r=pe.on?pe.course.collide(ft):Ws.collide(ft,Se.solid(ft.x,ft.z));if(r){ft.x+=r.nx*r.pen,ft.z+=r.nz*r.pen,Ze.surface(ft.x,ft.z,ft.y).ok||(ft.x-=r.nx*r.pen,ft.z-=r.nz*r.pen);let l=ft.knock(r.nx,r.nz,r.ov,r.arm);l>.3&&(i=Math.max(i,l),pe.on?pe.x.hit(l):r.c.v=Math.max(0,r.c.v-l*.5),pe.on||(r.c.a=0),$t.damage&&l>2.5&&(ft.cond=Math.max(0,ft.cond-l*1.6),ft.cond||(ft.engine=!1)))}K.hitCd-=e,i>2.5&&K.hitCd<=0&&(K.hitCd=1.5,Nn.tick(60,.6,.25),pe.on?pe.x.hit(i):$t.rules&&zc(5,"\uCDA9\uB3CC")),$t.damage&&ft.cond<=0&&!K.dead&&(K.dead=!0,In("\uCC28\uAC00 \uACE0\uC7A5 \uB0AC\uC5B4\uC694. \uBA54\uB274\uC5D0\uC11C \uC0C8\uB85C \uCD9C\uBC1C\uD558\uC138\uC694",!0)),ft.cond>0&&(K.dead=!1),K.high=K.lights&&!!K.hb||We.has("flash",K.mir>=0),(ft.v>.3||ft.v<-.3)&&(K.tt=(K.tt||0)+e),pe.wipe(e),pe.on?pe.update(e):ny(e);let a=Rn*1.45%1<.5;(K.sig||K.haz)&&a!==K.blinkOn&&Nn.blink(a),K.blinkOn=a,K.blinkL=(K.sig<0||!!K.haz)&&a,K.blinkR=(K.sig>0||!!K.haz)&&a,K.sig!==K.sg0&&(K.sg0=K.sig,K.sth=ft.th),K.sig&&((de.steer*K.sig>.29||(ft.th-K.sth)*K.sig>.96)&&(K.turned=1),K.turned&&Math.abs(de.steer)<.03&&(K.sig=0,K.turned=0)),$p(e),nn.wheel.rotation.z=-de.steer*Ds*Math.PI/180,Nn.up(ft,!$t.sound,K.horn),ue.uCar.value.set(ft.x,ft.z,Math.sin(ft.th),-Math.cos(ft.th)),ue.uCarY.value=ft.y,ue.uBeam.value=K.high?1.9:K.lights?1:0}else if(Se){Rn+=e,Jp+=e;let n=Se.bridge,i=Jp*.035-.35;He.position.set(n.c.x-n.rt.x*-1*620*Math.cos(i)+n.ax.x*620*Math.sin(i),46,n.c.z+n.rt.z*620*Math.cos(i)+n.ax.z*620*Math.sin(i)),He.lookAt(n.c.x,58,n.c.z),He.rotateY(.3),He.updateMatrixWorld(),ue.uBeam.value=0,Nn.up({rpm:0,thr:0,v:0},!0,!1)}if(Se&&be==="drive"&&pe.on)pe.render();else if(Se){Se.shadowOn=$t.quality!=="low",Se.cull(He.position.x,He.position.z,$t.quality==="auto"&&fe.far||1),Se.updateSignals(Rn),ay(),Se.updateProps(be==="drive"?ft.x:He.position.x,be==="drive"?ft.z:He.position.z,330);let n=be==="drive"?ft.x:He.position.x,i=be==="drive"?ft.z:He.position.z;Se.updateStreet(n,i),Se.updatePeople(e,n,i),Se.pool.visible=ue.uNight.value>.2,ds.group.visible=be==="drive",be==="drive"&&ds.update(ft,K);let r=be==="drive"&&$t.view==="cockpit",a=Mn.getContext();r&&nn.renderMirrors(Mn,Hi,ft,$t.quality==="low"||$t.quality==="auto"&&fe.half?(fe.odd=!fe.odd)?1:0:$t.quality==="high"?2:1,ds),ds.group.visible=be==="drive"&&$t.view==="chase",Mn.clear(),r&&(a.depthRange(0,.02),Mn.render(nn.scene,nn.cam),a.depthRange(.02,1)),Mn.render(Hi,He),r&&a.depthRange(0,1)}Ku+=e,be==="drive"&&Ku>.05&&(Ku=0,Qu()),(t>.3||Rn<3)&&(fe.n=fe.t=0),fe.n++,fe.t+=t,fe.t>1&&(fe.fps=fe.n/fe.t,fe.n=fe.t=0,$t.fps&&(le("#fps").textContent=`${Math.round(fe.fps)} fps \xB7 \uD574\uC0C1\uB3C4 ${Math.round(Mn.getPixelRatio()*100)}% \xB7 \uADF8\uB9AC\uAE30 ${Mn.info.render.calls}`),$t.quality==="auto"&&Se&&!document.hidden&&cy())}function cy(){let s=t=>{$t.res=fs=t,tf(),Nr()};if(fe.hold=Math.max(0,(fe.hold||0)-1),fe.fps<47){if(fe.good=0,++fe.slow<2)return;if(fe.slow=0,!fe.half){fe.half=!0;return}if(fe.was){let[t,e]=fe.was;if(fe.was=null,fe.fps<e*1.06){s(t),fe.far=.55,fe.hold=30;return}}!fe.hold&&fs>.6&&(fe.was=[fs,fe.fps],s(Math.max(.6,fs-.1)))}else fe.slow=0,fe.was=null,fe.fps>57&&++fe.good>10&&(fe.good=0,fs<1?s(Math.min(1,fs+.05)):fe.far?fe.far=0:fe.half=!1)}var jp="",Ju=0;function Qu(){if(Bp(nm,{rpm:ft.rpm,kmh:Math.abs(ft.v)*3.6,gear:ft.gear,g:ft.g,L:K.blinkL,R:K.blinkR,lights:K.lights,high:K.high,hand:de.hand||ft.gear==="P",odo:ft.odo,tt:K.tt||0,disp:K.disp||0,cruise:K.cruise,on:ft.engine,dmg:$t.damage,cond:ft.cond}),$t.view==="cockpit"&&(nn.gt.needsUpdate=!0,(Qu.n=(Qu.n||0)+1)%3===0&&(nn.mt.needsUpdate=!0)),pe.on){pe.ui(),Qp();return}im.draw(ft.x,ft.z,ft.th,ft.v);let s=K.road?.e;if(s){let t=s.name||(s.link?"\uC5F0\uACB0\uB85C":"\uC774\uB984 \uC5C6\uB294 \uAE38");t!==jp?++Ju>4&&(jp=t,le("#rname").textContent=t,Ju=0):Ju=0;let e=le("#limit");e.textContent=s.spd,e.classList.toggle("over",Math.abs(ft.v)*3.6>s.spd+5)}$t.rules&&(le("#score").textContent=`\uC548\uC804 \uC810\uC218 ${K.score}`),iy(),Qp()}function Qp(){if(!le("#touch").hidden){le("#wheelg").setAttribute("transform",`rotate(${de.steer*Ds})`);for(let s of Lr(".ped"))s.firstChild.style.height=de[s.dataset.p]*100+"%";for(let s of Lr("#tb [data-g]"))s.classList.toggle("on",s.dataset.g===ft.gear);for(let[s,t]of[["belt",pe.on&&pe.x.belt],["haz",K.haz],["wiper",K.wip],["high",K.hb],["pbrake",K.pb]])le(`#tb3 [data-a=${s}]`).classList.toggle("on",!!t)}}(async()=>{try{Gs=await dc("map/city.bin?v=c2fd9eb6",s=>le("#bar").style.width=s*60+"%"),Mp(Gs),Ze=new fc(Gs),ue.uNz.value=Fp(),ue.uSg.value=Iu(),ue.uNm.value=Lu(),Se=Cp(Gs,Ze,Hi,"map/"),Op(Ze,Hi,Se,Se.clear),ft=new Ua(Ze),ds=new vc(Hi,$t.color),nn=new _c(nm,le("#map")),Ws=new bc(Ze,Hi),im=new wc(Ze,le("#map"),Mu(Gs,"land")),pe=new Uc({S:$t,st:K,inp:de,car:ft,cock:nn,model:ds,snd:Nn,r:Mn,cam:He,scene:Hi,roads:Ze,act:Gi,toast:In,menu:Gc,start:Ya,save:Nr,syncMenu:qa,clear:()=>{We.down.clear(),hn.ang=0,hn.id=null,de.steer=0},time:()=>Rn,key:s=>We.name(s)}),document.fonts&&await Promise.race([Promise.all([document.fonts.load("78px DSEG","8"),document.fonts.load("30px DoHyeonS","\uBD80"),document.fonts.load("500 20px PlexKR","\uBD80")]),new Promise(s=>setTimeout(s,2500))]).catch(()=>{}),Se.refont();for(let s=performance.now();performance.now()-s<2e4;){Se.stream(Se.bridge.c.x,Se.bridge.c.z),Se.work(30);let t=Se.ready(700);if(le("#bar").style.width=60+t*40+"%",t>=1)break;await new Promise(e=>setTimeout(e,4))}ef(),be="menu",Hc(),le("#bar").style.width=0,le("#start").disabled=le("#pickmap").disabled=!1,pe.sync(),window.__g={X:pe,K:We,get car(){return ft},S:$t,st:K,inp:de,roads:Ze,traffic:Ws,r:Mn,pf:fe,place:ju,get time(){return Rn},cam:He,cock:nn,W:Se,scene:Hi,act:Gi,U:ue,sig:(s,t)=>Ns(s,t,{})}}catch(s){console.error(s),le("#err").textContent="\uB9F5\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694. "+(s.message||"")}})();requestAnimationFrame(cm);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
