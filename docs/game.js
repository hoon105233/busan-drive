var _d=0,$h=1,yd=2;var Oo=1,Md=2,Ir=3,hs=0,pn=1,ue=2,ks=0,Lr=1,Dr=2,Zh=3,Kh=4,bd=5;var zs=100,Sd=101,wd=102,Ed=103,Td=104,Ad=200,Rd=201,Cd=202,Pd=203,Jh=204,jh=205,Id=206,Ld=207,Dd=208,Nd=209,Ud=210,Fd=211,Od=212,kd=213,zd=214,$a=0,Za=1,Ka=2,_r=3,Ja=4,ja=5,Qa=6,tl=7,Qh=0,Bd=1,Hd=2,Ai=0,tu=1,eu=2,nu=3,iu=4,su=5,ru=6,ou=7;var au=300,Wi=301,us=302,ko=303,zo=304,yr=1e3,bi=1001,el=1002,qe=1003,Ul=1004;var lu=1005;var Ze=1006,Gd=1007;var qi=1008;var qn=1009,cu=1010,hu=1011,Nr=1012,Fl=1013,hi=1014,Xn=1015,ui=1016,Ol=1017,kl=1018,Bs=1020,uu=35902,fu=35899,du=1021,pu=1022,fi=1023,wi=1026,Ri=1027,zl=1028,Bl=1029,fs=1030,Hl=1031;var Gl=1033,Bo=33776,Ho=33777,Go=33778,Vo=33779,Vl=35840,Wl=35841,ql=35842,Xl=35843,Yl=36196,$l=37492,Zl=37496,Kl=37488,Jl=37489,Wo=37490,jl=37491,Ql=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,lc=37817,cc=37818,hc=37819,uc=37820,fc=37821,dc=36492,pc=36494,mc=36495,gc=36283,xc=36284,qo=36285,vc=36286;var co=2300,nl=2301,Xa=2302,Oh=2303,kh=2400,zh=2401,Bh=2402;var Vd=3200;var mu=0,Wd=1,Xi="",Gn="srgb",Is="srgb-linear",ho="linear",Pe="srgb";var Ya=7680;var Xo=7682;var Yo=514;var qd=519,Xd=512,Yd=513,$d=514,gu=515,Zd=516,Kd=517,xu=518,vu=519,_u=35044;var yu="300 es",Jn=2e3,uo=2001;function Bm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Hm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hm.Float16Array=Float16Array);function Gm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function fo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Jd(){let s=fo("canvas");return s.style.display="block",s}var Nf={},Mr=null;function po(...s){let t="THREE."+s.shift();Mr?Mr("log",t,...s):console.log(t,...s)}function jd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function se(...s){s=jd(s);let t="THREE."+s.shift();if(Mr)Mr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function oe(...s){s=jd(s);let t="THREE."+s.shift();if(Mr)Mr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Si(...s){let t=s.join(" ");t in Nf||(Nf[t]=!0,se(...s))}function Qd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var tp={[$a]:$a,[Ka]:Qa,[Ja]:Ja,[_r]:ja,[Za]:Za,[Qa]:Ka,[tl]:tl,[ja]:_r},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hh=Math.PI/180,il=180/Math.PI;function ds(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[s&255]+_n[s>>8&255]+_n[s>>16&255]+_n[s>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function ye(s,t,e){return Math.max(t,Math.min(e,s))}function Vm(s,t){return(s%t+t)%t}function uh(s,t,e){return(1-e)*s+e*t}function _c(s){return Math.pow(2,Math.floor(Math.log2(s)))}function yc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ep(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function np(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Tu=class Tu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tu.prototype.isVector2=!0;var Pt=Tu,Mn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a}else{l=l*g+d*a,c=c*g+f*a,u=u*g+p*a,h=h*g+x*a;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-a*f,t[e+2]=c*p+u*f+a*d-l*h,t[e+3]=u*p-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Au=class Au{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fh.copy(this).projectOnVector(t),this.sub(fh)}reflect(t){return this.sub(fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Au.prototype.isVector3=!0;var B=Au,fh=new B,Uf=new Mn,Ru=class Ru{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],_=i[1],M=i[4],b=i[7],E=i[2],w=i[5],v=i[8];return r[0]=o*x+a*_+l*E,r[3]=o*m+a*M+l*w,r[6]=o*g+a*b+l*v,r[1]=c*x+u*_+h*E,r[4]=c*m+u*M+h*w,r[7]=c*g+u*b+h*v,r[2]=d*x+f*_+p*E,r[5]=d*m+f*M+p*w,r[8]=d*g+f*b+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=e*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(i*c-u*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(u*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dh.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dh.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ru.prototype.isMatrix3=!0;var le=Ru,dh=new le,Ff=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Of=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wm(){let s={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pe&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(i.r=vr(i.r),i.g=vr(i.g),i.b=vr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xi?ho:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Is]:{primaries:t,whitePoint:n,transfer:ho,toXYZ:Ff,fromXYZ:Of,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:Ff,fromXYZ:Of,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),s}var _e=Wm();function Bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var sr,sl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{sr===void 0&&(sr=fo("canvas")),sr.width=t.width,sr.height=t.height;let i=sr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qm=0,br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ph(i[o].image)):r.push(ph(i[o]))}else r=ph(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ph(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?sl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var Xm=0,mh=new B,In=class s extends Ei{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=bi,i=bi,r=Ze,o=qi,a=fi,l=qn,c=s.DEFAULT_ANISOTROPY,u=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=ds(),this.name="",this.source=new br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yr:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case el:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yr:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case el:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=au;In.DEFAULT_ANISOTROPY=1;var Cu=class Cu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ye(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,b=(f+1)/2,E=(g+1)/2,w=(u+d)/4,v=(h+x)/4,S=(p+m)/4;return M>b&&M>E?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=w/n,r=v/n):b>E?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=w/i,r=S/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=v/r,i=S/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cu.prototype.isVector4=!0;var Ue=Cu,rl=class extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new In({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new br(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends rl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},mo=class extends In{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends In{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Nl=class Nl{constructor(t,e,n,i,r,o,a,l,c,u,h,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,u,h,d,f,p,x,m)}set(t,e,n,i,r,o,a,l,c,u,h,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d-x*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=x-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=o*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ym,t,$m)}lookAt(t,e,n){let i=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),es.crossVectors(n,Bn),es.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),es.crossVectors(n,Bn)),es.normalize(),pa.crossVectors(Bn,es),i[0]=es.x,i[4]=pa.x,i[8]=Bn.x,i[1]=es.y,i[5]=pa.y,i[9]=Bn.y,i[2]=es.z,i[6]=pa.z,i[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],M=n[7],b=n[11],E=n[15],w=i[0],v=i[4],S=i[8],C=i[12],y=i[1],R=i[5],L=i[9],P=i[13],D=i[2],N=i[6],z=i[10],F=i[14],X=i[3],U=i[7],O=i[11],K=i[15];return r[0]=o*w+a*y+l*D+c*X,r[4]=o*v+a*R+l*N+c*U,r[8]=o*S+a*L+l*z+c*O,r[12]=o*C+a*P+l*F+c*K,r[1]=u*w+h*y+d*D+f*X,r[5]=u*v+h*R+d*N+f*U,r[9]=u*S+h*L+d*z+f*O,r[13]=u*C+h*P+d*F+f*K,r[2]=p*w+x*y+m*D+g*X,r[6]=p*v+x*R+m*N+g*U,r[10]=p*S+x*L+m*z+g*O,r[14]=p*C+x*P+m*F+g*K,r[3]=_*w+M*y+b*D+E*X,r[7]=_*v+M*R+b*N+E*U,r[11]=_*S+M*L+b*z+E*O,r[15]=_*C+M*P+b*F+E*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*f-c*d,M=a*f-c*h,b=a*d-l*h,E=o*f-c*u,w=o*d-l*u,v=o*h-a*u;return e*(x*_-m*M+g*b)-n*(p*_-m*E+g*w)+i*(p*M-x*E+g*v)-r*(p*b-x*w+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*a-n*o,M=e*l-i*o,b=e*c-r*o,E=n*l-i*a,w=n*c-r*a,v=i*c-r*l,S=u*x-h*p,C=u*m-d*p,y=u*g-f*p,R=h*m-d*x,L=h*g-f*x,P=d*g-f*m,D=_*P-M*L+b*R+E*y-w*C+v*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return t[0]=(a*P-l*L+c*R)*N,t[1]=(i*L-n*P-r*R)*N,t[2]=(x*v-m*w+g*E)*N,t[3]=(d*w-h*v-f*E)*N,t[4]=(l*y-o*P-c*C)*N,t[5]=(e*P-i*y+r*C)*N,t[6]=(m*b-p*v-g*M)*N,t[7]=(u*v-d*b+f*M)*N,t[8]=(o*L-a*y+c*S)*N,t[9]=(n*y-e*L-r*S)*N,t[10]=(p*w-x*b+g*_)*N,t[11]=(h*b-u*w-f*_)*N,t[12]=(a*C-o*R-l*S)*N,t[13]=(e*R-n*C+i*S)*N,t[14]=(x*M-p*E-m*_)*N,t[15]=(u*E-h*M+d*_)*N,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,x=o*u,m=o*h,g=a*h,_=l*c,M=l*u,b=l*h,E=n.x,w=n.y,v=n.z;return i[0]=(1-(x+g))*E,i[1]=(f+b)*E,i[2]=(p-M)*E,i[3]=0,i[4]=(f-b)*w,i[5]=(1-(d+g))*w,i[6]=(m+_)*w,i[7]=0,i[8]=(p+M)*v,i[9]=(m-_)*v,i[10]=(1-(d+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=rr.set(i[0],i[1],i[2]).length(),a=rr.set(i[4],i[5],i[6]).length(),l=rr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),si.copy(this);let c=1/o,u=1/a,h=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=h,si.elements[9]*=h,si.elements[10]*=h,e.setFromRotationMatrix(si),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Jn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Jn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===uo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Jn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Jn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===uo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Nl.prototype.isMatrix4=!0;var kt=Nl,rr=new B,si=new kt,Ym=new B(0,0,0),$m=new B(1,1,1),es=new B,pa=new B,Bn=new B,kf=new kt,zf=new Mn,jn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zf.setFromEuler(this),this.setFromQuaternion(zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zm=0,Bf=new B,or=new Mn,Ui=new kt,ma=new B,Qr=new B,Km=new B,Jm=new Mn,Hf=new B(1,0,0),Gf=new B(0,1,0),Vf=new B(0,0,1),Wf={type:"added"},jm={type:"removed"},ar={type:"childadded",child:null},gh={type:"childremoved",child:null},xh=!0,vh=!0,Un=class s extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new B,e=new jn,n=new Mn,i=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new kt},normalMatrix:{value:new le}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=xh,this.matrixWorldAutoUpdate=vh,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(Hf,t)}rotateY(t){return this.rotateOnAxis(Gf,t)}rotateZ(t){return this.rotateOnAxis(Vf,t)}translateOnAxis(t,e){return Bf.copy(t).applyQuaternion(this.quaternion),this.position.add(Bf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hf,t)}translateY(t){return this.translateOnAxis(Gf,t)}translateZ(t){return this.translateOnAxis(Vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ma.copy(t):ma.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Qr,ma,this.up):Ui.lookAt(ma,Qr,this.up),this.quaternion.setFromRotationMatrix(Ui),i&&(Ui.extractRotation(i.matrixWorld),or.setFromRotationMatrix(Ui),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wf),ar.child=t,this.dispatchEvent(ar),ar.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jm),gh.child=t,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wf),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,t,Km),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,Jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh=t}};Un.DEFAULT_UP=new B(0,1,0);var Ce=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qm={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qm)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function _h(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=_e.workingColorSpace){if(t=Vm(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_h(o,r,t+1/3),this.g=_h(o,r,t),this.b=_h(o,r,t-1/3)}return _e.colorSpaceToWorking(this,i),this}setStyle(t,e=Gn){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Gn){let n=ip[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gn){return _e.workingToColorSpace(yn.copy(this),t),Math.round(ye(yn.r*255,0,255))*65536+Math.round(ye(yn.g*255,0,255))*256+Math.round(ye(yn.b*255,0,255))}getHexString(t=Gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(yn.copy(this),e);let n=yn.r,i=yn.g,r=yn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=Gn){_e.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,i=yn.b;return t!==Gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Ts),ri.s===0&&(ri.h=Ts.h),Ts.s===0&&(Ts.h=ri.h);let n=uh(ri.h,Ts.h,e),i=uh(ri.s,Ts.s,e),r=uh(ri.l,Ts.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Qt;Qt.NAMES=ip;var ci=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},oi=new B,Fi=new B,yh=new B,Oi=new B,lr=new B,cr=new B,qf=new B,Mh=new B,bh=new B,Sh=new B,wh=new Ue,Eh=new Ue,Th=new Ue,xo=class s{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),oi.subVectors(t,e),i.cross(oi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){oi.subVectors(i,e),Fi.subVectors(n,e),yh.subVectors(t,e);let o=oi.dot(oi),a=oi.dot(Fi),l=oi.dot(yh),c=Fi.dot(Fi),u=Fi.dot(yh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(o,Oi.y),l.addScaledVector(a,Oi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return wh.setScalar(0),Eh.setScalar(0),Th.setScalar(0),wh.fromBufferAttribute(t,e),Eh.fromBufferAttribute(t,n),Th.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(wh,r.x),o.addScaledVector(Eh,r.y),o.addScaledVector(Th,r.z),o}static isFrontFacing(t,e,n,i){return oi.subVectors(n,e),Fi.subVectors(t,e),oi.cross(Fi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),oi.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;lr.subVectors(i,n),cr.subVectors(r,n),Mh.subVectors(t,n);let l=lr.dot(Mh),c=cr.dot(Mh);if(l<=0&&c<=0)return e.copy(n);bh.subVectors(t,i);let u=lr.dot(bh),h=cr.dot(bh);if(u>=0&&h<=u)return e.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(lr,o);Sh.subVectors(t,r);let f=lr.dot(Sh),p=cr.dot(Sh);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(cr,a);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return qf.subVectors(r,i),a=(h-u)/(h-u+(f-p)),e.copy(i).addScaledVector(qf,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(lr,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(to),xa.subVectors(this.max,to),hr.subVectors(t.a,to),ur.subVectors(t.b,to),fr.subVectors(t.c,to),!Ah(t0,hr,ur,fr,xa)))return!1;ns.subVectors(ur,hr),is.subVectors(fr,ur),As.subVectors(hr,fr);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-As.z,As.y,ns.z,0,-ns.x,is.z,0,-is.x,As.z,0,-As.x,-ns.y,ns.x,0,-is.y,is.x,0,-As.y,As.x,0];return Ah(e,hr,ur,fr,xa)?(va.crossVectors(ns,is),e=[va.x,va.y,va.z],Ah(e,hr,ur,fr,xa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ki=[new B,new B,new B,new B,new B,new B,new B,new B],ai=new B,ga=new Qn,hr=new B,ur=new B,fr=new B,ns=new B,is=new B,As=new B,to=new B,xa=new B,va=new B,Rs=new B,t0=[1,0,0,0,1,0,0,0,1];function Ah(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Rs.fromArray(s,r);let a=i.x*Math.abs(Rs.x)+i.y*Math.abs(Rs.y)+i.z*Math.abs(Rs.z),l=t.dot(Rs),c=e.dot(Rs),u=n.dot(Rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var nn=new B,_a=new Pt,e0=0,Ee=class extends Ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_u,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=t!==void 0?yc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ep(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):np(t,this.array)}};var vo=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _o=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},n0=new Qn,eo=new B,Rh=new B,bn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):n0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;eo.subVectors(t,this.center);let e=eo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(eo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(eo.copy(t.center).add(Rh)),this.expandByPoint(eo.copy(t.center).sub(Rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},i0=0,Kn=new kt,Ch=new Un,dr=new B,Hn=new Qn,no=new Qn,yi=new B,ya=new B,Ma=new B,he=class s extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bm(t)?_o:vo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return Ch.lookAt(t),Ch.updateMatrix(),this.applyMatrix4(Ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(ya.addVectors(this.boundingBox.min,Hn.min),Ma.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(ya),this.boundingBox.expandByPoint(Ma)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];no.setFromBufferAttribute(a),this.morphTargetsRelative?(ya.addVectors(Hn.min,no.min),Ma.addVectors(Hn.max,no.max),Hn.expandByPoint(ya),Hn.expandByPoint(Ma)):(Hn.expandByPoint(no.min),Hn.expandByPoint(no.max))}Hn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)yi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(yi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)yi.fromBufferAttribute(a,c),l&&(dr.fromBufferAttribute(t,c),yi.add(dr)),i=Math.max(i,n.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new B,l[C]=new B;let u=new B,h=new B,d=new B,f=new Pt,p=new Pt,x=new Pt,m=new B,g=new B;function _(C,y,R){c[C]=c[y]=c[R]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,R),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,y),x.fromBufferAttribute(r,R),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(L),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(L),a[C].add(m),a[y].add(m),a[R].add(m),l[C].add(g),l[y].add(g),l[R].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,y=M.length;C<y;++C){let R=M[C],L=R.start,P=R.count;for(let D=L,N=Math.min(t.count,L+P);D<N;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new B,E=new B,w=new B,v=new B;function S(C){w.fromBufferAttribute(i,C),v.copy(w);let y=a[C];b.copy(y),b.sub(w.multiplyScalar(w.dot(y))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),E.crossVectors(v,y);let L=E.dot(l[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,L)}for(let C=0,y=n.count;C<y;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new B,r=new B,o=new B,a=new B,l=new B,c=new B,u=new B,h=new B;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yi.fromBufferAttribute(t,e),yi.normalize(),t.setXYZ(e,yi.x,yi.y,yi.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new Ee(d,u,h)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_u,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Xf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Xf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Xf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ds()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Cn=new B,wr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?yc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ep(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):np(t,this.data.array)}},Ph=new B,s0=new B,r0=new le,li=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ph.subVectors(n,e).cross(s0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ph),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||r0.getNormalMatrix(t),i=this.coplanarPoint(Ph).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},o0=0,Hi=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=Lr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=jh,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ya,this.stencilZFail=Ya,this.stencilZPass=Ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new li().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var zi=new B,Ih=new B,ba=new B,Sa=new B,Er=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ih.copy(t).add(e).multiplyScalar(.5),ba.copy(e).sub(t).normalize(),Sa.copy(this.origin).sub(Ih);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ba),a=Sa.dot(this.direction),l=-Sa.dot(ba),c=Sa.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ih).addScaledVector(ba,d),f}intersectSphere(t,e){if(t.radius<0)return null;zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),i=zi.dot(zi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,M=n.z-o.z,b=Math.abs(l),E=Math.abs(c),w=Math.abs(u),v,S,C,y,R,L,P,D,N,z,F,X;if(b>=E&&b>=w?(C=l,L=h,N=p,X=g,l>=0?(v=c,S=u,y=d,R=f,P=x,D=m,z=_,F=M):(v=u,S=c,y=f,R=d,P=m,D=x,z=M,F=_)):E>=w?(C=c,L=d,N=x,X=_,c>=0?(v=u,S=l,y=f,R=h,P=m,D=p,z=M,F=g):(v=l,S=u,y=h,R=f,P=p,D=m,z=g,F=M)):(C=u,L=f,N=m,X=M,u>=0?(v=l,S=c,y=h,R=d,P=p,D=x,z=g,F=_):(v=c,S=l,y=d,R=h,P=x,D=p,z=_,F=g)),C===0)return null;let U=v/C,O=S/C,K=1/C,$=y-U*L,Z=R-O*L,k=P-U*N,q=D-O*N,j=z-U*X,at=F-O*X,Q=j*q-at*k,ht=$*at-Z*j,Ct=k*Z-q*$;if(i){if(Q<0||ht<0||Ct<0)return null}else if((Q<0||ht<0||Ct<0)&&(Q>0||ht>0||Ct>0))return null;let gt=Q+ht+Ct;if(gt===0)return null;let _t=K*(Q*L+ht*N+Ct*X);return(gt>0?_t<0:_t>0)?null:this.at(_t/gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yf=new kt,Cs=new Er,wa=new bn,$f=new B,Ea=new B,Ta=new B,Aa=new B,Zf=new B,Kf=new B,Jf=new B,Ra=new Pt,Ca=new Pt,Pa=new Pt,Lh=new Ue,Ia=new Ue,jf=new B,La=new B,zt=class extends Un{constructor(t=new he,e=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ia.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(Lh.fromBufferAttribute(o[c],e),a?Ia.addScaledVector(Lh,h):Ia.addScaledVector(Lh.sub(n),h))}n.add(Ia)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(wa.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(wa,$f)===null||Cs.origin.distanceToSquared($f)>(t.far-t.near)**2))&&(Yf.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(Yf),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,E=M;b<E;b+=3){let w=a.getX(b),v=a.getX(b+1),S=a.getX(b+2);i=Da(this,g,t,n,c,u,h,w,v,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=a.getX(m),M=a.getX(m+1),b=a.getX(m+2);i=Da(this,o,t,n,c,u,h,_,M,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,E=M;b<E;b+=3){let w=b,v=b+1,S=b+2;i=Da(this,g,t,n,c,u,h,w,v,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=m,M=m+1,b=m+2;i=Da(this,o,t,n,c,u,h,_,M,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function a0(s,t,e,n,i,r,o,a){let l;if(t.side===pn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===hs,a),l===null)return null;La.copy(a),La.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(La);return c<e.near||c>e.far?null:{distance:c,point:La.clone(),object:s}}function Da(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,Ea),s.getVertexAttribute("position",l,Ta),s.getVertexAttribute("position",c,Aa);let u=a0(s,t,e,n,Ea,Ta,Aa,jf);if(u){let h=new B;xo.getBarycoord(jf,Ea,Ta,Aa,h),i&&(s.getVertexAttribute("uv",a,Ra),s.getVertexAttribute("uv",l,Ca),s.getVertexAttribute("uv",c,Pa),u.uv=new Pt().addScaledVector(Ra,h.x).addScaledVector(Ca,h.y).addScaledVector(Pa,h.z)),r&&(s.getVertexAttribute("uv1",a,Ra),s.getVertexAttribute("uv1",l,Ca),s.getVertexAttribute("uv1",c,Pa),u.uv1=new Pt().addScaledVector(Ra,h.x).addScaledVector(Ca,h.y).addScaledVector(Pa,h.z)),o&&(s.getVertexAttribute("normal",a,Zf),s.getVertexAttribute("normal",l,Kf),s.getVertexAttribute("normal",c,Jf),u.normal=new B().addScaledVector(Zf,h.x).addScaledVector(Kf,h.y).addScaledVector(Jf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};xo.getNormal(Ea,Ta,Aa,d.normal),u.face=d,u.barycoord=h}return u}var Ls=class extends In{constructor(t=null,e=1,n=1,i,r,o,a,l,c=qe,u=qe,h,d){super(null,o,a,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rs=class extends Ee{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new kt,Qf=new kt,Na=[],td=new Qn,l0=new kt,io=new zt,so=new bn,je=class extends zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,l0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),td.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(td)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),so.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(so)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),t.ray.intersectsSphere(so)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,pr),Qf.multiplyMatrices(n,pr),io.matrixWorld=Qf,io.raycast(t,Na);for(let o=0,a=Na.length;o<a;o++){let l=Na[o];l.instanceId=r,l.object=this,e.push(l)}Na.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ls(new Float32Array(i*this.count),i,this.count,zl,Xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ps=new bn,c0=new Pt(.5,.5),Ua=new B,Ds=class{constructor(t=new li,e=new li,n=new li,i=new li,r=new li,o=new li){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],M=r[13],b=r[14],E=r[15];if(i[0].setComponents(c-o,f-u,g-p,E-_).normalize(),i[1].setComponents(c+o,f+u,g+p,E+_).normalize(),i[2].setComponents(c+a,f+h,g+x,E+M).normalize(),i[3].setComponents(c-a,f-h,g-x,E-M).normalize(),n)i[4].setComponents(l,d,m,b).normalize(),i[5].setComponents(c-l,f-d,g-m,E-b).normalize();else if(i[4].setComponents(c-l,f-d,g-m,E-b).normalize(),e===Jn)i[5].setComponents(c+l,f+d,g+m,E+b).normalize();else if(e===uo)i[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);let e=c0.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ua.x=i.normal.x>0?t.max.x:t.min.x,Ua.y=i.normal.y>0?t.max.y:t.min.y,Ua.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ed=new kt,al=class s{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];ed.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ds),n[i].setFromProjectionMatrix(ed,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ds),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var ll=class extends Hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},cl=new B,hl=new B,nd=new kt,ro=new Er,Fa=new bn,Dh=new B,id=new B,ul=class extends Un{constructor(t=new he,e=new ll){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)cl.fromBufferAttribute(e,i-1),hl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=cl.distanceTo(hl);t.setAttribute("lineDistance",new ee(n,1))}else se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(i),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;nd.copy(i).invert(),ro.copy(t.ray).applyMatrix4(nd);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=u.getX(x),_=u.getX(x+1),M=Oa(this,t,ro,l,g,_,x);M&&e.push(M)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(f),g=Oa(this,t,ro,l,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=Oa(this,t,ro,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Oa(this,t,ro,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oa(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(cl.fromBufferAttribute(a,i),hl.fromBufferAttribute(a,r),e.distanceSqToSegment(cl,hl,Dh,id)>n)return;Dh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Dh);if(!(c<t.near||c>t.far))return{distance:c,point:id.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var sd=new B,rd=new B,Mo=class extends ul{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)sd.fromBufferAttribute(e,i),rd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+sd.distanceTo(rd);t.setAttribute("lineDistance",new ee(n,1))}else se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fl=class extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},od=new kt,Hh=new Er,ka=new bn,za=new B,bo=class extends Un{constructor(t=new he,e=new fl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(i),ka.radius+=r,t.ray.intersectsSphere(ka)===!1)return;od.copy(i).invert(),Hh.copy(t.ray).applyMatrix4(od);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);za.fromBufferAttribute(h,m),ad(za,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,x=f;p<x;p++)za.fromBufferAttribute(h,p),ad(za,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ad(s,t,e,n,i,r,o){let a=Hh.distanceSqToPoint(s);if(a<e){let l=new B;Hh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var So=class extends In{constructor(t=[],e=Wi,n,i,r,o,a,l,c,u){super(t,e,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qe=class extends In{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends In{constructor(t,e,n=hi,i,r,o,a=qe,l=qe,c,u=wi,h=1){if(u!==wi&&u!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wo=class extends Gi{constructor(t,e=hi,n=Wi,i,r,o=qe,a=qe,l,c=wi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,i,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Eo=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ti=class s extends he{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(h,2));function p(x,m,g,_,M,b,E,w,v,S,C){let y=b/v,R=E/S,L=b/2,P=E/2,D=w/2,N=v+1,z=S+1,F=0,X=0,U=new B;for(let O=0;O<z;O++){let K=O*R-P;for(let $=0;$<N;$++){let Z=$*y-L;U[x]=Z*_,U[m]=K*M,U[g]=D,c.push(U.x,U.y,U.z),U[x]=0,U[m]=0,U[g]=w>0?1:-1,u.push(U.x,U.y,U.z),h.push($/v),h.push(1-O/S),F+=1}}for(let O=0;O<S;O++)for(let K=0;K<v;K++){let $=d+K+N*O,Z=d+K+N*(O+1),k=d+(K+1)+N*(O+1),q=d+(K+1)+N*O;l.push($,Z,q),l.push(Z,k,q),X+=6}a.addGroup(f,X,C),f+=X,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ns=class s extends he{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new B,u=new Pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sn=class s extends he{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],m=n/2,g=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function _(){let b=new B,E=new B,w=0,v=(e-t)/n;for(let S=0;S<=r;S++){let C=[],y=S/r,R=y*(e-t)+t;for(let L=0;L<=i;L++){let P=L/i,D=P*l+a,N=Math.sin(D),z=Math.cos(D);E.x=R*N,E.y=-y*n+m,E.z=R*z,h.push(E.x,E.y,E.z),b.set(N,v,z).normalize(),d.push(b.x,b.y,b.z),f.push(P,1-y),C.push(p++)}x.push(C)}for(let S=0;S<i;S++)for(let C=0;C<r;C++){let y=x[C][S],R=x[C+1][S],L=x[C+1][S+1],P=x[C][S+1];(t>0||C!==0)&&(u.push(y,R,P),w+=3),(e>0||C!==r-1)&&(u.push(R,L,P),w+=3)}c.addGroup(g,w,0),g+=w}function M(b){let E=p,w=new Pt,v=new B,S=0,C=b===!0?t:e,y=b===!0?1:-1;for(let L=1;L<=i;L++)h.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),p++;let R=p;for(let L=0;L<=i;L++){let D=L/i*l+a,N=Math.cos(D),z=Math.sin(D);v.x=C*z,v.y=m*y,v.z=C*N,h.push(v.x,v.y,v.z),d.push(0,y,0),w.x=N*.5+.5,w.y=z*.5*y+.5,f.push(w.x,w.y),p++}for(let L=0;L<i;L++){let P=E+L,D=R+L;b===!0?u.push(D,D+1,P):u.push(D+1,D,P),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vi=class s extends Sn{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dl=class s extends he{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new B,b=new B,E=new B;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],b),f(e[w+2],E),l(M,b,E,_)}function l(_,M,b,E){let w=E+1,v=[];for(let S=0;S<=w;S++){v[S]=[];let C=_.clone().lerp(b,S/w),y=M.clone().lerp(b,S/w),R=w-S;for(let L=0;L<=R;L++)L===0&&S===w?v[S][L]=C:v[S][L]=C.clone().lerp(y,L/R)}for(let S=0;S<w;S++)for(let C=0;C<2*(w-S)-1;C++){let y=Math.floor(C/2);C%2===0?(d(v[S][y+1]),d(v[S+1][y]),d(v[S][y])):(d(v[S][y+1]),d(v[S+1][y+1]),d(v[S+1][y]))}}function c(_){let M=new B;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(_),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function u(){let _=new B;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let b=m(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;o.push(b,1-E)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){let M=o[_+0],b=o[_+2],E=o[_+4],w=Math.max(M,b,E),v=Math.min(M,b,E);w>.9&&v<.1&&(M<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,M){let b=_*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function p(){let _=new B,M=new B,b=new B,E=new B,w=new Pt,v=new Pt,S=new Pt;for(let C=0,y=0;C<r.length;C+=9,y+=6){_.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),b.set(r[C+6],r[C+7],r[C+8]),w.set(o[y+0],o[y+1]),v.set(o[y+2],o[y+3]),S.set(o[y+4],o[y+5]),E.copy(_).add(M).add(b).divideScalar(3);let R=m(E);x(w,y+0,_,R),x(v,y+2,M,R),x(S,y+4,b,R)}}function x(_,M,b,E){E<0&&_.x===1&&(o[M]=_.x-1),b.x===0&&b.z===0&&(o[M]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Pt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,i=[],r=[],o=[],a=new B,l=new kt;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ye(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ye(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Tr=class extends Vn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Pt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pl=class extends Tr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mu(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var ld=new B,cd=new B,Nh=new Mu,Uh=new Mu,Fh=new Mu,ml=class extends Vn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new B){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(cd.subVectors(i[0],i[1]).add(i[0]),c=cd);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(ld.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=ld),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Nh.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,m),Uh.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,m),Fh.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Nh.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Uh.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Fh.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Nh.calc(l),Uh.calc(l),Fh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new B().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function h0(s,t){let e=1-s;return e*e*t}function u0(s,t){return 2*(1-s)*s*t}function f0(s,t){return s*s*t}function ao(s,t,e,n){return h0(s,t)+u0(s,e)+f0(s,n)}function d0(s,t){let e=1-s;return e*e*e*t}function p0(s,t){let e=1-s;return 3*e*e*s*t}function m0(s,t){return 3*(1-s)*s*s*t}function g0(s,t){return s*s*s*t}function lo(s,t,e,n,i){return d0(s,t)+p0(s,e)+m0(s,n)+g0(s,i)}var To=class extends Vn{constructor(t=new Pt,e=new Pt,n=new Pt,i=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Pt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(t,i.x,r.x,o.x,a.x),lo(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gl=class extends Vn{constructor(t=new B,e=new B,n=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new B){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(t,i.x,r.x,o.x,a.x),lo(t,i.y,r.y,o.y,a.y),lo(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends Vn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xl=class extends Vn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends Vn{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ao(t,i.x,r.x,o.x),ao(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vl=class extends Vn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ao(t,i.x,r.x,o.x),ao(t,i.y,r.y,o.y),ao(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(hd(a,l.x,c.x,u.x,h.x),hd(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Pt().fromArray(i))}return this}},Gh=Object.freeze({__proto__:null,ArcCurve:pl,CatmullRomCurve3:ml,CubicBezierCurve:To,CubicBezierCurve3:gl,EllipseCurve:Tr,LineCurve:Ao,LineCurve3:xl,QuadraticBezierCurve:Ro,QuadraticBezierCurve3:vl,SplineCurve:Co}),_l=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Gh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},os=class extends _l{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ao(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ro(this.currentPoint.clone(),new Pt(t,e),new Pt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new To(this.currentPoint.clone(),new Pt(t,e),new Pt(n,i),new Pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Co(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Tr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ti=class extends os{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new os().fromJSON(i))}return this}};function x0(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=sp(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=b0(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let u=a,h=l;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Po(r,o,e,a,l,c,0),o}function sp(s,t,e,n,i){let r;if(i===D0(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=ud(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ud(o/n|0,s[o],s[o+1],r);return r&&Ar(r,r.next)&&(Lo(r),r=r.next),r}function Us(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ar(e,e.next)||We(e.prev,e,e.next)===0)){if(Lo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Po(s,t,e,n,i,r,o){if(!s)return;!o&&r&&A0(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?_0(s,n,i,r):v0(s)){t.push(l.i,s.i,c.i),Lo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=y0(Us(s),t),Po(s,t,e,n,i,r,2)):o===2&&M0(s,t,e,n,i,r):Po(Us(s),t,e,n,i,r,1);break}}}function v0(s){let t=s.prev,e=s,n=s.next;if(We(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(i,r,o),h=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&oo(i,a,r,l,o,c,p.x,p.y)&&We(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function _0(s,t,e,n){let i=s.prev,r=s,o=s.next;if(We(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(u,h,d),x=Math.max(a,l,c),m=Math.max(u,h,d),g=Vh(f,p,t,e,n),_=Vh(x,m,t,e,n),M=s.prevZ,b=s.nextZ;for(;M&&M.z>=g&&b&&b.z<=_;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&oo(a,u,l,h,c,d,M.x,M.y)&&We(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&oo(a,u,l,h,c,d,b.x,b.y)&&We(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&oo(a,u,l,h,c,d,M.x,M.y)&&We(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=_;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&oo(a,u,l,h,c,d,b.x,b.y)&&We(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function y0(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Ar(n,i)&&op(n,e,e.next,i)&&Io(n,i)&&Io(i,n)&&(t.push(n.i,e.i,i.i),Lo(e),Lo(e.next),e=s=i),e=e.next}while(e!==s);return Us(e)}function M0(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&P0(o,a)){let l=ap(o,a);o=Us(o,o.next),l=Us(l,l.next),Po(o,t,e,n,i,r,0),Po(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function b0(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=sp(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(C0(c))}i.sort(S0);for(let r=0;r<i.length;r++)e=w0(i[r],e);return e}function S0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function w0(s,t){let e=E0(s,t);if(!e)return t;let n=ap(e,s);return Us(n,n.next),Us(e,e.next)}function E0(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Ar(s,e))return e;do{if(Ar(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&rp(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);Io(e,s)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&T0(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function T0(s,t){return We(s.prev,s,t.prev)<0&&We(t.next,s,s.next)<0}function A0(s,t,e,n){let i=s;do i.z===0&&(i.z=Vh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,R0(i)}function R0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Vh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function C0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function rp(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function oo(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&rp(s,t,e,n,i,r,o,a)}function P0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!I0(s,t)&&(Io(s,t)&&Io(t,s)&&L0(s,t)&&(We(s.prev,s,t.prev)||We(s,t.prev,t))||Ar(s,t)&&We(s.prev,s,s.next)>0&&We(t.prev,t,t.next)>0)}function We(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ar(s,t){return s.x===t.x&&s.y===t.y}function op(s,t,e,n){let i=Ha(We(s,t,e)),r=Ha(We(s,t,n)),o=Ha(We(e,n,s)),a=Ha(We(e,n,t));return!!(i!==r&&o!==a||i===0&&Ba(s,e,t)||r===0&&Ba(s,n,t)||o===0&&Ba(e,s,n)||a===0&&Ba(e,t,n))}function Ba(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ha(s){return s>0?1:s<0?-1:0}function I0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&op(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Io(s,t){return We(s.prev,s,s.next)<0?We(s,t,s.next)>=0&&We(s,s.prev,t)>=0:We(s,t,s.prev)<0||We(s,s.next,t)<0}function L0(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function ap(s,t){let e=Wh(s.i,s.x,s.y),n=Wh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ud(s,t,e,n){let i=Wh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Lo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Wh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function D0(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var qh=class{static triangulate(t,e,n=2){return x0(t,e,n)}},Pn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];fd(t),dd(n,t);let o=t.length;e.forEach(fd);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,dd(n,e[l]);let a=qh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function fd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function dd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Rr=class s extends he{constructor(t=new Ti([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ee(i,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:N0,M,b=!1,E,w,v,S;if(g){M=g.getSpacedPoints(u),b=!0,d=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,nt),w=new B,v=new B,S=new B}d||(m=0,f=0,p=0,x=0);let C=a.extractPoints(c),y=C.shape,R=C.holes;!Pn.isClockWise(y)&&(y=y.reverse());for(let nt=0,mt=R.length;nt<mt;nt++){let xt=R[nt];Pn.isClockWise(xt)&&(R[nt]=xt.reverse())}function P(nt){let xt=10000000000000001e-36,At=nt[0];for(let bt=1;bt<=nt.length;bt++){let Wt=bt%nt.length,Ft=nt[Wt],Lt=Ft.x-At.x,Ht=Ft.y-At.y,$t=Lt*Lt+Ht*Ht,V=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(At.x),Math.abs(At.y)),Te=xt*V*V;if($t<=Te){nt.splice(Wt,1),bt--;continue}At=Ft}}P(y),R.forEach(P);let D=R.length,N=y;for(let nt=0;nt<D;nt++){let mt=R[nt];y=y.concat(mt)}function z(nt,mt,xt){return mt||oe("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(mt,xt)}let F=y.length;function X(nt,mt,xt){let At,bt,Wt,Ft=nt.x-mt.x,Lt=nt.y-mt.y,Ht=xt.x-nt.x,$t=xt.y-nt.y,V=Ft*Ft+Lt*Lt,Te=Ft*$t-Lt*Ht;if(Math.abs(Te)>Number.EPSILON){let re=Math.sqrt(V),ge=Math.sqrt(Ht*Ht+$t*$t),Tt=mt.x-Lt/re,qt=mt.y+Ft/re,ot=xt.x-$t/ge,rt=xt.y+Ht/ge,A=((ot-Tt)*$t-(rt-qt)*Ht)/(Ft*$t-Lt*Ht);At=Tt+Ft*A-nt.x,bt=qt+Lt*A-nt.y;let T=At*At+bt*bt;if(T<=2)return new Pt(At,bt);Wt=Math.sqrt(T/2)}else{let re=!1;Ft>Number.EPSILON?Ht>Number.EPSILON&&(re=!0):Ft<-Number.EPSILON?Ht<-Number.EPSILON&&(re=!0):Math.sign(Lt)===Math.sign($t)&&(re=!0),re?(At=-Lt,bt=Ft,Wt=Math.sqrt(V)):(At=Ft,bt=Lt,Wt=Math.sqrt(V/2))}return new Pt(At/Wt,bt/Wt)}let U=[];for(let nt=0,mt=N.length,xt=mt-1,At=nt+1;nt<mt;nt++,xt++,At++)xt===mt&&(xt=0),At===mt&&(At=0),U[nt]=X(N[nt],N[xt],N[At]);let O=[],K,$=U.concat();for(let nt=0,mt=D;nt<mt;nt++){let xt=R[nt];K=[];for(let At=0,bt=xt.length,Wt=bt-1,Ft=At+1;At<bt;At++,Wt++,Ft++)Wt===bt&&(Wt=0),Ft===bt&&(Ft=0),K[At]=X(xt[At],xt[Wt],xt[Ft]);O.push(K),$=$.concat(K)}let Z;if(m===0)Z=Pn.triangulateShape(N,R);else{let nt=[],mt=[];for(let xt=0;xt<m;xt++){let At=xt/m,bt=f*Math.cos(At*Math.PI/2),Wt=p*Math.sin(At*Math.PI/2)+x;for(let Ft=0,Lt=N.length;Ft<Lt;Ft++){let Ht=z(N[Ft],U[Ft],Wt);ht(Ht.x,Ht.y,-bt),At===0&&nt.push(Ht)}for(let Ft=0,Lt=D;Ft<Lt;Ft++){let Ht=R[Ft];K=O[Ft];let $t=[];for(let V=0,Te=Ht.length;V<Te;V++){let re=z(Ht[V],K[V],Wt);ht(re.x,re.y,-bt),At===0&&$t.push(re)}At===0&&mt.push($t)}}Z=Pn.triangulateShape(nt,mt)}let k=Z.length,q=p+x;for(let nt=0;nt<F;nt++){let mt=d?z(y[nt],$[nt],q):y[nt];b?(v.copy(E.normals[0]).multiplyScalar(mt.x),w.copy(E.binormals[0]).multiplyScalar(mt.y),S.copy(M[0]).add(v).add(w),ht(S.x,S.y,S.z)):ht(mt.x,mt.y,0)}for(let nt=1;nt<=u;nt++)for(let mt=0;mt<F;mt++){let xt=d?z(y[mt],$[mt],q):y[mt];b?(v.copy(E.normals[nt]).multiplyScalar(xt.x),w.copy(E.binormals[nt]).multiplyScalar(xt.y),S.copy(M[nt]).add(v).add(w),ht(S.x,S.y,S.z)):ht(xt.x,xt.y,h/u*nt)}for(let nt=m-1;nt>=0;nt--){let mt=nt/m,xt=f*Math.cos(mt*Math.PI/2),At=p*Math.sin(mt*Math.PI/2)+x;for(let bt=0,Wt=N.length;bt<Wt;bt++){let Ft=z(N[bt],U[bt],At);ht(Ft.x,Ft.y,h+xt)}for(let bt=0,Wt=R.length;bt<Wt;bt++){let Ft=R[bt];K=O[bt];for(let Lt=0,Ht=Ft.length;Lt<Ht;Lt++){let $t=z(Ft[Lt],K[Lt],At);b?ht($t.x,$t.y+M[u-1].y,M[u-1].x+xt):ht($t.x,$t.y,h+xt)}}}j(),at();function j(){let nt=i.length/3;if(d){let mt=0,xt=F*mt;for(let At=0;At<k;At++){let bt=Z[At];Ct(bt[2]+xt,bt[1]+xt,bt[0]+xt)}mt=u+m*2,xt=F*mt;for(let At=0;At<k;At++){let bt=Z[At];Ct(bt[0]+xt,bt[1]+xt,bt[2]+xt)}}else{for(let mt=0;mt<k;mt++){let xt=Z[mt];Ct(xt[2],xt[1],xt[0])}for(let mt=0;mt<k;mt++){let xt=Z[mt];Ct(xt[0]+F*u,xt[1]+F*u,xt[2]+F*u)}}n.addGroup(nt,i.length/3-nt,0)}function at(){let nt=i.length/3,mt=0;Q(N,mt),mt+=N.length;for(let xt=0,At=R.length;xt<At;xt++){let bt=R[xt];Q(bt,mt),mt+=bt.length}n.addGroup(nt,i.length/3-nt,1)}function Q(nt,mt){let xt=nt.length;for(;--xt>=0;){let At=xt,bt=xt-1;bt<0&&(bt=nt.length-1);for(let Wt=0,Ft=u+m*2;Wt<Ft;Wt++){let Lt=F*Wt,Ht=F*(Wt+1),$t=mt+At+Lt,V=mt+bt+Lt,Te=mt+bt+Ht,re=mt+At+Ht;gt($t,V,Te,re)}}}function ht(nt,mt,xt){l.push(nt),l.push(mt),l.push(xt)}function Ct(nt,mt,xt){_t(nt),_t(mt),_t(xt);let At=i.length/3,bt=_.generateTopUV(n,i,At-3,At-2,At-1);vt(bt[0]),vt(bt[1]),vt(bt[2])}function gt(nt,mt,xt,At){_t(nt),_t(mt),_t(At),_t(mt),_t(xt),_t(At);let bt=i.length/3,Wt=_.generateSideWallUV(n,i,bt-6,bt-3,bt-2,bt-1);vt(Wt[0]),vt(Wt[1]),vt(Wt[3]),vt(Wt[1]),vt(Wt[2]),vt(Wt[3])}function _t(nt){i.push(l[nt*3+0]),i.push(l[nt*3+1]),i.push(l[nt*3+2])}function vt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return U0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Gh[i.type]().fromJSON(i)),new s(n,t.options)}},N0={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new Pt(r,o),new Pt(a,l),new Pt(c,u)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Pt(o,1-l),new Pt(c,1-h),new Pt(d,1-p),new Pt(x,1-g)]:[new Pt(a,1-l),new Pt(u,1-h),new Pt(f,1-p),new Pt(m,1-g)]}};function U0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fs=class s extends dl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Ie=class s extends he{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=t/a,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*d-o;for(let M=0;M<c;M++){let b=M*h-r;p.push(b,-_,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let M=_+c*g,b=_+c*(g+1),E=_+1+c*(g+1),w=_+1+c*g;f.push(M,b,w),f.push(b,E,w)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Do=class s extends he{constructor(t=new Ti([new Pt(0,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ee(i,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(o,2));function c(u){let h=i.length/3,d=u.extractPoints(e),f=d.shape,p=d.holes;Pn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];Pn.isClockWise(_)===!0&&(p[m]=_.reverse())}let x=Pn.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];f=f.concat(_)}for(let m=0,g=f.length;m<g;m++){let _=f[m];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=x.length;m<g;m++){let _=x[m],M=_[0]+h,b=_[1]+h,E=_[2]+h;n.push(M,b,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return F0(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function F0(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var No=class s extends he{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new B,d=new B,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],M=g/n,b=o+M*a,E=t*Math.cos(b),w=Math.sqrt(t*t-E*E),v=0;g===0&&o===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let C=S/e,y=i+C*r;h.x=-w*Math.cos(y),h.y=E,h.z=w*Math.sin(y),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(C+v,1-M),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let M=u[g][_+1],b=u[g][_],E=u[g+1][_],w=u[g+1][_+1];(g!==0||o>0)&&f.push(M,b,w),(g!==n-1||l<Math.PI)&&f.push(b,E,w)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Os=class s extends he{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],h=[],d=new B,f=new B,p=new B;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=i;g++){let _=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/i),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,_=(i+1)*(x-1)+m-1,M=(i+1)*(x-1)+m,b=(i+1)*x+m;l.push(g,_,b),l.push(_,M,b)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Hs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(pd(i))i.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(pd(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function wn(s){let t={};for(let e=0;e<s.length;e++){let n=Hs(s[e]);for(let i in n)t[i]=n[i]}return t}function pd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function O0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function bu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var lp={clone:Hs,merge:wn},k0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k0,this.fragmentShader=z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=O0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Pt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(i.value);break;case"m3":this.uniforms[n].value=new le().fromArray(i.value);break;case"m4":this.uniforms[n].value=new kt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},yl=class extends ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ml=class extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ga(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var as=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sl=class extends as{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case zh:r=t,a=2*e-n;break;case Bh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zh:o=t,l=2*n-e;break;case Bh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,b=f*m-f*x;for(let E=0;E!==a;++E)r[E]=g*o[u+E]+_*o[c+E]+M*o[l+E]+b*o[h+E];return r}},wl=class extends as{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},El=class extends as{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Tl=class extends as{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,_=h[g],M=h[g+1],b=t*d+p*2,E=u[b],w=u[b+1],v=H0(n,e,_,E,i);r[p]=cp(v,x,M,w,m)}return r}};function cp(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function B0(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function H0(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=cp(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=B0(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Wn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ga(t.settings)&&(n.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Tl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case co:e=this.InterpolantFactoryMethodDiscrete;break;case nl:e=this.InterpolantFactoryMethodLinear;break;case Xa:e=this.InterpolantFactoryMethodSmooth;break;case Oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return Xa;case this.InterpolantFactoryMethodBezier:return Oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ga(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ga(this.settings)&&(gd(this.settings.inTangents,t),gd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){oe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Gm(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=e[h+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ga(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function md(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function gd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=nl;var ls=class extends Wn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=co;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Wn{constructor(t,e,n,i){super(t,e,n,i)}};Al.prototype.ValueTypeName="color";var Rl=class extends Wn{constructor(t,e,n,i){super(t,e,n,i)}};Rl.prototype.ValueTypeName="number";var Cl=class extends as{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)Mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Uo=class extends Wn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Wn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=co;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends Wn{constructor(t,e,n,i){super(t,e,n,i)}};Pl.prototype.ValueTypeName="vector";var Il=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hp=new Il,Ll=class{constructor(t){this.manager=t!==void 0?t:hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var Va=new B,Wa=new Mn,Mi=new B,Fo=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Va,Wa,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Wa,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Va,Wa,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Wa,Mi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ss=new B,xd=new Pt,vd=new Pt,Ge=class extends Fo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=il*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return il*2*Math.atan(Math.tan(hh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,xd,vd),e.subVectors(vd,xd)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hh*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Cr=class extends Fo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var gr=-90,xr=1,Pr=class extends Un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ge(gr,xr,t,e);i.layers=this.layers,this.add(i);let r=new Ge(gr,xr,t,e);r.layers=this.layers,this.add(r);let o=new Ge(gr,xr,t,e);o.layers=this.layers,this.add(o);let a=new Ge(gr,xr,t,e);a.layers=this.layers,this.add(a);let l=new Ge(gr,xr,t,e);l.layers=this.layers,this.add(l);let c=new Ge(gr,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Dl=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Su="\\[\\]\\.:\\/",G0=new RegExp("["+Su+"]","g"),wu="[^"+Su+"]",V0="[^"+Su.replace("\\.","")+"]",W0=/((?:WC+[\/:])*)/.source.replace("WC",wu),q0=/(WCOD+)?/.source.replace("WCOD",V0),X0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),Y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),$0=new RegExp("^"+W0+q0+X0+Y0+"$"),Z0=["material","materials","bones","map"],qa=["__proto__","constructor","prototype"],Xh=class{constructor(t,e,n){let i=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G0,"")}static parseTrackName(t){let e=$0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Z0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(qa.includes(n)||qa.includes(e.objectIndex)||qa.includes(i)||qa.includes(r)){oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Xh;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yy=new Float32Array(1);var Pu=class Pu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Pu.prototype.isMatrix2=!0;var Yh=Pu;function Eu(s,t,e,n){let i=K0(n);switch(e){case du:return s*t;case zl:return s*t/i.components*i.byteLength;case Bl:return s*t/i.components*i.byteLength;case fs:return s*t*2/i.components*i.byteLength;case Hl:return s*t*2/i.components*i.byteLength;case pu:return s*t*3/i.components*i.byteLength;case fi:return s*t*4/i.components*i.byteLength;case Gl:return s*t*4/i.components*i.byteLength;case Bo:case Ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Go:case Vo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wl:case Xl:return Math.max(s,16)*Math.max(t,8)/4;case Vl:case ql:return Math.max(s,8)*Math.max(t,8)/2;case Yl:case $l:case Kl:case Jl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Zl:case Wo:case jl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case oc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ac:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case dc:case pc:case mc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case gc:case xc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case qo:case vc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K0(s){switch(s){case qn:case cu:return{byteLength:1,components:1};case Nr:case hu:case ui:return{byteLength:2,components:1};case Ol:case kl:return{byteLength:2,components:4};case hi:case Fl:case Xn:return{byteLength:4,components:1};case uu:case fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Lp(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function j0(s){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=s.HALF_FLOAT;else if(u instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(s.bindBuffer(u,l),d.length===0)s.bufferSubData(u,0,h);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];s.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tg=`#ifdef USE_ALPHAHASH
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
#endif`,eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rg=`#ifdef USE_AOMAP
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
#endif`,og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ag=`#ifdef USE_BATCHING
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
#endif`,lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fg=`#ifdef USE_IRIDESCENCE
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
#endif`,dg=`#ifdef USE_BUMPMAP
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bg=`#define PI 3.141592653589793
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
} // validated`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wg=`#ifdef USE_ANISOTROPY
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
#endif`,qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,Kg=`uniform sampler2D dfgLUT;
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
}`,Jg=`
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lx=`#if defined( USE_POINTS_UV )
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
#endif`,cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fx=`#if defined( USE_MORPHCOLORS )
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
#endif`,dx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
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
#endif`,mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ox=`float getShadowMask() {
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
}`,kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qx=`uniform sampler2D t2D;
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`uniform float backgroundBlurriness;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`#include <common>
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
}`,r1=`#if DEPTH_PACKING == 3200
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
}`,o1=`#define DISTANCE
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
}`,a1=`#define DISTANCE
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`uniform float scale;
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
}`,u1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define MATCAP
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
}`,x1=`#define MATCAP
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
}`,v1=`#define NORMAL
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
}`,_1=`#define NORMAL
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
}`,y1=`#define PHONG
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
}`,M1=`#define PHONG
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
}`,b1=`#define STANDARD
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
}`,S1=`#define STANDARD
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
}`,w1=`#define TOON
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
}`,E1=`#define TOON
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
}`,T1=`uniform float size;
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
}`,A1=`uniform vec3 diffuse;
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
}`,R1=`#include <common>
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
}`,C1=`uniform vec3 color;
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
}`,P1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:Q0,alphahash_pars_fragment:tg,alphamap_fragment:eg,alphamap_pars_fragment:ng,alphatest_fragment:ig,alphatest_pars_fragment:sg,aomap_fragment:rg,aomap_pars_fragment:og,batching_pars_vertex:ag,batching_vertex:lg,begin_vertex:cg,beginnormal_vertex:hg,bsdfs:ug,iridescence_fragment:fg,bumpmap_pars_fragment:dg,clipping_planes_fragment:pg,clipping_planes_pars_fragment:mg,clipping_planes_pars_vertex:gg,clipping_planes_vertex:xg,color_fragment:vg,color_pars_fragment:_g,color_pars_vertex:yg,color_vertex:Mg,common:bg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:wg,displacementmap_vertex:Eg,emissivemap_fragment:Tg,emissivemap_pars_fragment:Ag,colorspace_fragment:Rg,colorspace_pars_fragment:Cg,envmap_fragment:Pg,envmap_common_pars_fragment:Ig,envmap_pars_fragment:Lg,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Wg,envmap_vertex:Ng,fog_vertex:Ug,fog_pars_vertex:Fg,fog_fragment:Og,fog_pars_fragment:kg,gradientmap_pars_fragment:zg,lightmap_pars_fragment:Bg,lights_lambert_fragment:Hg,lights_lambert_pars_fragment:Gg,lights_pars_begin:Vg,lights_toon_fragment:qg,lights_toon_pars_fragment:Xg,lights_phong_fragment:Yg,lights_phong_pars_fragment:$g,lights_physical_fragment:Zg,lights_physical_pars_fragment:Kg,lights_fragment_begin:Jg,lights_fragment_maps:jg,lights_fragment_end:Qg,lightprobes_pars_fragment:tx,logdepthbuf_fragment:ex,logdepthbuf_pars_fragment:nx,logdepthbuf_pars_vertex:ix,logdepthbuf_vertex:sx,map_fragment:rx,map_pars_fragment:ox,map_particle_fragment:ax,map_particle_pars_fragment:lx,metalnessmap_fragment:cx,metalnessmap_pars_fragment:hx,morphinstance_vertex:ux,morphcolor_vertex:fx,morphnormal_vertex:dx,morphtarget_pars_vertex:px,morphtarget_vertex:mx,normal_fragment_begin:gx,normal_fragment_maps:xx,normal_pars_fragment:vx,normal_pars_vertex:_x,normal_vertex:yx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:wx,iridescence_pars_fragment:Ex,opaque_fragment:Tx,packing:Ax,premultiplied_alpha_fragment:Rx,project_vertex:Cx,dithering_fragment:Px,dithering_pars_fragment:Ix,roughnessmap_fragment:Lx,roughnessmap_pars_fragment:Dx,shadowmap_pars_fragment:Nx,shadowmap_pars_vertex:Ux,shadowmap_vertex:Fx,shadowmask_pars_fragment:Ox,skinbase_vertex:kx,skinning_pars_vertex:zx,skinning_vertex:Bx,skinnormal_vertex:Hx,specularmap_fragment:Gx,specularmap_pars_fragment:Vx,tonemapping_fragment:Wx,tonemapping_pars_fragment:qx,transmission_fragment:Xx,transmission_pars_fragment:Yx,uv_pars_fragment:$x,uv_pars_vertex:Zx,uv_vertex:Kx,worldpos_vertex:Jx,background_vert:jx,background_frag:Qx,backgroundCube_vert:t1,backgroundCube_frag:e1,cube_vert:n1,cube_frag:i1,depth_vert:s1,depth_frag:r1,distance_vert:o1,distance_frag:a1,equirect_vert:l1,equirect_frag:c1,linedashed_vert:h1,linedashed_frag:u1,meshbasic_vert:f1,meshbasic_frag:d1,meshlambert_vert:p1,meshlambert_frag:m1,meshmatcap_vert:g1,meshmatcap_frag:x1,meshnormal_vert:v1,meshnormal_frag:_1,meshphong_vert:y1,meshphong_frag:M1,meshphysical_vert:b1,meshphysical_frag:S1,meshtoon_vert:w1,meshtoon_frag:E1,points_vert:T1,points_frag:A1,shadow_vert:R1,shadow_frag:C1,sprite_vert:P1,sprite_frag:I1},Ko=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new So(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ti(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:ks});r.uniforms.tEquirect.value=e;let o=new zt(i,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=Ze),new Pr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Sc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new zt(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Wi||t.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=fp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=up(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=up(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wc(s,t,e){return new Ko(s,{minFilter:qi,generateMipmaps:t,type:ui,colorSpace:Is,depthBuffer:e})}function Fr(s,t,e){return new ln({name:s,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:pn,blending:ks,depthTest:!1,depthWrite:!1})}function up(s){return Fr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fp(s){return Fr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var L1=256,dp=256,D1=512,Du=class{constructor(t){this._cubeMapGenerator=new Sc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(_c(6/r),16),L1),a=Math.min(2*o,dp),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=wc(o,!1,!1),n.texture.minFilter=Ze);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=N1());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Wi||t.mapping===us?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(_c(i),dp),D1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function N1(){return Fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Bt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Pi={basic:{uniforms:wn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:wn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:wn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:wn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:wn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:wn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:wn([Bt.points,Bt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:wn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:wn([Bt.common,Bt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:wn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:wn([Bt.sprite,Bt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:wn([Bt.common,Bt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:wn([Bt.lights,Bt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Pi.physical={uniforms:wn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var Mc={r:0,b:0,g:0},U1=new kt,Dp=new le;Dp.set(-1,0,0,0,1,0,0,0,1);function F1(s,t,e,n,i,r){let o=new Qt(0),a=i===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,p=null;function x(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let v=w.mapping;(v===Wi||v===us||v===ko||v===zo)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(E):w=t.get(w)}return w}function m(E){let w=E.background,v=f.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(E,v));let S=E.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==S){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Du(s)),v.renderTarget=p.fromTexture(w,S,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(E){let w=!1,v=x(E);v===null?M(o,a):v&&v.isColor&&(M(v,1),w=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(E,w){let v=x(w);v&&v.isCubeTexture?(c===void 0&&(c=new zt(new ti(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Hs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(U1.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dp),c.material.toneMapped=_e.getTransfer(v.colorSpace)!==Pe,(u!==v||h!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new zt(new Ie(2,2),new ln({name:"BackgroundMaterial",uniforms:Hs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=_e.getTransfer(v.colorSpace)!==Pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function M(E,w){E.getRGB(Mc,bu(s)),e.buffers.color.setClear(Mc.r,Mc.g,Mc.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,w=1){o.set(E),a=w,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,M(o,a)},render:g,addToRenderList:_,dispose:b}}function O1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(R,L,P,D,N){let z=!1,F=h(R,D,P,L);r!==F&&(r=F,c(r.object)),z=f(R,D,P,N),z&&p(R,D,P,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,b(R,L,P,D),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function u(R){return s.deleteVertexArray(R)}function h(R,L,P,D){let N=D.wireframe===!0,z=n[L.id];z===void 0&&(z={},n[L.id]=z);let F=R.isInstancedMesh===!0?R.id:0,X=z[F];X===void 0&&(X={},z[F]=X);let U=X[P.id];U===void 0&&(U={},X[P.id]=U);let O=U[N];return O===void 0&&(O=d(l()),U[N]=O),O}function d(R){let L=[],P=[],D=[];for(let N=0;N<e;N++)L[N]=0,P[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:D,object:R,attributes:{},index:null}}function f(R,L,P,D){let N=r.attributes,z=L.attributes,F=0,X=P.getAttributes();for(let U in X)if(X[U].location>=0){let K=N[U],$=z[U];if($===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),K===void 0||K.attribute!==$||$&&K.data!==$.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function p(R,L,P,D){let N={},z=L.attributes,F=0,X=P.getAttributes();for(let U in X)if(X[U].location>=0){let K=z[U];K===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(K=R.instanceColor));let $={};$.attribute=K,K&&K.data&&($.data=K.data),N[U]=$,F++}r.attributes=N,r.attributesNum=F,r.index=D}function x(){let R=r.newAttributes;for(let L=0,P=R.length;L<P;L++)R[L]=0}function m(R){g(R,0)}function g(R,L){let P=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;P[R]=1,D[R]===0&&(s.enableVertexAttribArray(R),D[R]=1),N[R]!==L&&(s.vertexAttribDivisor(R,L),N[R]=L)}function _(){let R=r.newAttributes,L=r.enabledAttributes;for(let P=0,D=L.length;P<D;P++)L[P]!==R[P]&&(s.disableVertexAttribArray(P),L[P]=0)}function M(R,L,P,D,N,z,F){F===!0?s.vertexAttribIPointer(R,L,P,N,z):s.vertexAttribPointer(R,L,P,D,N,z)}function b(R,L,P,D){x();let N=D.attributes,z=P.getAttributes(),F=L.defaultAttributeValues;for(let X in z){let U=z[X];if(U.location>=0){let O=N[X];if(O===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(O=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(O=R.instanceColor)),O!==void 0){let K=O.normalized,$=O.itemSize,Z=t.get(O);if(Z===void 0)continue;let k=Z.buffer,q=Z.type,j=Z.bytesPerElement,at=q===s.INT||q===s.UNSIGNED_INT||O.gpuType===Fl;if(O.isInterleavedBufferAttribute){let Q=O.data,ht=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,Ct=O.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let gt=0;gt<U.locationSize;gt++)g(U.location+gt,Q.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let gt=0;gt<U.locationSize;gt++)m(U.location+gt);s.bindBuffer(s.ARRAY_BUFFER,k);for(let gt=0;gt<U.locationSize;gt++)M(U.location+gt,$/U.locationSize,q,K,ht*j,(Ct+$/U.locationSize*gt)*j,at)}else{if(O.isInstancedBufferAttribute){for(let Q=0;Q<U.locationSize;Q++)g(U.location+Q,O.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Q=0;Q<U.locationSize;Q++)m(U.location+Q);s.bindBuffer(s.ARRAY_BUFFER,k);for(let Q=0;Q<U.locationSize;Q++)M(U.location+Q,$/U.locationSize,q,K,$*j,$/U.locationSize*Q*j,at)}}else if(F!==void 0){let K=F[X];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(U.location,K);break;case 3:s.vertexAttrib3fv(U.location,K);break;case 4:s.vertexAttrib4fv(U.location,K);break;default:s.vertexAttrib1fv(U.location,K)}}}}_()}function E(){C();for(let R in n){let L=n[R];for(let P in L){let D=L[P];for(let N in D){let z=D[N];for(let F in z)u(z[F].object),delete z[F];delete D[N]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;let L=n[R.id];for(let P in L){let D=L[P];for(let N in D){let z=D[N];for(let F in z)u(z[F].object),delete z[F];delete D[N]}}delete n[R.id]}function v(R){for(let L in n){let P=n[L];for(let D in P){let N=P[D];if(N[R.id]===void 0)continue;let z=N[R.id];for(let F in z)u(z[F].object),delete z[F];delete N[R.id]}}}function S(R){for(let L in n){let P=n[L],D=R.isInstancedMesh===!0?R.id:0,N=P[D];if(N!==void 0){for(let z in N){let F=N[z];for(let X in F)u(F[X].object),delete F[X];delete N[z]}delete P[D],Object.keys(P).length===0&&delete n[L]}}}function C(){y(),o=!0,r!==i&&(r=i,c(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function k1(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function z1(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==fi&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==qn&&v!==Xn&&!S&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(se("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,maxSamples:E,samples:w}}function B1(s){let t=this,e=null,n=0,i=!1,r=!1,o=new li,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=s.get(h);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,M=_*4,b=g.clippingState||null;l.value=b,b=u(p,d,M,f);for(let E=0;E!==M;++E)b[E]=e[E];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,b=f;M!==x;++M,b+=4)o.copy(h[M]).applyMatrix4(_,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var pp=256,H1=3,G1=20,Np=256,Up=16,V1=3,W1=new B,q1=new Qt,Ec=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=W1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(q1));let m=new Pr(n,i,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pp,_c(t))}_fromTexture(t,e){t.mapping===Wi||t.mapping===us?this._setSize(t.image.length===0?pp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=wc(t,!1,!1),n=Math.log2(t)-H1;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=X1(),this._integrationMaterial=Y1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Up);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-V1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Np*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$1());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function X1(){return Fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Np}u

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
	`)}function Y1(){return Fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Up}},`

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
	`)}function $1(){return Fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${G1}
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
	`)}function Z1(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ko||f===zo)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Ko(p.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ko||f===zo,x=f===Wi||f===us;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ec(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Ec(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===ko?d.mapping=Wi:f===zo&&(d.mapping=us),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function K1(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Si("WebGLRenderer: "+n+" extension not supported."),i}}}function J1(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,M=m.count>=65535?_o:vo,b=new M(Math.ceil(_/3)*6,1),E=b.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,C=0;S<_;S+=3){let y=v[S+0],R=v[S+1],L=v[S+2];E[C++]=y,E[C++]=R,E[C++]=R,E[C++]=L,E[C++]=L,E[C++]=y}}else{g=m.version;for(let v=0,S=0;v<_;v+=3){let C=v+0,y=v+1,R=v+2;E[S++]=C,E[S++]=y,E[S++]=y,E[S++]=R,E[S++]=R,E[S++]=C}}b.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,b)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function j1(s,t,e){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){s.drawElements(n,d,r,h*o),e.update(d,n,1)}function c(h,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,h*o,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Q1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function tv(s,t,e){let n=new WeakMap,i=new Ue;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let C=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let b=a.attributes.position.count*M,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*E*4*h),v=new mo(w,b,E,h);v.type=Xn,v.needsUpdate=!0;let S=M*4;for(let y=0;y<h;y++){let R=m[y],L=g[y],P=_[y],D=b*E*4*y;for(let N=0;N<R.count;N++){let z=N*S;f===!0&&(i.fromBufferAttribute(R,N),w[D+z+0]=i.x,w[D+z+1]=i.y,w[D+z+2]=i.z,w[D+z+3]=0),p===!0&&(i.fromBufferAttribute(L,N),w[D+z+4]=i.x,w[D+z+5]=i.y,w[D+z+6]=i.z,w[D+z+7]=0),x===!0&&(i.fromBufferAttribute(P,N),w[D+z+8]=i.x,w[D+z+9]=i.y,w[D+z+10]=i.z,w[D+z+11]=P.itemSize===4?i.w:1)}}d={count:h,texture:v,size:new Pt(b,E)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function ev(s,t,e,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var nv={[tu]:"LINEAR_TONE_MAPPING",[eu]:"REINHARD_TONE_MAPPING",[nu]:"CINEON_TONE_MAPPING",[iu]:"ACES_FILMIC_TONE_MAPPING",[ru]:"AGX_TONE_MAPPING",[ou]:"NEUTRAL_TONE_MAPPING",[su]:"CUSTOM_TONE_MAPPING"};function iv(s,t,e,n,i,r){let o=new an(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new he;u.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ee([0,2,0,0,2,0],2));let h=new yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new zt(u,h),f=new Cr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,M=[],b=!1,E=performance.now();this.setSize=function(w,v){o.setSize(w,v),a!==null&&a.setSize(w,v),l!==null&&l.setSize(w,v);for(let S=0;S<M.length;S++){let C=M[S];C.setSize&&C.setSize(w,v)}},this.setEffects=function(w){M=w,b=M.length>0&&M[0].isRenderPass===!0;let v=o.width,S=o.height;M.length>0&&a===null&&(a=new an(v,S,{type:ui,depthBuffer:!1,stencilBuffer:!1}),l=new an(v,S,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&M.some(y=>y.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new Gi(v,S),r===!0&&(c.format=Ri,c.type=Bs)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let y=0;y<M.length;y++){let R=M[y];R.setSize&&R.setSize(v,S),C&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,v){if(m||w.toneMapping===Ai&&M.length===0)return!1;if(_=v,v!==null){let S=v.width,C=v.height;(o.width!==S||o.height!==C)&&this.setSize(S,C)}return b===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Ai,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=g,m=!0;let v=performance.now(),S=(v-E)/1e3;E=v;let C=o,y=a;for(let R=0;R<M.length;R++){let L=M[R];L.enabled!==!1&&(L.render(w,y,C,S),L.needsSwap!==!1&&(C=y,y=y===a?l:a))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,h.defines={},_e.getTransfer(p)===Pe&&(h.defines.SRGB_TRANSFER="");let R=nv[x];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(_),w.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Fp=new In,Op=new Gi(1,1),kp=new wo(1),zp=new mo,Bp=new ol,Hp=new So,mp=[],gp=[],xp=new Float32Array(16),vp=new Float32Array(9),_p=new Float32Array(4);function Or(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=mp[i];if(r===void 0&&(r=new Float32Array(i),mp[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function cn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function hn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ac(s,t){let e=gp[t];e===void 0&&(e=new Int32Array(t),gp[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function sv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function rv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2fv(this.addr,t),hn(e,t)}}function ov(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;s.uniform3fv(this.addr,t),hn(e,t)}}function av(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4fv(this.addr,t),hn(e,t)}}function lv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;_p.set(n),s.uniformMatrix2fv(this.addr,!1,_p),hn(e,n)}}function cv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;vp.set(n),s.uniformMatrix3fv(this.addr,!1,vp),hn(e,n)}}function hv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;xp.set(n),s.uniformMatrix4fv(this.addr,!1,xp),hn(e,n)}}function uv(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function fv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2iv(this.addr,t),hn(e,t)}}function dv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3iv(this.addr,t),hn(e,t)}}function pv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4iv(this.addr,t),hn(e,t)}}function mv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function gv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;s.uniform2uiv(this.addr,t),hn(e,t)}}function xv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;s.uniform3uiv(this.addr,t),hn(e,t)}}function vv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;s.uniform4uiv(this.addr,t),hn(e,t)}}function Rc(s){return s.version===0&&(s.compareFunction=vu,s.needsUpdate=!0),s}function _v(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Rc(Op):r=Fp,e.setTexture2D(t||r,i)}function yv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Bp,i)}function Mv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Rc(kp):r=Hp,e.setTextureCube(t||r,i)}function bv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||zp,i)}function Sv(s){switch(s){case 5126:return sv;case 35664:return rv;case 35665:return ov;case 35666:return av;case 35674:return lv;case 35675:return cv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return fv;case 35668:case 35672:return dv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return bv}}function wv(s,t){s.uniform1fv(this.addr,t)}function Ev(s,t){let e=Or(t,this.size,2);s.uniform2fv(this.addr,e)}function Tv(s,t){let e=Or(t,this.size,3);s.uniform3fv(this.addr,e)}function Av(s,t){let e=Or(t,this.size,4);s.uniform4fv(this.addr,e)}function Rv(s,t){let e=Or(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Cv(s,t){let e=Or(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Pv(s,t){let e=Or(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Iv(s,t){s.uniform1iv(this.addr,t)}function Lv(s,t){s.uniform2iv(this.addr,t)}function Dv(s,t){s.uniform3iv(this.addr,t)}function Nv(s,t){s.uniform4iv(this.addr,t)}function Uv(s,t){s.uniform1uiv(this.addr,t)}function Fv(s,t){s.uniform2uiv(this.addr,t)}function Ov(s,t){s.uniform3uiv(this.addr,t)}function kv(s,t){s.uniform4uiv(this.addr,t)}function zv(s,t,e){let n=this.cache,i=t.length,r=Ac(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Rc(Op):o=Fp;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function Bv(s,t,e){let n=this.cache,i=t.length,r=Ac(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Bp,r[o])}function Hv(s,t,e){let n=this.cache,i=t.length,r=Ac(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Rc(kp):o=Hp;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function Gv(s,t,e){let n=this.cache,i=t.length,r=Ac(e,i);cn(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||zp,r[o])}function Vv(s){switch(s){case 5126:return wv;case 35664:return Ev;case 35665:return Tv;case 35666:return Av;case 35674:return Rv;case 35675:return Cv;case 35676:return Pv;case 5124:case 35670:return Iv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return Nv;case 5125:return Uv;case 36294:return Fv;case 36295:return Ov;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Gv}}var Nu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sv(e.type)}},Uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vv(e.type)}},Fu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Iu=/(\w+)(\])?(\[|\.)?/g;function yp(s,t){s.seq.push(t),s.map[t.id]=t}function Wv(s,t,e){let n=s.name,i=n.length;for(Iu.lastIndex=0;;){let r=Iu.exec(n),o=Iu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){yp(e,c===void 0?new Nu(a,s,t):new Uu(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new Fu(a),yp(e,h)),e=h}}}var Ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Wv(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Mp(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var qv=37297,Xv=0;function Yv(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var bp=new le;function $v(s){_e._getMatrix(bp,_e.workingColorSpace,s);let t=`mat3( ${bp.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(s)){case ho:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Sp(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Yv(s.getShaderSource(t),a)}else return r}function Zv(s,t){let e=$v(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kv={[tu]:"Linear",[eu]:"Reinhard",[nu]:"Cineon",[iu]:"ACESFilmic",[ru]:"AgX",[ou]:"Neutral",[su]:"Custom"};function Jv(s,t){let e=Kv[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bc=new B;function jv(){_e.getLuminanceCoefficients(bc);let s=bc.x.toFixed(4),t=bc.y.toFixed(4),e=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function t_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function e_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Zo(s){return s!==""}function wp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ep(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ou(s){return s.replace(n_,i_)}function i_(s,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ou(e)}var s_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tp(s){return s.replace(s_,r_)}function r_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ap(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var o_={[Oo]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function a_(s){return o_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var l_={[us]:"ENVMAP_MODE_REFRACTION"};function c_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":l_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var h_={[Qh]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};function u_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":h_[s.combine]||"ENVMAP_BLENDING_NONE"}function f_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=a_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=c_(e),h=u_(e),d=Qv(e),f=t_(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Zo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Zo).join(`
`),m.length>0&&(m+=`
`)):(x=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),m=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?xe.tonemapping_pars_fragment:"",e.toneMapping!==Ai?Jv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,Zv("linearToOutputTexel",e.outputColorSpace),jv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zo).join(`
`)),o=Ou(o),o=wp(o,e),o=Ep(o,e),a=Ou(a),a=wp(a,e),a=Ep(a,e),o=Tp(o),a=Tp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,M=g+m+a,b=Mp(i,i.VERTEX_SHADER,_),E=Mp(i,i.FRAGMENT_SHADER,M);i.attachShader(p,b),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(y){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(p)||"",L=i.getShaderInfoLog(b)||"",P=i.getShaderInfoLog(E)||"",D=R.trim(),N=L.trim(),z=P.trim(),F=!0,X=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,b,E);else{let U=Sp(i,b,"vertex"),O=Sp(i,E,"fragment");oe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+D+`
`+U+`
`+O)}else D!==""?se("WebGLProgram: Program Info Log:",D):(N===""||z==="")&&(X=!1);X&&(y.diagnostics={runnable:F,programLog:D,vertexShader:{log:N,prefix:x},fragmentShader:{log:z,prefix:m}})}i.deleteShader(b),i.deleteShader(E),v=new Ur(i,p),S=e_(i,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,qv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=E,this}var d_=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zu(t),e.set(t,n)),n}},zu=class{constructor(t){this.id=d_++,this.code=t,this.usedTimes=0}};function p_(s){return s===fs||s===Wo||s===qo}function m_(s,t,e,n,i,r){let o=new go,a=new ku,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,C,y,R,L){let P=y.fog,D=R.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?y.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=t.get(v.envMap||N,z),X=d[v.type],U=n.precision;v.precision!==null&&(U=n.getMaxPrecision(v.precision),U!==v.precision&&se("WebGLProgram.getParameters:",v.precision,"not supported, using",U,"instead."));let O=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,K=O!==void 0?O.length:0,$=0;D.morphAttributes.position!==void 0&&($=1),D.morphAttributes.normal!==void 0&&($=2),D.morphAttributes.color!==void 0&&($=3);let Z,k,q,j;if(X){let It=Pi[X];Z=It.vertexShader,k=It.fragmentShader}else{Z=v.vertexShader,k=v.fragmentShader;let It=a.getVertexShaderStage(v),ne=a.getFragmentShaderStage(v);a.update(v,It,ne),q=It.id,j=ne.id}let at=s.getRenderTarget(),Q=s.state.buffers.depth.getReversed(),ht=R.isInstancedMesh===!0,Ct=R.isBatchedMesh===!0,gt=!!v.map,_t=!!v.matcap,vt=!!F,nt=vt&&F.isPMREMTexture===!0,mt=!!v.aoMap,xt=!!v.lightMap,At=!!v.bumpMap&&v.wireframe===!1,bt=!!v.normalMap,Wt=!!v.displacementMap,Ft=!!v.emissiveMap,Lt=!!v.metalnessMap,Ht=!!v.roughnessMap,$t=v.anisotropy>0,V=v.clearcoat>0,Te=v.diffuseRoughness>0,re=v.dispersion>0,ge=v.retroreflectivity>0,Tt=v.iridescence>0,qt=v.sheen>0,ot=v.transmission>0,rt=$t&&!!v.anisotropyMap,A=V&&!!v.clearcoatMap,T=V&&!!v.clearcoatNormalMap,G=V&&!!v.clearcoatRoughnessMap,pt=Te&&!!v.diffuseRoughnessMap,ut=Tt&&!!v.iridescenceMap,St=Tt&&!!v.iridescenceThicknessMap,Rt=qt&&!!v.sheenColorMap,W=qt&&!!v.sheenRoughnessMap,tt=!!v.specularMap,wt=!!v.specularColorMap,Ot=!!v.specularIntensityMap,H=ot&&!!v.transmissionMap,ft=ot&&!!v.thicknessMap,Mt=!!v.gradientMap,Et=!!v.alphaMap,it=v.alphaTest>0,yt=!!v.alphaHash,Gt=!!v.extensions,dt=Ai;v.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(dt=s.toneMapping);let Xt=nt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Dt={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:Z,fragmentShader:k,defines:v.defines,customVertexShaderID:q,customFragmentShaderID:j,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:U,batching:Ct,batchingColor:Ct&&R._colorsTexture!==null,instancing:ht,instancingColor:ht&&R.instanceColor!==null,instancingMorph:ht&&R.morphTexture!==null,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:gt,matcap:_t,envMap:vt,envMapMode:vt&&F.mapping,envMapPMREM:nt,envMapMaxLod:nt?Xt.length-1:null,envMapSize:nt?Xt[0].width:null,aoMap:mt,lightMap:xt,bumpMap:At,normalMap:bt,displacementMap:Wt,emissiveMap:Ft,normalMapObjectSpace:bt&&v.normalMapType===Wd,normalMapTangentSpace:bt&&v.normalMapType===mu,packedNormalMap:bt&&v.normalMapType===mu&&p_(v.normalMap.format),metalnessMap:Lt,roughnessMap:Ht,anisotropy:$t,anisotropyMap:rt,clearcoat:V,clearcoatMap:A,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:Te,diffuseRoughnessMap:pt,dispersion:re,retroreflection:ge,iridescence:Tt,iridescenceMap:ut,iridescenceThicknessMap:St,sheen:qt,sheenColorMap:Rt,sheenRoughnessMap:W,specularMap:tt,specularColorMap:wt,specularIntensityMap:Ot,transmission:ot,transmissionMap:H,thicknessMap:ft,gradientMap:Mt,opaque:v.transparent===!1&&v.blending===Lr&&v.alphaToCoverage===!1,alphaMap:Et,alphaTest:it,alphaHash:yt,combine:v.combine,mapUv:gt&&f(v.map.channel),aoMapUv:mt&&f(v.aoMap.channel),lightMapUv:xt&&f(v.lightMap.channel),bumpMapUv:At&&f(v.bumpMap.channel),normalMapUv:bt&&f(v.normalMap.channel),displacementMapUv:Wt&&f(v.displacementMap.channel),emissiveMapUv:Ft&&f(v.emissiveMap.channel),metalnessMapUv:Lt&&f(v.metalnessMap.channel),roughnessMapUv:Ht&&f(v.roughnessMap.channel),anisotropyMapUv:rt&&f(v.anisotropyMap.channel),clearcoatMapUv:A&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:St&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:W&&f(v.sheenRoughnessMap.channel),specularMapUv:tt&&f(v.specularMap.channel),specularColorMapUv:wt&&f(v.specularColorMap.channel),specularIntensityMapUv:Ot&&f(v.specularIntensityMap.channel),transmissionMapUv:H&&f(v.transmissionMap.channel),thicknessMapUv:ft&&f(v.thicknessMap.channel),alphaMapUv:Et&&f(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(bt||$t),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(gt||Et),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&bt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Q,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:$,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:dt,decodeVideoTexture:gt&&v.map.isVideoTexture===!0&&_e.getTransfer(v.map.colorSpace)===Pe,decodeVideoTextureEmissive:Ft&&v.emissiveMap.isVideoTexture===!0&&_e.getTransfer(v.emissiveMap.colorSpace)===Pe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ue,flipSided:v.side===pn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Gt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&v.extensions.multiDraw===!0||Ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let S=d[v.type],C;if(S){let y=Pi[S];C=lp.clone(y.uniforms)}else C=v.uniforms;return C}function M(v,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new f_(s,S,v,i),c.push(C),u.set(S,C)),C}function b(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:w}}function g_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function x_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Rp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Cp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let _=s[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,f,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let M=a(d,f,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(d,f,p,x,m,g){let _=a(d,f,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function u(d,f){e.length>1&&e.sort(d||x_),n.length>1&&n.sort(f||Rp),i.length>1&&i.sort(f||Rp)}function h(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function v_(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Cp,s.set(n,[o])):i>=r.length?(o=new Cp,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function __(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Qt};break;case"SpotLight":e={position:new B,direction:new B,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function y_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var M_=0;function b_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function S_(s){let t=new __,e=y_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,r=new kt,o=new kt;function a(c){let u=0,h=0,d=0,f=0,p=0,x=0,m=0,g=0,_=0,M=0,b=0,E=0,w=0,v=0,S=0,C=0;c.sort(b_);for(let R=0,L=c.length;R<L;R++){let P=c[R],D=P.color,N=P.intensity,z=P.distance,F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===fs?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=D.r*N,h+=D.g*N,d+=D.b*N;else if(P.isSunLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let U=P.shadow,O=e.get(P);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[p]=O,n.sunShadowMap[p]=F;let K=U.getViewportCount();for(let $=0;$<K;$++)n.sunShadowMatrix[x+$]=U.getMatrix($),n.sunShadowCascade[x+$]=U._cascadeData[$];x+=K,p++}n.sun[f]=X,f++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let U=P.shadow,O=e.get(P);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,n.directionalShadow[m]=O,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=P.shadow.matrix,E++}n.directional[m]=X,m++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(D).multiplyScalar(N),X.distance=z,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[_]=X;let U=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,U.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[_]=U.matrix,P.castShadow){let O=e.get(P);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=F,v++}_++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(D).multiplyScalar(N),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=X,M++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let U=P.shadow,O=e.get(P);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,O.shadowCameraNear=U.camera.near,O.shadowCameraFar=U.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=P.shadow.matrix,w++}n.point[g]=X,g++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(N),X.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[b]=X,b++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let y=n.hash;(y.sunLength!==f||y.directionalLength!==m||y.pointLength!==g||y.spotLength!==_||y.rectAreaLength!==M||y.hemiLength!==b||y.numSunShadows!==p||y.numDirectionalShadows!==E||y.numPointShadows!==w||y.numSpotShadows!==v||y.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,y.sunLength=f,y.directionalLength=m,y.pointLength=g,y.spotLength=_,y.rectAreaLength=M,y.hemiLength=b,y.numSunShadows=p,y.numDirectionalShadows=E,y.numPointShadows=w,y.numSpotShadows=v,y.numSpotMaps=S,n.version=M_++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let b=c[_];if(b.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),h++}else if(b.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),d++}else if(b.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Pp(s){let t=new S_(s),e=[],n=[],i=[];function r(h){u.camera=h,e.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),i.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function w_(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Pp(s),t.set(i,[a])):r>=o.length?(a=new Pp(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var E_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T_=`uniform sampler2D shadow_pass;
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
}`,A_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],R_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Ip=new kt,$o=new B,Lu=new B;function C_(s,t,e){let n=new Ds,i=new Pt,r=new Pt,o=new Ue,a=new Ml,l=new bl,c={},u=e.maxTextureSize,h={[hs]:pn,[pn]:hs,[ue]:ue},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:E_,fragmentShader:T_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new he;p.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new zt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oo;let g=this.type;this.render=function(w,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Md&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oo);let C=s.getRenderTarget(),y=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),L=s.state;L.setBlending(ks),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=g!==this.type;P&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(N=>N.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,N=w.length;D<N;D++){let z=w[D],F=z.shadow;if(F===void 0){se("WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let X=F.getFrameExtents();i.multiply(X),r.copy(F.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/X.x),i.x=r.x*X.x,F.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/X.y),i.y=r.y*X.y,F.mapSize.y=r.y));let U=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=U,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ir){if(z.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new an(i.x,i.y,{format:fs,type:ui,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),F.map.texture.name=z.name+".shadowMap",F.map.depthTexture=new Gi(i.x,i.y,Xn),F.map.depthTexture.name=z.name+".shadowMapDepth",F.map.depthTexture.format=wi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=qe,F.map.depthTexture.magFilter=qe}else z.isPointLight?(F.map=new Ko(i.x),F.map.depthTexture=new wo(i.x,hi)):(F.map=new an(i.x,i.y),F.map.depthTexture=new Gi(i.x,i.y,hi)),F.map.depthTexture.name=z.name+".shadowMap",F.map.depthTexture.format=wi,this.type===Oo?(F.map.depthTexture.compareFunction=U?xu:gu,F.map.depthTexture.minFilter=Ze,F.map.depthTexture.magFilter=Ze):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=qe,F.map.depthTexture.magFilter=qe);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);let O=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();z.isPointLight!==!0&&F.updateMatrices(z,S);let K=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let $=0;$<O;$++){let Z=F.getCamera($);if(z.isPointLight){let k=F.camera,q=F.matrix,j=z.distance||k.far;j!==k.far&&(k.far=j,k.updateProjectionMatrix()),$o.setFromMatrixPosition(z.matrixWorld),k.position.copy($o),Lu.copy(k.position),Lu.add(A_[$]),k.up.copy(R_[$]),k.lookAt(Lu),k.updateMatrixWorld(),q.makeTranslation(-$o.x,-$o.y,-$o.z),Ip.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Ip,k.coordinateSystem,k.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,$),s.clear();else{$===0&&(s.setRenderTarget(F.map),s.clear());let k=F.getViewport($);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),L.viewport(o)}n=F.getFrustum($),b(v,S,Z,z,K,this.type)}F.isPointLightShadow!==!0&&this.type===Ir&&_(F,S),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(C,y,R)};function _(w,v){let S=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new an(i.x,i.y,{format:fs,type:ui}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(v,null,S,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(v,null,S,f,x,null)}function M(w,v,S,C){let y=null,R=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)y=R;else if(y=S.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=y.uuid,P=v.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let N=D[P];N===void 0&&(N=y.clone(),D[P]=N,v.addEventListener("dispose",E)),y=N}if(y.visible=v.visible,y.wireframe=v.wireframe,C===Ir?y.side=v.shadowSide!==null?v.shadowSide:v.side:y.side=v.shadowSide!==null?v.shadowSide:h[v.side],y.alphaMap=v.alphaMap,y.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,y.map=v.map,y.clipShadows=v.clipShadows,y.clippingPlanes=v.clippingPlanes,y.clipIntersection=v.clipIntersection,y.displacementMap=v.displacementMap,y.displacementScale=v.displacementScale,y.displacementBias=v.displacementBias,y.wireframeLinewidth=v.wireframeLinewidth,y.linewidth=v.linewidth,S.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=s.properties.get(y);L.light=S}return y}function b(w,v,S,C,y,R){if(w.visible===!1)return;if(w.layers.test(y)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===Ir)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let D=t.update(w),N=w.material;if(Array.isArray(N)){let z=D.groups;for(let F=0,X=z.length;F<X;F++){let U=z[F],O=N[U.materialIndex];if(O&&O.visible){let K=M(w,O,C,R);w.onBeforeShadow(s,w,v,S,D,K,U),s.renderBufferDirect(S,null,D,K,w,U),w.onAfterShadow(s,w,v,S,D,K,U)}}}else if(N.visible){let z=M(w,N,C,R);w.onBeforeShadow(s,w,v,S,D,z,null),s.renderBufferDirect(S,null,D,z,w,null),w.onAfterShadow(s,w,v,S,D,z,null)}}let P=w.children;for(let D=0,N=P.length;D<N;D++)b(P[D],v,S,C,y,R)}function E(w){w.target.removeEventListener("dispose",E);for(let S in c){let C=c[S],y=w.target.uuid;y in C&&(C[y].dispose(),delete C[y])}}}function P_(s,t){function e(){let H=!1,ft=new Ue,Mt=null,Et=new Ue(0,0,0,0);return{setMask:function(it){Mt!==it&&!H&&(s.colorMask(it,it,it,it),Mt=it)},setLocked:function(it){H=it},setClear:function(it,yt,Gt,dt,Xt){Xt===!0&&(it*=dt,yt*=dt,Gt*=dt),ft.set(it,yt,Gt,dt),Et.equals(ft)===!1&&(s.clearColor(it,yt,Gt,dt),Et.copy(ft))},reset:function(){H=!1,Mt=null,Et.set(-1,0,0,0)}}}function n(){let H=!1,ft=!1,Mt=null,Et=null,it=null;return{setReversed:function(yt){if(ft!==yt){let Gt=t.get("EXT_clip_control");yt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),ft=yt;let dt=it;it=null,this.setClear(dt)}},getReversed:function(){return ft},setTest:function(yt){yt?Q(s.DEPTH_TEST):ht(s.DEPTH_TEST)},setMask:function(yt){Mt!==yt&&!H&&(s.depthMask(yt),Mt=yt)},setFunc:function(yt){if(ft&&(yt=tp[yt]),Et!==yt){switch(yt){case $a:s.depthFunc(s.NEVER);break;case Za:s.depthFunc(s.ALWAYS);break;case Ka:s.depthFunc(s.LESS);break;case _r:s.depthFunc(s.LEQUAL);break;case Ja:s.depthFunc(s.EQUAL);break;case ja:s.depthFunc(s.GEQUAL);break;case Qa:s.depthFunc(s.GREATER);break;case tl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Et=yt}},setLocked:function(yt){H=yt},setClear:function(yt){it!==yt&&(it=yt,ft&&(yt=1-yt),s.clearDepth(yt))},reset:function(){H=!1,Mt=null,Et=null,it=null,ft=!1}}}function i(){let H=!1,ft=null,Mt=null,Et=null,it=null,yt=null,Gt=null,dt=null,Xt=null;return{setTest:function(Dt){H||(Dt?Q(s.STENCIL_TEST):ht(s.STENCIL_TEST))},setMask:function(Dt){ft!==Dt&&!H&&(s.stencilMask(Dt),ft=Dt)},setFunc:function(Dt,It,ne){(Mt!==Dt||Et!==It||it!==ne)&&(s.stencilFunc(Dt,It,ne),Mt=Dt,Et=It,it=ne)},setOp:function(Dt,It,ne){(yt!==Dt||Gt!==It||dt!==ne)&&(s.stencilOp(Dt,It,ne),yt=Dt,Gt=It,dt=ne)},setLocked:function(Dt){H=Dt},setClear:function(Dt){Xt!==Dt&&(s.clearStencil(Dt),Xt=Dt)},reset:function(){H=!1,ft=null,Mt=null,Et=null,it=null,yt=null,Gt=null,dt=null,Xt=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,b=null,E=null,w=null,v=null,S=new Qt(0,0,0),C=0,y=!1,R=null,L=null,P=null,D=null,N=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=X>=1):U.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=X>=2);let O=null,K={},$=s.getParameter(s.SCISSOR_BOX),Z=s.getParameter(s.VIEWPORT),k=new Ue().fromArray($),q=new Ue().fromArray(Z);function j(H,ft,Mt,Et){let it=new Uint8Array(4),yt=s.createTexture();s.bindTexture(H,yt),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Gt=0;Gt<Mt;Gt++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(ft,0,s.RGBA,1,1,Et,0,s.RGBA,s.UNSIGNED_BYTE,it):s.texImage2D(ft+Gt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,it);return yt}let at={};at[s.TEXTURE_2D]=j(s.TEXTURE_2D,s.TEXTURE_2D,1),at[s.TEXTURE_CUBE_MAP]=j(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[s.TEXTURE_2D_ARRAY]=j(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),at[s.TEXTURE_3D]=j(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(s.DEPTH_TEST),o.setFunc(_r),bt(!1),Wt($h),Q(s.CULL_FACE),xt(ks);function Q(H){u[H]!==!0&&(s.enable(H),u[H]=!0)}function ht(H){u[H]!==!1&&(s.disable(H),u[H]=!1)}function Ct(H,ft){return H===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===ft&&d[s.READ_FRAMEBUFFER]===ft?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ft),d[s.DRAW_FRAMEBUFFER]=ft,d[s.READ_FRAMEBUFFER]=ft,!0):d[H]===ft?!1:(s.bindFramebuffer(H,ft),d[H]=ft,!0)}function gt(H){return H===s.FRAMEBUFFER&&(H=s.DRAW_FRAMEBUFFER),d[H]||null}function _t(H,ft){let Mt=p,Et=!1;if(H){Mt=f.get(ft),Mt===void 0&&(Mt=[],f.set(ft,Mt));let it=H.textures;if(Mt.length!==it.length||Mt[0]!==s.COLOR_ATTACHMENT0){for(let yt=0,Gt=it.length;yt<Gt;yt++)Mt[yt]=s.COLOR_ATTACHMENT0+yt;Mt.length=it.length,Et=!0}}else Mt[0]!==s.BACK&&(Mt[0]=s.BACK,Et=!0);Et&&s.drawBuffers(Mt)}function vt(H){return x!==H?(s.useProgram(H),x=H,!0):!1}let nt={[zs]:s.FUNC_ADD,[Sd]:s.FUNC_SUBTRACT,[wd]:s.FUNC_REVERSE_SUBTRACT};nt[Ed]=s.MIN,nt[Td]=s.MAX;let mt={[Ad]:s.ZERO,[Rd]:s.ONE,[Cd]:s.SRC_COLOR,[Jh]:s.SRC_ALPHA,[Ud]:s.SRC_ALPHA_SATURATE,[Dd]:s.DST_COLOR,[Id]:s.DST_ALPHA,[Pd]:s.ONE_MINUS_SRC_COLOR,[jh]:s.ONE_MINUS_SRC_ALPHA,[Nd]:s.ONE_MINUS_DST_COLOR,[Ld]:s.ONE_MINUS_DST_ALPHA,[Fd]:s.CONSTANT_COLOR,[Od]:s.ONE_MINUS_CONSTANT_COLOR,[kd]:s.CONSTANT_ALPHA,[zd]:s.ONE_MINUS_CONSTANT_ALPHA};function xt(H,ft,Mt,Et,it,yt,Gt,dt,Xt,Dt){if(H===ks){m===!0&&(ht(s.BLEND),m=!1);return}if(m===!1&&(Q(s.BLEND),m=!0),H!==bd){if(H!==g||Dt!==y){if((_!==zs||E!==zs)&&(s.blendEquation(s.FUNC_ADD),_=zs,E=zs),Dt)switch(H){case Lr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dr:s.blendFunc(s.ONE,s.ONE);break;case Zh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:oe("WebGLState: Invalid blending: ",H);break}else switch(H){case Lr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Zh:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",H);break}M=null,b=null,w=null,v=null,S.set(0,0,0),C=0,g=H,y=Dt}return}it=it||ft,yt=yt||Mt,Gt=Gt||Et,(ft!==_||it!==E)&&(s.blendEquationSeparate(nt[ft],nt[it]),_=ft,E=it),(Mt!==M||Et!==b||yt!==w||Gt!==v)&&(s.blendFuncSeparate(mt[Mt],mt[Et],mt[yt],mt[Gt]),M=Mt,b=Et,w=yt,v=Gt),(dt.equals(S)===!1||Xt!==C)&&(s.blendColor(dt.r,dt.g,dt.b,Xt),S.copy(dt),C=Xt),g=H,y=!1}function At(H,ft){H.side===ue?ht(s.CULL_FACE):Q(s.CULL_FACE);let Mt=H.side===pn;ft&&(Mt=!Mt),bt(Mt),H.blending===Lr&&H.transparent===!1?xt(ks):xt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Et=H.stencilWrite;a.setTest(Et),Et&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Lt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function bt(H){R!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),R=H)}function Wt(H){H!==_d?(Q(s.CULL_FACE),H!==L&&(H===$h?s.cullFace(s.BACK):H===yd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ht(s.CULL_FACE),L=H}function Ft(H){H!==P&&(F&&s.lineWidth(H),P=H)}function Lt(H,ft,Mt){H?(Q(s.POLYGON_OFFSET_FILL),(D!==ft||N!==Mt)&&(D=ft,N=Mt,o.getReversed()&&(ft=-ft,Mt=-Mt),s.polygonOffset(ft,Mt))):ht(s.POLYGON_OFFSET_FILL)}function Ht(H){H?Q(s.SCISSOR_TEST):ht(s.SCISSOR_TEST)}function $t(H){H===void 0&&(H=s.TEXTURE0+z-1),O!==H&&(s.activeTexture(H),O=H)}function V(H,ft,Mt){Mt===void 0&&(O===null?Mt=s.TEXTURE0+z-1:Mt=O);let Et=K[Mt];Et===void 0&&(Et={type:void 0,texture:void 0},K[Mt]=Et),(Et.type!==H||Et.texture!==ft)&&(O!==Mt&&(s.activeTexture(Mt),O=Mt),s.bindTexture(H,ft||at[H]),Et.type=H,Et.texture=ft)}function Te(){let H=K[O];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function re(){try{s.compressedTexImage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function ge(){try{s.compressedTexImage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function Tt(){try{s.texSubImage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function qt(){try{s.texSubImage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function ot(){try{s.compressedTexSubImage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function rt(){try{s.compressedTexSubImage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function A(){try{s.texStorage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function T(){try{s.texStorage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function G(){try{s.texImage2D(...arguments)}catch(H){oe("WebGLState:",H)}}function pt(){try{s.texImage3D(...arguments)}catch(H){oe("WebGLState:",H)}}function ut(H){return h[H]!==void 0?h[H]:s.getParameter(H)}function St(H,ft){h[H]!==ft&&(s.pixelStorei(H,ft),h[H]=ft)}function Rt(H){k.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),k.copy(H))}function W(H){q.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),q.copy(H))}function tt(H,ft){let Mt=c.get(ft);Mt===void 0&&(Mt=new WeakMap,c.set(ft,Mt));let Et=Mt.get(H);Et===void 0&&(Et=s.getUniformBlockIndex(ft,H.name),s.uniformBlockBinding(ft,Et,Et),Mt.set(H,Et))}function wt(H,ft,Mt){let it=c.get(ft).get(H);l[it]!==Mt&&(s.bindBufferBase(s.UNIFORM_BUFFER,it,Mt),l[it]=Mt)}function Ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},O=null,K={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,M=null,b=null,E=null,w=null,v=null,S=new Qt(0,0,0),C=0,y=!1,R=null,L=null,P=null,D=null,N=null,k.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:ht,bindFramebuffer:Ct,getBoundFramebuffer:gt,drawBuffers:_t,useProgram:vt,setBlending:xt,setMaterial:At,setFlipSided:bt,setCullFace:Wt,setLineWidth:Ft,setPolygonOffset:Lt,setScissorTest:Ht,activeTexture:$t,bindTexture:V,unbindTexture:Te,compressedTexImage2D:re,compressedTexImage3D:ge,texImage2D:G,texImage3D:pt,pixelStorei:St,getParameter:ut,updateUBOMapping:tt,uniformBlockBinding:wt,texStorage2D:A,texStorage3D:T,texSubImage2D:Tt,texSubImage3D:qt,compressedTexSubImage2D:ot,compressedTexSubImage3D:rt,scissor:Rt,viewport:W,reset:Ot}}function I_(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,T){return m?new OffscreenCanvas(A,T):fo("canvas")}function _(A,T,G){let pt=1,ut=rt(A);if((ut.width>G||ut.height>G)&&(pt=G/Math.max(ut.width,ut.height)),pt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let St=Math.floor(pt*ut.width),Rt=Math.floor(pt*ut.height);d===void 0&&(d=g(St,Rt));let W=T?g(St,Rt):d;return W.width=St,W.height=Rt,W.getContext("2d").drawImage(A,0,0,St,Rt),se("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+St+"x"+Rt+")."),W}else return"data"in A&&se("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),A;return A}function M(A){return A.type===Xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function b(A){s.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(A,T,G,pt,ut,St=!1){if(A!==null){if(s[A]!==void 0)return s[A];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Rt;pt&&(Rt=t.get("EXT_texture_norm16"),Rt||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=T;if(T===s.RED&&(G===s.FLOAT&&(W=s.R32F),G===s.HALF_FLOAT&&(W=s.R16F),G===s.UNSIGNED_BYTE&&(W=s.R8),G===s.UNSIGNED_SHORT&&Rt&&(W=Rt.R16_EXT),G===s.SHORT&&Rt&&(W=Rt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(W=s.R8UI),G===s.UNSIGNED_SHORT&&(W=s.R16UI),G===s.UNSIGNED_INT&&(W=s.R32UI),G===s.BYTE&&(W=s.R8I),G===s.SHORT&&(W=s.R16I),G===s.INT&&(W=s.R32I)),T===s.RG&&(G===s.FLOAT&&(W=s.RG32F),G===s.HALF_FLOAT&&(W=s.RG16F),G===s.UNSIGNED_BYTE&&(W=s.RG8),G===s.UNSIGNED_SHORT&&Rt&&(W=Rt.RG16_EXT),G===s.SHORT&&Rt&&(W=Rt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(W=s.RG8UI),G===s.UNSIGNED_SHORT&&(W=s.RG16UI),G===s.UNSIGNED_INT&&(W=s.RG32UI),G===s.BYTE&&(W=s.RG8I),G===s.SHORT&&(W=s.RG16I),G===s.INT&&(W=s.RG32I)),T===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(W=s.RGB8UI),G===s.UNSIGNED_SHORT&&(W=s.RGB16UI),G===s.UNSIGNED_INT&&(W=s.RGB32UI),G===s.BYTE&&(W=s.RGB8I),G===s.SHORT&&(W=s.RGB16I),G===s.INT&&(W=s.RGB32I)),T===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(W=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(W=s.RGBA16UI),G===s.UNSIGNED_INT&&(W=s.RGBA32UI),G===s.BYTE&&(W=s.RGBA8I),G===s.SHORT&&(W=s.RGBA16I),G===s.INT&&(W=s.RGBA32I)),T===s.RGB&&(G===s.UNSIGNED_SHORT&&Rt&&(W=Rt.RGB16_EXT),G===s.SHORT&&Rt&&(W=Rt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(W=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(W=s.R11F_G11F_B10F)),T===s.RGBA){let tt=St?ho:_e.getTransfer(ut);G===s.FLOAT&&(W=s.RGBA32F),G===s.HALF_FLOAT&&(W=s.RGBA16F),G===s.UNSIGNED_BYTE&&(W=tt===Pe?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&Rt&&(W=Rt.RGBA16_EXT),G===s.SHORT&&Rt&&(W=Rt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(W=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(W=s.RGB5_A1)}return(W===s.R16F||W===s.R32F||W===s.RG16F||W===s.RG32F||W===s.RGBA16F||W===s.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function v(A,T){let G;return A?T===null||T===hi||T===Bs?G=s.DEPTH24_STENCIL8:T===Xn?G=s.DEPTH32F_STENCIL8:T===Nr&&(G=s.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===hi||T===Bs?G=s.DEPTH_COMPONENT24:T===Xn?G=s.DEPTH_COMPONENT32F:T===Nr&&(G=s.DEPTH_COMPONENT16),G}function S(A,T){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==qe&&A.minFilter!==Ze?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function C(A){let T=new WeakRef(A);n.get(A).__ref=T,p.add(T),x.register(A,T,T)}function y(A){let T=n.get(A).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function R(A){P(A.target)}function L(A){D(A.target)}function P(A){A.removeEventListener("dispose",R),y(A),z(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function D(A){A.removeEventListener("dispose",L),y(A),X(A)}function N(){for(let A of p){let T=A.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):P(T))}p.clear(),h.clear()}function z(A){let T=n.get(A);if(T.__webglInit===void 0)return;let G=A.source,pt=f.get(G);if(pt){let ut=pt[T.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&F(A),Object.keys(pt).length===0&&f.delete(G)}n.remove(A)}function F(A){let T=n.get(A);s.deleteTexture(T.__webglTexture);let G=A.source,pt=f.get(G);delete pt[T.__cacheKey],o.memory.textures--}function X(A){let T=n.get(A);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&P(G),A.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(T.__webglFramebuffer[ut]))for(let St=0;St<T.__webglFramebuffer[ut].length;St++)s.deleteFramebuffer(T.__webglFramebuffer[ut][St]);else s.deleteFramebuffer(T.__webglFramebuffer[ut]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ut])}else{if(Array.isArray(T.__webglFramebuffer))for(let ut=0;ut<T.__webglFramebuffer.length;ut++)s.deleteFramebuffer(T.__webglFramebuffer[ut]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ut=0;ut<T.__webglColorRenderbuffer.length;ut++)T.__webglColorRenderbuffer[ut]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ut]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let pt=A.textures;for(let ut=0,St=pt.length;ut<St;ut++){let Rt=n.get(pt[ut]);Rt.__webglTexture&&(s.deleteTexture(Rt.__webglTexture),o.memory.textures--),n.remove(pt[ut])}n.remove(A)}let U=0;function O(){U=0}function K(){return U}function $(A){U=A}function Z(){let A=U;return A>=i.maxTextures&&se("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),U+=1,A}function k(A){let T=[];return T.push(A.wrapS),T.push(A.wrapT),T.push(A.wrapR||0),T.push(A.magFilter),T.push(A.minFilter),T.push(A.anisotropy),T.push(A.internalFormat),T.push(A.format),T.push(A.type),T.push(A.generateMipmaps),T.push(A.mipmapsAutoUpdate),T.push(A.premultiplyAlpha),T.push(A.flipY),T.push(A.unpackAlignment),T.push(A.colorSpace),T.join()}function q(A,T){let G=n.get(A);if(A.isVideoTexture&&qt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let pt=A.image;if(pt===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(G,A,T);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+T)}function j(A,T){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){xt(G,A,T);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+T)}function at(A,T){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){xt(G,A,T);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+T)}function Q(A,T){let G=n.get(A);if(A.version>0&&G.__version!==A.version){At(G,A,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+T)}let ht={[yr]:s.REPEAT,[bi]:s.CLAMP_TO_EDGE,[el]:s.MIRRORED_REPEAT},Ct={[qe]:s.NEAREST,[Ul]:s.NEAREST_MIPMAP_NEAREST,[lu]:s.NEAREST_MIPMAP_LINEAR,[Ze]:s.LINEAR,[Gd]:s.LINEAR_MIPMAP_NEAREST,[qi]:s.LINEAR_MIPMAP_LINEAR},gt={[Xd]:s.NEVER,[vu]:s.ALWAYS,[Yd]:s.LESS,[gu]:s.LEQUAL,[$d]:s.EQUAL,[xu]:s.GEQUAL,[Zd]:s.GREATER,[Kd]:s.NOTEQUAL};function _t(A,T){let G=T.magFilter,pt=T.minFilter;if(T.type===Xn&&T.format!==wi&&T.format!==Ri&&t.has("OES_texture_float_linear")===!1&&((G!==qe||pt!==qe&&pt!==Ul)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=qe,pt=pt!==qe&&pt!==Ze&&T.mipmaps.length>0?Ul:qe),s.texParameteri(A,s.TEXTURE_WRAP_S,ht[T.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,ht[T.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,ht[T.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Ct[G]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Ct[pt]),T.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,gt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===qe||T.minFilter!==lu&&T.minFilter!==qi||T.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function vt(A,T){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",R),C(T));let pt=T.source,ut=f.get(pt);ut===void 0&&(ut={},f.set(pt,ut));let St=k(T);if(St!==A.__cacheKey){ut[St]===void 0&&(ut[St]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ut[St].usedTimes++;let Rt=ut[A.__cacheKey];Rt!==void 0&&(ut[A.__cacheKey].usedTimes--,Rt.usedTimes===0&&F(T)),A.__cacheKey=St,A.__webglTexture=ut[St].texture}return G}function nt(A,T,G){return Math.floor(Math.floor(A/G)/T)}function mt(A,T,G,pt){let St=A.updateRanges;if(St.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,G,pt,T.data);else{St.sort((Ot,H)=>Ot.start-H.start);let Rt=0;for(let Ot=1;Ot<St.length;Ot++){let H=St[Rt],ft=St[Ot],Mt=H.start+H.count,Et=nt(ft.start,T.width,4),it=nt(H.start,T.width,4);ft.start<=Mt+1&&Et===it&&nt(ft.start+ft.count-1,T.width,4)===Et?H.count=Math.max(H.count,ft.start+ft.count-H.start):(++Rt,St[Rt]=ft)}St.length=Rt+1;let W=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),wt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Ot=0,H=St.length;Ot<H;Ot++){let ft=St[Ot],Mt=Math.floor(ft.start/4),Et=Math.ceil(ft.count/4),it=Mt%T.width,yt=Math.floor(Mt/T.width),Gt=Et,dt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(s.TEXTURE_2D,0,it,yt,Gt,dt,G,pt,T.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,W),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,wt)}}function xt(A,T,G){let pt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pt=s.TEXTURE_3D);let ut=vt(A,T),St=T.source;e.bindTexture(pt,A.__webglTexture,s.TEXTURE0+G);let Rt=n.get(St);if(St.version!==Rt.__version||ut===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let dt=_e.getPrimaries(_e.workingColorSpace),Xt=T.colorSpace===Xi?null:_e.getPrimaries(T.colorSpace),Dt=T.colorSpace===Xi||dt===Xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let tt=_(T.image,!1,i.maxTextureSize);tt=ot(T,tt);let wt=r.convert(T.format,T.colorSpace),Ot=r.convert(T.type),H=w(T.internalFormat,wt,Ot,T.normalized,T.colorSpace,T.isVideoTexture);_t(pt,T);let ft,Mt=T.mipmaps,Et=T.isVideoTexture!==!0,it=Rt.__version===void 0||ut===!0,yt=St.dataReady,Gt=S(T,tt);if(T.isDepthTexture)H=v(T.format===Ri,T.type),it&&(Et?e.texStorage2D(s.TEXTURE_2D,1,H,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,H,tt.width,tt.height,0,wt,Ot,null));else if(T.isDataTexture)if(Mt.length>0){Et&&it&&e.texStorage2D(s.TEXTURE_2D,Gt,H,Mt[0].width,Mt[0].height);for(let dt=0,Xt=Mt.length;dt<Xt;dt++)ft=Mt[dt],Et?yt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,ft.width,ft.height,wt,Ot,ft.data):e.texImage2D(s.TEXTURE_2D,dt,H,ft.width,ft.height,0,wt,Ot,ft.data);T.generateMipmaps=!1}else Et?(it&&e.texStorage2D(s.TEXTURE_2D,Gt,H,tt.width,tt.height),yt&&mt(T,tt,wt,Ot)):e.texImage2D(s.TEXTURE_2D,0,H,tt.width,tt.height,0,wt,Ot,tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Et&&it&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Gt,H,Mt[0].width,Mt[0].height,tt.depth);for(let dt=0,Xt=Mt.length;dt<Xt;dt++)if(ft=Mt[dt],T.format!==fi)if(wt!==null)if(Et){if(yt)if(T.layerUpdates.size>0){let Dt=Eu(ft.width,ft.height,T.format,T.type);for(let It of T.layerUpdates){let ne=ft.data.subarray(It*Dt/ft.data.BYTES_PER_ELEMENT,(It+1)*Dt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,It,ft.width,ft.height,1,wt,ne)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,0,ft.width,ft.height,tt.depth,wt,ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,dt,H,ft.width,ft.height,tt.depth,0,ft.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?yt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,0,ft.width,ft.height,tt.depth,wt,Ot,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,dt,H,ft.width,ft.height,tt.depth,0,wt,Ot,ft.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Et&&it&&e.texStorage2D(s.TEXTURE_2D,Gt,H,Mt[0].width,Mt[0].height);for(let dt=0,Xt=Mt.length;dt<Xt;dt++)ft=Mt[dt],T.format!==fi?wt!==null?Et?yt&&e.compressedTexSubImage2D(s.TEXTURE_2D,dt,0,0,ft.width,ft.height,wt,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,dt,H,ft.width,ft.height,0,ft.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?yt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,ft.width,ft.height,wt,Ot,ft.data):e.texImage2D(s.TEXTURE_2D,dt,H,ft.width,ft.height,0,wt,Ot,ft.data)}else if(T.isDataArrayTexture)if(Et){if(it&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Gt,H,tt.width,tt.height,tt.depth),yt)if(T.layerUpdates.size>0){let dt=Eu(tt.width,tt.height,T.format,T.type);for(let Xt of T.layerUpdates){let Dt=tt.data.subarray(Xt*dt/tt.data.BYTES_PER_ELEMENT,(Xt+1)*dt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Xt,tt.width,tt.height,1,wt,Ot,Dt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,wt,Ot,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,H,tt.width,tt.height,tt.depth,0,wt,Ot,tt.data);else if(T.isData3DTexture)Et?(it&&e.texStorage3D(s.TEXTURE_3D,Gt,H,tt.width,tt.height,tt.depth),yt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,wt,Ot,tt.data)):e.texImage3D(s.TEXTURE_3D,0,H,tt.width,tt.height,tt.depth,0,wt,Ot,tt.data);else if(T.isFramebufferTexture){if(it)if(Et)e.texStorage2D(s.TEXTURE_2D,Gt,H,tt.width,tt.height);else{let dt=tt.width,Xt=tt.height;for(let Dt=0;Dt<Gt;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,H,dt,Xt,0,wt,Ot,null),dt>>=1,Xt>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let dt=s.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==dt){dt.appendChild(tt),h.add(T),dt.onpaint=ne=>{let Ae=ne.changedElements;for(let rn of h)Ae.includes(rn.image)&&(rn.needsUpdate=!0)},dt.requestPaint();return}let Xt;try{Xt=dt.getElementImageDefaultSize(tt)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;dt.requestPaint();return}let Dt=Math.ceil(Xt.width),It=Math.ceil(Xt.height);if(Dt===0||It===0)return;(it||A.__width!==Dt||A.__height!==It)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Dt,It,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=Dt,A.__height=It),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,tt,{width:Dt,height:It}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(Et&&it){let dt=rt(Mt[0]);e.texStorage2D(s.TEXTURE_2D,Gt,H,dt.width,dt.height)}for(let dt=0,Xt=Mt.length;dt<Xt;dt++)ft=Mt[dt],Et?yt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,wt,Ot,ft):e.texImage2D(s.TEXTURE_2D,dt,H,wt,Ot,ft);T.generateMipmaps=!1}else if(Et){if(it){let dt=rt(tt);e.texStorage2D(s.TEXTURE_2D,Gt,H,dt.width,dt.height)}yt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,wt,Ot,tt)}else e.texImage2D(s.TEXTURE_2D,0,H,wt,Ot,tt);M(T)&&T.mipmapsAutoUpdate===!0&&b(pt),Rt.__version=St.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function At(A,T,G){if(T.image.length!==6)return;let pt=vt(A,T),ut=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+G);let St=n.get(ut);if(ut.version!==St.__version||pt===!0){e.activeTexture(s.TEXTURE0+G);let Rt=_e.getPrimaries(_e.workingColorSpace),W=T.colorSpace===Xi?null:_e.getPrimaries(T.colorSpace),tt=T.colorSpace===Xi||Rt===W?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let wt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ot=T.image[0]&&T.image[0].isDataTexture,H=[];for(let It=0;It<6;It++)!wt&&!Ot?H[It]=_(T.image[It],!0,i.maxCubemapSize):H[It]=Ot?T.image[It].image:T.image[It],H[It]=ot(T,H[It]);let ft=H[0],Mt=r.convert(T.format,T.colorSpace),Et=r.convert(T.type),it=w(T.internalFormat,Mt,Et,T.normalized,T.colorSpace),yt=T.isVideoTexture!==!0,Gt=St.__version===void 0||pt===!0,dt=ut.dataReady,Xt=S(T,ft);_t(s.TEXTURE_CUBE_MAP,T);let Dt;if(T.isDepthTexture){if(it=v(T.format===Ri,T.type),Gt)if(yt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,it,ft.width,ft.height);else for(let It=0;It<6;It++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,it,ft.width,ft.height,0,Mt,Et,null)}else if(wt){yt&&Gt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Xt,it,ft.width,ft.height);for(let It=0;It<6;It++){Dt=H[It].mipmaps;for(let ne=0;ne<Dt.length;ne++){let Ae=Dt[ne];T.format!==fi?Mt!==null?yt?dt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne,0,0,Ae.width,Ae.height,Mt,Ae.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne,it,Ae.width,Ae.height,0,Ae.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne,0,0,Ae.width,Ae.height,Mt,Et,Ae.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne,it,Ae.width,Ae.height,0,Mt,Et,Ae.data)}}}else{if(Dt=T.mipmaps,yt&&Gt){Dt.length>0&&Xt++;let It=rt(H[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Xt,it,It.width,It.height)}for(let It=0;It<6;It++)if(Ot){yt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,H[It].width,H[It].height,Mt,Et,H[It].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,it,H[It].width,H[It].height,0,Mt,Et,H[It].data);for(let ne=0;ne<Dt.length;ne++){let rn=Dt[ne].image[It].image;yt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne+1,0,0,rn.width,rn.height,Mt,Et,rn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne+1,it,rn.width,rn.height,0,Mt,Et,rn.data)}}else{yt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,Mt,Et,H[It]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,it,Mt,Et,H[It]);for(let ne=0;ne<Dt.length;ne++){let Ae=Dt[ne];yt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne+1,0,0,Mt,Et,Ae.image[It]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne+1,it,Mt,Et,Ae.image[It])}}}M(T)&&T.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),St.__version=ut.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function bt(A,T,G,pt,ut,St){let Rt=r.convert(G.format,G.colorSpace),W=r.convert(G.type),tt=w(G.internalFormat,Rt,W,G.normalized,G.colorSpace),wt=n.get(T),Ot=n.get(G);if(Ot.__renderTarget=T,!wt.__hasExternalTextures){let H=Math.max(1,T.width>>St),ft=Math.max(1,T.height>>St);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,St,tt,H,ft,T.depth,0,Rt,W,null):e.texImage2D(ut,St,tt,H,ft,0,Rt,W,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),Tt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,ut,Ot.__webglTexture,0,ge(T)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pt,ut,Ot.__webglTexture,St),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Wt(A,T,G){if(s.bindRenderbuffer(s.RENDERBUFFER,A),T.depthBuffer){let pt=T.depthTexture,ut=pt&&pt.isDepthTexture?pt.type:null,St=v(T.stencilBuffer,ut),Rt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Tt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(T),St,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(T),St,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,St,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,A)}else{let pt=T.textures;for(let ut=0;ut<pt.length;ut++){let St=pt[ut],Rt=r.convert(St.format,St.colorSpace),W=r.convert(St.type),tt=w(St.internalFormat,Rt,W,St.normalized,St.colorSpace);Tt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(T),tt,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(T),tt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,tt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ft(A,T,G){let pt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(T.depthTexture);ut.__renderTarget=T;let St=pt?T.depthTexture.image[0]:T.depthTexture.image;(!ut.__webglTexture||St.width!==T.width||St.height!==T.height)&&(St.width=T.width,St.height=T.height,T.depthTexture.needsUpdate=!0),pt?Q(T.depthTexture,0):q(T.depthTexture,0);let Rt=ut.__webglTexture,W=ge(T),tt=pt?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,wt=T.depthTexture.format===Ri?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===wi)Tt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,wt,tt,Rt,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,wt,tt,Rt,0);else if(T.depthTexture.format===Ri)Tt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,wt,tt,Rt,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,wt,tt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Lt(A){let T=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){let pt=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pt){let ut=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pt.removeEventListener("dispose",ut)};pt.addEventListener("dispose",ut),T.__depthDisposeCallback=ut}T.__boundDepthTexture=pt}if(A.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let pt=0;pt<6;pt++)Ft(T.__webglFramebuffer[pt],A,pt);else A.texture.mipmaps.length>0?Ft(T.__webglFramebuffer[0],A,0):Ft(T.__webglFramebuffer,A,0);else if(G){T.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[pt]),T.__webglDepthbuffer[pt]===void 0)T.__webglDepthbuffer[pt]=s.createRenderbuffer(),Wt(T.__webglDepthbuffer[pt],A,!1);else{let ut=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer[pt];s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,St)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Wt(T.__webglDepthbuffer,A,!1);else{let ut=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,St)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ht(A,T,G){let pt=n.get(A);T!==void 0&&bt(pt.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Lt(A)}function $t(A){let T=A.texture,G=n.get(A),pt=n.get(T);A.addEventListener("dispose",L),C(A);let ut=A.textures,St=A.isWebGLCubeRenderTarget===!0,Rt=ut.length>1;if(Rt||(pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture()),pt.__version=T.version,o.memory.textures++),St){G.__webglFramebuffer=[];for(let W=0;W<6;W++)if(T.mipmaps.length>0){G.__webglFramebuffer[W]=[];for(let tt=0;tt<T.mipmaps.length;tt++)G.__webglFramebuffer[W][tt]=s.createFramebuffer()}else G.__webglFramebuffer[W]=s.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let W=0;W<T.mipmaps.length;W++)G.__webglFramebuffer[W]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let W=0,tt=ut.length;W<tt;W++){let wt=n.get(ut[W]);wt.__webglTexture===void 0&&(wt.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&Tt(A)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let W=0;W<ut.length;W++){let tt=ut[W];G.__webglColorRenderbuffer[W]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[W]);let wt=r.convert(tt.format,tt.colorSpace),Ot=r.convert(tt.type),H=w(tt.internalFormat,wt,Ot,tt.normalized,tt.colorSpace,A.isXRRenderTarget===!0),ft=ge(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,H,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+W,s.RENDERBUFFER,G.__webglColorRenderbuffer[W])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Wt(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(St){e.bindTexture(s.TEXTURE_CUBE_MAP,pt.__webglTexture),_t(s.TEXTURE_CUBE_MAP,T);for(let W=0;W<6;W++)if(T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)bt(G.__webglFramebuffer[W][tt],A,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+W,tt);else bt(G.__webglFramebuffer[W],A,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);M(T)?b(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let W=0,tt=ut.length;W<tt;W++){let wt=ut[W],Ot=n.get(wt),H=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(H=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(H,Ot.__webglTexture),_t(H,wt),bt(G.__webglFramebuffer,A,wt,s.COLOR_ATTACHMENT0+W,H,0),M(wt)&&b(H)}e.unbindTexture()}else{let W=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(W=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(W,pt.__webglTexture),_t(W,T),T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)bt(G.__webglFramebuffer[tt],A,T,s.COLOR_ATTACHMENT0,W,tt);else bt(G.__webglFramebuffer,A,T,s.COLOR_ATTACHMENT0,W,0);M(T)?b(W):T.mipmaps.length>0&&s.texParameteri(W,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Lt(A)}function V(A){let T=A.textures;for(let G=0,pt=T.length;G<pt;G++){let ut=T[G];if(M(ut)&&ut.mipmapsAutoUpdate===!0){let St=E(A),Rt=n.get(ut).__webglTexture;e.bindTexture(St,Rt),b(St),e.unbindTexture()}}}let Te=[];function re(A){if(A.samples>0){if(Tt(A)===!1){let T=A.textures,G=A.width,pt=A.height,ut=s.COLOR_BUFFER_BIT,St=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(A),W=T.length>1;if(W)for(let wt=0;wt<T.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let wt=0;wt<T.length;wt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),W){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[wt]);let Ot=n.get(T[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ot,0)}s.blitFramebuffer(0,0,G,pt,0,0,G,pt,ut,s.NEAREST),l===!0&&(Te.length=0,Te.push(s.COLOR_ATTACHMENT0+wt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Te.push(St),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),W)for(let wt=0;wt<T.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[wt]);let Ot=n.get(T[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,Ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let T=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ge(A){return Math.min(i.maxSamples,A.samples)}function Tt(A){let T=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qt(A){let T=o.render.frame;u.get(A)!==T&&(u.set(A,T),A.update())}function ot(A,T){let G=A.colorSpace,pt=A.format,ut=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Is&&G!==Xi&&(_e.getTransfer(G)===Pe?(pt!==fi||ut!==qn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",G)),T}function rt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=O,this.getTextureUnits=K,this.setTextureUnits=$,this.setTexture2D=q,this.setTexture2DArray=j,this.setTexture3D=at,this.setTextureCube=Q,this.rebindTextures=Ht,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Tt,this.dispose=N}function L_(s,t){function e(n,i=Xi){let r,o=_e.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===Ol)return s.UNSIGNED_SHORT_4_4_4_4;if(n===kl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===uu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===cu)return s.BYTE;if(n===hu)return s.SHORT;if(n===Nr)return s.UNSIGNED_SHORT;if(n===Fl)return s.INT;if(n===hi)return s.UNSIGNED_INT;if(n===Xn)return s.FLOAT;if(n===ui)return s.HALF_FLOAT;if(n===du)return s.ALPHA;if(n===pu)return s.RGB;if(n===fi)return s.RGBA;if(n===wi)return s.DEPTH_COMPONENT;if(n===Ri)return s.DEPTH_STENCIL;if(n===zl)return s.RED;if(n===Bl)return s.RED_INTEGER;if(n===fs)return s.RG;if(n===Hl)return s.RG_INTEGER;if(n===Gl)return s.RGBA_INTEGER;if(n===Bo||n===Ho||n===Go||n===Vo)if(o===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Wl||n===ql||n===Xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===$l||n===Zl||n===Kl||n===Jl||n===Wo||n===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===$l)return o===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kl)return r.COMPRESSED_R11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wo)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return o===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dc||n===pc||n===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===dc)return o===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===xc||n===qo||n===vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var D_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N_=`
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

}`,Bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Eo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:D_,fragmentShader:N_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new Ie(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends Ei{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Bu,g={},_=e.getContextAttributes(),M=null,b=null,E=[],w=[],v=new Pt,S=null,C=null,y=new Ge;y.viewport=new Ue;let R=new Ge;R.viewport=new Ue;let L=[y,R],P=new Dl,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let q=E[k];return q===void 0&&(q=new Sr,E[k]=q),q.getTargetRaySpace()},this.getControllerGrip=function(k){let q=E[k];return q===void 0&&(q=new Sr,E[k]=q),q.getGripSpace()},this.getHand=function(k){let q=E[k];return q===void 0&&(q=new Sr,E[k]=q),q.getHandSpace()};function z(k){let q=w.indexOf(k.inputSource);if(q===-1)return;let j=E[q];j!==void 0&&(j.update(k.inputSource,k.frame,c||o),j.dispatchEvent({type:k.type,data:k.inputSource}))}function F(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",X);for(let k=0;k<E.length;k++){let q=w[k];q!==null&&(w[k]=null,E[k].disconnect(q))}D=null,N=null,m.reset();for(let k in g)delete g[k];if(t.setRenderTarget(M),f=null,d=null,h=null,i=null,b=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),C!==null){let k=C.camera;k.fov=C.fov,k.zoom=C.zoom,k.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",F),i.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,at=null,Q=null;_.depth&&(Q=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=_.stencil?Ri:wi,at=_.stencil?Bs:hi);let ht={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ht),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new an(d.textureWidth,d.textureHeight,{format:fi,type:qn,depthTexture:new Gi(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let j={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,j),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new an(f.framebufferWidth,f.framebufferHeight,{format:fi,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Z.setContext(i),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(k){for(let q=0;q<k.removed.length;q++){let j=k.removed[q],at=w.indexOf(j);at>=0&&(w[at]=null,E[at].disconnect(j))}for(let q=0;q<k.added.length;q++){let j=k.added[q],at=w.indexOf(j);if(at===-1){for(let ht=0;ht<E.length;ht++)if(ht>=w.length){w.push(j),at=ht;break}else if(w[ht]===null){w[ht]=j,at=ht;break}if(at===-1)break}let Q=E[at];Q&&Q.connect(j)}}function U(k,q){q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;let q=k.near,j=k.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(j=m.depthFar)),P.near=R.near=y.near=q,P.far=R.far=y.far=j,(D!==P.near||N!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,N=P.far),P.layers.mask=k.layers.mask|6,y.layers.mask=P.layers.mask&-5,R.layers.mask=P.layers.mask&-3;let at=k.parent,Q=P.cameras;U(P,at);for(let ht=0;ht<Q.length;ht++)U(Q[ht],at);P.projectionMatrix.copy(y.projectionMatrix),P.projectionMatrixInverse.copy(y.projectionMatrixInverse),C===null&&k.isPerspectiveCamera&&(C={camera:k,fov:k.fov,zoom:k.zoom}),O(k,P,at)};function O(k,q,j){j===null?k.matrix.copy(q.matrixWorld):(k.matrix.copy(j.matrixWorld),k.matrix.invert(),k.matrix.multiply(q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(q.projectionMatrix),k.projectionMatrixInverse.copy(q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=il*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(k){return g[k]};let K=null;function $(k,q){if(u=q.getViewerPose(c||o),p=q,u!==null){let j=u.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let at=!1;j.length!==P.cameras.length&&(P.cameras.length=0,at=!0);for(let gt=0;gt<j.length;gt++){let _t=j[gt],vt=null;if(f!==null)vt=f.getViewport(_t);else{let mt=h.getViewSubImage(d,_t);vt=mt.viewport,gt===0&&(t.setRenderTargetTextures(b,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(b))}let nt=L[gt];nt===void 0&&(nt=new Ge,nt.layers.enable(gt),nt.viewport=new Ue,L[gt]=nt),nt.matrix.fromArray(_t.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(_t.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(vt.x,vt.y,vt.width,vt.height),gt===0&&(P.matrix.copy(nt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),at===!0&&P.cameras.push(nt)}let Q=i.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let gt=h.getDepthInformation(j[0]);gt&&gt.isValid&&gt.texture&&m.init(gt,i.renderState)}if(Q&&Q.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let gt=0;gt<j.length;gt++){let _t=j[gt].camera;if(_t){let vt=g[_t];vt||(vt=new Eo,g[_t]=vt);let nt=h.getCameraImage(_t);vt.sourceTexture=nt}}}}for(let j=0;j<E.length;j++){let at=w[j],Q=E[j];at!==null&&Q!==void 0&&Q.update(at,q,c||o)}K&&K(k,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),p=null}let Z=new Lp;Z.setAnimationLoop($),this.setAnimationLoop=function(k){K=k},this.dispose=function(){}}},U_=new kt,Gp=new le;Gp.set(-1,0,0,0,1,0,0,0,1);function F_(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,bu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,b=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(U_.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function O_(s,t,e,n){let i={},r={};function o(_,M){let b=M.program;n.uniformBlockBinding(_,b,i[_.id])}function a(_,M){let b=i[_.id];b===void 0&&(p(_),b=l(_),i[_.id]=b,_.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(_,E);let w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let M=s.createBuffer(),b=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,b,E),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(_){let M=i[_.id],b=_.uniforms,E=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,v=b.length;w<v;w++){let S=b[w];if(Array.isArray(S))for(let C=0,y=S.length;C<y;C++)u(S[C],w,C,E);else u(S,w,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(_,M,b,E){if(d(_,M,b,E)===!0){let w=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let C=0;C<v.length;C++){let y=v[C],R=x(y,!0);h(y,_.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,_.__data)}}function h(_,M,b){typeof _=="number"||typeof _=="boolean"?M[b]=_:_.isMatrix3?(M[b]=_.elements[0],M[b+1]=_.elements[1],M[b+2]=_.elements[2],M[b+3]=0,M[b+4]=_.elements[3],M[b+5]=_.elements[4],M[b+6]=_.elements[5],M[b+7]=0,M[b+8]=_.elements[6],M[b+9]=_.elements[7],M[b+10]=_.elements[8],M[b+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-b),b):_.toArray(M,b)}function d(_,M,b,E){let w=_.value,v=M+"_"+b;if(Array.isArray(w)){E[v]===void 0&&(E[v]=[]);let S=E[v],C=!1;for(let y=0;y<w.length;y++)f(w[y],S,y)===!0&&(C=!0);return C}return f(w,E,v)}function f(_,M,b){if(M[b]===void 0)return typeof _=="number"||typeof _=="boolean"?M[b]=_:ArrayBuffer.isView(_)?M[b]=_.slice():M[b]=_.clone(),!0;{let E=M[b];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return M[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let M=_.uniforms,b=0,E=16;for(let v=0,S=M.length;v<S;v++){let C=Array.isArray(M[v])?M[v]:[M[v]];for(let y=0,R=C.length;y<R;y++){let L=C[y],P=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(M[v])||Array.isArray(L.value),N=b;for(let F=0,X=P.length;F<X;F++){let U=P[F],O=x(U,D),K=b%E,$=K%O.boundary,Z=K+$;b+=$,Z!==0&&E-Z<O.storage&&(b+=E-Z),F===0&&(N=b),b+=O.storage}let z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((b-N)/Float32Array.BYTES_PER_ELEMENT),L.__offset=N}}let w=b%E;return w>0&&(b+=E-w),_.__size=b,_.__cache={},this}function x(_,M){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):se("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let M=_.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:o,update:a,dispose:g}}var k_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function z_(){return Ci===null&&(Ci=new Ls(k_,16,16,fs,ui),Ci.name="DFG_LUT",Ci.minFilter=Ze,Ci.magFilter=Ze,Ci.wrapS=bi,Ci.wrapT=bi,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var Tc=class{constructor(t={}){let{canvas:e=Jd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=qn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([Gl,Hl,Bl]),g=new Set([qn,hi,Nr,Bs,Ol,kl]),_=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,v=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,R=!1,L=null,P=null,D=null,N=null;this._outputColorSpace=Gn;let z=0,F=0,X=null,U=-1,O=null,K=new Ue,$=new Ue,Z=null,k=new Qt(0),q=0,j=e.width,at=e.height,Q=1,ht=null,Ct=null,gt=new Ue(0,0,j,at),_t=new Ue(0,0,j,at),vt=!1,nt=new Ds,mt=new al,xt=!1,At=!1,bt=new kt,Wt=new B,Ft=new Ue,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function $t(){return X===null?Q:1}let V=n;function Te(I,Y){return e.getContext(I,Y)}let re,ge,Tt,qt,ot,rt,A,T,G,pt,ut,St,Rt,W,tt,wt,Ot,H,ft,Mt,Et,it,yt;try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",It,!1),V===null){let Y="webgl2";if(V=Te(Y,I),V===null)throw Te(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(I){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),oe("WebGLRenderer: "+I.message),I}function Gt(){re=new K1(V),re.init(),Et=new L_(V,re),ge=new z1(V,re,t,Et),Tt=new P_(V,re),ge.reversedDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),P=V.createFramebuffer(),D=V.createFramebuffer(),N=V.createFramebuffer(),qt=new Q1(V),ot=new g_,rt=new I_(V,re,Tt,ot,ge,Et,qt),A=new Z1(y),T=new j0(V),it=new O1(V,T),G=new J1(V,T,qt,it),pt=new ev(V,G,T,it,qt),H=new tv(V,ge,rt),tt=new B1(ot),ut=new m_(y,A,re,ge,it,tt),St=new F_(y,ot),Rt=new v_,W=new w_(re),Ot=new F1(y,A,Tt,pt,p,l),wt=new C_(y,pt,ge),yt=new O_(V,qt,ge,Tt),ft=new k1(V,re,qt),Mt=new j1(V,re,qt),qt.programs=ut.programs,y.capabilities=ge,y.extensions=re,y.properties=ot,y.renderLists=Rt,y.shadowMap=wt,y.state=Tt,y.info=qt}x!==qn&&(C=new iv(x,e.width,e.height,a,i,r));let dt=new Hu(y,V);this.xr=dt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let I=re.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=re.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(I){I===void 0||I===Q||(Q=I,this.setSize(j,at,!1))},this.getSize=function(I){return I.set(j,at)},this.setSize=function(I,Y,lt=!0){if(dt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}j=I,at=Y,e.width=Math.floor(I*Q),e.height=Math.floor(Y*Q),lt===!0&&(e.style.width=I+"px",e.style.height=Y+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(j*Q,at*Q).floor()},this.setDrawingBufferSize=function(I,Y,lt){j=I,at=Y,Q=lt,e.width=Math.floor(I*lt),e.height=Math.floor(Y*lt),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,I,Y)},this.setEffects=function(I){if(x===qn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Y=0;Y<I.length;Y++)if(I[Y].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(K)},this.getViewport=function(I){return I.copy(gt)},this.setViewport=function(I,Y,lt,et){I.isVector4?gt.set(I.x,I.y,I.z,I.w):gt.set(I,Y,lt,et),Tt.viewport(K.copy(gt).multiplyScalar($t()).round())},this.getScissor=function(I){return I.copy(_t)},this.setScissor=function(I,Y,lt,et){I.isVector4?_t.set(I.x,I.y,I.z,I.w):_t.set(I,Y,lt,et),Tt.scissor($.copy(_t).multiplyScalar($t()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(I){Tt.setScissorTest(vt=I)},this.setOpaqueSort=function(I){ht=I},this.setTransparentSort=function(I){Ct=I},this.getClearColor=function(I){return I.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,lt=!0){let et=0;if(I){let st=!1;if(X!==null){let Nt=X.texture.format;st=m.has(Nt)}if(st){let Nt=X.texture.type,Zt=g.has(Nt),Ut=Ot.getClearColor(),Vt=Ot.getClearAlpha(),te=Ut.r,ae=Ut.g,be=Ut.b;Zt?(_[0]=te,_[1]=ae,_[2]=be,_[3]=Vt,V.clearBufferuiv(V.COLOR,0,_)):(M[0]=te,M[1]=ae,M[2]=be,M[3]=Vt,V.clearBufferiv(V.COLOR,0,M))}else et|=V.COLOR_BUFFER_BIT}Y&&(et|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(et|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&V.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),L=I},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),C!==null&&C.dispose(),Ot.dispose(),Rt.dispose(),W.dispose(),rt.dispose(),ot.dispose(),A.dispose(),pt.dispose(),G.dispose(),it.dispose(),yt.dispose(),ut.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",dn),dt.removeEventListener("sessionend",De),zn.stop()};function Xt(I){I.preventDefault(),po("WebGLRenderer: Context Lost."),R=!0}function Dt(){po("WebGLRenderer: Context Restored."),R=!1;let I=qt.autoReset,Y=wt.enabled,lt=wt.autoUpdate,et=wt.needsUpdate,st=wt.type;Gt(),qt.autoReset=I,wt.enabled=Y,wt.autoUpdate=lt,wt.needsUpdate=et,wt.type=st}function It(I){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ne(I){let Y=I.target;Y.removeEventListener("dispose",ne),Ae(Y)}function Ae(I){rn(I),ot.remove(I)}function rn(I){let Y=ot.get(I).programs;Y!==void 0&&(Y.forEach(function(lt){ut.releaseProgram(lt)}),(I.isShaderMaterial||I.isNodeMaterial)&&ut.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,lt,et,st,Nt){Y===null&&(Y=Lt);let Zt=st.isMesh&&st.matrixWorld.determinantAffine()<0,Ut=Om(I,Y,lt,et,st);Tt.setMaterial(et,Zt);let Vt=lt.index,te=1;if(et.wireframe===!0){if(Vt=G.getWireframeAttribute(lt),Vt===void 0)return;te=2}let ae=lt.drawRange,be=lt.attributes.position,jt=ae.start*te,ve=(ae.start+ae.count)*te;Nt!==null&&(jt=Math.max(jt,Nt.start*te),ve=Math.min(ve,(Nt.start+Nt.count)*te)),Vt!==null?(jt=Math.max(jt,0),ve=Math.min(ve,Vt.count)):be!=null&&(jt=Math.max(jt,0),ve=Math.min(ve,be.count));let $e=ve-jt;if($e<0||$e===1/0)return;it.setup(st,et,Ut,lt,Vt);let Fe,Ne=ft;if(Vt!==null&&(Fe=T.get(Vt),Ne=Mt,Ne.setIndex(Fe)),st.isMesh)et.wireframe===!0?(Tt.setLineWidth(et.wireframeLinewidth*$t()),Ne.setMode(V.LINES)):Ne.setMode(V.TRIANGLES);else if(st.isLine){let xn=et.linewidth;xn===void 0&&(xn=1),Tt.setLineWidth(xn*$t()),st.isLineSegments?Ne.setMode(V.LINES):st.isLineLoop?Ne.setMode(V.LINE_LOOP):Ne.setMode(V.LINE_STRIP)}else st.isPoints?Ne.setMode(V.POINTS):st.isSprite&&Ne.setMode(V.TRIANGLES);if(st.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Ne.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let xn=st._multiDrawStarts,Kt=st._multiDrawCounts,Rn=st._multiDrawCount,Re=Vt?T.get(Vt).bytesPerElement:1,ws=ot.get(et).currentProgram.getUniforms();for(let vn=0;vn<Rn;vn++)ws.setValue(V,"_gl_DrawID",vn),Ne.render(xn[vn]/Re,Kt[vn])}else if(st.isInstancedMesh)Ne.renderInstances(jt,$e,st.count);else if(lt.isInstancedBufferGeometry){let xn=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Kt=Math.min(lt.instanceCount,xn);Ne.renderInstances(jt,$e,Kt)}else Ne.render(jt,$e)};function On(I,Y,lt,et){L!==null&&I.isNodeMaterial&&L.setObject(et,I),xt===!0&&tt.setState(I,lt,!1),I.transparent===!0&&I.side===ue&&I.forceSinglePass===!1?(I.side=pn,I.needsUpdate=!0,jr(I,Y,et),I.side=hs,I.needsUpdate=!0,jr(I,Y,et),I.side=ue):jr(I,Y,et)}this.compile=function(I,Y,lt=null){lt===null&&(lt=I),L!==null&&L.renderStart(I,Y,lt),w=W.get(lt),w.init(Y),S.push(w),lt.traverseVisible(function(st){st.isLight&&st.layers.test(Y.layers)&&(w.pushLight(st),st.castShadow&&w.pushShadow(st))}),I!==lt&&I.traverseVisible(function(st){st.isLight&&st.layers.test(Y.layers)&&(w.pushLight(st),st.castShadow&&w.pushShadow(st))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),At=this.localClippingEnabled,xt=tt.init(this.clippingPlanes,At),xt===!0&&tt.setGlobalState(this.clippingPlanes,Y),L!==null&&wt.render(w.state.shadowsArray,lt,Y);let et=new Set;return I.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Nt=st.material;if(Nt)if(Array.isArray(Nt))for(let Zt=0;Zt<Nt.length;Zt++){let Ut=Nt[Zt];On(Ut,lt,Y,st),et.add(Ut)}else On(Nt,lt,Y,st),et.add(Nt)}),w=S.pop(),L!==null&&L.renderEnd(),et},this.compileAsync=function(I,Y,lt=null){let et=this.compile(I,Y,lt);return new Promise(st=>{function Nt(){if(et.forEach(function(Zt){let Vt=ot.get(Zt).currentProgram;(Vt===void 0||Vt.isReady())&&et.delete(Zt)}),et.size===0){st(I);return}setTimeout(Nt,10)}re.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let Nn=null;function kn(I){Nn&&Nn(I)}function dn(){zn.stop()}function De(){zn.start()}let zn=new Lp;zn.setAnimationLoop(kn),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(I){Nn=I,dt.setAnimationLoop(I),I===null?zn.stop():zn.start()},dt.addEventListener("sessionstart",dn),dt.addEventListener("sessionend",De),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(I,Y);let lt=dt.enabled===!0&&dt.isPresenting===!0,et=C!==null&&(X===null||lt)&&C.begin(y,X);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(Y),Y=dt.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,Y,X),w=W.get(I,S.length),w.init(Y),w.state.textureUnits=rt.getTextureUnits(),S.push(w),bt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?mt.setFromArrayCamera(Y):nt.setFromProjectionMatrix(bt,Jn,Y.reversedDepth),At=this.localClippingEnabled,xt=tt.init(this.clippingPlanes,At),E=Rt.get(I,v.length),E.init(),v.push(E),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Zt=y.xr.getDepthSensingMesh();Zt!==null&&Ni(Zt,Y,-1/0,y.sortObjects)}Ni(I,Y,0,y.sortObjects),E.finish(),L!==null&&L.updateLights(w.state.lightsArray),y.sortObjects===!0&&E.sort(ht,Ct),Ht=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Ht&&Ot.addToRenderList(E,I),this.info.autoReset===!0&&this.info.reset(),xt===!0&&tt.beginShadows();let st=w.state.shadowsArray;if(wt.render(st,I,Y),xt===!0&&tt.endShadows(),(et&&C.hasRenderPass())===!1){let Zt=E.opaque,Ut=E.transmissive;if(w.setupLights(),Y.isArrayCamera){let Vt=Y.cameras;if(Ut.length>0)for(let te=0,ae=Vt.length;te<ae;te++){let be=Vt[te];ir(Zt,Ut,I,be)}Ht&&Ot.render(I);for(let te=0,ae=Vt.length;te<ae;te++){let be=Vt[te];Ss(E,I,be,be.viewport)}}else Ut.length>0&&ir(Zt,Ut,I,Y),Ht&&Ot.render(I),Ss(E,I,Y)}X!==null&&F===0&&(rt.updateMultisampleRenderTarget(X),rt.updateRenderTargetMipmap(X)),et&&C.end(y),I.isScene===!0&&I.onAfterRender(y,I,Y),it.resetDefaultState(),U=-1,O=null,S.pop(),S.length>0?(w=S[S.length-1],rt.setTextureUnits(w.state.textureUnits),xt===!0&&tt.setGlobalState(y.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,L!==null&&L.renderEnd()};function Ni(I,Y,lt,et){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)lt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)w.pushLight(I),I.castShadow&&w.pushShadow(I);else if(I.isSprite){let Zt=Y.isArrayCamera?mt:nt;if(!I.frustumCulled||I.intersectsFrustum(Zt)){et&&Ft.setFromMatrixPosition(I.matrixWorld).applyMatrix4(bt);let Ut=pt.update(I),Vt=I.material;Vt.visible&&E.push(I,Ut,Vt,lt,Ft.z,null,Y)}}else if(I.isMesh||I.isLine||I.isPoints){let Zt=Y.isArrayCamera?mt:nt;if(!I.frustumCulled||I.intersectsFrustum(Zt)){let Ut=pt.update(I),Vt=I.material;if(et&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ft.copy(I.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Ft.copy(Ut.boundingSphere.center)),Ft.applyMatrix4(I.matrixWorld).applyMatrix4(bt)),Array.isArray(Vt)){let te=Ut.groups;for(let ae=0,be=te.length;ae<be;ae++){let jt=te[ae],ve=Vt[jt.materialIndex];ve&&ve.visible&&E.push(I,Ut,ve,lt,Ft.z,jt,Y)}}else Vt.visible&&E.push(I,Ut,Vt,lt,Ft.z,null,Y)}}}let Nt=I.children;for(let Zt=0,Ut=Nt.length;Zt<Ut;Zt++)Ni(Nt[Zt],Y,lt,et)}function Ss(I,Y,lt,et){let{opaque:st,transmissive:Nt,transparent:Zt}=I;w.setupLightsView(lt),xt===!0&&tt.setGlobalState(y.clippingPlanes,lt),et&&Tt.viewport(K.copy(et)),st.length>0&&vi(st,Y,lt),Nt.length>0&&vi(Nt,Y,lt),Zt.length>0&&vi(Zt,Y,lt),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function ir(I,Y,lt,et){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[et.id]===void 0){let jt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[et.id]=new an(1,1,{generateMipmaps:!0,type:jt?ui:qn,minFilter:qi,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Nt=w.state.transmissionRenderTarget[et.id],Zt=et.viewport||K;Nt.setSize(Zt.z*y.transmissionResolutionScale,Zt.w*y.transmissionResolutionScale);let Ut=y.getRenderTarget(),Vt=y.getActiveCubeFace(),te=y.getActiveMipmapLevel();y.setRenderTarget(Nt),y.getClearColor(k),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),Ht&&Ot.render(lt);let ae=y.toneMapping;y.toneMapping=Ai;let be=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),w.setupLightsView(et),xt===!0&&tt.setGlobalState(y.clippingPlanes,et),vi(I,lt,et),rt.updateMultisampleRenderTarget(Nt),rt.updateRenderTargetMipmap(Nt),re.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let ve=0,$e=Y.length;ve<$e;ve++){let Fe=Y[ve],{object:Ne,geometry:xn,material:Kt,group:Rn}=Fe;if(Kt.side===ue&&Ne.layers.test(et.layers)){let Re=Kt.side;Kt.side=pn,Kt.needsUpdate=!0,Jr(Ne,lt,et,xn,Kt,Rn),Kt.side=Re,Kt.needsUpdate=!0,jt=!0}}jt===!0&&(rt.updateMultisampleRenderTarget(Nt),rt.updateRenderTargetMipmap(Nt))}y.setRenderTarget(Ut,Vt,te),y.setClearColor(k,q),be!==void 0&&(et.viewport=be),y.toneMapping=ae}function vi(I,Y,lt){let et=Y.isScene===!0?Y.overrideMaterial:null;for(let st=0,Nt=I.length;st<Nt;st++){let Zt=I[st],{object:Ut,geometry:Vt,group:te}=Zt,ae=Zt.material;ae.allowOverride===!0&&et!==null&&(ae=et),Ut.layers.test(lt.layers)&&Jr(Ut,Y,lt,Vt,ae,te)}}function Jr(I,Y,lt,et,st,Nt){L!==null&&st.isNodeMaterial&&L.setObject(I,st),I.onBeforeRender(y,Y,lt,et,st,Nt),I.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),st.onBeforeRender(y,Y,lt,et,I,Nt),st.transparent===!0&&st.side===ue&&st.forceSinglePass===!1?(st.side=pn,st.needsUpdate=!0,y.renderBufferDirect(lt,Y,et,st,I,Nt),st.side=hs,st.needsUpdate=!0,y.renderBufferDirect(lt,Y,et,st,I,Nt),st.side=ue):y.renderBufferDirect(lt,Y,et,st,I,Nt),I.onAfterRender(y,Y,lt,et,st,Nt)}function Cf(I){let Y=0;for(let lt of I)lt.texture!==null&&Y++;return Y}function jr(I,Y,lt){Y.isScene!==!0&&(Y=Lt);let et=ot.get(I),st=w.state.lights,Nt=w.state.shadowsArray,Zt=st.state.version,Ut=ut.getParameters(I,st.state,Nt,Y,lt,w.state.lightProbeGridArray),Vt=ut.getProgramCacheKey(Ut),te=et.programs;et.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Y.environment:null,et.fog=Y.fog;let ae=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;et.envMap=A.get(I.envMap||et.environment,ae),et.envMapRotation=et.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,te===void 0&&(I.addEventListener("dispose",ne),te=new Map,et.programs=te,et.programVariants=new Map);let be=te.get(Vt);if(be!==void 0){if(et.currentProgram===be&&et.lightsStateVersion===Zt)return If(I,Ut),be}else Ut.uniforms=ut.getUniforms(I),L!==null&&I.isNodeMaterial&&L.build(I,lt,Ut),I.onBeforeCompile(Ut,y),be=ut.acquireProgram(Ut,Vt),te.set(Vt,be),et.uniforms=Ut.uniforms;let jt=et.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(jt.clippingPlanes=tt.uniform),If(I,Ut),et.needsLights=zm(I),et.lightsStateVersion=Zt,et.needsLights&&(jt.ambientLightColor.value=st.state.ambient,jt.sunLights.value=st.state.sun,jt.sunLightShadows.value=st.state.sunShadow,jt.directionalLights.value=st.state.directional,jt.directionalLightShadows.value=st.state.directionalShadow,jt.spotLights.value=st.state.spot,jt.spotLightShadows.value=st.state.spotShadow,jt.rectAreaLights.value=st.state.rectArea,jt.ltc_1.value=st.state.rectAreaLTC1,jt.ltc_2.value=st.state.rectAreaLTC2,jt.pointLights.value=st.state.point,jt.pointLightShadows.value=st.state.pointShadow,jt.hemisphereLights.value=st.state.hemi,jt.sunShadowMatrix.value=st.state.sunShadowMatrix,jt.sunShadowCascade.value=st.state.sunShadowCascade,jt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,jt.spotLightMatrix.value=st.state.spotLightMatrix,jt.spotLightMap.value=st.state.spotLightMap,jt.pointShadowMatrix.value=st.state.pointShadowMatrix),et.numLightProbeGrids=Cf(w.state.lightProbeGridArray),et.currentProgram=be,et.uniformsList=null,be}function Fm(I,Y,lt,et,st){let Nt=ot.get(I),Zt=Nt.currentProgram.id+","+et+","+st,Ut=Nt.programVariants.get(Zt);return Ut===void 0?(Ut=jr(I,Y,lt),Nt.programVariants.set(Zt,Ut)):(Nt.currentProgram=Ut,Nt.uniformsList=null,Nt.outputColorSpace=et,Nt.toneMapping=st),Ut}function Pf(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=Ur.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function If(I,Y){let lt=ot.get(I);lt.outputColorSpace=Y.outputColorSpace,lt.batching=Y.batching,lt.batchingColor=Y.batchingColor,lt.instancing=Y.instancing,lt.instancingColor=Y.instancingColor,lt.instancingMorph=Y.instancingMorph,lt.skinning=Y.skinning,lt.morphTargets=Y.morphTargets,lt.morphNormals=Y.morphNormals,lt.morphColors=Y.morphColors,lt.morphTargetsCount=Y.morphTargetsCount,lt.numClippingPlanes=Y.numClippingPlanes,lt.numIntersection=Y.numClipIntersection,lt.vertexAlphas=Y.vertexAlphas,lt.vertexTangents=Y.vertexTangents,lt.toneMapping=Y.toneMapping}function Om(I,Y,lt,et,st){Y.isScene!==!0&&(Y=Lt),rt.resetTextureUnits();let Nt=Y.fog,Zt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?Y.environment:null,Ut=X===null?y.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:_e.workingColorSpace,Vt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,te=A.get(et.envMap||Zt,Vt),ae=et.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,be=!!lt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),jt=!!lt.morphAttributes.position,ve=!!lt.morphAttributes.normal,$e=!!lt.morphAttributes.color,Fe=Ai;et.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Fe=y.toneMapping);let Ne=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,xn=Ne!==void 0?Ne.length:0,Kt=ot.get(et),Rn=w.state.lights;if(xt===!0&&(At===!0||I!==O)){let ze=I===O&&et.id===U;tt.setState(et,I,ze)}let Re=!1,ws=!1;et.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==Rn.state.version||st.isBatchedMesh&&Kt.batching===!1||!st.isBatchedMesh&&Kt.batching===!0||st.isBatchedMesh&&Kt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Kt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Kt.instancing===!1||!st.isInstancedMesh&&Kt.instancing===!0||st.isSkinnedMesh&&Kt.skinning===!1||!st.isSkinnedMesh&&Kt.skinning===!0||st.isInstancedMesh&&Kt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Kt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Kt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Kt.instancingMorph===!1&&st.morphTexture!==null||Kt.envMap!==te||et.fog===!0&&Kt.fog!==Nt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==tt.numPlanes||Kt.numIntersection!==tt.numIntersection)||Kt.vertexAlphas!==ae||Kt.vertexTangents!==be||Kt.morphTargets!==jt||Kt.morphNormals!==ve||Kt.morphColors!==$e||Kt.morphTargetsCount!==xn||Kt.numLightProbeGrids!==Cf(w.state.lightProbeGridArray)?Re=!0:(Kt.outputColorSpace!==Ut||Kt.toneMapping!==Fe)&&(ws=!0):(Re=!0,Kt.__version=et.version);let vn=Kt.currentProgram;(Re===!0||ws===!0)&&(vn=ws===!0?Fm(et,Y,st,Ut,Fe):jr(et,Y,st),L&&et.isNodeMaterial&&L.onUpdateProgram(et,vn,Kt));let da=!1,ts=!1,Es=!1,we=vn.getUniforms(),fn=Kt.uniforms;if(Tt.useProgram(vn.program)&&(da=!0,ts=!0,Es=!0),et.id!==U&&(U=et.id,ts=!0),da||O!==I){Tt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),we.setValue(V,"projectionMatrix",I.projectionMatrix),we.setValue(V,"viewMatrix",I.matrixWorldInverse);let on=we.map.cameraPosition;on!==void 0&&on.setValue(V,Wt.setFromMatrixPosition(I.matrixWorld)),ge.logarithmicDepthBuffer&&we.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&we.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),O!==I&&(O=I,ts=!0,Es=!0)}if(Kt.needsLights&&(Rn.state.sunShadowMap.length>0&&we.setValue(V,"sunShadowMap",Rn.state.sunShadowMap,rt),Rn.state.directionalShadowMap.length>0&&we.setValue(V,"directionalShadowMap",Rn.state.directionalShadowMap,rt),Rn.state.spotShadowMap.length>0&&we.setValue(V,"spotShadowMap",Rn.state.spotShadowMap,rt),Rn.state.pointShadowMap.length>0&&we.setValue(V,"pointShadowMap",Rn.state.pointShadowMap,rt)),st.isSkinnedMesh){we.setOptional(V,st,"bindMatrix"),we.setOptional(V,st,"bindMatrixInverse");let ze=st.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),we.setValue(V,"boneTexture",ze.boneTexture,rt))}st.isBatchedMesh&&(we.setOptional(V,st,"batchingTexture"),we.setValue(V,"batchingTexture",st._matricesTexture,rt),we.setOptional(V,st,"batchingIdTexture"),we.setValue(V,"batchingIdTexture",st._indirectTexture,rt),we.setOptional(V,st,"batchingColorTexture"),st._colorsTexture!==null&&we.setValue(V,"batchingColorTexture",st._colorsTexture,rt));let ii=lt.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&H.update(st,lt,vn),(ts||Kt.receiveShadow!==st.receiveShadow)&&(Kt.receiveShadow=st.receiveShadow,we.setValue(V,"receiveShadow",st.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&Y.environment!==null&&(fn.envMapIntensity.value=Y.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=z_()),ts){if(we.setValue(V,"toneMappingExposure",y.toneMappingExposure),Kt.needsLights&&km(fn,Es),Nt&&et.fog===!0&&St.refreshFogUniforms(fn,Nt),St.refreshMaterialUniforms(fn,et,Q,at,w.state.transmissionRenderTarget[I.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let ze=b,on=0;for(let _i of w.state.lightProbeGridArray)_i.texture!==null&&(ze.textures[on]=_i.texture,ze.min[on]=_i.boundingBox.min,ze.max[on]=_i.boundingBox.max,ze.resolution[on]=_i.resolution,ze.intensity[on]=_i.intensity,on++);for(let _i in ze)ze[_i].length=on;fn.probesSH.value=ze.textures,fn.probesMin.value=ze.min,fn.probesMax.value=ze.max,fn.probesResolution.value=ze.resolution,fn.probesIntensity.value=ze.intensity}Ur.upload(V,Pf(Kt),fn,rt)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Ur.upload(V,Pf(Kt),fn,rt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&we.setValue(V,"center",st.center),we.setValue(V,"modelViewMatrix",st.modelViewMatrix),we.setValue(V,"normalMatrix",st.normalMatrix),we.setValue(V,"modelMatrix",st.matrixWorld),et.uniformsGroups!==void 0){let ze=et.uniformsGroups;for(let on=0,_i=ze.length;on<_i;on++){let Df=ze[on];yt.update(Df,vn),yt.bind(Df,vn)}}return vn}function km(I,Y){I.ambientLightColor.needsUpdate=Y,I.sunLights.needsUpdate=Y,I.sunLightShadows.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function zm(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(I,Y,lt){let et=ot.get(I);et.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ot.get(I.texture).__webglTexture=Y,ot.get(I.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:lt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Y){let lt=ot.get(I);lt.__webglFramebuffer=Y,lt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(I,Y=0,lt=0){X=I,z=Y,F=lt;let et=null,st=!1,Nt=!1;if(I){let Ut=ot.get(I);if(Ut.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(V.FRAMEBUFFER,Ut.__webglFramebuffer),K.copy(I.viewport),$.copy(I.scissor),Z=I.scissorTest,Tt.viewport(K),Tt.scissor($),Tt.setScissorTest(Z),U=-1;return}else if(Ut.__webglFramebuffer===void 0)rt.setupRenderTarget(I);else if(Ut.__hasExternalTextures)rt.rebindTextures(I,ot.get(I.texture).__webglTexture,ot.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ae=I.depthTexture;if(Ut.__boundDepthTexture!==ae){if(ae!==null&&ot.has(ae)&&(I.width!==ae.image.width||I.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(I)}}let Vt=I.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Nt=!0);let te=ot.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(te[Y])?et=te[Y][lt]:et=te[Y],st=!0):I.samples>0&&rt.useMultisampledRTT(I)===!1?et=ot.get(I).__webglMultisampledFramebuffer:Array.isArray(te)?et=te[lt]:et=te,K.copy(I.viewport),$.copy(I.scissor),Z=I.scissorTest}else K.copy(gt).multiplyScalar(Q).round(),$.copy(_t).multiplyScalar(Q).round(),Z=vt;if(lt!==0&&(et=P),Tt.bindFramebuffer(V.FRAMEBUFFER,et)&&Tt.drawBuffers(I,et),Tt.viewport(K),Tt.scissor($),Tt.setScissorTest(Z),st){let Ut=ot.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ut.__webglTexture,lt)}else if(Nt){let Ut=Y;for(let Vt=0;Vt<I.textures.length;Vt++){let te=ot.get(I.textures[Vt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Vt,te.__webglTexture,lt,Ut)}}else if(I!==null&&lt!==0){let Ut=ot.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ut.__webglTexture,lt)}U=-1};function Lf(I){let Y=ot.get(I);return(Y.__readFormat!==I.format||Y.__readType!==I.type)&&(Y.__readFormat=I.format,Y.__readType=I.type,Y.__formatReadable=ge.textureFormatReadable(I.format),Y.__typeReadable=ge.textureTypeReadable(I.type)),Y}this.readRenderTargetPixels=function(I,Y,lt,et,st,Nt,Zt,Ut=0){if(!(I&&I.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=ot.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Zt!==void 0&&(Vt=Vt[Zt]),Array.isArray(Vt)&&(Vt=Vt[0]),Vt){let te=Tt.getBoundFramebuffer(V.READ_FRAMEBUFFER);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,Vt);try{let ae=I.textures[Ut],be=ae.format,jt=ae.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ut);let ve=Lf(ae);if(ve.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-et&&lt>=0&&lt<=I.height-st&&V.readPixels(Y,lt,et,st,Et.convert(be),Et.convert(jt),Nt)}finally{Tt.bindFramebuffer(V.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(I,Y,lt,et,st,Nt,Zt,Ut=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=ot.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Zt!==void 0&&(Vt=Vt[Zt]),Array.isArray(Vt)&&(Vt=Vt[0]),Vt)if(Y>=0&&Y<=I.width-et&&lt>=0&&lt<=I.height-st){let te=Tt.getBoundFramebuffer(V.READ_FRAMEBUFFER);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,Vt);let ae=I.textures[Ut],be=ae.format,jt=ae.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ut);let ve=Lf(ae);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,$e),V.bufferData(V.PIXEL_PACK_BUFFER,Nt.byteLength,V.STREAM_READ),V.readPixels(Y,lt,et,st,Et.convert(be),Et.convert(jt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(V.READ_FRAMEBUFFER,te);let Fe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Qd(V,Fe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,$e),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Nt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer($e),V.deleteSync(Fe),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Y=null,lt=0){let et=Math.pow(2,-lt),st=Math.floor(I.image.width*et),Nt=Math.floor(I.image.height*et),Zt=Y!==null?Y.x:0,Ut=Y!==null?Y.y:0;rt.setTexture2D(I,0),Tt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,lt,0,0,Zt,Ut,st,Nt),Tt.unbindTexture()},this.copyTextureToTexture=function(I,Y,lt=null,et=null,st=0,Nt=0){let Zt,Ut,Vt,te,ae,be,jt,ve,$e,Fe=I.isCompressedTexture?I.mipmaps[Nt]:I.image;if(lt!==null)Zt=lt.max.x-lt.min.x,Ut=lt.max.y-lt.min.y,Vt=lt.isBox3?lt.max.z-lt.min.z:1,te=lt.min.x,ae=lt.min.y,be=lt.isBox3?lt.min.z:0;else{let we=Math.pow(2,-st);Zt=Math.floor(I.width*we),Ut=Math.floor(I.height*we),I.isDataArrayTexture?Vt=Fe.depth:I.isData3DTexture?Vt=Math.floor(Fe.depth*we):Vt=1,te=0,ae=0,be=0}et!==null?(jt=et.x,ve=et.y,$e=et.z):(jt=0,ve=0,$e=0);let Ne=Et.convert(Y.format),xn=Et.convert(Y.type),Kt;Y.isData3DTexture?(rt.setTexture3D(Y,0),Kt=V.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(rt.setTexture2DArray(Y,0),Kt=V.TEXTURE_2D_ARRAY):(rt.setTexture2D(Y,0),Kt=V.TEXTURE_2D),Tt.activeTexture(V.TEXTURE0),Tt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Y.flipY),Tt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Tt.pixelStorei(V.UNPACK_ALIGNMENT,Y.unpackAlignment);let Rn=Tt.getParameter(V.UNPACK_ROW_LENGTH),Re=Tt.getParameter(V.UNPACK_IMAGE_HEIGHT),ws=Tt.getParameter(V.UNPACK_SKIP_PIXELS),vn=Tt.getParameter(V.UNPACK_SKIP_ROWS),da=Tt.getParameter(V.UNPACK_SKIP_IMAGES);Tt.pixelStorei(V.UNPACK_ROW_LENGTH,Fe.width),Tt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Fe.height),Tt.pixelStorei(V.UNPACK_SKIP_PIXELS,te),Tt.pixelStorei(V.UNPACK_SKIP_ROWS,ae),Tt.pixelStorei(V.UNPACK_SKIP_IMAGES,be);let ts=I.isDataArrayTexture||I.isData3DTexture,Es=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let we=ot.get(I),fn=ot.get(Y),ii=ot.get(we.__renderTarget),ze=ot.get(fn.__renderTarget);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,ii.__webglFramebuffer),Tt.bindFramebuffer(V.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let on=0;on<Vt;on++)ts&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ot.get(I).__webglTexture,st,be+on),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ot.get(Y).__webglTexture,Nt,$e+on)),V.blitFramebuffer(te,ae,te+Zt,ae+Ut,jt,ve,jt+Zt,ve+Ut,V.DEPTH_BUFFER_BIT,V.NEAREST);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(st!==0||I.isRenderTargetTexture||ot.has(I)){let we=ot.get(I),fn=ot.get(Y);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,D),Tt.bindFramebuffer(V.DRAW_FRAMEBUFFER,N);for(let ii=0;ii<Vt;ii++)ts?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,we.__webglTexture,st,be+ii):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,we.__webglTexture,st),Es?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,fn.__webglTexture,Nt,$e+ii):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,fn.__webglTexture,Nt),st!==0?V.blitFramebuffer(te,ae,te+Zt,ae+Ut,jt,ve,jt+Zt,ve+Ut,V.COLOR_BUFFER_BIT,V.NEAREST):Es?V.copyTexSubImage3D(Kt,Nt,jt,ve,$e+ii,te,ae,Zt,Ut):V.copyTexSubImage2D(Kt,Nt,jt,ve,te,ae,Zt,Ut);Tt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Es?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(Kt,Nt,jt,ve,$e,Zt,Ut,Vt,Ne,xn,Fe.data):Y.isCompressedArrayTexture?V.compressedTexSubImage3D(Kt,Nt,jt,ve,$e,Fe.width,Fe.height,Vt,Ne,Fe.data):V.texSubImage3D(Kt,Nt,jt,ve,$e,Zt,Ut,Vt,Ne,xn,Fe):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Nt,jt,ve,Zt,Ut,Ne,xn,Fe.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Nt,jt,ve,Fe.width,Fe.height,Ne,Fe.data):V.texSubImage2D(V.TEXTURE_2D,Nt,jt,ve,Zt,Ut,Ne,xn,Fe);Tt.pixelStorei(V.UNPACK_ROW_LENGTH,Rn),Tt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Re),Tt.pixelStorei(V.UNPACK_SKIP_PIXELS,ws),Tt.pixelStorei(V.UNPACK_SKIP_ROWS,vn),Tt.pixelStorei(V.UNPACK_SKIP_IMAGES,da),Nt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&V.generateMipmap(Kt),Tt.unbindTexture()},this.initRenderTarget=function(I){ot.get(I).__webglFramebuffer===void 0&&rt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?rt.setTextureCube(I,0):I.isData3DTexture?rt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?rt.setTexture2DArray(I,0):rt.setTexture2D(I,0),Tt.unbindTexture()},this.resetState=function(){z=0,F=0,X=null,Tt.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};_e.enabled=!1;var B_={u2:Uint16Array,i2:Int16Array,u1:Uint8Array,f4:Float32Array,u4:Uint32Array,i4:Int32Array};async function Pc(s,t){let e=await fetch(s);if(!e.ok)throw new Error("\uB9F5 \uD30C\uC77C\uC744 \uBC1B\uC9C0 \uBABB\uD588\uC5B4\uC694 ("+e.status+")");let n=+e.headers.get("content-length")||3e6,i=[],r=0,o=e.body.getReader();for(;;){let{done:p,value:x}=await o.read();if(p)break;i.push(x),r+=x.length,t?.(Math.min(1,r/n))}let a=new Blob(i),l=new Uint8Array(await a.slice(0,2).arrayBuffer()),c;l[0]===31&&l[1]===139?c=await new Response(a.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():c=await a.arrayBuffer();let u=new DataView(c).getUint32(0,!0),h=JSON.parse(new TextDecoder().decode(new Uint8Array(c,4,u))),d=4+u;d+=(4-d%4)%4;let f={meta:h.meta};for(let p in h)if(p!=="meta"){let[x,m,g]=h[p];f[p]=new B_[g](c,d+x,m)}return f}function Vp(s){let t=s.ex.length,e=s.ep=new Float32Array(t*3),n=0,i=0;for(let a=0;a<t;a++)n+=s.ex[a],i+=s.ez[a],e[a*3]=n/50,e[a*3+1]=s.ey[a]/100,e[a*3+2]=i/50;let r=s.eh,o=r.length/11;for(let a=0;a<2;a++)for(let l=1;l<o;l++)r[a*o+l]+=r[a*o+l-1];return s.ex=s.ez=s.ey=null,s}function Gu(s,t){let e=new Path2D,n=s["m_"+t],i=0;for(let r of s["m_"+t+"_n"]){for(let o=0;o<r;o++,i+=2)e[o?"lineTo":"moveTo"](n[i]*3,n[i+1]*3);e.closePath()}return e}var Cc=class{constructor(t){var f,p;this.D=t;let e=t.eh,n=t.ep;this.p=n,this.edges=[];let i=t.meta.nodes,r=this.out=Array.from({length:i},()=>[]),o=this.deg=new Uint8Array(i),a=this.none=[],l=e.length/11,c=n.length/3,u=this.cum=new Float32Array(c),h=this.tg=new Float32Array(c*2),d=this.sl=new Float32Array(c);this.blk=new Map,[this.ox,this.oz,this.bt]=t.meta.grid,this.byTile=new Map,this.tiles=new Map;for(let x=0,m=0;x<l;x++){let g=z=>e[z*l+x],_=g(2),M={i:x,a:g(0),b:g(1),o:m,n:_,dir:g(3),lanes:g(4),w:g(5)/100,lw:g(6)/100,name:t.meta.names[g(7)],spd:g(8),cls:g(9),link:g(10),sig:a,len:0,hi:0,low:!1,sl:!1,bay:void 0,wide:!1},b=1e9,E=-1e9,w=1e9,v=-1e9,S=0,C=0,y=0,R=0;u[m]=0;for(let z=0;z<_;z++){let F=(m+z)*3,X=n[F],U=n[F+1],O=n[F+2];Math.abs(U)>S&&(S=Math.abs(U)),U<-.06&&(M.low=!0),X<b&&(b=X),X>E&&(E=X),O<w&&(w=O),O>v&&(v=O);let K=0,$=0,Z=0;z<_-1&&(K=n[F+3]-X,$=n[F+5]-O,Z=Math.hypot(K,$),u[m+z+1]=C+=Z,K/=Z||1,$/=Z||1);let k=K+y,q=$+R,j=Math.hypot(k,q)||1;h[(m+z)*2]=k/j,h[(m+z)*2+1]=q/j,y=K,R=$}if(M.len=C,M.hi=S,S>0){M.sl=!0;for(let z=0;z<_;z++){let F=m+Math.max(0,z-1),X=m+Math.min(_-1,z+1),U=m+z,O=(K,$)=>(n[$*3+1]-n[K*3+1])/(u[$]-u[K]||1);if(z&&z<_-1){let K=u[U]-u[F],$=u[X]-u[U];d[U]=(O(F,U)*$+O(U,X)*K)/(K+$||1)}else d[U]=O(F,X)}}this.edges.push(M),r[M.a].push([M,1]),M.dir||r[M.b].push([M,-1]),o[M.a]++,o[M.b]++;let L=M.w/2+2;for(let z=Math.floor((b-L)/512);z<=Math.floor((E+L)/512);z++)for(let F=Math.floor((w-L)/512);F<=Math.floor((v+L)/512);F++){let X=z*4096+F,U=this.blk.get(X);U||this.blk.set(X,U={a:z,b:F,e:[],g:null}),U.e.push(M)}let P=(m+(_>>1))*3,D=this.tkey(n[P],n[P+2]),N=this.byTile.get(D);N||this.byTile.set(D,N={e:[],s:[]}),N.e.push(M),m+=_}for(let x=0;x<t.by.length;x+=5)((f=this.edges[t.by[x]]).bay||(f.bay=[])).push({b:t.by[x+1],off:t.by[x+2],lb:t.by[x+3],lt:t.by[x+4]});for(let x=0;x<(t.tp?.length||0);x+=4)((p=this.edges[t.tp[x]]).tp||(p.tp=[])).push({b:t.tp[x+1],w:t.tp[x+2],l:t.tp[x+3]});for(let x of this.edges)x.bay?.length>1&&(x.wide=x.len-x.bay.reduce((m,g)=>m+g.off+g.lb,0)<110);this.signals=[];for(let x=0;x<t.sg.length;x+=4){let m={id:x/4,x:t.sg[x],z:t.sg[x+1],ap:[],xw:[]};for(let g=0;g<t.sg[x+3];g++){let _=(t.sg[x+2]+g)*8,M=this.edges[t.sa[_]],b=M.lanes+t.sa[_+6],E=[];for(let v=0;v<b;v++)E.push(t.sa[_+5]>>3*v&7);let w={e:M,dir:t.sa[_+1]?1:-1,ph:t.sa[_+2],off:t.sa[_+3],mv:t.sa[_+4],lanes:E,bay:t.sa[_+6],k:t.sa[_+7]%100/100,sp:t.sa[_+7]>=100,s:m};m.ap.push(w),M.sig===a?M.sig=[w]:M.sig.push(w)}this.signals.push(m);{let g=this.tkey(m.x,m.z),_=this.byTile.get(g);_||this.byTile.set(g,_={e:[],s:[]}),_.s.push(m)}}for(let x=0;x<t.xw.length;x+=4)this.signals[t.xw[x]].xw.push({e:this.edges[t.xw[x+1]],b:t.xw[x+2],off:t.xw[x+3]});for(let x of this.signals)this.plan(x)}legAng(t,e){let n={},i=Math.min(25,t.len*.8);this.at(t,e?t.len:0,n);let r=n.x,o=n.z;return this.at(t,e?t.len-i:i,n),Math.atan2(n.z-o,n.x-r)}turn(t,e){let n=e-this.legAng(t.e,t.dir>0)-Math.PI;return n=Math.atan2(Math.sin(n),Math.cos(n)),Math.abs(n)<.7?2:n>=.7&&n<2.6?4:n<=-.7&&n>-2.6?1:0}routes(t){let e={},n={};for(let i of t.s.xw){if(i.e===t.e||i.b&&i.e.dir)continue;let r=this.turn(t,i.ang);if(!r||!(t.mv&r))continue;let o=Math.abs(Math.cos(i.ang-this.legAng(t.e,t.dir>0))),a=(r===2?1-o:o)+(i.e.link?1:0);a>=n[r]||(n[r]=a,e[r]={e:i.e,dir:i.b?-1:1,s0:Math.min(Math.max(2,i.off-3),i.e.len*.7)})}return e}plan(t){for(let r of t.xw)r.ang=this.legAng(r.e,r.b);for(let r of t.ap)r.rt=this.routes(r);let e=t.phases=[],n=(r,o,a)=>{(r.length||o.length)&&e.push({S:new Set(r),L:new Set(o),d:a})};for(let r of[0,1]){let o=t.ap.filter(f=>f.ph===r),a=o.filter(f=>!(f.mv&2)),l=o.filter(f=>f.mv&2),c=l.filter(f=>f.mv&1),h=(l.some(f=>f.e.cls===1)?24:18)+t.id%4*2,d=c.some(f=>f.sp);if(l.length)if(!c.length)n(l,[],h);else if(!d&&c.every(f=>f.lanes[0]===1)){let f=c.length===1&&l.length>1?c:[];l.length===1?n(l,c,h):t.id%3?(n(l,[],h),n(f,c,11)):(n(f,c,11),n(l,[],h))}else if(!d&&l.every(f=>f.lanes.length===1)&&l.length>1)n(l,[],h),c.forEach(f=>f.perm=!0);else for(let f of l)n([f],f.mv&1?[f]:[],17);for(let f of a)n([],[f],14)}e.length===1&&e.push({S:new Set,L:new Set,d:14});for(let r of e)r.R=new Set;let i=0;for(let r of e)r.t=i,i+=r.d+4;t.cy=i,t.of=t.id*17.3%i;for(let r of t.xw)r.on=e.map(o=>!t.ap.some(a=>{let l=o.S.has(a),c=o.L.has(a);if(!l&&!c)return!1;if(Math.cos(this.legAng(a.e,a.dir>0)-r.ang)>.8)return!0;let u=this.turn(a,r.ang);return u===2&&l||u===1&&c}));for(let r of t.ap){if(r.rs=!1,r.lanes[r.lanes.length-1]!==4||!(r.mv&2)||!r.rt[4])continue;let o=t.xw.find(a=>a.e===r.rt[4].e);o&&(e.forEach((a,l)=>{!o.on[l]&&!t.ap.some(c=>c!==r&&(this.turn(c,o.ang)===2&&a.S.has(c)||this.turn(c,o.ang)===1&&(a.L.has(c)||c.perm&&a.S.has(c))))&&a.R.add(r)}),r.rs=e.some(a=>a.R.has(r)),r.rs=!1)}}tapAt(t,e,n){if(!t.tp||t.dir&&n<0)return 0;let i=0;for(let r of t.tp)i=Math.max(i,r.w*Math.max(0,1-(r.b?t.len-e:e)/r.l));return t.dir?i:i/2}inBay(t,e){return!!t.bay?.some(n=>(n.b?t.len-e:e)<n.off+n.lb+n.lt*.4)}bayAt(t,e){if(!t.bay)return 0;if(t.wide)return 1;let n=0;for(let i of t.bay){let r=i.b?t.len-e:e,o=(i.off+i.lb+i.lt-r)/i.lt;n=Math.max(n,o<0?0:o>1?1:o)}return n*n*(3-2*n)}hAt(t,e,n,i){let r=this.p,o=(t.o+e)*3+1,a=r[o],l=r[o+3];if(!t.sl)return a+(l-a)*n;let c=n*n,u=c*n;return a*(2*u-3*c+1)+l*(3*c-2*u)+i*(this.sl[t.o+e]*(u-2*c+n)+this.sl[t.o+e+1]*(u-c))}tkey(t,e){return Math.floor((t-this.ox)/this.bt)*1e3+Math.floor((e-this.oz)/this.bt)}cell(t,e){var u;let n=Math.floor(t/32),i=Math.floor(e/32),r=this.blk.get((n>>4)*4096+(i>>4));if(!r)return null;if(r.g)return r.g[(n&15)*16+(i&15)];let o=r.g=new Array(256).fill(null),a=this.p,l=r.a*16,c=r.b*16;for(let h of r.e)for(let d=0,f=h.o*3,p=h.w/2+2;d<h.n-1;d++,f+=3){let x=Math.max(0,Math.floor((Math.min(a[f],a[f+3])-p)/32)-l),m=Math.min(15,Math.floor((Math.max(a[f],a[f+3])+p)/32)-l),g=Math.max(0,Math.floor((Math.min(a[f+2],a[f+5])-p)/32)-c),_=Math.min(15,Math.floor((Math.max(a[f+2],a[f+5])+p)/32)-c);for(let M=x;M<=m;M++)for(let b=g;b<=_;b++)(o[u=M*16+b]||(o[u]=[])).push(h,d)}return o[(n&15)*16+(i&15)]}around(t,e,n){let i=new Set;for(let r=Math.floor((t-n)/512);r<=Math.floor((t+n)/512);r++)for(let o=Math.floor((e-n)/512);o<=Math.floor((e+n)/512);o++){let a=this.blk.get(r*4096+o);if(a)for(let l of a.e)i.add(l)}return i}each(t,e,n){let i=this.cell(t,e);if(!i)return;let r=this.p;for(let o=0;o<i.length;o+=2){let a=i[o],l=i[o+1],c=(a.o+l)*3,u=r[c+3]-r[c],h=r[c+5]-r[c+2],d=u*u+h*h||1,f=((t-r[c])*u+(e-r[c+2])*h)/d,p=f;f=f<0?0:f>1?1:f;let x=t-r[c]-u*f,m=e-r[c+2]-h*f,g=Math.sqrt(d),_=Math.hypot(x,m),M=-h*x+u*m>=0?1:-1;n(a,this.cum[a.o+l]+g*f,_*M,this.hAt(a,l,f,g),u/g,h/g,l===0&&p<0||l===a.n-2&&p>1?Math.abs(p-f)*g:0)}}nearest(t,e,n,i=1.2,r=0,o=0){let a=null,l=1e9;return this.each(t,e,(c,u,h,d,f,p)=>{if(Math.abs(d-n)>i)return;let x=Math.max(0,Math.abs(h)-c.w/2)*3+Math.abs(h)*.3+c.cls*.4;if(r||o){let m=f*r+p*o;x+=(1-(c.dir?m:Math.abs(m)))*4}x<l&&(l=x,a={e:c,s:u,lat:h,h:d,dx:f,dz:p})}),a}surface(t,e,n,i=0,r=0,o=null){let a=null,l=null,c=1e9,u=null,h=1e9,d=!1,f=0,p=0,x=null,m=null,g=0,_=0,M=0,b=0,E=0,w=0,v=()=>{if(!m)return;let S=m,C=M,y=Math.abs(g)-(S.w/2+(S.bay?1.5*this.bayAt(S,_):0)-this.tapAt(S,_,g)+(Math.abs(C)>.5?-.15:.3)),R=Math.abs(C-n),L={e:S,h:C,lat:g,over:y,dx:b,dz:E};if(S===o&&y<=.5&&w<=.25&&R<1&&(a=L),y<=0)if(R<.75)if(w>.25||S.dir&&C>.3&&b*i+E*r<-.6)(!x||R<Math.abs(x.h-n))&&(x=L);else{let P=Math.min(1.5,.02-y)**2;f+=C*P,p+=P,R<c&&(c=R,l=L)}else C>n&&C<n+2.4&&(d=!0);R<1.4&&y<h&&(h=y,u=L)};if(this.each(t,e,(S,C,y,R,L,P,D)=>{S!==m&&(v(),m=null),(!m||Math.abs(y)<Math.abs(g))&&(m=S,g=y,_=C,M=R,b=L,E=P,w=D)}),v(),a&&o.hi>.06&&(a.over<=0||l))return{ok:!0,h:a.h,road:a};if(l){if(l.e.hi>.06||n>.4)return{ok:!0,h:f/p,road:l};let S=l.over<-.3?0:this.raised(t,e);return{ok:!0,h:S*.14,road:l,raised:S>.02&&S<.98}}return x?{ok:!0,h:x.h,road:x}:n>.8||n<-.7?{ok:!1,rail:u,h:n}:d?{ok:!1,rail:null,h:n}:this.blocked(t,e)?{ok:!1,rail:null,h:0}:this.flat(t,e)}flat(t,e){let n=this.raised(t,e);return{ok:!0,h:n*.14,road:null,raised:n>.02&&n<.98,pave:n>.5}}raised(t,e){t-=this.ox+.5,e-=this.oz+.5;let n=Math.floor(t),i=Math.floor(e),r=t-n,o=e-i,a=this.bt,l=(u,h)=>{let d=Math.floor(u/a),f=Math.floor(h/a),p=this.tile(d*1e3+f)?.rz;return p?(u-=d*a,h-=f*a,p[h*188+(u>>3)]>>7-(u&7)&1):0},c=((l(n,i)*(1-r)+l(n+1,i)*r)*(1-o)+(l(n,i+1)*(1-r)+l(n+1,i+1)*r)*o-.5)/.4;return c<=0?0:c>=1?1:c}tile(t){return(t!==this.lk||!this.lt)&&(this.lk=t,this.lt=this.tiles.get(t)),this.lt}blocked(t,e){let n=this.tile(this.tkey(t,e));if(!n)return!this.D.meta.tiles[Math.floor((t-this.ox)/this.bt)+"_"+Math.floor((e-this.oz)/this.bt)];let i=Math.floor((t-this.ox)%this.bt/4),r=Math.floor((e-this.oz)%this.bt/4),o=r*375+i;return(n.mask[o>>3]>>7-(o&7)&1)===1}at(t,e,n){let i=this.p,r=this.cum,o=t.o;e=e<0?0:e>t.len?t.len:e;let a=0,l=t.n-1;for(;l-a>1;){let g=a+l>>1;r[o+g]<=e?a=g:l=g}let c=(t.o+a)*3,u=r[o+a+1]-r[o+a]||1,h=(e-r[o+a])/u;n.x=i[c]+(i[c+3]-i[c])*h,n.y=this.hAt(t,a,h,u),n.z=i[c+2]+(i[c+5]-i[c+2])*h;let d=this.tg,f=(o+a)*2,p=d[f]+(d[f+2]-d[f])*h,x=d[f+1]+(d[f+3]-d[f+1])*h,m=Math.sqrt(p*p+x*x)||1;return n.dx=p/m,n.dz=x/m,n}laneOff(t,e,n){let i=t.bay&&n!==void 0?1.5*this.bayAt(t,n):0;return e<0?this.inBay(t,n)?.1:.2+.5*t.lw+i:t.dir?-t.w/2+.4+(e+.5)*t.lw:t.lanes>1||t.cls<3?.2+(e+.5)*t.lw+i:t.w/4}},H_={s:0,l:0,left:0};function Gs(s,t,e=H_){let n=s.s,i=n.phases,r=(t+n.of)%n.cy,o=i.length-1;for(;o&&r<i[o].t;)o--;let a=i[o],l=i[(o+1)%i.length],c=r-a.t-a.d,u=h=>a[h].has(s)?c<0||l[h].has(s)?2:c<3?1:0:0;return e.s=u("S"),e.l=u("L"),e.r=s.rs?u("R"):0,e.left=-c,e}function Wp(s,t,e,n){let i=s.phases,r=(e+s.of)%s.cy,o=i.length-1;for(;o&&r<i[o].t;)o--;let a=i[o],l=a.d-(r-a.t);return n.s=!t.on[o]||l<1||r-a.t<1?0:l>a.d*.55?2:1,n.left=Math.ceil(l-1),n}var Oe=s=>new Qt(s),qu={day:{top:Oe("#3f86cf"),hor:Oe("#c9dfe9"),fog:Oe("#bcd3df"),sun:Oe("#fff4dc"),sunD:new B(.5,.75,.45).normalize(),sh:[.5/.75,.45/.75,.34],amb:.62,dif:.5,tint:Oe("#ffffff"),night:0,sea:Oe("#2f6f93")},dusk:{top:Oe("#2b3a78"),hor:Oe("#f59a62"),fog:Oe("#b0849a"),sun:Oe("#ffb27a"),sunD:new B(-.85,.16,.3).normalize(),sh:[-1.7,.6,.24],amb:.5,dif:.5,tint:Oe("#e6cfd8"),night:.55,sea:Oe("#3c4a7a")},night:{top:Oe("#060a1e"),hor:Oe("#232c5c"),fog:Oe("#151c40"),sun:Oe("#8fa4e0"),sunD:new B(.4,.7,-.5).normalize(),sh:[0,0,0],amb:.27,dif:.13,tint:Oe("#aab6ec"),night:1,sea:Oe("#0c1534")}},fe={uTop:{value:Oe("#000")},uHor:{value:Oe("#000")},uFog:{value:Oe("#000")},uSun:{value:Oe("#fff")},uSunD:{value:new B(0,1,0)},uAmb:{value:1},uDif:{value:1},uTint:{value:Oe("#fff")},uNight:{value:0},uSea:{value:Oe("#000")},uTime:{value:0},uFogD:{value:1500},uCar:{value:new Ue},uCarY:{value:0},uBeam:{value:0},uNz:{value:null},uSg:{value:null},uNm:{value:null},uSh:{value:new B}};function Zp(s){let t=qu[s];fe.uTop.value.copy(t.top),fe.uHor.value.copy(t.hor),fe.uFog.value.copy(t.fog),fe.uSun.value.copy(t.sun),fe.uSunD.value.copy(t.sunD),fe.uAmb.value=t.amb,fe.uDif.value=t.dif,fe.uTint.value.copy(t.tint),fe.uNight.value=t.night,fe.uSea.value.copy(t.sea),fe.uSh.value.set(...t.sh)}var qp=`
uniform vec3 uTop,uHor,uFog,uSun,uSunD,uTint,uSea,uSh; uniform float uAmb,uDif,uNight,uTime,uFogD,uCarY,uBeam; uniform vec4 uCar;
vec3 fogit(vec3 c,vec3 w){ float d=distance(w,cameraPosition); float f=1.-exp(-d/uFogD*sqrt(d/uFogD)); return mix(c,uFog,min(f,.9)); }
vec3 lit(vec3 c,vec3 n){ return c*(uTint*uAmb*(.8+.2*n.y)+uSun*uDif*max(dot(n,uSunD),0.))*1.25; }
float beam(vec3 w){ if(uBeam<.5) return 0.; vec2 d=w.xz-uCar.xy; float f=dot(d,uCar.zw); float s=abs(d.x*uCar.w-d.y*uCar.z);
  float b=smoothstep(1.5,7.,f)*(1.-smoothstep(22.*uBeam,60.*uBeam,f))*(1.-smoothstep(.35,1.,s/(2.2+f*.33))); return b*(1.-smoothstep(1.5,4.,abs(w.y-uCarY))); }`,Le=(s,t,e={})=>new ln({uniforms:{...fe,...e.uniforms||{}},vertexShader:qp+s,fragmentShader:qp+t,...e,...e.uniforms?{uniforms:{...fe,...e.uniforms}}:{}}),jo=`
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
 p=modelMatrix*p; vW=p.xyz; vN=mat3(modelMatrix)*n; gl_Position=projectionMatrix*viewMatrix*p; }`,sn=(s={})=>Le(jo,"varying vec3 vC,vN,vW; void main(){ vec3 n=normalize(vN); vec3 c=lit(vC,n)+vC*beam(vW)*uNight*.8; gl_FragColor=vec4(fogit(c,vW),1.); }",s),un=(s={})=>Le(jo,"varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(mix(vC,fogit(vC,vW),.45),1.); }",s),Jt=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}add(t,e,n){let i=t,r=this.p.length/3,o=Oe(n),a=new B,l=new le().getNormalMatrix(e),c=i.attributes.position,u=i.attributes.normal;for(let h=0;h<c.count;h++)a.fromBufferAttribute(c,h).applyMatrix4(e),this.p.push(a.x,a.y,a.z),a.fromBufferAttribute(u,h).applyMatrix3(l).normalize(),this.n.push(a.x,a.y,a.z),this.c.push(o.r,o.g,o.b);if(i.index)for(let h of i.index.array)this.i.push(r+h);else for(let h=0;h<c.count;h++)this.i.push(r+h);return this}box(t,e,n,i,r,o,a,l=0,c=0,u=0){return this.add(Xp,new kt().compose(new B(t,e,n),new Mn().setFromEuler(new jn(c,l,u,"YXZ")),new B(i,r,o)),a)}bar(t,e,n,i){let r=e.clone().sub(t),o=r.length(),a=new Mn().setFromUnitVectors(new B(0,1,0),r.normalize());return this.add(Xp,new kt().compose(t.clone().add(e).multiplyScalar(.5),a,new B(n,o,n)),i)}geo(){let t=new he;return t.setAttribute("position",new ee(this.p,3)),t.setAttribute("normal",new ee(this.n,3)),t.setAttribute("color",new ee(this.c,3)),t.setIndex(this.i),t}},Xp=new ti(1,1,1);function Vu(s,t,e,n,i,r=0){let o=t.attributes.position,a=t.index.array,l=new Map;for(let c=0;c<a.length;c+=3){let u=Math.floor((o.getX(a[c])+o.getX(a[c+1])+o.getX(a[c+2]))/3/n)*1e3+Math.floor((o.getZ(a[c])+o.getZ(a[c+1])+o.getZ(a[c+2]))/3/n),h=l.get(u);h||l.set(u,h=[]),h.push(a[c],a[c+1],a[c+2])}return Kp(s,t,e,[...l.values()],i,r)}function Kp(s,t,e,n,i,r=0){let o=0;for(let f of n)o+=f.length;let a=t.attributes.position,l=new(a.count<65536?Uint16Array:Uint32Array)(o),c=new Ee(l,1),u=[],h=new B,d=0;for(let f of n){l.set(f,d);let p=new he;for(let g in t.attributes)p.setAttribute(g,t.attributes[g]);p.setIndex(c),p.setDrawRange(d,f.length),d+=f.length;let x=new Qn;for(let g=0;g<f.length;g++){let _=f[g];x.expandByPoint(h.set(a.getX(_),a.getY(_),a.getZ(_)))}p.boundingSphere=x.getBoundingSphere(new bn);let m=new zt(p,e);m.renderOrder=r,m.matrixAutoUpdate=!1,m.userData={c:p.boundingSphere.center,r:p.boundingSphere.radius,far:typeof i=="function"?i(x):i},s(m),u.push(m)}return u}var G_={transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:0,stencilFunc:Yo,stencilZPass:Xo,side:ue,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-6},zr=Le(`varying vec3 vW; void main(){ vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
 p=instanceMatrix*p;
#endif
 p=modelMatrix*p; p.xz-=uSh.xy*max(p.y,0.); p.y=.02; vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,"varying vec3 vW; void main(){ float f=1.-smoothstep(250.,520.,distance(vW,cameraPosition)); if(f<=0.) discard; gl_FragColor=vec4(.04,.06,.14,uSh.z*f); }",G_);function Jo(s,t,e,n){let i=e;if(e.isInstancedMesh)i=new je(e.geometry,zr,1),i.instanceMatrix=e.instanceMatrix,i.frustumCulled=!1,i.userData.of=e;else{let r=new he;r.setAttribute("position",e.geometry.attributes.position),r.setIndex(e.geometry.index),r.setDrawRange(e.geometry.drawRange.start,e.geometry.drawRange.count);let o=e.geometry.boundingSphere;r.boundingSphere=new bn(o.center,o.radius+130),i=new zt(r,zr),i.matrixAutoUpdate=!1,i.userData={c:o.center,r:o.radius,far:n,sh:!0}}return i.renderOrder=-4,i.layers.set(1),s(i),e.isInstancedMesh&&t.shadows.push(i),i}var Wu=`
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
 gl_FragColor=vec4(fogit(o,vW),1.); }`,V_=["#a9a698","#7fa468","#e6d3a0","#b9b2a6","#aeaaa1","#3b3d42","#eef0ee","#f2b632","#eef0ee","#4a86a8","#eef0ee","#5f8a55","#c7ccd0","#a4a8ac","#6d7278","#d9d6ce","#6f9a58","#a9a69d","#a9a69d","#bdbab2","#d9637e","#1f9a63","#cfd6d2","#fff3d2"].map(Oe),kr=2500,Yp=1150;function Jp(s,t,e,n){let i={shadows:[],near:[],far:[]},r=s.meta,[o,a,l]=r.grid,c=new zt(new No(4e3,24,12),Le("varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=vec4(p.xy,p.w*.99999,p.w); }",`varying vec3 vD; float hh(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1.,0.)),f.x),mix(hh(i+vec2(0.,1.)),hh(i+1.),f.x),f.y); } void main(){ vec3 d=normalize(vD); float h=max(d.y,0.); vec3 c=mix(uHor,uTop,pow(min(h*1.9,1.),.55)); float s=max(dot(d,uSunD),0.); c+=uSun*(pow(s,350.)*.9+pow(s,9.)*.16)*(1.-uNight*.35);
     if(d.y>.03){ vec2 q=d.xz/(d.y+.12)*1.15+uTime*.004; float n=vn(q)*.55+vn(q*2.3+3.)*.28+vn(q*5.1)*.17; float k=smoothstep(.52,.8,n)*smoothstep(.03,.2,d.y); vec3 cc=mix(uFog*1.08,uSun*uTint,.55)*(1.-uNight*.62); c=mix(c,cc,k*(.75-.35*uNight)); }
     c=mix(uFog,c,smoothstep(-.01,.09,d.y)); vec3 q=floor(d*170.); float r=fract(sin(dot(q,vec3(12.98,78.2,37.7)))*43758.5); c+=step(.9975,r)*step(.9,uNight)*smoothstep(.08,.4,d.y)*.7; gl_FragColor=vec4(c,1.); }`,{side:pn,depthWrite:!1}));c.frustumCulled=!1,c.renderOrder=6,e.add(c);let u=Le("varying vec3 vW; void main(){ vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",`varying vec3 vW; void main(){ vec3 v=normalize(cameraPosition-vW); float d=distance(vW,cameraPosition); float a=1.-smoothstep(60.,900.,d); vec2 p=vW.xz;
     vec3 n=normalize(vec3((sin(p.x*.21+uTime*.9)+sin(p.y*.33+p.x*.1+uTime*1.3))*.05*a,1.,(sin(p.y*.27-uTime*1.1)+sin(p.x*.4-p.y*.17+uTime))*.05*a));
     float f=pow(1.-max(dot(n,v),0.),4.); vec3 c=mix(uSea,mix(uHor,uTop,.35),f*.75); float s=max(dot(reflect(-v,n),uSunD),0.); c+=uSun*pow(s,90.)*.5; gl_FragColor=vec4(fogit(c,vW),1.); }`),h=new zt(new he,u);h.frustumCulled=!1,h.matrixAutoUpdate=!1;let d=(U,O)=>{let K=[],$=[];for(let q=U-5;q<=U+5;q++)for(let j=O-5;j<=O+5;j++){if(v.get(q*1e3+j)?.seaOk)continue;let at=o+q*l,Q=a+j*l,ht=K.length/3;K.push(at,-3,Q,at+l,-3,Q,at,-3,Q+l,at+l,-3,Q+l),$.push(ht,ht+2,ht+1,ht+1,ht+2,ht+3)}h.geometry.dispose();let k=h.geometry=new he;k.setAttribute("position",new ee(K,3)),k.setIndex($)};h.renderOrder=5,e.add(h);let f=Le("varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }","varying vec3 vW; void main(){ gl_FragColor=vec4(fogit(lit(vec3(.52,.52,.5),vec3(0.,.6,.3)),vW),1.); }",{side:ue}),p={uPal:{value:V_}},x="attribute vec4 a; varying vec2 vU; varying float vK; varying vec3 vW; void main(){ vec4 p=modelMatrix*vec4(a.x/80.,a.w>14.5&&a.w<19.5&&a.w!=17.?.14:0.,a.y/80.,1.); vW=p.xyz; vU=vec2(a.z/50.,0.); vK=a.w; gl_Position=projectionMatrix*viewMatrix*p; }",m=Le(x,Wu,{uniforms:p,side:ue,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:16}),g=Le(x,Wu,{uniforms:p,side:ue,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-16}),_=U=>Le(`attribute vec2 b; varying vec2 vU; varying float vK; varying vec3 vW; void main(){ vW=position+vec3(0.,${U?".03":"0."},0.); vU=vec2(b.x,0.); vK=b.y; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,Wu,{uniforms:p,side:ue,...U?{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}:{}}),M=_(0),b=_(1),E=sn(),w=Le("varying vec3 vW,vN; void main(){ vW=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }","varying vec3 vW,vN; void main(){ vec3 n=normalize(vN); vec2 q=floor(vW.xz/9.); float r=fract(sin(dot(q,vec2(12.98,78.23)))*43758.5); vec3 c=mix(vec3(.30,.45,.27),vec3(.40,.53,.31),r*.6+.2*n.y); gl_FragColor=vec4(fogit(lit(c,normalize(n*vec3(2.2,1.,2.2))),vW),1.); }"),v=i.tiles=new Map,S=W_();function C(U,O,K,$,Z,k,q,j,at){let Q=K.length/3,ht=new Float32Array(Q*3),Ct=new Float32Array(Q*2),gt=new Uint32Array(Q/4*6);for(let vt=0;vt<Q;vt++)ht[vt*3]=K[vt*3]/20+U.x,ht[vt*3+1]=K[vt*3+1]/100,ht[vt*3+2]=K[vt*3+2]/20+U.z,Ct[vt*2]=Z?Z[vt]/100:0,Ct[vt*2+1]=$[vt>>2];for(let vt=0,nt=0;vt<Q;vt+=4)gt[nt++]=vt,gt[nt++]=vt+1,gt[nt++]=vt+2,gt[nt++]=vt+2,gt[nt++]=vt+1,gt[nt++]=vt+3;let _t=new he;return _t.setAttribute("position",new Ee(ht,3)),_t.setAttribute("b",new Ee(Ct,2)),_t.setIndex(new Ee(gt,1)),Vu(O,_t,k,j,q,at)}function*y(U){let O=U.D,K=k=>{e.add(k),U.far.push(k)},$=U.x,Z=U.z;if(O.tv){let k=[],q=[];for(let[j,at,Q,,ht,Ct]of O.meta.tiles){let gt=new Map,_t=0;for(;_t<Ct;_t++){let vt=O.ti[ht+_t],nt=(Q+vt)*4;if(O.tv[nt+3]!==0)break;let mt=gt.get(vt);mt===void 0&&(gt.set(vt,mt=k.length/4),k.push(O.tv[nt]+j*80,O.tv[nt+1]+at*80,O.tv[nt+2],0)),q.push(mt)}}if(q.length){let j=new he;j.setAttribute("a",new ee(k,4)),j.setIndex(q),j.boundingSphere=new bn(new B($+l/2,0,Z+l/2),l*.72);let at=new zt(j,m);at.renderOrder=-6,at.matrixAutoUpdate=!1,K(at)}}if(O.wv){let k=[],q=[];for(let[Q,ht,Ct,gt,_t,vt]of O.meta.water){let nt=k.length/3;for(let mt=Ct;mt<Ct+gt;mt++)k.push(O.wv[mt*2]/80+Q,-3,O.wv[mt*2+1]/80+ht);for(let mt=_t;mt<_t+vt;mt++)q.push(nt+O.wi[mt])}for(let Q=0;Q<q.length;Q+=3){let ht=q[Q]*3,Ct=q[Q+1]*3,gt=q[Q+2]*3;if((k[Ct]-k[ht])*(k[gt+2]-k[ht+2])-(k[Ct+2]-k[ht+2])*(k[gt]-k[ht])>0){let _t=q[Q+1];q[Q+1]=q[Q+2],q[Q+2]=_t}}let j=new he;j.setAttribute("position",new ee(k,3)),j.setIndex(q),j.boundingSphere=new bn(new B($+l/2,-3,Z+l/2),l*.72);let at=new zt(j,u);at.renderOrder=5,at.matrixAutoUpdate=!1,K(at)}if(U.seaOk=!0,i.seaAt=null,yield,O.coast){let k=[],q=O.coast;for(let Q=0;Q<q.length;Q+=4){let ht=q[Q],Ct=q[Q+1],gt=q[Q+2],_t=q[Q+3];k.push(ht,0,Ct,ht,-3.2,Ct,gt,0,_t,gt,0,_t,ht,-3.2,Ct,gt,-3.2,_t)}let j=new he;j.setAttribute("position",new ee(k,3)),j.computeBoundingSphere();let at=new zt(j,f);at.renderOrder=4,at.matrixAutoUpdate=!1,at.userData={c:j.boundingSphere.center,r:j.boundingSphere.radius,far:2e3},K(at)}if(O.hm){let j=(_t,vt)=>O.hm[vt*33+_t]/10,at=[],Q=[],ht=[],Ct=new Int32Array(1089).fill(-1),gt=(_t,vt)=>{let nt=vt*33+_t;if(Ct[nt]<0){Ct[nt]=at.length/3;let mt=j(_t,vt);at.push($+(_t-1)*50,mt>0?mt:-.6,Z+(vt-1)*50);let xt=j(_t-1,vt)-j(_t+1,vt),At=j(_t,vt-1)-j(_t,vt+1),bt=Math.hypot(xt,100,At);Q.push(xt/bt,100/bt,At/bt)}return Ct[nt]};for(let _t=1;_t<31;_t++)for(let vt=1;vt<31;vt++)if(Math.max(j(vt,_t),j(vt+1,_t),j(vt,_t+1),j(vt+1,_t+1))>.4){let nt=gt(vt,_t),mt=gt(vt+1,_t),xt=gt(vt,_t+1),At=gt(vt+1,_t+1);ht.push(nt,xt,mt,mt,xt,At)}if(ht.length){let _t=new he;_t.setAttribute("position",new ee(at,3)),_t.setAttribute("normal",new ee(Q,3)),_t.setIndex(ht),_t.computeBoundingSphere();let vt=new zt(_t,w);vt.matrixAutoUpdate=!1,K(vt)}}yield,O.ev&&(C(U,K,O.ev,O.ek,null,M,q=>q.max.y>32?0:1800,500,0).forEach(q=>q.geometry.boundingSphere.center.y>1&&Jo(K,i,q,420)),yield),yield*$p(O,U,K,i,S,!1)}function*R(U){let O=U.D,K=q=>{e.add(q),U.near.push(q)},$=new Jt;if(O.tv)for(let[q,j,at,Q,ht,Ct]of O.meta.tiles){let gt=O.ti.subarray(ht,ht+Ct),_t=0;for(;_t<Ct&&O.tv[(at+gt[_t])*4+3]===0;)_t+=3;if(_t>=Ct)continue;let vt=new he;vt.setAttribute("a",new Ee(O.tv.subarray(at*4,(at+Q)*4),4)),vt.setIndex(new Ee(gt,1)),vt.setDrawRange(_t,Ct-_t),vt.boundingSphere=new bn(new B(330,0,330),440);let nt=new zt(vt,g);nt.position.set(q,0,j),nt.renderOrder=-5,nt.matrixAutoUpdate=!1,nt.updateMatrix(),nt.userData={c:new B(q+330,0,j+330),r:440,far:1300},K(nt)}if(yield,O.mv&&(C(U,K,O.mv,O.mk,O.mu,b,1100,500,1),yield),O.pill)for(let q=0;q<O.pill.length;q+=5){let[j,at,Q,ht,Ct]=O.pill.subarray(q,q+5);$.box(j,(at-4)/2,Q,2,at+4,2,"#9a9ea2",-ht),$.box(j,at-.5,Q,2,1.1,Ct*.9,"#9a9ea2",-ht)}yield;let Z=t.byTile.get(U.k),k={};if(Z){for(let q of Z.e)if(q.hi>3&&q.len>25){for(let[j,at]of[[q.a,1.5],[q.b,q.len-1.5]])if(t.deg[j]===1){if(t.at(q,at,k),k.y<3)continue;let Q=Math.atan2(k.dx,k.dz),ht=Math.round(q.w/1.2),Ct=Math.cos(Q),gt=-Math.sin(Q);for(let _t=0;_t<ht;_t++){let vt=(_t+.5-ht/2)*q.w/ht;$.box(k.x+Ct*vt,k.y+.55,k.z+gt*vt,q.w/ht,1.1,.5,_t%2?"#f4f1ea":"#e2622b",Q)}}}}Z?.s.length&&(yield*i.signalTile(U,Z.s,$,K)),$.i.length&&Vu(K,$.geo(),E,500,900).forEach(j=>Jo(K,i,j,420)),yield,yield*$p(O,U,K,i,S,!0),yield*i.propTile(U,K),yield*i.streetTile(U,Z,K)}let L=(U,O)=>{for(let K of U[O])e.remove(K),K.geometry.dispose(),K.dispose?.();U[O].length=0},P=(U,O,K)=>Math.hypot(Math.max(U.x-O,0,O-U.x-l),Math.max(U.z-K,0,K-U.z-l)),D=0,N=1e9,z=1e9,F=[];i.err=0,i.stream=(U,O)=>{if(i.px=U,i.pz=O,Math.hypot(U-N,O-z)>60){N=U,z=O,F=[];for(let Z=Math.floor((U-kr-o)/l);Z<=Math.floor((U+kr-o)/l);Z++)for(let k=Math.floor((O-kr-a)/l);k<=Math.floor((O+kr-a)/l);k++){let q=Z*1e3+k,j=Z+"_"+k;if(!r.tiles[j])continue;let at=v.get(q);P(at||{x:o+Z*l,z:a+k*l},U,O)>kr||(at||v.set(q,at={k:q,n:j,x:o+Z*l,z:a+k*l,st:0,nst:0,far:[],near:[],lists:{}}),F.push(at))}for(let Z of[...v.values()]){let k=P(Z,U,O);Z.nst&&k>Yp+450&&(L(Z,"near"),Z.nst=0,Z.lists={},Z.ng=null),k>kr+700&&(L(Z,"far"),Z.dead=!0,v.delete(Z.k),t.tiles.delete(Z.k),t.lk=null,i.seaAt=null)}}let K=Math.floor((U-o)/l),$=Math.floor((O-a)/l);i.seaAt!==K*1e3+$&&(i.seaAt=K*1e3+$,d(K,$));for(let Z of F)Z.d=P(Z,U,O);F.sort((Z,k)=>Z.d-k.d);for(let Z of F){if(D>4)break;Z.st||Z.wait>performance.now()||(Z.st=1,D++,Pc(n+"t/"+Z.n+".bin?v="+r.tiles[Z.n]).then(k=>{D--,i.err=0,!Z.dead&&(Z.D=k,Z.st=2,t.tiles.set(Z.k,k),t.lk=null)},()=>{D--,Z.st=0,i.err++,Z.wait=performance.now()+2500}))}},i.work=U=>{let O=performance.now();do{let K=null;for(let Z of F)if(!Z.dead){if(Z.st===2&&(Z.fg=y(Z),Z.st=3),Z.st===3){K=[Z,"fg"];break}if(Z.st===4&&Z.d<Yp&&(Z.nst||(Z.ng=R(Z),Z.nst=1),Z.nst===1)){K=[Z,"ng"];break}}if(!K)return!1;let $=K[0];$[K[1]].next().done&&(K[1]==="fg"?$.st=4:($.nst=2,i.fresh=!0),$[K[1]]=null)}while(performance.now()-O<U);return!0},i.ready=U=>{let O=0,K=0;for(let $ of F)$.d<U&&(O+=2,K+=($.st===4)+($.nst===2));return O?K/O:1},i.hill=(U,O)=>{let K=v.get(t.tkey(U,O)),$=K?.D?.hm;if(!$)return 0;let Z=(U-K.x)/50+1,k=(O-K.z)/50+1,q=Math.floor(Z),j=Math.floor(k),at=(Q,ht)=>$[ht*33+Q]/10;return Z-=q,k-=j,(at(q,j)*(1-Z)+at(q+1,j)*Z)*(1-k)+(at(q,j+1)*(1-Z)+at(q+1,j+1)*Z)*k},i.each=(U,O,K,$,Z)=>{for(let k of v.values()){let q=k.lists[U];q&&P(k,O,K)<$+20&&q.each(O,K,$,Z)}};let X=new Jt;q_(t,e,X,i);{let U=O=>{e.add(O),i.far.push(O)};for(let O of Vu(U,X.geo(),E,500,K=>K.max.y>32?0:900))Jo(U,i,O,420)}return X_(t,i),Y_(e,i),i.cull=(U,O,K=1)=>{let $=fe.uSh.value.z>0&&i.shadowOn!==!1,Z=k=>{for(let q=0;q<k.length;q++){let j=k[q],at=j.userData;at.sh&&!$?j.visible=!1:at.far?j.visible=Math.hypot(at.c.x-U,at.c.z-O)-at.r<at.far*K:at.sh&&(j.visible=!0)}};Z(i.far);for(let k of v.values())Z(k.far),Z(k.near);for(let k of i.shadows)k.visible=$,$&&(k.count=k.userData.of.count)},i}function*$p(s,t,e,n,i,r){let o=s.bh,a=s.bp;if(!o)return;let l=o.length/4,c=t.prot=[],u=N=>o[N+2]===6===r,h=0;for(let N=0;N<o.length;N+=4)u(N)&&(h+=o[N+3]*(o[N+2]===4?6:5)+(o[N+2]===6||o[N+2]===0?40:0));if(!h)return;let d=t.x,f=t.z,p=t.k*977%6e4,x=r?375:750,m=new Map,g=new Float32Array(h*3),_=new Int8Array(h*4),M=new Uint8Array(h*4),b=new Uint16Array(h*4),E=0,w=0,v=[[.9,.88,.83],[.86,.87,.88],[.93,.91,.86],[.84,.8,.73],[.88,.83,.77],[.8,.82,.84]],S=[[.62,.36,.28],[.68,.45,.35],[.86,.83,.77],[.78,.77,.75],[.92,.9,.86],[.58,.57,.56],[.8,.72,.62],[.52,.34,.29],[.88,.86,.8],[.7,.72,.74]],C=[[.3,.52,.38],[.33,.56,.42],[.6,.6,.58],[.52,.52,.51],[.36,.5,.4]],y=0,R=(N,z,F,X,U,O,K,$,Z,k,q)=>{let j=Math.min(255,Math.floor(y));return g[E*3]=N,g[E*3+1]=z,g[E*3+2]=F,_[E*4]=X*127,_[E*4+1]=U*127,_[E*4+2]=O*127,_[E*4+3]=Math.min(127,(y-j)*127),M[E*4]=K[0]*255,M[E*4+1]=K[1]*255,M[E*4+2]=K[2]*255,M[E*4+3]=j,b[E*4]=Math.min(65535,$*32),b[E*4+1]=Math.min(65535,Z*32),b[E*4+2]=k,b[E*4+3]=q,E++},L=(N,z,F,X,U,O,K,$,Z,k)=>{let q=Math.cos($),j=Math.sin($),at=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([ht,Ct])=>[z+q*ht*U/2-j*Ct*O/2,F+j*ht*U/2+q*Ct*O/2]);y=0;for(let ht=0;ht<4;ht++){let Ct=at[ht],gt=at[(ht+1)%4],_t=Math.hypot(gt[0]-Ct[0],gt[1]-Ct[1]),vt=(gt[1]-Ct[1])/_t,nt=-(gt[0]-Ct[0])/_t,mt=R(Ct[0],X,Ct[1],vt,0,nt,Z,0,9,7,k);R(gt[0],X,gt[1],vt,0,nt,Z,0,9,7,k),R(Ct[0],X+K,Ct[1],vt,0,nt,Z,0,9,7,k),R(gt[0],X+K,gt[1],vt,0,nt,Z,0,9,7,k),N.push(mt,mt+2,mt+1,mt+1,mt+2,mt+3)}let Q=R(at[0][0],X+K,at[0][1],0,1,0,Z,0,9,7,k);for(let ht=1;ht<4;ht++)R(at[ht][0],X+K,at[ht][1],0,1,0,Z,0,9,7,k);N.push(Q,Q+1,Q+2,Q,Q+2,Q+3)};for(let N=0;N<l;N++){N%60===59&&(yield);let z=N*4,F=(p+N)%65536;if(!u(z)){w+=o[z+3]*2;continue}let X=o[z],U=o[z+1],O=o[z+2],K=o[z+3],$=[],Z=[];for(let Lt=0;Lt<K;Lt++)$.push(new Pt(a[w+Lt*2]/8+d,a[w+Lt*2+1]/8+f)),Z.push(s.bf[w/2+Lt]);w+=K*2;let k=Math.abs(Math.sin(F*127.1)*43758.5%1),q=k*97%1,j=v[Math.floor(k*6)],at=X,Q=X+U,ht=j,Ct=Math.floor(($[0].x-d)/x)*100+Math.floor(($[0].y-f)/x),gt=m.get(Ct);gt||m.set(Ct,gt=[]),O===1&&(j=k<.5?[.36,.5,.62]:[.45,.56,.62]),O===2&&(j=[.8,.84,.88]),O===3&&(j=[.88,.87,.85]),O===5&&(j=[.75,.83,.84]),ht=j.map(Lt=>Lt*.8),O===4&&(at=24,Q=30,j=ht=[.92,.93,.95]),O===6&&(j=S[Math.floor(k*10)],ht=C[Math.floor(q*5)]),Pn.area($)<0&&($.reverse(),Z.reverse(),Z.push(Z.shift()));let _t=at-(X>0?12:0),vt=32*Math.floor(Math.min(U,1e3)/2),nt=0,mt=0,xt=0,At=0,bt=0;for(let Lt=0;Lt<K;Lt++){let Ht=$[Lt],$t=$[(Lt+1)%K],V=Ht.distanceTo($t)||1,Te=($t.y-Ht.y)/V,re=-($t.x-Ht.x)/V,ge=O+16*Z[Lt]+vt;y=V;let Tt=R(Ht.x,_t,Ht.y,Te,0,re,j,V,0,ge,F);if(R($t.x,_t,$t.y,Te,0,re,j,0,0,ge,F),R(Ht.x,Q,Ht.y,Te,0,re,j,V,Q-at,ge,F),R($t.x,Q,$t.y,Te,0,re,j,0,Q-at,ge,F),gt.push(Tt,Tt+2,Tt+1,Tt+1,Tt+2,Tt+3),nt+=V,V>mt&&(mt=V,xt=Math.atan2($t.y-Ht.y,$t.x-Ht.x)),At+=Ht.x/K,bt+=Ht.y/K,O===6&&Z[Lt]&&V>5&&q<.62&&X<1){let qt=Math.min(4,Math.floor((U-3.4)/1.15));for(let ot=0;ot<qt;ot++){if(Math.abs(Math.sin(F*3.3+Lt*7.1+ot*1.7)*999)%1<.2)continue;let A=(F*5+Lt*3+ot*11)%24+8,T=.9;c.push({x:Ht.x+($t.x-Ht.x)*.35/V+Te*(.12+T/2),y:3.9+ot*1.12,z:Ht.y+($t.y-Ht.y)*.35/V+re*(.12+T/2),dx:($t.x-Ht.x)/V,dz:($t.y-Ht.y)/V,s:T,h:1.05,i:A})}}}y=0;let Wt=K===4?[[0,1,2],[0,2,3]]:Pn.triangulateShape($,[]),Ft=E;for(let Lt of $)R(Lt.x,Q,Lt.y,0,1,0,ht,0,0,O===4?14:10,F);for(let[Lt,Ht,$t]of Wt)gt.push(Ft+Lt,Ft+Ht,Ft+$t);if(O===4){Ft=E;for(let Lt of $)R(Lt.x,at,Lt.y,0,-1,0,j,Lt.x+500,Lt.y+2500,15,F);for(let[Lt,Ht,$t]of Wt)gt.push(Ft+Lt,Ft+Ht,Ft+$t)}if((O===6&&q<.72||O===0)&&mt>7){let Lt=!1;for(let Ht=0,$t=K-1;Ht<K;$t=Ht++)$[Ht].y>bt!=$[$t].y>bt&&At<($[$t].x-$[Ht].x)*(bt-$[Ht].y)/($[$t].y-$[Ht].y)+$[Ht].x&&(Lt=!Lt);Lt&&(O===0?L(gt,At,bt,Q,7,5,4.2,xt,j,F):(L(gt,At,bt,Q,3.4,2.8,2.5,xt,j,F),k<.7&&L(gt,At+Math.cos(xt)*2.9,bt+Math.sin(xt)*2.9,Q,1.5,1.5,1.5,xt,k<.35?[.9,.74,.2]:[.25,.47,.7],F)))}}let P={position:new Ee(g,3),normal:new Ee(_,4,!0),color:new Ee(M,4,!0),a:new Ee(b,4)};{let N=new Uint8Array(h);for(let z=0;z<E;z++)N[z]=Math.max(0,_[z*4+3])*2;P.nw=new Ee(N,1,!0)}yield;let D=new he;for(let N in P)D.setAttribute(N,P[N]);for(let N of Kp(e,D,i,[...m.values()],r?750:0))Jo(e,n,N,r?300:450);yield}function W_(){return Le("attribute vec4 a; attribute vec4 color; attribute float nw; varying vec4 vA; varying vec4 vC; varying vec3 vN,vW; void main(){ vA=vec4(a.xy/32.,a.zw); vC=color; vN=normal; vC.a=floor(color.a*255.+.5)+nw; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",`uniform sampler2D uNz,uSg,uNm; varying vec4 vA; varying vec4 vC; varying vec3 vN,vW; float h2(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); }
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
     gl_FragColor=vec4(fogit(o*(1.-uNight*.25*step(ty,5.5))+e,vW),1.); }`)}function q_(s,t,e,n){let[i,r]=[-3462.8,-2330],o=(y,R)=>[i+y*1.2195/.35,r+R*1.2195/.35],a=[[731,814],[695,861],[605,973],[569,1020]].map(y=>o(...y)),l={},c=a.map(([y,R])=>{let L=[];for(let P of s.edges)if(P.name==="\uAD11\uC548\uB300\uB85C"&&P.hi>15){let D=1e9,N=0;for(let z=0;z<P.len;z+=6){s.at(P,z,l);let F=Math.hypot(l.x-y,l.z-R);F<D&&(D=F,N=z)}D<60&&(s.at(P,N,l),L.push({...l,w:P.w}))}return L.sort((P,D)=>P.y-D.y),L});if(c.some(y=>y.length<2)){console.warn("bridge decks missing",c.map(y=>y.length));return}let u=(y,R,L)=>new B(y,R,L),h=c.map(y=>u((y[0].x+y[y.length-1].x)/2,0,(y[0].z+y[y.length-1].z)/2)),d=h[3].clone().sub(h[0]).normalize(),f=u(-d.z,0,d.x),p=-Math.atan2(d.z,d.x),x=Math.abs((c[1][0].x-c[1].at(-1).x)*f.x+(c[1][0].z-c[1].at(-1).z)*f.z),m=(x+11)/2+1.6,g="#dfe5ea",_=112,M=[];for(let y of[1,2]){let R=h[y];for(let L of[-1,1]){let P=R.clone().addScaledVector(f,L*m);e.box(P.x,_/2-2,P.z,5,_+4,3.6,g,p);for(let D=8;D<_;D+=9)M.push(P.x,D,P.z,0)}for(let L of[33,62,88,108])e.box(R.x,L,R.z,3.6,4.5,m*2,g,p);e.box(R.x,1,R.z,26,6,m*2+18,"#a8adb0",p)}for(let y of[0,3])e.box(h[y].x,7,h[y].z,34,17,m*2+4,"#b5b9bc",p);let b=(y,R,L,P,D,N)=>{for(let z of[-1,1]){let F=null;for(let X=0;X<=N;X++){let U=X/N,O=y.clone().lerp(R,U).addScaledVector(f,z*m);O.y=L+(P-L)*U-D*4*U*(1-U),F&&e.bar(F,O,.9,g),X&&X<N&&e.bar(O,u(O.x,25,O.z),.22,g),M.push(O.x,O.y+.8,O.z,1),F=O}}},E=(y,R)=>h[y].distanceTo(h[R]);b(h[1],h[2],_,_,_-32,Math.round(E(1,2)/14)),b(h[0],h[1],27,_,14,Math.round(E(0,1)/14)),b(h[2],h[3],_,27,14,Math.round(E(2,3)/14));let w=E(0,3),v=Math.round(w/13);for(let y of[-1,1])for(let R=0;R<v;R++){let L=h[0].clone().addScaledVector(d,R*w/v).addScaledVector(f,y*(m-.8)),P=L.clone().addScaledVector(d,w/v),D=R%2;e.bar(u(L.x,D?24:17,L.z),u(P.x,D?17:24,P.z),.5,g),R%2&&M.push(L.x,26,L.z,2)}for(let y of[-1,1])for(let R of[16.8,24]){let L=h[0].clone().addScaledVector(f,y*(m-.8)),P=h[3].clone().addScaledVector(f,y*(m-.8));e.bar(u(L.x,R,L.z),u(P.x,R,P.z),.8,g)}let S=new he;S.setAttribute("a",new ee(M,4)),S.setAttribute("position",new ee(M.filter((y,R)=>R%4<3),3));let C=new bo(S,Le(`attribute vec4 a; varying vec3 vL; void main(){ vec4 p=viewMatrix*vec4(a.xyz,1.); gl_Position=projectionMatrix*p; gl_PointSize=clamp(900./-p.z,2.2,9.)*step(.3,uNight);
    float t=fract(uTime*.05+a.x*.0012+a.y*.002); vec3 r=.55+.45*cos(6.28*(t+vec3(0.,.33,.62))); vL=a.w<.5?mix(vec3(1.,.8,.5),r,.4):a.w<1.5?r:vec3(1.,.72,.35); }`,"varying vec3 vL; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vL*(1.2-d)*uNight,1.); }",{transparent:!0,blending:Dr,depthWrite:!1}));C.frustumCulled=!1,t.add(C),n.bridge={c:h[1].clone().lerp(h[2],.5),ax:d,rt:f}}function X_(s,t){let e={},n="#8b9197",i="#15181b",r,o,a,l,c,u,h=(P,D)=>{let N=!1;return s.each(P,D,(z,F,X,U,O,K,$)=>{U<1&&$<.5&&Math.abs(X)<z.w/2+1.5*s.bayAt(z,F)+.5&&(N=!0)}),!N};t.clear=h;let d=(P,D,N,z,F,X,U,O)=>{let K=-X,$=F,Z=Math.atan2(-F,-X),k=P.four&&!O,q=k?4:3,j=O?["r","y","R"]:k?["r","y","l","g"]:["r","y","g"],at=U?.36:.46,Q=U?.13:.17,ht=q*at+.1,Ct={};U?u.box(D,N,z,.42,ht,.2,i,Z):(u.box(D,N,z,ht,.5,.22,i,Z),u.box(D+F*.13,N,z+X*.13,ht+.24,.74,.03,"#0c0e10",Z)),j.forEach((gt,_t)=>{let vt=(_t-(q-1)/2)*at,nt=D+(U?0:K*vt)-F*.125,mt=z+(U?0:$*vt)-X*.125,xt=N-(U?vt:0);u.box(nt-F*.13,xt+Q+.015,mt-X*.13,Q*1.9,.02,.26,i,Z);let At=gt==="l"||gt==="R"?l:a;Ct[gt]=At.length,At.push([nt,xt,mt,Z,Q,gt==="R"])}),r.push({a:P,ids:Ct,st:"",rs:O})},f=P=>{for(let D of P.ap){let N=D.e,z=D.dir>0?N.len-D.off:D.off;s.at(N,z,e);let F=e.dx*D.dir,X=e.dz*D.dir,U=e.x,O=e.z,K=D.bay?1.5:0;D.four=!!(D.mv&1)&&!D.perm;let $=D.lanes.length,Z=s.laneOff(N,D.bay?-1:0,z),k=s.laneOff(N,N.lanes-1,z),q=N.w/2+K+1.1,j,at,Q,ht=D.rt[2];if(ht){s.at(ht.e,ht.dir>0?ht.s0:ht.e.len-ht.s0,e),j=(e.x-U)*F+(e.z-O)*X+1.5;let Wt=-(e.x-U)*X+(e.z-O)*F;q=Math.max(k+2,Wt+ht.e.w/2+1.5*s.bayAt(ht.e,ht.dir>0?ht.s0:ht.e.len-ht.s0)+1.1)}else j=D.off*2+3;for(let Wt=0;Wt<14&&(at=U+F*j-X*q,Q=O+X*j+F*q,!h(at,Q));Wt++)Wt%3===2?j+=2.5:q+=1.2;let Ct=Math.atan2(-F,-X),gt=5.7,_t=Math.min(q-1.2,$>2?Z+1:Z-.2),vt=q-_t;u.box(at,3.3,Q,.24,6.6,.24,n),u.box(at+X*vt/2,gt+.42,Q-F*vt/2,vt,.13,.13,n,Ct),u.box(at+X*1.2,gt+.75,Q-F*1.2,2.5,.06,.06,n,Ct,0,-.28);let nt=Wt=>[at+X*(q-Wt),gt,Q-F*(q-Wt)],mt=$>2&&k-Z>5?[Z+1.1,k-.3]:[(Z+k)/2];for(let Wt of mt){let[Ft,Lt,Ht]=nt(Math.min(Wt,q-1.4));d(D,Ft,Lt,Ht,F,X,!1)}if(D.perm){let[Wt,Ft,Lt]=nt(Math.min(mt[0]+1.35,q-.8));o.push([Wt-F*.1,Ft,Lt-X*.1,Ct,0]),u.box(Wt,Ft,Lt,.74,.74,.05,"#dfe3e6",Ct)}if(!D.rs)continue;let xt=N.w/2+K+.8,At,bt;for(let Wt=0;Wt<8&&(At=U-F*.4-X*xt,bt=O-X*.4+F*xt,!h(At,bt));Wt++)xt+=.9;u.box(At,1.9,bt,.13,3.8,.13,n),d(D,At-F*.18,3.1,bt-X*.18,F,X,!0,!0),o.push([At-F*.24,3.95,bt-X*.24,Ct,1]),u.box(At-F*.1,3.95,bt-X*.1,1.04,.4,.05,"#dfe3e6",Ct)}for(let D of P.xw){if(D.e.link)continue;let N=D.e,z=D.b?N.len-D.off+4.2:D.off-4.2;if(z<0||z>N.len)continue;s.at(N,z,e);let F=N.w/2+1.5*s.bayAt(N,z)+.9,X=-e.dz,U=e.dx,O=e.x,K=e.z;for(let $ of[-1,1]){let Z=O+X*F*$,k=K+U*F*$;if(!h(Z,k))continue;let q=X*$,j=U*$,at=Math.atan2(-q,-j);u.box(Z,1.5,k,.1,3,.1,n),u.box(Z,2.75,k,.34,.7,.18,i,at);let Q=[a.length,a.length+1];for(let ht of[0,1])a.push([Z-q*.1,2.91-ht*.32,k-j*.1,at,.11]);c.push({s:P,x:D,ids:Q,st:-1})}}},p=P=>(P.setAttribute("color",new ee(new Array(P.attributes.position.count*3).fill(1),3)),P),x=new kt,m=new Qt,g=new B,_=un(),M=(P,D)=>{let N=new je(P.clone(),_,Math.max(1,D.length));return N.count=D.length,D.forEach(([z,F,X,U,O,K],$)=>{x.makeRotationY(U),K&&x.multiply(new kt().makeRotationZ(Math.PI)),x.scale(g.set(O,O,O)).setPosition(z,F,X),N.setMatrixAt($,x),N.setColorAt($,m.set("#1a1a1a"))}),N},b=p(new Ns(1,8)),E=p(new Do(new Ti([[-1,0],[-.15,.8],[-.15,.32],[.95,.32],[.95,-.32],[-.15,-.32],[-.15,-.8]].map(([P,D])=>new Pt(P,D))))),w,v;{let P=document.createElement("canvas");P.width=P.height=128;let D=P.getContext("2d");D.fillStyle="#1c58b8",D.fillRect(0,0,128,128),D.strokeStyle="#fff",D.lineWidth=5,D.strokeRect(6,6,116,116),D.lineWidth=11,D.beginPath(),D.moveTo(86,74),D.lineTo(86,40),D.lineTo(48,40),D.stroke(),D.fillStyle="#fff",D.beginPath(),D.moveTo(26,40),D.lineTo(52,20),D.lineTo(52,60),D.fill(),D.font="bold 34px PlexKR, sans-serif",D.textAlign="center",D.fillText("\uBE44\uBCF4\uD638",64,110),w=new Ke({map:new Qe(P)});let N=document.createElement("canvas");N.width=256,N.height=96;let z=N.getContext("2d");z.fillStyle="#fff",z.fillRect(0,0,256,96),z.strokeStyle="#111",z.lineWidth=5,z.strokeRect(5,5,246,86),z.fillStyle="#111",z.font="bold 42px PlexKR, sans-serif",z.textAlign="center",z.fillText("\uC6B0\uD68C\uC804 \uC2E0\uD638",128,63),v=new Ke({map:new Qe(N)})}let S={r:"#ff3020",y:"#ffb31c",g:"#1fff8a",l:"#1fff8a"},C={r:"#34100e",y:"#33260d",g:"#0c2a1c",l:"#0c2a1c"},y={},R=0;t.updateSignals=P=>{if(t.t=P,!(R++%5))for(let D of t.tiles.values())D.sig&&D.near.length&&L(D.sig,P)};let L=({heads:P,walk:D,li:N,ai:z},F)=>{let X=!1;for(let U of P){if(Gs(U.a,F,y),U.rs){let q="R"+y.r;q!==U.st&&(U.st=q,X=!0,N.setColorAt(U.ids.r,m.set(y.r?C.r:S.r)),N.setColorAt(U.ids.y,m.set(y.r===1?S.y:C.y)),z.setColorAt(U.ids.R,m.set(y.r===2?S.l:C.l)));continue}let O=U.a.mv&2?y.s===2:y.l===2,K=y.s===1||y.l===1&&y.s!==2,$=U.a.four&&y.l===2,Z={g:O&&!($&&!(U.a.mv&2)),l:$,y:K,r:!O&&!K||$&&y.s!==2&&!K},k=(Z.r?"r":"")+(Z.y?"y":"")+(Z.l?"l":"")+(Z.g?"g":"");if(k!==U.st){U.st=k,X=!0;for(let q in U.ids)(q==="l"?z:N).setColorAt(U.ids[q],m.set(Z[q]?S[q]:C[q]))}}for(let U of D){Wp(U.s,U.x,F,y);let O=y.s===1?F*2%2<1?1:3:y.s;O!==U.st&&(U.st=O,X=!0,N.setColorAt(U.ids[0],m.set(O?"#34100e":"#ff3020")),N.setColorAt(U.ids[1],m.set(O===1||O===2?"#1fff8a":"#0c2a1c")))}X&&(N.instanceColor.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0))};t.signalTile=function*(P,D,N,z){let F={heads:[],walk:[],li:null,ai:null},X=[],U=[],O=[],K=0;for(let k of D)r=F.heads,c=F.walk,o=X,a=U,l=O,u=N,f(k),++K%3===0&&(yield);let $=k=>(k.count&&(k.computeBoundingSphere(),k.matrixAutoUpdate=!1,k.userData={c:k.boundingSphere.center,r:k.boundingSphere.radius,far:520},z(k)),k);F.li=$(M(b,U)),F.ai=$(M(E,O));let Z=(k,q,j,at)=>{let Q=X.filter(Ct=>Ct[4]===k),ht=new je(new Ie(q,j),at,Math.max(1,Q.length));ht.count=Q.length,Q.forEach(([Ct,gt,_t,vt],nt)=>ht.setMatrixAt(nt,x.makeRotationY(vt).setPosition(Ct,gt,_t))),$(ht)};Z(0,.7,.7,w),Z(1,1,.37,v),P.sig=F,L(F,t.t||0)}}function Y_(s,t){let e=(S,C,y,R)=>new Sn(S,C,y,R),n=(S,C,y)=>new kt().makeTranslation(S,C,y),i=(S,C)=>{let y=new Fs(S,C),R=y.attributes.position;for(let L=0;L<R.count;L++){let P=R.getX(L),D=R.getY(L),N=R.getZ(L),z=1+.16*Math.sin(P*4.1+D*2.3)*Math.cos(N*3.7-D*3.1);R.setXYZ(L,P*z,D*z*.9,N*z)}return y.computeVertexNormals(),y},r=new Jt().add(e(.12,.17,2.6,5),n(0,1.3,0),"#6b543f").add(i(1.75,1),n(0,3.9,0),"#527f40").add(i(1.15,1),n(.55,5,.3),"#648f4b").add(i(1,0),n(-.8,4.7,-.5),"#5a8845").geo(),o=new Jt().add(e(.13,.2,6.4,5),n(0,3.2,0),"#8a7356");for(let S=0;S<7;S++)o.add(new Vi(.42,2.6,3),new kt().makeRotationY(S*.9).multiply(new kt().makeTranslation(1.15,6.15,0)).multiply(new kt().makeRotationZ(-1.95)),"#4f8a45");let a=new Jt().add(e(.15,.2,2,5),n(0,1,0),"#5d4736").add(new Vi(2.1,4.4,6),n(0,4,0),"#3f6d3f").add(new Vi(1.5,3,6),n(0,6.2,0),"#4a7a45"),l=new Jt().box(0,3.7,0,.14,7.4,.14,"#7f868d").box(0,7.4,-1,.1,.1,2.1,"#7f868d").geo(),c=new Jt().box(0,7.32,-1.8,.3,.1,.75,"#ffffff").geo(),u=(S,C,y)=>{let R=new je(S,C,y);return R.count=0,R.frustumCulled=!1,s.add(R),R},h=sn(),d=560,f=[u(r,h,d),u(o.geo(),h,d),u(a.geo(),h,d)],p=u(l,h,260),x=u(c,Le(jo,"varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(fogit(mix(lit(vec3(.8),vec3(0.,1.,0.)),vec3(1.,.86,.6),uNight),vW),1.); }"),260),m=u(new Ie(19,19).rotateX(-Math.PI/2).translate(0,.06,-2.6),Le("varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vec4 p=instanceMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }","varying vec2 vU; varying vec3 vW; void main(){ float d=length(vU-.5)*2.; float a=max(1.-d,0.); a*=a; float f=1.-smoothstep(120.,260.,distance(vW,cameraPosition)); gl_FragColor=vec4(vec3(1.,.72,.38)*a*.42*uNight*f,1.); }",{transparent:!0,blending:Dr,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-12}),260);t.pool=m;let g=new kt,_=new Mn,M=new B,b=new B,E=new B(0,1,0);for(let S of[...f,p])Jo(C=>s.add(C),t,S);let w=1e9,v=1e9;t.propTile=function*(S){let C=S.D.trees,y=S.D.lamps,R=t.Near;if(C){let L=[];for(let P=0;P<C.length;P+=3){let D=C[P]/16+S.x,N=C[P+1]/16+S.z;L.push({x:D,z:N,y:C[P+2]===2?t.hill(D,N):0,k:C[P+2],r:Math.abs(Math.sin(P*7.7))})}S.lists.tree=new R(L),yield}if(y){let L=[];for(let P=0;P<y.length;P+=4)L.push({x:y[P],y:y[P+1],z:y[P+2],a:Math.atan2(-Math.cos(y[P+3]),-Math.sin(y[P+3]))});S.lists.lamp=new R(L),yield}},t.updateProps=(S,C,y)=>{if(Math.hypot(S-w,C-v)<25&&!t.fresh)return;w=S,v=C;let R=[0,0,0];t.each("tree",S,C,y,P=>{let D=P.k;if(R[D]>=d)return;let N=.8+P.r*.5;g.compose(b.set(P.x,P.y,P.z),_.setFromAxisAngle(E,P.r*40),M.set(N,N,N)),f[D].setMatrixAt(R[D]++,g)}),f.forEach((P,D)=>{P.count=R[D],P.instanceMatrix.needsUpdate=!0});let L=0;t.each("lamp",S,C,y,P=>{L>=260||(g.makeRotationY(P.a).setPosition(P.x,P.y,P.z),p.setMatrixAt(L,g),x.setMatrixAt(L,g),m.setMatrixAt(L,g),L++)});for(let P of[p,x,m])P.count=L,P.instanceMatrix.needsUpdate=!0}}var Nc=1.4800000000000002,jp=.52,$_=.16,Br=[1.38,1.38,-1.32,-1.32],Hr=[-.79,.79,-.79,.79],Z_=[24e3,24e3,21500,21500],K_=[2150,2150,2e3,2e3],J_=[16e3,9500],Xu=1470*9.81*Nc/2.7/2,Yu=1470*9.81*1.22/2.7/2,Ic=.32,ei=[4.212,2.637,1.8,1.386,1,.772],j_=3.385,$u=3.195,Qp=.17,Lc=[[0,90],[800,122],[1500,158],[2500,180],[3500,191],[4500,195],[5500,184],[6200,168],[6450,0],[9e3,0]],Q_=.6,ps=(s,t,e)=>s<t?t:s>e?e:s,Zu=(s,t,e)=>s+(t-s)*e,tm=(s,t,e)=>(e=ps((e-s)/(t-s),0,1),e*e*(3-2*e)),ty=s=>{for(let t=1;t<Lc.length;t++)if(s<=Lc[t][0]){let[e,n]=Lc[t-1],[i,r]=Lc[t];return n+(r-n)*(s-e)/(i-e)}return 0},Dc=(s,t,e,n)=>{let i=n*t*(1.04-22e-6*t);return i>1?-i*Math.sin(1.35*Math.atan(e*t/(1.35*i)*s)):0},Vs=class{constructor(t){this.roads=t,this.reset(0,0,0,0),this.engine=!1,this.gear="P",this.cond=100,this.odo=0}get v(){return this.u}set v(t){if(this.u){let e=t/this.u;Math.abs(e)<3&&(this.w*=Math.min(1,Math.abs(e)),this.r*=Math.min(1,Math.abs(e)))}this.u=t}reset(t,e,n,i){Object.assign(this,{x:t,y:e,z:n,th:i,u:0,w:0,r:0,vy:0,pitch:0,pr:0,roll:0,rr:0,steer:0,wa:0,rpm:this.rpm>0&&this.engine?700:0,we:this.engine?74:0,g:0,ax:0,lat:0,hit:0,slip:0,thr:0,brk:0,te:0,pb:0,lock:0,sh:1,r0:ei[0],hold:0,af:0,ar:0,spin:0,surf:null,tcs:!1,abs:!1,pf:null}),this.gh=[e,e,e,e],this.gf=[e,e,e,e],this.wy=[0,0,0,0],this.fz=[Xu,Xu,Yu,Yu],this.fresh=!0}start(){return this.engine?(this.engine=!1,"\uC2DC\uB3D9\uC744 \uAED0\uC5B4\uC694"):this.cond<=0?"\uCC28\uAC00 \uACE0\uC7A5 \uB0AC\uC5B4\uC694. \uBA54\uB274\uC5D0\uC11C \uC218\uB9AC\uD558\uC138\uC694":(this.engine=!0,this.eng=0,this.gear==="D"&&(this.g=this.pick(),this.r0=ei[this.g],this.sh=1),this.we=135,this.rpm=1290,"")}setGear(t,e){return t===this.gear?"":this.gear==="P"&&e<.2?"\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uC740 \uCC44\uB85C \uAE30\uC5B4\uB97C \uBC14\uAFB8\uC138\uC694":t==="P"&&Math.abs(this.u)>1||t==="R"&&this.u>2||t==="D"&&this.u<-2?"\uCC28\uB97C \uBA48\uCD98 \uB4A4\uC5D0 \uBC14\uAFB8\uC138\uC694":(this.gear=t,this.g=t==="D"?this.pick():0,this.sh=1,this.r0=ei[this.g],this.hold=.75,this.since=9,this.lock=0,this.eng=0,"")}pick(){let t=Math.max(0,this.u)/Ic*$u*9.549,e=0;for(;e<5&&t*ei[e]>2100;)e++;return e}shift(t){this.r0=this.ratio(),this.down=t<this.g,this.g=t,this.sh=0,this.hold=.75,this.since=0}ratio(){return this.gear==="R"?j_:Zu(this.r0,ei[this.g],tm(0,1,this.sh))}drive(t,e){let n=this.engine,i=this.gear==="D"||this.gear==="R",r=this.we;this.te+=((n?e.thr:0)-this.te)*Math.min(1,t/.1);let o=r*9.549,a=1-Math.pow(1-this.te,1.5),l=-(14+r*.055)*(1-a);if(n?(l+=a*ty(o)*(this.cond>30?1:.55),o<760&&(l+=Math.min(90,(760-o)*.9))):l-=25,e.eb&&n&&i&&this.te<.05&&o>1200&&(l-=32),!i)return l-=r*.01,this.we=Math.max(0,r+l/Qp*t),o>4200&&a>.1&&(this.we=Math.min(this.we,440)),this.rpm=this.we*9.549,0;this.eng=Math.min(1,(this.eng||0)+t/.45);let c=this.gear==="R"?-1:1,u=this.ratio(),h=Math.max(0,this.u*c)/Ic*u*$u;this.sh<1&&(this.sh=Math.min(1,this.sh+t/.34),l*=1-.45*Math.sin(Math.PI*this.sh)*(ei[this.g]<this.r0?1:.5));let d=r>5?h/r:1,f,p=1;d<=1?(f=.00305*r*r*(d<.86?1-.22*d:.811*(1-d)/.14),p=1.95-.95*Math.min(1,d/.86)):f=-.0022*r*r*Math.min(1,(d-1)*3.5),n||(f*=.3);let x=e.eb&&this.gear==="D"&&this.u>4&&this.sh>=1||this.gear==="D"&&this.g>=2&&this.u>11&&this.te<.85&&this.sh>=1?1:0;this.lock+=ps(x-this.lock,-t/.12,t/.5);let m=ps((r-h)*7,-260,260)*this.lock;if(this.we=ps(r+(l-f*this.eng-m)/Qp*t,n?45:0,690),this.rpm=this.we*9.549,this.gear==="D"&&e.eb){this.hold-=t;let g=h*9.549;this.sh>=1&&this.hold<=0&&(this.g>0&&g*ei[this.g-1]/ei[this.g]<3700?this.shift(this.g-1):g>5600&&this.g<5&&this.shift(this.g+1))}else if(this.gear==="D"){this.hold-=t,this.since=(this.since??9)+t;let g=h*9.549,_=this.te<.06;this.floor=this.te>.88?(this.floor||0)+t:0,this.lift=_?(this.lift||0)+t:0,this.press=_?0:(this.press||0)+t;let M=this.floor>1;(!_||this.lift>4)&&(this.qf=(this.qf||0)+(this.te-(this.qf||0))*Math.min(1,t/(this.te>(this.qf||0)?.45:1.8)));let b=M?this.te:this.qf;if(this.sh>=1&&this.hold<=0){let E=1600+b*1150+b*b*b*3100,w=1e3+b*450+b*b*450,v=ei[this.g-1]/ei[this.g];this.g<5&&!(e.brk>.1)&&(_?this.lift>.8&&g>4e3:g>E&&(this.press>2.5&&(!this.down||this.since>2.2)||this.since>6||g>Math.max(E+900,4200)))?this.shift(this.g+1):this.g>0&&(M&&g<3e3&&g*v<4700?this.shift(this.g>1&&g*ei[this.g-2]/ei[this.g]<3900?this.g-2:this.g-1):g<w&&g*v<E*.85&&(g<1e3||this.since>1.5)&&this.shift(this.g-1))}}else if(this.u<-9)return 0;return c*(p*f*this.eng+m)*u*$u*.93/Ic}step(t,e,n){this.steer=e.steer;let i=this.wa=e.steer*Q_,r=Math.sin(i),o=Math.cos(i),a=this.roads;this.thr=this.engine?e.thr:0,this.brk=e.brk,this.hit=0;let l=Math.sin(this.th),c=Math.cos(this.th),u=this.u,h=this.w,d=!this.surf?.road&&!this.surf?.pave,f=d?.72:1.02,p=Math.max(1,Math.ceil(t/.0034)),x=t/p,m=0,g=0;for(let E=0;E<p;E++){let w=0,v=0,S=0,C=this.wy,y=this.fz,R=this.cr||(this.cr=[0,0,0,0]);for(let qt=0;qt<4;qt++){let ot=this.gf[qt];this.gf[qt]+=(this.gh[qt]-ot)*Math.min(1,x*38);let rt=this.y+this.pitch*Br[qt]-this.roll*Hr[qt],A=this.vy+this.pr*Br[qt]-this.rr*Hr[qt];C[qt]=this.gf[qt]-rt,R[qt]=(this.gf[qt]-ot)/x-A}for(let qt=0;qt<4;qt++){let ot=qt^1,rt=qt<2?Xu:Yu;y[qt]=Math.max(0,rt+Z_[qt]*C[qt]+K_[qt]*R[qt]+J_[qt>>1]*(C[qt]-C[ot])+(Math.abs(C[qt])>.085?9e4*(C[qt]-Math.sign(C[qt])*.085):0));let A=y[qt]-rt;w+=A,v+=A*Br[qt],S-=A*Hr[qt]}m=(this.gf[0]+this.gf[1]-(this.gf[2]+this.gf[3]))/2/2.7,g=(this.gf[1]+this.gf[3]-(this.gf[0]+this.gf[2]))/2/1.58;let L=y[0]+y[1],P=y[2]+y[3],D=this.u,N=this.w,z=this.r,F=Math.abs(D),X=N+1.22*z,U=N-Nc*z,O=Math.atan2(X*o-D*r,Math.max(.6,Math.abs(D*o+X*r))),K=Math.atan2(U,Math.max(.6,F)),$=Math.min(1,x*(F+1.5)/.45);this.af+=(O-this.af)*$,this.ar+=(K-this.ar)*$;let Z=e.hand&&F>.5,k=Dc(this.af,y[0],11.2,f)+Dc(this.af,y[1],11.2,f),q=(Dc(this.ar,y[2],15,f)+Dc(this.ar,y[3],15,f))*(Z?.42:1),j=this.drive(x,e),at=(qt,ot)=>f*ot*Math.sqrt(Math.max(.05,1-(qt/Math.max(1,f*1.06*ot))**2)),Q=at(k,L),ht=at(q,P);this.tcs=Math.abs(j)>Q*.98&&F>.3,j=ps(j,-Q,Q),this.pb+=(e.brk-this.pb)*Math.min(1,x/.07);let Ct=Math.pow(this.pb,1.25)*1470*10.2,gt=Math.min(Ct*.66,Q*.97),_t=Math.min(Ct*.34,ht*.95);this.abs=Ct*.66>Q*.97&&F>2,e.hand&&(_t=Math.max(_t,P*.62*f)),this.gear==="P"&&(gt=Math.max(gt,L*.7));let vt=.39*D*F+Math.sign(D)*1470*9.81*(d?.06:.012)*Math.min(1,F*3),nt=j*o-k*r+0-vt-1470*9.81*m,mt=k*o+j*r+q-1470*9.81*g,xt=D+(nt/1470+z*N)*x,At=(gt+_t)/1470*x;xt=Math.abs(xt)<=At?0:xt-Math.sign(xt)*At;let bt=-Math.sign(D)*gt,Wt=N+(mt/1470-z*D)*x,Ft=z+(1.22*(k*o+(j+bt)*r)-Nc*q)/2450*x,Lt=1-tm(1.6,4.5,F);if(Lt>0){let qt=xt*Math.tan(i)/2.7;Ft=Zu(Ft,qt,Lt),Wt=Zu(Wt,qt*Nc,Lt)}xt===0&&(Ft=Wt=0);let Ht=(xt-D)/x-z*N,$t=(Wt-N)/x+z*D;this.u=xt,this.w=Wt,this.r=Ft;let V=1470*jp*.78;this.vy+=w/1470*x,this.pr+=(v+V*Ht)/2300*x,this.rr+=(S-1470*jp*$t)/560*x,this.y+=this.vy*x,this.pitch+=this.pr*x,this.roll+=this.rr*x;let Te=this.r*x/2,re=Math.sin(this.th+Te),ge=Math.cos(this.th+Te),Tt=this.w-this.r*$_;this.x+=(re*this.u+ge*Tt)*x,this.z+=(-ge*this.u+re*Tt)*x,this.th+=this.r*x,this.spin+=this.u*x/Ic}this.odo+=Math.abs(this.u)*t,this.ax+=((this.u-u)/t-this.ax)*Math.min(1,t*9),this.lat+=(this.r*this.u-this.lat)*Math.min(1,t*9),this.slip=Math.max(0,(Math.max(Math.abs(this.af),Math.abs(this.ar))-.09)*5)*(Math.abs(this.u)>3?1:0)+(this.tcs||this.abs?.25:0)+(e.hand&&Math.abs(this.u)>3?.4:0);{let E=this.surf?.road?.e;if(E&&(E.hi>.06||this.pf)){let w=a.nearest(this.x,this.z,this.y,1.2,Math.sin(this.th),-Math.cos(this.th)),v=!1;this.pf&&w&&w.e!==this.pf&&a.each(this.x,this.z,(S,C,y,R,L,P,D)=>{S===this.pf&&D<.05&&Math.abs(y)<S.w/2-.3&&(v=!0)}),v||(this.pf=w&&w.e.hi>.06?w.e:null)}}l=Math.sin(this.th),c=Math.cos(this.th);let _=null,M=0,b=null;for(let E=0;E<4;E++){let w=this.x+l*Br[E]*1.18+c*Hr[E],v=this.z-c*Br[E]*1.18+l*Hr[E],S=a.surface(w,v,this.gh[E],l,-c,this.pf);if(S.ok){let C=Math.abs(this.u),y=this.go||(this.go=[0,0,0,0]),R=this.hb||(this.hb=[0,0,0,0]);if(this.fresh)y[E]=0;else if(S.road?.e?.hi>.06&&!S.raised){let L=R[E]-S.h;Math.abs(L)>.012+C*t*.2&&Math.abs(L)<.4&&(y[E]+=L)}y[E]*=Math.exp(-C*t/4),R[E]=S.h,this.gh[E]=S.h+y[E]+(C>1&&!S.raised?.0012*Math.sin(w*1.7+v*.9)+8e-4*Math.sin(w*3.1-v*3.7):0),(!b||S.road&&!b.road)&&(b=S)}else(!_||S.rail&&!_.rail)&&(_=S,M=E)}if(b&&(this.surf=b),this.fresh){this.fresh=!1;for(let E=0;E<4;E++)this.gf[E]=this.gh[E];this.pitch=(this.gh[0]-this.gh[2])/2.7,this.y=(this.gh[0]+this.gh[2])/2-this.pitch*.03}_&&this.bump(_,M,l,c),n&&this.hit>2.5&&(this.cond=Math.max(0,this.cond-(this.hit-2)*1.6),this.cond<=0&&(this.engine=!1))}knock(t,e,n,i){let r=Math.sin(this.th),o=Math.cos(this.th),a=t*r-e*o,l=t*o+e*r,c=this.u*a+this.w*l-n;if(c>=0)return 0;let u=-c*.62;return this.u+=u*a,this.w+=u*l,this.r=ps(this.r+i*l*u*1470/2450*.6,-2.5,2.5),-c}bump(t,e,n,i){let r=Br[e]*1.18,o=Hr[e],a=this.x+n*r+i*o,l=this.z-i*r+n*o,c=0,u=0,h=.06,d=t.rail;if(d&&d.over<3){let m=-Math.sign(d.lat);c=-d.dz*m,u=d.dx*m,h=ps(d.over+.02,.02,.35)}else{for(let _=0;_<12;_++){let M=_*Math.PI/6;this.roads.surface(a+Math.cos(M)*2.6,l+Math.sin(M)*2.6,this.gh[e],n,-i).ok&&(c+=Math.cos(M),u+=Math.sin(M))}Math.hypot(c,u)<.3&&(c=this.x-a,u=this.z-l);let g=Math.hypot(c,u)||1;c/=g,u/=g}this.x+=c*h,this.z+=u*h;let f=c*n-u*i,p=c*i+u*n,x=(this.u-this.r*o)*f+(this.w+this.r*r)*p;if(x<0){this.hit=-x;let m=r*p-o*f,g=-x*1.12/(1/1470+m*m/2450),_=1-Math.min(.5,-x*.035+.004);this.u+=g*f/1470,this.w+=g*p/1470,this.r=ps(this.r+m*g/2450,-2.5,2.5),this.u*=_,this.w*=_}}};var Ws=450;function qs(s,t=!0){let e=new Jt,n=new Jt,i=(h,d,f,p)=>{let x=h.length,m=[];for(let C of[-1,1])for(let[y,R]of h)m.push(new B(C*d(R,y),R,y));let g=[],_=(C,y,R)=>g.push(m[C],m[y],m[R]);for(let C=0;C<x;C++){let y=(C+1)%x;_(C,y,x+C),_(y,x+y,x+C)}for(let[C,y,R]of Pn.triangulateShape(h.map(([L,P])=>new Pt(L,P)),[]))_(C,y,R),_(x+C,x+R,x+y);let M=new he().setFromPoints(g);M.computeVertexNormals();let b=new B(0,.8,0),E=M.attributes.normal,w=M.attributes.position,v=new B,S=new B;for(let C=0;C<w.count;C+=3)if(v.fromBufferAttribute(w,C),S.fromBufferAttribute(E,C),v.sub(b),Math.abs(S.x)>.6?S.x*v.x<0:Math.abs(S.y)>.5?S.y*v.y<0&&v.y>.2:S.z*v.z<0)for(let y=0;y<3;y++)E.setXYZ(C+y,-S.x,-S.y,-S.z);p.add(M,new kt,f)},r=h=>(d,f)=>h-Math.max(0,Math.abs(f)-1.75)**2*.42-Math.max(0,.5-d)*.16-Math.max(0,d-.72)*.1,o=(h=0)=>d=>.875-Math.max(0,d-.93)*.46+h,a=h=>{let d=[];for(let f=0;f<=6;f++){let p=Math.PI*f/6;d.push([h-Math.cos(p)*.4,.33+Math.sin(p)*.39])}return d};i([[-2.24,.3],...a(-1.38),...a(1.32),[2.22,.32],[2.3,.5],[2.29,.8],[2.2,.95],[1.6,1],[-.98,.97],[-1.6,.9],[-2.1,.77],[-2.27,.62],[-2.3,.45]],r(.91),s,e),i([[1.78,.97],[1.2,1.27],[.8,1.42],[.2,1.475],[-.25,1.45],[-.6,1.27],[-1.12,.95]],o(),s,e);let l="#18222d",c="#15181c",u="#24282e";i([[1.3,1],[.98,1.25],[.72,1.36],[.36,1.4],[.34,1]],o(.012),l,n),i([[.27,1],[.28,1.405],[-.2,1.39],[-.52,1.24],[-.86,1]],o(.012),l,n),i([[1.7,1.03],[1.2,1.29],[.86,1.415],[.84,1.38],[1.62,1]],h=>.8-Math.max(0,h-.93)*.5,l,n),i([[-1.05,1.005],[-.62,1.28],[-.32,1.435],[-.3,1.39],[-1,.98]],h=>.8-Math.max(0,h-.93)*.5,l,n),n.box(0,.36,0,1.5,.2,4.1,c).box(0,.4,-2.29,1.3,.17,.06,c).box(0,.62,-2.29,.84,.13,.05,u).box(0,.42,2.29,1.3,.16,.06,c).box(0,.67,2.31,.52,.12,.02,"#f1f3f2").box(0,.45,-2.325,.5,.11,.02,"#f1f3f2");for(let h of[-1,1])n.box(h*.905,.82,.62,.02,.03,.17,u).box(h*.905,.82,-.32,.02,.03,.17,u).box(h*.9,.62,.32,.012,.6,.014,"#50555c").box(h*.9,.36,-.03,.04,.1,1.95,c),e.box(h*.99,1,-.8,.2,.14,.13,s).box(h*.9,.96,-.8,.08,.04,.08,s);if(t)for(let h of[-.79,.79])for(let d of[-1.38,1.32])Vr(n,h,.32,d);return{body:e.geo(),glass:n.geo()}}function Vr(s,t,e,n,i=16){let r=(o=0)=>new kt().makeTranslation(t+o,e,n);s.add(new Sn(.32,.32,.21,i).rotateZ(Math.PI/2),r(),"#17181b"),s.add(new Sn(.21,.21,.216,i).rotateZ(Math.PI/2),r(),"#7d848b");for(let o=0;o<5;o++)s.add(new ti(.222,.19,.055),r().multiply(new kt().makeRotationX(o*Math.PI*.4)).multiply(new kt().makeTranslation(0,.1,0)),"#c9ced3");return s}var Yn=(s={})=>Le(jo,"varying vec3 vC,vN,vW; void main(){ vec3 n=normalize(vN),v=normalize(cameraPosition-vW); if(dot(n,v)<0.) n=-n; vec3 c=lit(vC,n)+vC*beam(vW)*uNight*.8; vec3 r=reflect(-v,n); float f=pow(1.-max(dot(n,v),0.),3.); vec3 sk=r.y>0.?mix(uHor,uTop,min(r.y*1.6,1.)):mix(uHor*.5,vec3(.16)*uAmb,min(-r.y*5.,1.)); c=mix(c,sk,.07+.42*f); c+=uSun*uDif*pow(max(dot(r,uSunD),0.),60.)*.8; gl_FragColor=vec4(fogit(c,vW),1.); }",s);function Fc(){let s=new Jt,t=(e,n,i)=>{let r=[],o=e.length,a=(c,u)=>new B(c*(typeof n=="function"?n(e[u][1]):n),e[u][1],e[u][0]);for(let c=0;c<o;c++){let u=(c+1)%o;r.push(a(-1,c),a(-1,u),a(1,c),a(-1,u),a(1,u),a(1,c))}for(let c=1;c<o-1;c++)r.push(a(-1,0),a(-1,c+1),a(-1,c),a(1,0),a(1,c),a(1,c+1));let l=new he().setFromPoints(r);l.computeVertexNormals(),s.add(l,new kt,i)};t([[-2.26,.3],[2.26,.3],[2.27,.92],[1.6,1],[-1,.97],[-2.2,.74]],.9,"#ffffff"),t([[-1.08,.96],[1.72,.98],[1.16,1.3],[.8,1.42],[-.3,1.42],[-.62,1.26]],e=>.87-Math.max(0,e-.93)*.46,"#18222d"),t([[-.4,1.4],[.86,1.4],[.72,1.475],[-.2,1.475]],.68,"#ffffff");for(let e of[-1.38,1.32])s.box(0,.32,e,1.78,.62,.62,"#17181b");return s.box(0,.82,2.24,1.6,.1,.1,"#a01c14").box(0,.68,-2.23,1.5,.1,.1,"#e9e6d8"),s.geo()}function Ku(){let s=new Jt,t=new Jt;for(let e of[-1,1])s.box(e*.62,.69,-2.21,.34,.1,.12,"#fff6dc"),t.box(e*.6,.82,2.25,.44,.1,.1,"#ff2a1c");return{head:s.geo(),tail:t.geo()}}var Uc=class{constructor(t,e){let n=this.group=new Ce,{body:i,glass:r}=qs("#ffffff",!1),o=Ku();this.paint=Yn({side:ue}),this.body=new je(i,this.paint,1),this.body.setMatrixAt(0,new kt),this.setColor(e),this.head=new zt(o.head,un()),this.tail=new je(o.tail,un(),1),this.tail.setMatrixAt(0,new kt),this.tail.setColorAt(0,new Qt("#555"));let a=u=>{let h=new Jt;h.box(u*.86,.7,-2.14,.12,.13,.16,"#ffa21f").box(u*.88,.8,2.2,.08,.13,.1,"#ffa21f").box(u*1.05,1,-.82,.06,.05,.06,"#ffa21f");let d=new zt(h.geo(),un());return d.visible=!1,d};this.bl=[a(-1),a(1)];let l=sn();this.wheels=[[-.79,-1.38],[.79,-1.38],[-.79,1.32],[.79,1.32]].map(([u,h])=>{let d=new Ce,f=new zt(Vr(new Jt,0,0,0).geo(),l);return d.position.set(u,.32,h),d.add(f),n.add(d),[d,f]}),n.add(this.body,new zt(r,Yn({side:ue})),this.head,this.tail,...this.bl),n.traverse(u=>{u.frustumCulled=!1});let c=this.shadow=new zt(new Ie(2.6,5.2).rotateX(-Math.PI/2).translate(0,.04,0),Xs);n.add(c),n.rotation.order="YXZ",t.add(n)}setColor(t){this.body.setColorAt(0,new Qt(t)),this.body.instanceColor.needsUpdate=!0}update(t,e){let n=this.group;n.position.set(t.x,t.y,t.z),n.rotation.set(t.pitch,-t.th,-t.roll),this.wheels.forEach(([i,r],o)=>{o<2&&(i.rotation.y=-(t.wa||0)),i.position.y=.32+Math.max(-.08,Math.min(.08,t.wy[o])),r.rotation.x=-(t.spin||0)%(Math.PI*2)}),this.head.visible=e.lights,this.bl[0].visible=e.blinkL,this.bl[1].visible=e.blinkR,this.tail.setColorAt(0,ey.set(t.brk>.05?"#ffffff":e.lights?"#b0b0b0":"#5a5a5a")),this.tail.instanceColor.needsUpdate=!0}},ey=new Qt,Xs=new ln({vertexShader:`varying vec2 v; void main(){ v=uv*2.-1.; vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
p=instanceMatrix*p;
#endif
gl_Position=projectionMatrix*modelViewMatrix*p; }`,fragmentShader:"varying vec2 v; void main(){ float d=max(abs(v.x),abs(v.y)); gl_FragColor=vec4(0.,0.,0.,.5*(1.-smoothstep(.62,1.,d))); }",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-10}),Gr=class{constructor(t,e){this.scene=new ci;let n=this.g=new Ce;this.scene.add(n),this.cam=new Ge(62,1,.05,12);let i=new ln({uniforms:fe,vertexShader:"attribute vec3 color; varying vec3 c; uniform float uAmb,uDif,uNight; uniform vec3 uTint,uSun; void main(){ vec3 n=normalize(mat3(modelMatrix)*normal); c=color*(uTint*uAmb*(.75+.25*n.y)+uSun*uDif*max(n.y*.8+n.z*.35,0.))*1.25+color*uNight*vec3(.25,.16,.1)*max(-n.z*-1.,0.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 c; void main(){ gl_FragColor=vec4(c,1.); }",side:ue}),r=new Jt,o="#3b4154",a="#2a2e3d",l="#4a5063";this.paintB=null,r.box(0,.68,-.98,1.7,.46,.5,o).box(0,.9,-1.03,1.72,.05,.58,a,0,.05).box(.36,.845,-.725,.92,.014,.012,"#ff7a1a").box(-.74,.845,-.725,.18,.014,.012,"#ff7a1a"),r.box(-.37,1.022,-.7,.54,.018,.16,a,0,-.05).box(-.63,.925,-.69,.018,.2,.14,a).box(-.11,.925,-.69,.018,.2,.14,a),r.box(.12,.9,-.725,.33,.19,.03,"#0a0d18").box(.12,.755,-.728,.3,.05,.02,"#15181f").box(.04,.755,-.715,.02,.025,.02,"#ff7a1a").box(.12,.755,-.715,.06,.02,.02,"#7d8598").box(.2,.755,-.715,.02,.025,.02,"#7d8598").box(.55,.875,-.728,.26,.045,.02,"#15181f").box(.55,.865,-.72,.25,.006,.02,"#59617a").box(.55,.88,-.72,.25,.006,.02,"#59617a").box(-.75,.875,-.728,.12,.045,.02,"#15181f").box(.55,.7,-.728,.5,.16,.012,"#343a4c").box(.55,.765,-.72,.09,.015,.015,"#7d8598").box(.06,.56,-.5,.24,.3,.7,l).box(.06,.74,-.42,.03,.1,.03,a).box(.06,.8,-.42,.05,.05,.06,"#8a909c");for(let x of[-1,1])r.bar(new B(x*.82,.92,-1.2),new B(x*.64,1.47,-.38),.055,a),r.box(x*.87,.74,-.1,.08,.42,1.6,o).box(x*.85,.96,-.05,.1,.035,1.6,l),r.box(x*.68,1.45,.3,.06,.06,1.4,a),r.box(x*.9,.955,-.86,.16,.04,.08,a);r.box(0,1.49,-.3,1.36,.04,.2,a).box(0,1.52,.4,1.4,.03,1.4,"#4a4e59"),n.add(new zt(r.geo(),i));let c=new Jt;c.box(0,.86,-1.75,1.66,.06,1.05,"#ffffff",0,-.075),this.hoodCol=new Qt,this.hood=new zt(c.geo(),i),n.add(this.hood);let u=new Jt,h=new Os(.185,.017,7,28);u.add(h,new kt,"#15171d").box(0,0,0,.13,.09,.035,a).box(.105,0,0,.12,.03,.02,"#5a606c").box(-.105,0,0,.12,.03,.02,"#5a606c").box(0,-.1,0,.03,.13,.02,"#5a606c").box(0,.185,0,.016,.036,.036,"#ff7a1a"),this.wheel=new Ce;let d=new Ce;d.position.set(-.37,.738,-.46),d.rotation.x=-.38,d.add(this.wheel),u.box(0,.01,.022,.075,.05,.02,"#3a4050").box(.075,.012,.014,.035,.03,.02,"#8a92a5").box(-.075,.012,.014,.035,.03,.02,"#8a92a5"),this.wheel.add(new zt(u.geo(),i)),n.add(d),this.gt=new Qe(t),this.gt.minFilter=Ze,this.gt.generateMipmaps=!1;let f=new zt(new Ie(.49,.18375),new Ke({map:this.gt}));if(f.position.set(-.37,.925,-.655),f.rotation.x=-.25,n.add(f),e){this.mt=new Qe(e),this.mt.minFilter=Ze,this.mt.generateMipmaps=!1,this.mt.repeat.set(1,.56),this.mt.offset.set(0,.16);let x=new zt(new Ie(.305,.168),new Ke({map:this.mt}));x.position.set(.12,.9,-.708),n.add(x)}this.mirrors=[{n:"\uC67C\uCABD",p:[-.98,1,-.86],s:[.25,.165],ry:.42,yaw:-.2,pitch:-.05,cp:[-1,1.02,-.8],fov:26,a:1.5},{n:"\uC624\uB978\uCABD",p:[.83,1.01,-1.42],s:[.31,.19],ry:-.58,yaw:.2,pitch:-.05,cp:[1,1.02,-.8],fov:27,a:1.5},{n:"\uB8F8",p:[0,1.38,-.6],s:[.3,.085],ry:-.42,yaw:0,pitch:-.03,cp:[0,1.3,.9],fov:15,a:3.4}];let p=new Ge;for(let x of this.mirrors){x.cam=new Ge(x.fov,x.a,.4,450),x.cam.rotation.order="YXZ",x.dy=0,x.dp=0,x.rt=null,x.mesh=new zt(new Ie(...x.s),new Ke({color:16777215})),x.mesh.position.set(...x.p),x.mesh.rotation.order="YXZ",x.mesh.rotation.y=x.ry;let m=x.mesh.geometry.attributes.uv;for(let M=0;M<4;M++)m.setX(M,1-m.getX(M));n.add(x.mesh);let g=new Jt().box(0,0,-.035,x.s[0]+.028,x.s[1]+.026,.05,a).geo(),_=new zt(g,i);_.position.copy(x.mesh.position),_.rotation.copy(x.mesh.rotation),n.add(_),x.frame=new zt(new Ie(x.s[0]+.03,x.s[1]+.03),new Ke({color:"#ff7a1a"})),x.frame.position.z=-.003,x.frame.visible=!1,x.mesh.add(x.frame)}this.setRes(256),this.turn=0}setRes(t){for(let e of this.mirrors)e.rt?.dispose(),e.rt=t?new an(e.a>2?t*1.25|0:t,e.a>2?t*1.25/e.a|0:t/e.a|0,{depthBuffer:!0}):null,e.mesh.material.map=e.rt?.texture||null,e.mesh.material.color.set(t?"#ffffff":"#30384a"),e.mesh.material.needsUpdate=!0}setColor(t){let e=this.hood.geometry.attributes.color,n=new Qt(t);for(let i=0;i<e.count;i++)e.setXYZ(i,n.r,n.g,n.b);e.needsUpdate=!0}renderMirrors(t,e,n,i,r,o){let a=Math.cos(n.th),l=Math.sin(n.th);for(let c=0;c<i;c++){let u=this.mirrors[this.turn=(this.turn+1)%3];if(!u.rt)return;let[h,d,f]=u.cp;u.cam.position.set(n.x+a*h-l*f,n.y+d-n.pitch*f,n.z+l*h+a*f),u.cam.rotation.set(u.pitch+u.dp-n.pitch,-n.th+Math.PI+(u.yaw>0?-1:u.yaw<0?1:0)*-.1+u.dy,0),u.cam.updateMatrixWorld(),r.group.visible=u!==this.mirrors[2],t.setRenderTarget(u.rt),t.clear(),t.render(e,u.cam)}t.setRenderTarget(null)}};var ny=["#eef0f1","#e9ebec","#1b1d20","#7f858b","#b9bec3","#2b3c58","#e4e6e8","#3a3d42","#7d2a28","#53605a"],Oc=90,em=95,iy={side:ue},Ys=(s,t,e)=>s<t?t:s>e?e:s,sy=[{n:"\uC2B9\uC6A9",wb:2.7,f:.9,len:4.6,rc:1.32,sc:[1,1,1],ax:[-1.38,1.32],tw:.79,wr:.32,a:1.7},{n:"SUV",wb:2.75,f:.92,len:4.7,rc:1.35,sc:[1.03,1.17,1.02],ax:[-1.38,1.32],tw:.79,wr:.37,a:1.6},{n:"\uACBD\uCC28",wb:2.4,f:.65,len:3.9,rc:1.15,sc:[.92,1.03,.86],ax:[-1.38,1.32],tw:.79,wr:.29,a:1.5},{n:"\uD2B8\uB7ED",wb:2.75,f:.85,len:5.2,rc:1.15,sc:[1,1,1],ax:[-1.6,1.15],tw:.74,wr:.33,a:1.2},{n:"\uBC84\uC2A4",wb:5.6,f:2.6,len:11,rc:2.6,sc:[1,1,1],ax:[-3,2.6],tw:1.02,wr:.48,a:.95},{n:"\uD654\uBB3C",wb:2.75,f:.85,len:5.1,rc:1.15,sc:[1,1,1],ax:[-1.6,1.15],tw:.74,wr:.33,a:1.25}];function ry(){let s=new Jt;return s.box(0,1.15,-1.72,1.66,1.15,1.35,"#dfe3e6").box(0,1.75,-1.55,1.6,.3,1,"#dfe3e6").box(0,1.48,-2.36,1.45,.55,.12,"#17202a").box(0,1.5,-1.75,1.7,.45,.75,"#17202a").box(0,.55,-2.38,1.66,.3,.12,"#4a4f55").box(0,1.72,.75,1.74,1.86,3.4,"#f1f2f2").box(0,.7,.75,.9,.16,3.5,"#2b2e32").box(0,.52,2.42,1.6,.16,.08,"#3a3e43").box(0,1.7,2.46,.03,1.75,.02,"#b8bcbf").box(0,.72,2.46,.5,.12,.02,"#f0e9c0"),s.geo()}function oy(){let s=new Jt,t="#2f6db5";s.box(0,.95,-1.72,1.66,.75,1.35,t).box(0,1.6,-1.58,1.58,.62,1.08,t).box(0,1.94,-1.55,1.5,.1,.95,t).box(0,1.6,-2.14,1.42,.5,.06,"#17202a").box(0,1.6,-1.68,1.62,.42,.62,"#17202a").box(0,.55,-2.4,1.66,.28,.12,"#3a3f45").box(0,.95,-2.41,1.3,.16,.03,"#22262b").box(0,.78,.82,1.74,.1,3.3,"#8b8f92").box(0,.62,.8,.9,.16,3.4,"#2b2e32").box(0,1.02,2.46,1.74,.4,.05,t).box(0,1.35,-.82,1.74,1.1,.06,t).box(0,.52,2.4,1.6,.12,.08,"#3a3e43").box(0,.7,2.49,.5,.12,.02,"#f0e9c0");for(let e of[-1,1])s.box(e*.86,1.02,.82,.05,.4,3.3,t);return s.box(-.3,1.15,.3,.9,.6,1.2,"#b98f5e").box(.35,1.05,1.4,.8,.42,.9,"#8f9a78").box(-.45,1,1.7,.5,.35,.6,"#c9c4b6"),s.geo()}function ay(){let s=new Jt,t="#2c6fb7";s.box(0,1.72,0,2.46,2.5,10.9,t).box(0,3.05,.4,2.2,.3,8.4,"#e8ebee").box(0,.55,0,2.48,.35,10.92,"#2a2d33").box(0,1.95,-5.46,2.2,1.45,.06,"#141b24").box(0,2.82,-5.47,1.7,.22,.05,"#1c1510").box(0,2.82,-5.5,1.3,.13,.03,"#ffb24a").box(0,2.05,5.46,1.9,.9,.06,"#141b24").box(0,1,5.47,.55,.16,.03,"#f2c230");for(let e of[-1,1]){s.box(e*1.235,2.02,.1,.03,.95,9.9,"#141b24"),s.box(e*1.24,.95,0,.03,.14,10.8,"#e8ebee");for(let n=0;n<6;n++)s.box(e*1.245,2.02,-4+n*1.7,.03,.95,.09,t)}for(let e of[-4.35,.4])s.box(1.25,1.55,e,.03,1.95,1.15,"#1a222c");return s.geo()}var kc=class{constructor(t,e){this.r=t,this.near=[],this.nt=0,this.cars=[],this.n=0,this.tick=0;let{body:n,glass:i}=qs("#ffffff",!1),r=Ku(),o=(c,u,h=Oc)=>{let d=new je(c,u,h);return d.frustumCulled=!1,d.count=0,e.add(d),d},a=Yn(iy);this.body=o(n,a),this.glass=o(i,a),this.low=o(Fc(),Yn()),this.head=o(r.head,un()),this.tail=o(r.tail,un()),this.sh=o(new Ie(2.6,5.2).rotateX(-Math.PI/2).translate(0,.04,0),Xs),this.wh=o(Vr(new Jt,0,0,0,10).geo(),sn(),Oc*4),this.trk=o(ry(),Yn(),14),this.bus=o(ay(),Yn(),12),this.crg=o(oy(),Yn(),14),this.cap=o(new Jt().box(0,1.55,.25,.3,.16,.62,"#ffd76a").geo(),un(),20);let l=new Jt;l.box(0,0,0,.2,.15,.12,"#ffa21f"),this.bl=o(l.geo(),un(),Oc*2),this.o={},this.c=new Qt,this.e=new jn(0,0,0,"YXZ"),this.pt=Array.from({length:15},()=>({})),this.sg={},this.zero=new kt().makeScale(0,0,0),this.m=new kt,this.m2=new kt,this.m3=new kt,this.v=new B}setCount(t){for(this.n=Math.min(t,Oc);this.cars.length>this.n;)this.cars.pop();for(;this.cars.length<this.n;){let e=this.cars.length,n=e%12===7?4:e%11===4?3:e%9===2?5:e%4===1?1:e%7===5?2:0;this.cars.push({dead:!0,i:e,t:n,K:sy[n],k:0,tx:!n&&e%5===0,col:new Qt(!n&&e%5===0?["#d9dcdf","#f0871f","#f3f4f4"][e%3]:ny[e*7%10])})}for(let e of this.cars)e.b=!1;this.all=null,this.draw(0,0)}laneAt(t,e){let n=t.e;return this.r.laneOff(n,Math.min(t.lane,n.lanes-1),t.dir>0?e:n.len-e)}pose(t,e,n,i){if(t.cv){let o=t.cv,a=1;for(;a<o.length-1&&o[a][4]<e;)a++;let l=o[a-1],c=o[a],u=Ys((e-l[4])/(c[4]-l[4]||1),0,1),h=l[2]+(c[2]-l[2])*u,d=l[3]+(c[3]-l[3])*u,f=Math.hypot(h,d)||1;i.dx=h/f,i.dz=d/f,i.x=l[0]+(c[0]-l[0])*u-i.dz*n,i.z=l[1]+(c[1]-l[1])*u+i.dx*n;let p=e/t.len;return i.y=t.y0+(t.y1-t.y0)*p*p*(3-2*p),i}let r=t.e;return this.r.at(r,t.dir>0?e:r.len-e,i),i.dx*=t.dir,i.dz*=t.dir,i.x-=i.dz*n,i.z+=i.dx*n,i}curve(t,e){let n=this.pose(t,t.s1,this.laneAt(t,t.s1),{}),i=this.pose(e,e.s0,this.laneAt(e,e.s0),{}),r=[],o=0,a=n.dx*i.dz-n.dz*i.dx,l=i.x-n.x,c=i.z-n.z,u=(l*i.dz-c*i.dx)/(a||1),h=-(l*n.dz-c*n.dx)/(a||1),d=Math.abs(a)>.3&&u>1.5&&h>1.5,f=Math.atan2(Math.abs(a),n.dx*i.dx+n.dz*i.dz),p=d?Math.min(u,h,30*Math.tan(f/2)):0,x=d&&t.m===1&&t.a?.k||0;d&&!x&&(u-p>.02&&(r.push([n.x,n.z,n.dx,n.dz,0]),o=u-p,n.x+=n.dx*o,n.z+=n.dz*o),h-=p,i.x-=i.dx*h,i.z-=i.dz*h);let m=Math.hypot(i.x-n.x,i.z-n.z),g=d?p*.57:m*.39,_=r.length,M=x?u*x:g,b=x?h*x:g;x&&(h=0);for(let E=0;E<=12;E++){let w=E/12,v=1-w,S=v*v*v,C=3*v*v*w,y=3*v*w*w,R=w*w*w,L=S*n.x+C*(n.x+n.dx*M)+y*(i.x-i.dx*b)+R*i.x,P=S*n.z+C*(n.z+n.dz*M)+y*(i.z-i.dz*b)+R*i.z,D=v*v*n.dx*M+2*v*w*(i.x-i.dx*b-n.x-n.dx*M)+w*w*i.dx*b,N=v*v*n.dz*M+2*v*w*(i.z-i.dz*b-n.z-n.dz*M)+w*w*i.dz*b,z=Math.hypot(D,N)||1;E&&(o+=Math.hypot(L-r[E+_-1][0],P-r[E+_-1][1])),r.push([L,P,D/z,N/z,o])}return d&&h>.02&&(o+=h,r.push([i.x+i.dx*h,i.z+i.dz*h,i.dx,i.dz,o])),{cv:r,len:o,s0:0,s1:o,y0:n.y,y1:i.y,v:Math.min(t.e.spd,e.e.spd)/3.6,m:t.m,join:t.join,fork:t.fork}}choose(t,e,n){let i=t.e,r=i.sig.find(y=>y.dir===t.dir&&Object.keys(y.rt).length);if(t.s1=i.len,r){let y={1:1,2:e?6:3,4:e?.4:1},R=[1,2,4].filter(N=>r.rt[N]&&(!n||r.lanes[t.lane+r.bay]&N));if(!R.length)return!1;let L=0;for(let N of R)L+=y[N];L*=Math.random();let P=R[0];for(let N of R)if(L-=y[N],L<=0){P=N;break}let D=null;return r.lanes.forEach((N,z)=>{if(N&P){let F=z-r.bay,X=Math.abs(F-t.lane);(!D||X<D[1])&&(D=[F,X])}}),t.want=D?D[0]:t.lane,t.m=P,t.a=r,t.s1=Math.min(i.len,Math.max(t.s0+1,i.len-r.off)),t.nx=r.rt[P],!0}let o=t.dir>0?i.b:i.a,a=this.o;this.r.at(i,t.dir>0?i.len:0,a);let l=a.dx*t.dir,c=a.dz*t.dir,u=a.x,h=a.z,d=null,f=-1e9;for(let[y,R]of this.r.out[o]){if(y===i||(this.r.at(y,R>0?0:y.len,a),Math.hypot(a.x-u,a.z-h)>30))continue;let L=a.dx*R,P=a.dz*R,D=L*l+P*c;if(D<-.55||n&&(D<.75||y.link&&!i.link))continue;let N=(a.z-h)*l-(a.x-u)*c,z=D*1.4+(y.cls<3?2:y.cls*-.6)+(y.name===i.name?.7:0)+Math.random()*1.7-(e&&y.cls>2?6:0);z>f&&(f=z,d=[y,R,D,l*P-c*L,N])}if(!d&&n)return!1;if(!d){t.nx=null,t.want=t.lane;return}let[p,x,m,g,_]=d,M=m>.75?2:g>0?4:1,b=Math.min(i.len*.42,M===2?5:M===4?p.w/2+3:p.w/2+1.5),E=Math.min(p.len*.42,M===2?5:M===4?i.w/2+3:i.w/2+4);t.m=M,t.s1=Math.min(i.len,Math.max(t.s0+.5,i.len-b)),t.nx={e:p,dir:x,s0:E},t.want=M===1?0:M===4?i.lanes-1:Math.min(t.lane,i.lanes-1,i.dir&&p.dir?p.lanes-1:9);let w=M===2?_>.5:g>.05,v=M===2?_<-.5:g<-.05;p.link&&!i.link&&(w?t.want=i.lanes-1:v&&(t.want=0)),t.join=!!i.link&&!p.link&&v,t.fork=p.link&&!i.link&&w,t.jl=M===2&&!!i.link&&!p.link&&w;let S=9,C=-1;for(let[y]of this.r.out[o])y!==i&&y!==p&&(C=Math.max(C,9-y.cls)),S=Math.min(S,y.cls);t.yield=M!==2&&p.cls<=i.cls&&i.cls>0||i.cls>S,t.join&&!i.sig.length&&(t.yield=!0),i.hi>1&&(t.yield=!1)}extend(t){for(;t.q.length<5;){let e=t.q[t.q.length-1];if(!e.nx)return;let n=e.nx,i=Math.max(0,e.want),r={e:n.e,dir:n.dir,s0:n.s0,lane:e.jl?0:e.m===1?Math.min(Math.max(0,e.want+(e.a?.bay||0)),n.e.lanes-1):e.m===4||e.join?n.e.lanes-1:Math.min(i,n.e.lanes-1)};this.choose(r,t.t===4);let o={...e,lane:e.want};t.q.push(this.curve(o,r),r)}}ahead(t,e,n){let i=0,r=t.s+e,o=t.q;for(;i<o.length-1&&r>o[i].s1;)r-=o[i].s1,i++,r+=o[i].s0;let a=o[i];return this.pose(a,Math.min(r,a.s1),i?a.cv?0:this.laneAt(a,r):t.lat,n)}pick(t,e){let n=this.near;if(!n.length||Math.hypot(t-this.nx,e-this.nz)>60){n.length=0,this.nx=t,this.nz=e;let a=0,l=this.o;for(let c of this.r.around(t,e,430)){if(c.cls>2||c.link||c.len<=40)continue;let u=!1;for(let h of[.05,.5,.95])this.r.at(c,c.len*h,l),Math.hypot(l.x-t,l.z-e)<430&&(u=!0);u&&(a+=c.len*(c.lanes+(c.dir?0:c.lanes))*(c.cls===2?.8:1),n.push([c,a]))}this.nl=a}if(!n.length)return null;let i=Math.random()*this.nl,r=0,o=n.length-1;for(;r<o;){let a=r+o>>1;n[a][1]<i?r=a+1:o=a}return n[r][0]}spawn(t,e,n,i,r,o){let a=this.o;for(let l=0;l<12;l++){let c=this.pick(e,n);if(!c)break;let u=5+Math.random()*(c.len-10),h=c.dir||(Math.random()<.5?1:-1);this.r.at(c,u,a);let d=Math.hypot(a.x-e,a.z-n);if(d>400||d<(i?150:26)||i&&d<290&&((a.x-e)*r+(a.z-n)*o)/d>.4||t.t===4&&c.cls>1)continue;let f={e:c,dir:h,s0:0,lane:t.t===4?c.lanes-1:Math.random()*c.lanes|0},p=h>0?u:c.len-u;if(this.choose(f,t.t===4),!(p>f.s1-8)&&(Object.assign(t,{q:[f],s:p,v:c.spd/3.6*.75,a:0,stuck:0,go:0,wait:0,k:.86+Math.random()*.2,T:1.05+Math.random()*.6,sg:0,sgT:0,sw:2.2+Math.random()*1.2,spin:0,st:0,p:0,pp:0,ro:0,gp:0,gap:99,gv:0,vc:99,bk:0}),t.lat=this.laneAt(f,p),this.extend(t),this.pose(f,p,t.lat,a),!this.cars.some(x=>x!==t&&!x.dead&&Math.hypot(x.x-a.x,x.z-a.z)<9+(x.K.len+t.K.len)/2))){t.dead=!1,t.hx=a.dx,t.hz=a.dz,t.fx=a.x,t.fz=a.z,t.y=a.y,this.body3(t);return}}t.dead=!0}body3(t){let e=t.K.wb-t.K.rc;t.x=t.fx-t.hx*e,t.z=t.fz-t.hz*e}look(t,e){let i=t.v>11?4:3,r=this.pt;for(let l=0;l<14;l++)this.ahead(t,1.5+l*i,r[l]);let o=99,a=Math.atan2(t.hx,-t.hz);for(let l=1;l<14;l++){let c=Math.atan2(r[l].dx*r[l-1].dz-r[l].dz*r[l-1].dx,r[l].dx*r[l-1].dx+r[l].dz*r[l-1].dz),u=Math.abs(c)/Math.hypot(r[l].x-r[l-1].x,r[l].z-r[l-1].z);if(u>.004){let h=Math.sqrt(2.1/u);o=Math.min(o,Math.sqrt(h*h+2*1.4*Math.max(0,(l-1)*i)))}}t.vc=Math.max(o,2.4),t.gap=99,t.gv=0,t.by=null;for(let l of e){if(l===t||l.dead)continue;let c=l.x-t.fx,u=l.z-t.fz;if(Math.abs(c)>64||Math.abs(u)>64||Math.abs(l.y-t.y)>2.6||c*t.hx+u*t.hz<-2&&Math.hypot(c,u)>9)continue;let h=(l.K?l.K.len:4.6)/2;{let d=l.x-t.x,f=l.z-t.z,p=d*t.hx+f*t.hz,x=Math.abs(-d*t.hz+f*t.hx);if(!l.me&&x<1.8&&Math.abs(p)<(h+t.K.len/2)*.9&&l.hx*t.hx+l.hz*t.hz>.3&&(p>.8||Math.abs(p)<=.8&&t.i>l.i)){t.gap=.3,t.gv=0,t.by=l;continue}}for(let d=0;d<14;d++){let f=r[d],p=l.x-f.x,x=l.z-f.z,m=p*f.dx+x*f.dz,g=Math.abs(-p*f.dz+x*f.dx),_=l.hx*f.dx+l.hz*f.dz,M=Math.abs(_),b=M*h+(1-M)*.95,E=M*.92+Math.sqrt(1-M*M)*h;if(m>b+i||m<-b-1||g>E+.95||_<-.6&&!l.me)continue;let w=1.5+d*i+m-b-t.K.f;w>-2&&w<t.gap&&(t.gap=Math.max(.1,w),t.gv=Math.max(0,l.v*_),t.by=l);break}}}coming(t,e,n,i,r,o){for(let a of i){if(a===t||a.dead||Math.abs(a.y-t.y)>3||a.v<1)continue;let l=e-a.x,c=n-a.z,u=Math.hypot(l,c);if(u>r+a.v*2.2||u<3||(l*a.hx+c*a.hz)/u<.8)continue;let h=a.hx*t.hx+a.hz*t.hz;if(!(o?h>.8:h>-.6)&&!(h>.8))return!0}return!1}update(t,e,n){let i=this.m,r=Math.sin(n.th),o=-Math.cos(n.th),a=this.me||(this.me={me:!0});a.x=n.x,a.y=n.y,a.z=n.z,a.hx=r,a.hz=o,a.v=n.v,a.K=n.K;let l=this.all||(this.all=[]);l.length=0,l.push(a,...this.cars),this.tick++;let c=this.o,u=this.sg;for(let h of this.cars){if(h.dead&&((Math.random()<t*3||e<1)&&this.spawn(h,n.x,n.z,e>1.5,r,o),h.dead))continue;let d=(h.x-n.x)**2+(h.z-n.z)**2;((this.tick+h.i)%(d>32400?6:3)===0||h.gap===99&&h.vc===99)&&this.look(h,l);let f=h.q[0],p=h.K,x=(f.cv?Math.min(f.v,f.m===2?99:9):f.e.spd/3.6)*h.k,m=Math.min(x*(h.t>2?.9:1),h.vc),g=h.gap,_=h.gv;h.gap-=Math.max(0,h.v-h.gv)*t;let M=!1;if(h.hold>0){h.hold-=t;let $=f.s1-h.s;m=Math.min(m,$<9?.8:2+$*.12)}if(!f.cv&&f.a){let $=f.s1-h.s-p.f-.6;if($>-1.2&&$<90){Gs(f.a,e,u);let Z,k=!1;if(f.m===1)Z=u.l===2||f.a.perm&&u.s===2,k=u.l===1,Z&&u.l!==2&&$<6&&(this.r.at(f.a.e,f.dir>0?f.a.e.len:0,c),this.coming(h,c.x,c.z,l,26,!1)&&(Z=!1));else if(f.m===2)Z=u.s===2,k=u.s===1;else if(f.a.rs)Z=u.r===2,k=u.r===1;else if(Z=u.s===2||u.s===1,!Z&&h.v<.3&&$<2.5&&(h.wait+=t),!Z&&h.wait>1.2){let q=f.nx;this.r.at(q.e,q.dir>0?q.s0:q.e.len-q.s0,c),Z=!this.coming(h,c.x,c.z,l,14,!0)}k&&h.v*h.v/5.6>$-.3&&(Z=!0),!Z&&$>-.8&&$<g&&(g=Math.max(.1,$+1.7),_=0,M=!0)}}else if(!f.cv&&f.yield){let $=f.s1-h.s-p.f;if($<24&&(m=Math.min(m,3+Math.max(0,$)*.32),$<5&&h.wait<9)){let Z=f.dir>0?f.e.len:0;this.r.at(f.e,Z,c),this.coming(h,c.x,c.z,l,12,!0)&&(h.wait+=t,$>-.5&&$<g&&(g=Math.max(.1,$+1.7),_=0,M=!0))}}if(h.stuck>6&&Math.hypot(h.x-n.x,h.z-n.z)>70){h.dead=!0;continue}h.stuck>14&&h.by&&!h.by.me&&!M&&(g=99,h.stuck>16&&(h.stuck=0));let b=2.1,E=2+Math.max(0,h.v*h.T+h.v*(h.v-_)/(2*Math.sqrt(p.a*b))),w=p.a*(1-Math.pow(h.v/Math.max(m,.5),h.v>m?2:4)-(g<90?(E/Math.max(g,.3))**2:0));w=Ys(w,g<3?-8:-5.5,p.a),h.a+=Ys(w-h.a,-14*t,3.2*t),h.v<.4&&w<0&&(h.a=Math.min(h.a,w));let v=Math.max(0,h.v+h.a*t);v===0&&h.a<0&&(h.a=0);let S=v-h.v;if(h.v=v,h.ok=M||!!h.by&&g<6&&(h.by.me||h.by.ok),v<.3&&g<6&&!h.ok?h.stuck+=t:v>2&&(h.stuck=0),v>5&&(h.wait=0),h.s+=v*t,!f.cv){let $=Math.min(f.want??f.lane,f.e.lanes-1),Z=f.lane!==$&&(f.lane>0||$>=0||this.r.inBay(f.e,f.dir>0?Math.min(f.e.len,h.s+h.v*3.2+5):Math.max(0,f.e.len-h.s-h.v*3.2-5)))&&h.s>f.s0+6&&(f.m===2&&!f.fork||f.s1-h.s<200),k=f.s1-h.s;if(Z){let q=Math.sign($-f.lane);h.sg!==q&&(h.sg=q,h.sgT=0),h.sgT+=t}else Math.abs(h.lat-this.laneAt(f,h.s))<.5&&(h.sg=0,h.sgT=0);if(Z&&f.lane>=0&&k<16&&!f.kept&&(f.kept=!0,this.choose(f,h.t===4,!0)&&(f.want=f.lane,h.q.length=1,this.extend(h),h.sg=h.sgT=h.hold=0,Z=!1)),Z&&h.sgT>h.sw&&(this.tick+h.i)%9===0){let q=f.lane+Math.sign($-f.lane),j=Math.sign(q-f.lane)*f.e.lw,at=!0;if(f.lane>=0&&q>=0)for(let Q of l){if(Q===h||Q.dead)continue;let ht=Q.x-h.x,Ct=Q.z-h.z,gt=ht*h.hx+Ct*h.hz,_t=-ht*h.hz+Ct*h.hx;if(Math.abs(_t-j)<1.7&&gt>-9-Q.v*.6&&gt<8){at=!1;break}}q<0&&at&&(at=this.r.inBay(f.e,f.dir>0?h.s:f.e.len-h.s)),at||q>=0&&f.s1-h.s<9&&(h.hw=(h.hw||0)+1)>24?(f.lane=q,h.hw=0,h.hold=0,h.sgT=h.sw-1.8):q>=0&&k<45&&(h.hold=.7)}else Z&&$>=0&&k<22&&(h.hold=.3)}let C=f.cv?0:this.laneAt(f,h.s),y=C-h.lat,R=Ys(y*1.1,-.16*v,.16*v);for(h.lv=(h.lv||0)+(R-(h.lv||0))*Math.min(1,t*3),h.lat+=h.lv*t,Math.abs(y)<.02&&Math.abs(h.lv)<.05&&(h.lat=C);h.s>f.s1;){if(h.q.length<2){h.dead=!0;break}let $=h.lat-(f.cv?0:this.laneAt({...f,lane:f.want??f.lane},f.s1));h.s-=f.s1,h.q.shift(),f=h.q[0],h.s+=f.s0,h.lat=$+(f.cv?0:this.laneAt(f,h.s)),this.extend(h)}if(h.dead)continue;if(this.pose(f,h.s,h.lat,c),f.cv&&Math.abs(h.lat)>.4){let $=Math.hypot(c.x-h.fx,c.z-h.fz),Z=v*t*1.15;$>Z&&$<3&&(h.s=Math.max(f.s0,h.s-v*t*(1-Z/$)),this.pose(f,h.s,h.lat,c))}h.fx=c.x,h.fz=c.z,h.y+=(c.y-h.y)*Math.min(1,t*12);let L=h.fx-(h.x+h.hx*(p.wb-p.rc)-h.hx*p.wb),P=h.fz-(h.z+h.hz*(p.wb-p.rc)-h.hz*p.wb),D=Math.hypot(L,P)||1,N=L/D,z=P/D,F=h.hx*z-h.hz*N;h.hx=N,h.hz=z,this.body3(h);let X=Math.atan2(h.hx*c.dz-h.hz*c.dx,h.hx*c.dx+h.hz*c.dz);if(h.st+=(Ys(X,-.6,.6)-h.st)*Math.min(1,t*8),Math.hypot(h.x-n.x,h.z-n.z)>460){h.dead=!0;continue}let U=0;if(c.y>.05||Math.abs(h.gp)>.001){let $=c.y;this.pose(f,Math.max(f.s0,h.s-p.wb),h.lat,c),U=Math.atan2($-c.y,Math.min(p.wb,Math.max(.5,h.s-f.s0))),h.s-f.s0<p.wb&&(U=h.gp)}h.gp+=(U-h.gp)*Math.min(1,t*6);let O=8.2,K=Ys(t>0?S/t:0,-6,3)*.0062;h.pp+=((K-h.p)*O*O-2*.45*O*h.pp)*t,h.p+=h.pp*t,h.ro+=(-Ys(t>0?F/t*v:0,-4,4)*(h.t===4?.013:.0085)-h.ro)*Math.min(1,t*5),h.spin+=v*t/p.wr,i.makeRotationFromEuler(this.e.set(h.gp+h.p,Math.atan2(-h.hx,-h.hz),-h.ro)).setPosition(h.x,h.y,h.z),(h.m||(h.m=new kt)).copy(i),h.D2=d,h.b=h.a<-.5||v<.15}this.draw(n.x,n.z,e)}draw(t,e,n){let i={f:0,l:0,s:0,w:0,b:0,t3:0,t4:0,t5:0,c:0},r=this.m2,o=this.m3,a=this.v,l=this.c;for(let c of this.cars){if(c.dead||!c.m)continue;let u=c.K,h=c.m,[d,f,p]=u.sc,x=c.t>2,m=c.D2<em*em;if(r.copy(h).scale(a.set(d,f,p)),x){let E=c.t===3?this.trk:c.t===4?this.bus:this.crg,w="t"+c.t;if(i[w]>=(c.t===4?12:14))continue;E.setMatrixAt(i[w]++,h)}else m?(this.body.setMatrixAt(i.f,r),this.body.setColorAt(i.f,c.col),this.glass.setMatrixAt(i.f++,r)):(this.low.setMatrixAt(i.l,r),this.low.setColorAt(i.l++,c.col));if(c.tx&&m&&i.c<20&&this.cap.setMatrixAt(i.c++,r),x&&r.copy(h).scale(a.set(c.t===4?1.45:.98,c.t===4?1.12:1,u.len/4.55)),this.head.setMatrixAt(i.s,r),this.tail.setMatrixAt(i.s,r),this.tail.setColorAt(i.s,l.set(c.b?"#ffffff":"#6a6a6a")),this.sh.setMatrixAt(i.s++,r),m||x&&c.D2<26e3){let E=u.wr/.32,w=0;for(let v of u.ax)for(let S of[-1,1])o.makeRotationFromEuler(this.e.set(-c.spin%6.2832,w++<2?-c.st:0,0)).scale(a.set(1,E,E)).setPosition(S*u.tw*d,u.wr,v*(x?1:p)),r.multiplyMatrices(h,o),this.wh.setMatrixAt(i.w++,r)}let g=c.q[0],_=g.cv||c.s>g.s1-Math.max(45,c.v*4.5),M=!_||c.sg&&!g.cv?c.sg:g.m===1||g.join?-1:g.m===4||g.fork?1:0,b=(n*1.45+c.i*.37)%1<.5;if(M&&b&&c.D2<4e4)for(let E of[0,1])o.makeTranslation(M*(u.len>9?1.1:.76)*d,.78*f,(E?1:-1)*(u.len/2-.06)),r.multiplyMatrices(h,o),this.bl.setMatrixAt(i.b++,r)}for(let[c,u]of[[this.body,i.f],[this.glass,i.f],[this.low,i.l],[this.head,i.s],[this.tail,i.s],[this.sh,i.s],[this.wh,i.w],[this.bl,i.b],[this.trk,i.t3],[this.bus,i.t4],[this.crg,i.t5],[this.cap,i.c]])c.count=u,c.visible=u>0,u&&(c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0))}collide(t,e=[]){let n=Math.sin(t.th),i=-Math.cos(t.th);for(let r of[this.cars,e])for(let o of r){if(o.dead||Math.abs(o.x-t.x)>10||Math.abs(o.z-t.z)>10||Math.abs(o.y-t.y)>2)continue;let a=o.K.len/2-.95,l=Math.max(1,Math.round(a/1.2));for(let c of t.pts||[-1.35,0,1.35])for(let u=-l;u<=l;u++){let h=a*u/l,d=t.x+n*c-o.x-o.hx*h,f=t.z+i*c-o.z-o.hz*h,p=Math.hypot(d,f),x=(o.t===4?2.1:o.thin?1.02:1.82)+(t.fat||0);if(p<x&&p>0)return{nx:d/p,nz:f/p,pen:x-p,ov:o.v*(o.hx*d+o.hz*f)/p,arm:c,c:o}}}return null}};var ly=["#eef0f1","#e9ebec","#1b1d20","#7f858b","#b9bec3","#2b3c58","#e4e6e8","#3a3d42","#7d2a28","#53605a"],$s=s=>{let t=Math.sin(s*127.1+3.7)*43758.5453;return t-Math.floor(t)},zc=class{constructor(t,e=80){this.s=e,this.g=new Map,this.items=t,t.forEach(n=>{let i=this.k(n.x,n.z),r=this.g.get(i);r||this.g.set(i,r=[]),r.push(n)})}k(t,e){return Math.floor(t/this.s)*4096+Math.floor(e/this.s)}each(t,e,n,i){let r=Math.ceil(n/this.s),o=Math.floor(t/this.s),a=Math.floor(e/this.s);for(let l=-r;l<=r;l++)for(let c=-r;c<=r;c++){let u=this.g.get((o+l)*4096+a+c);if(u)for(let h of u){let d=(h.x-t)**2+(h.z-e)**2;d<n*n&&i(h,d)}}}},Ju=["30","40","50","60","70","80","bus","nopark","\uC57D\uAD6D","\uCE58\uACFC","\uCE74\uD398","PC\uBC29","\uB178\uB798\uBC29","\uB2F9\uAD6C","\uD5E4\uC5B4","\uAD6D\uBC25","\uBC00\uBA74","\uD638\uD504","\uB0B4\uACFC","\uD559\uC6D0","\uD69F\uC9D1","\uB124\uC77C","\uBD84\uC2DD","\uBAA8\uD154","\uC548\uACBD","\uD3B8\uC758\uC810","\uBD80\uB3D9\uC0B0","\uCE58\uD0A8","\uD55C\uC758\uC6D0","\uD0DC\uAD8C\uB3C4","\uB5A1\uC9D1","\uC138\uD0C1"];function nm(){let s=document.createElement("canvas");s.width=1024,s.height=512;let t=s.getContext("2d");t.textAlign="center",t.textBaseline="middle";let e=["#c8202c","#1a7d45","#1e55a8","#f2c516","#ffffff","#e8641b","#2a2d33","#6b2f86"];Ju.forEach((i,r)=>{let o=r%8*128,a=(r>>3)*128,l=o+64,c=a+64;if(t.save(),r<6)t.fillStyle="#d21f26",t.beginPath(),t.arc(l,c,62,0,7),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(l,c,47,0,7),t.fill(),t.fillStyle="#111",t.font="bold 62px PlexKR, sans-serif",t.fillText(i,l,c+4);else if(i==="bus")t.fillStyle="#1e5fb4",t.fillRect(o,a,128,128),t.fillStyle="#fff",t.font="44px DoHyeonS, sans-serif",t.fillText("\uBC84\uC2A4",l,c-22),t.fillText("\uC815\uB958\uC7A5",l,c+26);else if(i==="nopark")t.fillStyle="#d21f26",t.beginPath(),t.arc(l,c,62,0,7),t.fill(),t.fillStyle="#1e5fb4",t.beginPath(),t.arc(l,c,48,0,7),t.fill(),t.strokeStyle="#d21f26",t.lineWidth=13,t.beginPath(),t.moveTo(l-34,c-34),t.lineTo(l+34,c+34),t.stroke();else{let u=e[r*5%8];t.fillStyle=u,t.fillRect(o,a,128,128),t.strokeStyle="rgba(0,0,0,.25)",t.lineWidth=6,t.strokeRect(o+3,a+3,122,122),t.fillStyle=u==="#ffffff"?"#c8202c":u==="#f2c516"?"#1b1b1b":"#fff";let h=i.length;t.font=(h<3?58:44)+"px DoHyeonS, sans-serif",h<3?t.fillText(i,l,c+3):(t.fillText(i.slice(0,h-1>>0>2?2:h-1),l,c-24),t.fillText(i.slice(h-1),l,c+28))}t.restore()});let n=new Qe(s);return n.anisotropy=4,n}var im=["\uD574\uC6B4\uB300 \uB3FC\uC9C0\uAD6D\uBC25","\uAD11\uC548\uB9AC \uBC00\uBA74","\uBC14\uB2E4\uC57D\uAD6D","\uD30C\uB3C4\uCE58\uACFC\uC758\uC6D0","\uCEE4\uD53C \uBCF6\uB294 \uC9D1","\uC6B0\uB9AC\uB3D9\uB124 \uB9C8\uD2B8","\uB3D9\uBC31 \uBD80\uB3D9\uC0B0","\uAC08\uB9E4\uAE30 \uD69F\uC9D1","\uC218\uC601 \uC548\uACBD","\uD574\uBCC0 \uD5E4\uC5B4","\uB0A8\uCC9C \uBD84\uC2DD","24\uC2DC \uD3B8\uC758\uC810","\uBBFC\uB77D \uD68C\uC13C\uD130","\uB2EC\uB9DE\uC774 \uBCA0\uC774\uCEE4\uB9AC","\uD589\uC6B4 \uBCF5\uAD8C","\uC624\uB959\uB3C4 \uB099\uC9C0","\uC13C\uD140 \uB0B4\uACFC","\uD2BC\uD2BC \uC815\uD615\uC678\uACFC","\uBC14\uB978 \uD55C\uC758\uC6D0","\uC601\uC7AC \uC218\uD559\uD559\uC6D0","\uD478\uB978 \uC601\uC5B4\uD559\uC6D0","\uD53C\uC544\uB178 \uAD50\uC2B5\uC18C","\uC2A4\uD0C0 PC\uBC29","\uAE08\uC601 \uB178\uB798\uC5F0\uC2B5\uC7A5","\uCD08\uB7C9 \uAC08\uBE44","\uAD6C\uD3EC \uAD6D\uC218","\uBD80\uC0B0 \uC5B4\uBB35","\uB3D9\uB798 \uD30C\uC804","\uC655 \uC871\uBC1C \uBCF4\uC308","\uBC14\uC0AD \uCE58\uD0A8","\uD654\uB355 \uD53C\uC790","\uACE8\uBAA9 \uD3EC\uCC28","\uC0C8\uB9C8\uC744 \uC2DD\uB2F9","\uD589\uBCF5 \uC138\uD0C1\uC18C","\uC5F4\uC1E0 \uB3C4\uC7A5","\uAF43\uC9D1 \uBD04\uB0A0","\uBB38\uAD6C \uC644\uAD6C","\uD734\uB300\uD3F0 \uD560\uC778\uB9E4\uC7A5","\uC790\uC804\uAC70 \uC218\uB9AC","\uD0C0\uC774\uC5B4 \uD720","\uC2A4\uD06C\uB9B0 \uACE8\uD504","\uD5EC\uC2A4 PT","\uD544\uB77C\uD14C\uC2A4","\uBC18\uB824\uB3D9\uBB3C\uBCD1\uC6D0","\uC2A4\uD130\uB514\uCE74\uD398","\uBB34\uC778 \uC544\uC774\uC2A4\uD06C\uB9BC","\uCEE4\uD2BC \uCE68\uAD6C","\uC778\uD14C\uB9AC\uC5B4 \uACF5\uC0AC"];function ju(){let s=document.createElement("canvas");s.width=s.height=1024;let t=s.getContext("2d");t.textAlign="center",t.textBaseline="middle";let e=[["#c8202c","#fff"],["#ffffff","#c8202c"],["#1a7d45","#fff"],["#1e55a8","#fff"],["#f2c516","#222"],["#26292e","#ffd24a"],["#ffffff","#1c3f7a"],["#e8641b","#fff"],["#efe7d6","#5a3a22"],["#143d2c","#f3e9c8"],["#5c2a7a","#fff"]],n=1024/3;im.forEach((r,o)=>{let a=o%3*n,l=Math.floor(o/3)*64,[c,u]=e[o*7%11];t.fillStyle=c,t.fillRect(a,l,n,64),t.fillStyle="rgba(0,0,0,.18)",t.fillRect(a,l+60,n,4),t.fillStyle=u;let h=46;do t.font=h+"px DoHyeonS, sans-serif";while(t.measureText(r).width>n-26&&(h-=2));t.fillText(r,a+n/2,l+34)});let i=new Qe(s);return i.flipY=!1,i.anisotropy=4,i}function Qu(){let s=document.createElement("canvas");s.width=1024,s.height=128;let t=s.getContext("2d");t.fillStyle="#fff",t.font="118px DoHyeonS, sans-serif",t.textAlign="center",t.textBaseline="middle";for(let n=0;n<10;n++)t.fillText(n,n*93+46,70);t.fillText("\uB3D9",976,70);let e=new Qe(s);return e.flipY=!1,e}function sm(){let t=new Uint8Array(262144),e=(c,u)=>{let h=new Float32Array(c*c);for(let d=0;d<h.length;d++)h[d]=$s(d*1.37+u);return(d,f)=>{let p=d/256*c,x=f/256*c,m=Math.floor(p),g=Math.floor(x),_=(p-m)**2*(3-2*(p-m)),M=(x-g)**2*(3-2*(x-g)),b=(E,w)=>h[w%c*c+E%c];return(b(m,g)*(1-_)+b(m+1,g)*_)*(1-M)+(b(m,g+1)*(1-_)+b(m+1,g+1)*_)*M}},n=e(4,1),i=e(9,2),r=e(23,3),o=e(64,4),a=e(128,5);for(let c=0;c<256;c++)for(let u=0;u<256;u++){let h=(c*256+u)*4;t[h]=255*(n(u,c)*.4+i(u,c)*.35+r(u,c)*.25),t[h+1]=255*(o(u,c)*.4+a(u,c)*.35+$s(h)*.25),t[h+2]=255*(Math.abs(i(u,c)-.5)<.012+r(u,c)*.01?0:1),t[h+3]=255}let l=new Ls(t,256,256);return l.wrapS=l.wrapT=yr,l.magFilter=Ze,l.minFilter=qi,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}function cy(){let s=new Jt,t=[],e=(r,...o)=>{let a=s.p.length;s.box(...o);for(let l=a;l<s.p.length;l+=3)t.push(r)},n="#ffffff";e(0,0,1.17,0,.4,.56,.22,n),e(0,0,1.58,0,.19,.24,.2,"#d9a987"),e(0,0,1.68,.02,.22,.14,.24,"#1d1a19"),e(1,-.1,.46,0,.15,.9,.17,"#2c3140"),e(2,.1,.46,0,.15,.9,.17,"#2c3140"),e(3,-.25,1.14,0,.1,.56,.13,n),e(4,.25,1.14,0,.1,.56,.13,n);let i=s.geo();return i.setAttribute("limb",new ee(t,1)),i}function rm(s,t,e,n){e.Near=zc;let i=(ot,rt)=>({each:(A,T,G,pt)=>e.each(ot,A,T,G,pt)}),r=new kt,o=new Mn,a=new B(1,1,1),l=new B,c=new B(0,1,0),u=new Qt,h={},d={side:ue},f=(ot,rt,A,T=1)=>{let G=new je(ot,rt,A);return G.frustumCulled=!1,G.count=0,G.layers.set(T),t.add(G),G},p=(ot,rt,A,T)=>r.compose(l.set(ot,rt,A),o.setFromAxisAngle(c,T),a),x=(...ot)=>{for(let rt of ot)rt.instanceMatrix.needsUpdate=!0,rt.instanceColor&&(rt.instanceColor.needsUpdate=!0)},m=sn(),g=i("park"),_=qs("#ffffff",!1),M=new Jt;for(let ot of[-.79,.79])for(let rt of[-1.38,1.32])Vr(M,ot,.32,rt,10);let b=Yn(d),E=f(_.body,b,26,0),w=f(_.glass,b,26,0),v=f(M.geo(),m,26,0),S=f(Fc(),Yn(),420,0),C=f(new Ie(2.6,5.2).rotateX(-Math.PI/2).translate(0,.04,0),Xs,160),y=[[1,1,1],[1.03,1.17,1.02],[.92,1.03,.86],[1,1.02,1]],R=Le("varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }","varying vec3 vW; void main(){ gl_FragColor=vec4(fogit(vec3(.09,.1,.12)+uHor*.12,vW),1.-smoothstep(70.,170.,distance(vW,cameraPosition))); }",{transparent:!0,depthWrite:!1}),L=i("po"),P=ot=>{let rt=new Jt().add(new Sn(.13,.2,9.4,7),new kt().makeTranslation(0,4.7,0),"#a7a59f").box(0,8.5,0,.1,.1,1.7,"#6d7276").box(0,7,0,.1,.1,.5,"#6d7276").box(0,1.1,0,.43,1.4,.43,"#8f8d86");return ot&&rt.add(new Sn(.3,.3,.85,8),new kt().makeTranslation(.5,7.3,.35),"#8b9298").add(new Sn(.3,.3,.85,8),new kt().makeTranslation(.5,7.3,-.35),"#8b9298"),rt.geo()},D=f(P(0),m,150),N=f(P(1),m,80),z=i("bs"),F=new Jt,X="#5d666f";for(let ot of[-1.9,1.9])F.box(.62,1.25,ot,.09,2.5,.09,X).box(-.35,1.25,ot,.09,2.5,.09,X);F.box(.1,2.55,0,1.75,.12,4.5,"#dfe5ea").box(.1,2.68,0,1.5,.12,4.2,"#4a86b8").box(.64,1.3,0,.03,1.7,3.7,"#9fc0cf").box(.4,.48,0,.4,.08,2.8,"#a9744a").box(.4,.24,-1,.3,.44,.08,X).box(.4,.24,1,.3,.44,.08,X).box(.3,1.35,2,1,1.9,.1,"#2c3a55").box(.3,1.4,2.06,.84,1.6,.02,"#f2b25a").box(-.5,1.5,-2.7,.07,3,.07,X);let U=f(F.geo(),m,24),O=i("fence"),K=i("posts"),$=i("plates"),Z=i("pole"),k=i("gantry");e.streetTile=function*(ot,rt,A){let T=ot.D,G=[],pt=[],ut=[],St=[],Rt=[],W=[],tt=[],wt=[],Ot=[],H=rt?.s||[],ft=rt?.e||[],Mt=ot.k%997;if(T.park)for(let it=0;it<T.park.length;it+=3){let yt=T.park[it+2],Gt=$s(it+Mt);G.push({x:T.park[it],z:T.park[it+1],y:e.hill(T.park[it],T.park[it+1]),hx:Math.cos(yt),hz:Math.sin(yt),c:ly[Math.floor(Gt*10)],k:Gt*77%1,v:0,a:0,t:0,K:{len:4.5}})}if(T.poles){let it=T.poles,yt=[];for(let dt=0;dt<it.length;dt+=6){let Xt=it[dt],Dt=it[dt+1],It=Math.max(0,e.hill(Xt,Dt)),ne={x:Xt,z:Dt,y:It,a:it[dt+2],t:$s(dt+Mt)<.3};if(pt.push(ne),it[dt+5]<8){let Ae={x:it[dt+3],z:it[dt+4],y:Math.max(0,e.hill(it[dt+3],it[dt+4])),a:it[dt+5]};for(let[rn,On]of[[8.6,-.7],[8.6,.7],[7.1,0]]){let Nn=(dn,De)=>[dn.x-Math.sin(dn.a)*On,dn.y+rn,dn.z+Math.cos(dn.a)*On][De],kn=null;for(let dn=0;dn<=4;dn++){let De=dn/4,zn=[0,1,2].map(Ni=>Nn(Ae,Ni)*(1-De)+Nn(ne,Ni)*De);zn[1]-=4*De*(1-De)*(rn>8?.55:.8),kn&&yt.push(...kn,...zn),kn=zn}}}}let Gt=new Map;for(let dt=0;dt<yt.length;dt+=6){let Xt=Math.floor(yt[dt]/300)+"_"+Math.floor(yt[dt+2]/300),Dt=Gt.get(Xt);Dt||Gt.set(Xt,Dt=[]);for(let It=0;It<6;It++)Dt.push(yt[dt+It])}for(let dt of Gt.values()){let Xt=new he;Xt.setAttribute("position",new ee(dt,3)),Xt.computeBoundingSphere();let Dt=new Mo(Xt,R);Dt.matrixAutoUpdate=!1,Dt.layers.set(1),Dt.renderOrder=7,Dt.userData={c:Xt.boundingSphere.center,r:Xt.boundingSphere.radius,far:175},A(Dt)}}if(T.stops)for(let it=0;it<T.stops.length;it+=3)ut.push({x:T.stops[it],z:T.stops[it+1],a:T.stops[it+2]});yield;for(let it of H)for(let yt of it.ap){let Gt=yt.e;if(Gt.hi>.06)continue;let dt=De=>yt.dir>0?Gt.len-De:De;if(!Gt.dir&&!yt.bay&&$s(it.id*7+yt.ph)<.6)for(let De=yt.off+2;De<Math.min(yt.off+24,Gt.len-12);De+=2)s.bayAt(Gt,dt(De))>.01||(s.at(Gt,dt(De),h),St.push({x:h.x,z:h.z}));let Xt=De=>yt.rt[De]?.e.name||"",Dt=Xt(1),It=Xt(2),ne=Xt(4)||it.xw.find(De=>De.e!==yt.e&&!(De.b&&De.e.dir)&&!De.e.link&&s.turn(yt,De.ang)===4)?.e.name||"",Ae=Math.min(yt.off+75,Gt.len-14);if(Gt.cls>2||Ae<yt.off+38||!(Dt||ne))continue;s.at(Gt,dt(Ae),h);let rn=h.dx*yt.dir,On=h.dz*yt.dir,Nn=Gt.w/2+1.5*s.bayAt(Gt,dt(Ae))+.9,kn=h.x-On*Nn,dn=h.z+rn*Nn;n(kn,dn)&&tt.push({x:kn,z:dn,dx:rn,dz:On,L:Dt,M:It||"",R:ne,w:Nn,in:Math.min(Nn-.6,Nn-s.laneOff(Gt,0,dt(Ae)))})}for(let it of ft)if(!(it.link||it.hi>.06||it.len<40)){if(!it.dir&&it.lanes>1&&it.cls===1&&it.len>80&&$s(it.name.length*3+it.name.charCodeAt(0))<.6)for(let yt=26;yt<it.len-28;yt+=2)s.bayAt(it,yt)>.01||(s.at(it,yt,h),Rt.push({x:h.x,z:h.z,y:0,hx:h.dx,hz:h.dz,K:{len:2.2},thin:!0,v:0,a:0,ya:Math.atan2(-h.dx,-h.dz)}));if(it.cls<5&&it.len>110)for(let yt of it.dir?[1]:[1,-1]){s.at(it,yt>0?30:it.len-30,h);let dt=h.dx*yt,Xt=h.dz*yt,Dt=it.w/2+1.5*s.bayAt(it,yt>0?30:it.len-30)+.7,It=h.x-Xt*Dt,ne=h.z+dt*Dt;if(!n(It,ne))continue;let Ae=Ju.indexOf(String(it.spd));Ae<0||(wt.push({x:It,z:ne}),W.push({x:It-dt*.06,y:2.6,z:ne-Xt*.06,dx:dt,dz:Xt,s:.72,i:Ae,one:1}),$s(it.i)<.4&&W.push({x:It-dt*.06,y:1.85,z:ne-Xt*.06,dx:dt,dz:Xt,s:.62,i:7,one:1}))}}for(let[it,yt,Gt,dt,Xt,Dt,It,ne,Ae,rn,On,Nn,kn,dn]of T.meta.gs||[]){let De=Math.cos(dt),zn=Math.sin(dt),Ni=(Dt-.8)/It,Ss=kn?Xt-Dt/2+.4+Ni/2:Xt+Dt/2-.4-Ni/2,ir={x:it,y:yt,z:Gt,dx:De,dz:zn,hi:dn,T:Ae,ref:rn,rt:kn};if(ne==="exit")tt.push({...ir,hw:1,km:On,f:Math.max(2.7,Ss),L:Math.max(2.7,Ss)+2.6});else{let vi=Math.max(kn?2.7:8,Ss),Jr=On?kn?vi+6.3:vi-6.3:vi;tt.push({...ir,hw:2,f:vi,L:Math.max(vi,Jr)+2.6}),On&&tt.push({...ir,hw:3,T:[On],ref:Nn,f:Jr,np:1})}}for(let it of ut)W.push({x:it.x+.4*Math.sin(it.a)-2.7*Math.cos(it.a),y:2.6,z:it.z-.4*Math.cos(it.a)-2.7*Math.sin(it.a),dx:Math.cos(it.a),dz:Math.sin(it.a),s:.7,i:6});for(let it of ot.prot||[])W.push(it);yield;for(let it of ft)(it.cls===1||it.cls===2)&&!it.link&&it.hi<.06&&it.len>30&&(s.at(it,it.len/2,h),Ot.push({x:h.x,z:h.z,e:it}));let Et=(it,yt,Gt)=>{yt.length&&(ot.lists[it]=new zc(yt,Gt))};Et("park",G),Et("po",pt),Et("bs",ut),Et("posts",St),Et("fence",Rt),Et("plates",W),Et("pole",wt),Et("gantry",tt,200),Et("walk",Ot,150)};let q=f(new Jt().box(0,.5,.95,.07,1,.07,"#e9ecec").box(0,.92,0,.05,.06,2,"#e9ecec").box(0,.55,0,.05,.05,2,"#e9ecec").box(0,.2,0,.05,.05,2,"#e9ecec").box(0,.56,0,.03,.7,.05,"#d5dada").box(0,.56,.5,.03,.7,.05,"#d5dada").box(0,.56,-.5,.03,.7,.05,"#d5dada").geo(),m,200),j=f(new Jt().box(0,.4,0,.09,.8,.09,"#f0591c").box(0,.56,0,.1,.1,.1,"#f4f1ea").box(0,.72,0,.1,.08,.1,"#f4f1ea").box(0,.03,0,.26,.06,.26,"#2b2d30").geo(),m,160),at=f(new Jt().box(0,1.5,0,.07,3,.07,"#8b9197").geo(),m,60),Q=Le("attribute vec3 ic; varying vec2 vU; varying float vR; varying vec3 vW,vN; void main(){ vec4 p=instanceMatrix*vec4(position,1.); vW=p.xyz; vN=mat3(instanceMatrix)*normal; vU=(vec2(ic.x,3.-ic.y)+uv)/vec2(8.,4.); vR=ic.z; gl_Position=projectionMatrix*viewMatrix*p; }","uniform sampler2D uPl; varying vec2 vU; varying float vR; varying vec3 vW,vN; void main(){ if(vR>.5&&!gl_FrontFacing) discard; vec2 u=vU; vec4 c=texture2D(uPl,u); if(c.a<.5) discard; vec3 n=normalize(vN); vec3 o=lit(c.rgb,gl_FrontFacing?n:-n); o+=c.rgb*(beam(vW)*uNight+(vR<.5?.62*uNight:0.)); gl_FragColor=vec4(fogit(o,vW),1.); }",{uniforms:{uPl:{value:nm()}},side:ue}),ht=new Ie(1,1),Ct=new rs(new Float32Array(260*3),3);ht.setAttribute("ic",Ct);let gt=f(ht,Q,260),_t=new Jt;_t.box(0,3.6,0,.26,7.2,.26,"#8b9197");let vt=f(_t.geo(),m,8),nt=f(new Jt().box(-.5,0,0,1,.14,.14,"#8b9197").geo(),m,8),mt=[];for(let ot=0;ot<8;ot++){let rt=document.createElement("canvas");rt.width=512,rt.height=288;let A=new Qe(rt);A.anisotropy=4;let T=new zt(new ti(4.6,2.6,.08),[0,1,2,3,4,5].map(G=>G===4?Le("varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }","uniform sampler2D uT; varying vec2 vU; varying vec3 vW; void main(){ vec3 c=texture2D(uT,vU).rgb; gl_FragColor=vec4(fogit(c*(uTint*(.55+.5*uAmb)+uSun*uDif*.35)+c*uNight*(.3+beam(vW)),vW),1.); }",{uniforms:{uT:{value:A}}}):m));T.geometry.setAttribute("color",new ee(new Array(72).fill(.6),3)),T.visible=!1,T.layers.set(1),t.add(T),mt.push({me:T,cv:rt,tx:A,g:null})}let xt=(ot,rt)=>{ot.g=rt;let A=ot.cv.getContext("2d"),T=(W,tt,wt,Ot,H,ft=46)=>{A.textAlign=H;do A.font=ft+"px DoHyeonS, sans-serif";while(A.measureText(W).width>Ot&&(ft-=2)>18);A.fillText(W,tt,wt)},G=(W,tt,wt)=>{A.save(),A.translate(W,tt),A.rotate(wt),A.beginPath(),A.moveTo(0,-30),A.lineTo(24,6),A.lineTo(-24,6),A.fill(),A.restore()};if(rt.hw){A.fillStyle=rt.hi?"#0d6b41":"#1b4f9c",A.fillRect(0,0,512,288),A.strokeStyle=A.fillStyle="#fff",A.lineWidth=5,A.strokeRect(9,9,494,270),A.textBaseline="middle";let W=rt.T.length>1,tt=!!rt.ref,wt=(Mt,Et,it,yt=1)=>{A.save(),A.translate(Mt,Et),A.rotate(it),A.scale(yt,yt),A.beginPath(),A.moveTo(0,-48),A.lineTo(36,-4),A.lineTo(12,-4),A.lineTo(12,46),A.lineTo(-12,46),A.lineTo(-12,-4),A.lineTo(-36,-4),A.fill(),A.restore()};tt&&(A.save(),A.fillStyle="#1d4fa8",A.beginPath(),A.ellipse(76,66,50,34,0,0,7),A.fill(),A.stroke(),A.fillStyle="#fff",T(rt.ref,76,69,74,"center",46),A.restore());let Ot=tt?138:30,H=482-Ot;T(rt.T[0],Ot,W?62:82,H,"left",W?66:84),W&&T(rt.T[1],Ot,130,H,"left",56),rt.hw===1?(T("\uCD9C\uAD6C",30,222,120,"left",58),T(rt.km>=1e3?"1km":rt.km+"m",160,222,210,"left",70),wt(440,216,rt.rt?.75:-.75,1)):rt.hw===2?wt(rt.rt?420:92,212,rt.rt?.75:-.75,1.15):wt(256,212,0,1.15),ot.tx.needsUpdate=!0,ot.me.scale.setScalar(1.3);let ft=Math.atan2(-rt.dx,-rt.dz);ot.me.position.set(rt.x+rt.dz*rt.f-rt.dx*.2,rt.y+6.9,rt.z-rt.dx*rt.f-rt.dz*.2),ot.me.rotation.y=ft;return}A.fillStyle="#1b4f9c",A.fillRect(0,0,512,288),A.strokeStyle=A.fillStyle="#fff",A.lineWidth=5,A.strokeRect(9,9,494,270),A.lineWidth=20,A.textBaseline="middle";let pt=256,ut=190;A.beginPath(),A.moveTo(pt,272),A.lineTo(pt,rt.M?112:ut),rt.L&&(A.moveTo(pt,ut),A.lineTo(pt-48,ut)),rt.R&&(A.moveTo(pt,ut),A.lineTo(pt+48,ut)),A.stroke(),rt.M&&(G(pt,108,0),T(rt.M,pt,46,440,"center",52)),rt.L&&(G(pt-46,ut,-Math.PI/2),T(rt.L,24,ut-46,200,"left")),rt.R&&(G(pt+46,ut,Math.PI/2),T(rt.R,488,ut-46,200,"right")),ot.tx.needsUpdate=!0,ot.me.scale.setScalar(1);let St=Math.atan2(-rt.dx,-rt.dz),Rt=Math.min(rt.in,rt.w*.62);ot.me.position.set(rt.x+rt.dz*Rt-rt.dx*.12,6.4,rt.z-rt.dx*Rt-rt.dz*.12),ot.me.rotation.y=St},At=46,bt=i("walk"),Wt=Array.from({length:At},(ot,rt)=>({i:rt,on:!1})),Ft=["#e9e6df","#23262d","#3f5f8f","#a33b3b","#6f7f5f","#d8b56a","#8892a6","#f3f3f3","#4a3f5e","#c97b9b"],Lt=cy(),Ht=new rs(new Float32Array(At*2),2);Lt.setAttribute("ph",Ht);let $t=f(Lt,Le(`attribute vec3 color; attribute float limb; attribute vec2 ph; varying vec3 vC,vN,vW; void main(){ vC=color; if(color.r>.98) vC*=instanceColor; vec3 q=position; float a=0.; float s=sin(ph.x)*ph.y; if(limb>.5&&limb<1.5) a=s; if(limb>1.5&&limb<2.5) a=-s; if(limb>2.5&&limb<3.5) a=-s*.8; if(limb>3.5) a=s*.8; float h=limb>2.5?1.4:.92; if(limb>.5){ float y=q.y-h,z=q.z; q.y=h+y*cos(a)-z*sin(a); q.z=y*sin(a)+z*cos(a); } q.y+=abs(cos(ph.x))*.03*ph.y;
    vec4 p=instanceMatrix*vec4(q,1.); vW=p.xyz; vN=mat3(instanceMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*p; }`,"varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(fogit(lit(vC,normalize(vN))+vC*beam(vW)*uNight,vW),1.); }"),At);for(let ot=0;ot<At;ot++)$t.setColorAt(ot,u.set(Ft[ot*7%10]));$t.count=At;let V=(ot,rt,A,T)=>{let G=ot.e;ot.s+=ot.v*ot.d*rt,(ot.s<6||ot.s>G.len-6)&&(ot.d*=-1,ot.s=Math.max(6,Math.min(G.len-6,ot.s))),s.at(G,ot.s,h);let pt=ot.sd*(G.w/2+1.5*s.bayAt(G,ot.s)+ot.w);ot.x=h.x-h.dz*pt,ot.z=h.z+h.dx*pt,ot.th=Math.atan2(-h.dx*ot.d,-h.dz*ot.d)};e.updatePeople=(ot,rt,A)=>{let T=e._wk||(e._wk=[]);e._wt>0||(e._wt=1.2,T.length=0,bt.each(rt,A,230,G=>T.push(G.e))),e._wt-=ot;for(let G of Wt){if(G.on&&(Math.abs(G.x-rt)>170||Math.abs(G.z-A)>170)&&(G.on=!1),!G.on&&T.length){let St=T[Math.random()*T.length|0];Object.assign(G,{e:St,s:6+Math.random()*(St.len-12),d:Math.random()<.5?1:-1,sd:Math.random()<.5?1:-1,w:1.35+Math.random()*1.1,v:1+Math.random()*.5,on:!0,f:Math.random()*6,sc:.92+Math.random()*.14}),V(G,0);let Rt=Math.hypot(G.x-rt,G.z-A);(Rt>165||Rt<25&&e._pi||!n(G.x,G.z))&&(G.on=!1)}if(!G.on){r.makeScale(0,0,0),$t.setMatrixAt(G.i,r);continue}let pt=Math.hypot(G.x-rt,G.z-A),ut=pt<3.2;ut||(V(G,ot),G.f+=ot*G.v*4.6,(G.ck=(G.ck||0)+ot)>.5&&(G.ck=0,n(G.x,G.z)||(G.s-=G.v*G.d*.7,G.d*=-1,(G.tn=(G.tn||0)+1)>3&&(G.on=pt<60,G.tn=0)))),Ht.setXY(G.i,G.f,ut?0:.55),r.compose(l.set(G.x,.14,G.z),o.setFromAxisAngle(c,G.th),a.set(G.sc,G.sc,G.sc)),$t.setMatrixAt(G.i,r)}a.set(1,1,1),e._pi=!0,$t.instanceMatrix.needsUpdate=!0,Ht.needsUpdate=!0};let Te=1e9,re=1e9,ge=[],Tt=(ot,rt,A,T,G,pt)=>{let ut=0;return ot.each(rt,A,T,(St,Rt)=>{ut<G&&pt(St,ut++,Rt)}),ut};e.updateStreet=(ot,rt)=>{if(Math.hypot(ot-Te,rt-re)<9&&!e.fresh)return;e.fresh=!1,Te=ot,re=rt,ge.length=0,g.each(ot,rt,260,(W,tt)=>{W.d=tt,ge.push(W)}),ge.sort((W,tt)=>W.d-tt.d);let A=0,T=0;for(let W of ge){let tt=W.k<.55?0:W.k<.8?1:W.k<.95?2:3,wt=y[tt];r.compose(l.set(W.x,W.y,W.z),o.setFromAxisAngle(c,Math.atan2(-W.hx,-W.hz)),a.set(...wt)),T+A<160&&C.setMatrixAt(T+A,r),A<26&&W.d<2500?(E.setMatrixAt(A,r),E.setColorAt(A,u.set(W.c)),w.setMatrixAt(A,r),v.setMatrixAt(A++,r)):T<420&&(S.setMatrixAt(T,r),S.setColorAt(T++,u.set(W.c)))}a.set(1,1,1),E.count=w.count=v.count=A,S.count=T,C.count=Math.min(160,T+A),x(E,w,v,S,C);let G=0,pt=0;L.each(ot,rt,190,W=>{(W.t?pt<80:G<150)&&(W.t?N:D).setMatrixAt(W.t?pt++:G++,p(W.x,W.y,W.z,-W.a))}),D.count=G,N.count=pt,x(D,N);let ut=0;z.each(ot,rt,260,W=>{ut<24&&!e.noStop?.(W)&&U.setMatrixAt(ut++,p(W.x,.12,W.z,Math.atan2(-Math.cos(W.a),-Math.sin(W.a))))}),U.count=ut,q.count=Tt(O,ot,rt,170,200,(W,tt)=>q.setMatrixAt(tt,p(W.x,0,W.z,W.ya))),j.count=Tt(K,ot,rt,150,160,(W,tt)=>j.setMatrixAt(tt,p(W.x,0,W.z,0))),at.count=Tt(Z,ot,rt,170,60,(W,tt)=>at.setMatrixAt(tt,p(W.x,0,W.z,0))),gt.count=Tt($,ot,rt,150,260,(W,tt)=>{r.compose(l.set(W.x,W.y,W.z),o.setFromAxisAngle(c,Math.atan2(-W.dx,-W.dz)),a.set(W.s,W.h||W.s,1)),gt.setMatrixAt(tt,r),Ct.setXYZ(tt,W.i%8,W.i>>3,W.one?1:0)}),a.set(1,1,1),Ct.needsUpdate=!0,x(U,q,j,at,gt);let St=[];k.each(ot,rt,260,(W,tt)=>{W.d=tt,St.push(W)}),St.sort((W,tt)=>W.d-tt.d),St.length=Math.min(8,St.length);for(let W of mt)St.includes(W.g)||(W.g=null,W.me.visible=!1);for(let W of St)if(!mt.some(tt=>tt.g===W)){let tt=mt.find(wt=>!wt.g);xt(tt,W),tt.me.visible=!0}let Rt=0;St.forEach(W=>{if(W.np)return;let tt=Rt++,wt=W.y||0,Ot=Math.atan2(-W.dx,-W.dz);vt.setMatrixAt(tt,p(W.x,wt,W.z,Ot)),r.compose(l.set(W.x,wt+6.9,W.z),o.setFromAxisAngle(c,Ot),a.set(W.L||Math.min(W.in,W.w*.62)+1.6,1,1)),a.set(1,1,1),nt.setMatrixAt(tt,r)}),vt.count=nt.count=Rt,x(vt,nt)};let qt=[];e.solid=(ot,rt)=>(qt.length=0,g.each(ot,rt,8,A=>qt.push(A)),O.each(ot,rt,5,A=>qt.push(A)),qt),e.refont=()=>{let ot=(rt,A)=>{let T=rt.value;rt.value=A(),T?.dispose()};ot(fe.uSg,ju),ot(fe.uNm,Qu),ot(Q.uniforms.uPl,nm);for(let rt of mt)rt.g&&xt(rt,rt.g)}}var g2=im.join("")+Ju.join("")+"\uBC84\uC2A4\uC815\uB958\uC7A5\uB3D90123456789";function om(s,t){let e=s.getContext("2d"),n=768,i=288;e.clearRect(0,0,n,i);let r=e.createLinearGradient(0,0,0,i);r.addColorStop(0,"#0b1130"),r.addColorStop(1,"#141c48"),e.fillStyle=r,e.fillRect(0,0,n,i);let o=(h,d,f,p,x,m,g,_,M)=>{let b=Math.PI*.78,E=Math.PI*2.22,w=S=>b+(E-b)*S/p;e.lineCap="butt",e.lineWidth=5,e.strokeStyle="#2f3c78",e.beginPath(),e.arc(h,d,f,b,E),e.stroke(),M&&(e.strokeStyle="#e03a26",e.beginPath(),e.arc(h,d,f,w(M),E),e.stroke()),t.on&&(e.strokeStyle="#ff7a1a",e.beginPath(),e.arc(h,d,f,b,w(Math.min(g,p))),e.stroke()),e.fillStyle="#dfe6ff",e.strokeStyle="#dfe6ff",e.textAlign="center",e.textBaseline="middle",e.font="500 21px PlexKR";for(let S=0;S<=p+1e-6;S+=x){let C=Math.abs(S/m-Math.round(S/m))<1e-6,y=w(S),R=C?15:8;e.lineWidth=C?3:1.5,e.beginPath(),e.moveTo(h+Math.cos(y)*(f-5),d+Math.sin(y)*(f-5)),e.lineTo(h+Math.cos(y)*(f-5-R),d+Math.sin(y)*(f-5-R)),e.stroke(),C&&e.fillText(Math.round(S),h+Math.cos(y)*(f-37),d+Math.sin(y)*(f-37))}e.fillStyle="#8f9cd4",e.font="500 16px PlexKR",e.fillText(_,h,d+48);let v=w(Math.min(Math.max(g,0),p));e.strokeStyle="#ff7a1a",e.lineWidth=6,e.lineCap="round",e.beginPath(),e.moveTo(h-Math.cos(v)*14,d-Math.sin(v)*14),e.lineTo(h+Math.cos(v)*(f-24),d+Math.sin(v)*(f-24)),e.stroke(),e.fillStyle="#28356f",e.beginPath(),e.arc(h,d,13,0,7),e.fill()};t.ev?o(138,156,122,4,.5,1,t.rpm/1e3,"\uBAA8\uD130 x1000",0):o(138,156,122,8,.5,1,t.rpm/1e3,"x1000 rpm",6.3),o(630,156,122,200,10,40,t.kmh,"km/h"),e.textAlign="center",e.textBaseline="alphabetic",e.font="64px DSEG",e.fillStyle="#1b2554",e.fillText("888",384,134),e.textAlign="right",e.fillStyle=t.on?"#ffc46b":"#46528c",e.fillText(String(Math.round(t.kmh)),384+e.measureText("888").width/2,134),e.textAlign="center","PRND".split("").forEach((h,d)=>{let f=318+d*44,p=h===t.gear;p&&(e.fillStyle="#ff7a1a",e.fillRect(f-18,148,36,38)),e.font="30px DoHyeonS",e.fillStyle=p?"#160a02":"#7f8cc6",e.fillText(h==="D"&&p&&!t.ev?"D"+(t.g+1):h,f,177)});let a=(h,d,f)=>{e.fillStyle=f?"#3dff9a":"#222d60",e.beginPath(),e.moveTo(h+d*24,42),e.lineTo(h,24),e.lineTo(h,60),e.fill()};a(296,-1,t.L),a(472,1,t.R),e.font="500 17px PlexKR";let l=(h,d,f,p)=>{e.fillStyle=f?p:"#2b3770",e.fillText(d,h,48)};l(352,t.high?"\uC0C1\uD5A5\uB4F1":"\uC804\uC870\uB4F1",t.lights,t.high?"#4f8dff":"#7fd0ff"),l(422,"\uC0AC\uC774\uB4DC",t.hand,"#ff5a45"),e.fillStyle="#8f9cd4",e.font="500 17px PlexKR",t.cruise&&(e.fillStyle="#ffb45c");let c=Math.floor((t.tt||0)/60),u=t.tt>1?t.odo/t.tt*3.6:0;e.fillText((t.cruise?`\uD06C\uB8E8\uC988 ${t.cruise} km/h`:t.disp===1?`\uC8FC\uD589 ${c}\uBD84 ${Math.floor((t.tt||0)%60)}\uCD08`:t.disp===2?`\uD3C9\uADE0 ${u.toFixed(0)} km/h`:(t.odo/1e3).toFixed(1)+" km")+(t.dmg?"   \uCC28 \uC0C1\uD0DC "+Math.ceil(t.cond)+"%":""),384,214)}var Bc=class{constructor(t,e,n){this.c=e,this.r=t,this.land=n,this.k=.35,this.R=1250,this.x=this.z=1e9;let i=this.m=document.createElement("canvas");i.width=i.height=this.R*2*this.k}paint(t,e){this.x=t,this.z=e;let n=this.m.getContext("2d"),i=this.k,r=this.R,o=this.r.p;n.setTransform(1,0,0,1,0,0),n.fillStyle="#0a0f2a",n.fillRect(0,0,this.m.width,this.m.height),n.setTransform(i,0,0,i,(r-t)*i,(r-e)*i),n.fillStyle="#17204d",n.fill(this.land,"evenodd"),n.lineCap=n.lineJoin="round";let a=[new Path2D,new Path2D,new Path2D,new Path2D];for(let c of this.r.around(t,e,r)){let u=a[c.low?3:c.cls>=3?0:c.cls?1:2];for(let h=0;h<c.n;h++){let d=(c.o+h)*3;u[h?"lineTo":"moveTo"](o[d],o[d+2])}}let l=this.route;for(let c of[3,0,1,2])n.strokeStyle=["#46528f","#c3cdf5","#ffb45c","#8a6a3c"][c],n.lineWidth=[1.6,4,4.4,4][c]/i,n.stroke(a[c]);l&&(n.strokeStyle="#ff7a1a",n.lineWidth=7/i,n.stroke(l))}draw(t,e,n,i){Math.hypot(t-this.x,e-this.z)>380&&this.paint(t,e);let r=this.c.getContext("2d"),o=340,a=Math.max(1.1,2.3-Math.abs(i)*.045);r.setTransform(1,0,0,1,0,0),r.fillStyle="#0a0f2a",r.fillRect(0,0,o,o),r.translate(o/2,o*.62),r.rotate(-n),r.scale(a,a),r.drawImage(this.m,-(t-this.x+this.R)*this.k,-(e-this.z+this.R)*this.k),r.setTransform(1,0,0,1,o/2,o*.62),r.fillStyle="#ff7a1a",r.strokeStyle="#0a0f2a",r.lineWidth=3,r.beginPath(),r.moveTo(0,-17),r.lineTo(12,13),r.lineTo(0,6),r.lineTo(-12,13),r.closePath(),r.stroke(),r.fill()}},Hc=class{init(){if(this.a){this.a.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.a=new t;this.m=e.createGain(),this.m.gain.value=.5,this.m.connect(e.destination);let n=this.f=e.createBiquadFilter();n.type="lowpass",n.frequency.value=300,this.eg=e.createGain(),this.eg.gain.value=0,n.connect(this.eg).connect(this.m),this.o=[["sawtooth",1,.3],["square",.5,.28],["sine",2,.18]].map(([l,c,u])=>{let h=e.createOscillator(),d=e.createGain();return h.type=l,d.gain.value=u,h.connect(d).connect(n),h.start(),[h,c]});let i=e.createBuffer(1,e.sampleRate,e.sampleRate),r=i.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=Math.random()*2-1;let o=e.createBufferSource();o.buffer=i,o.loop=!0;let a=this.nf=e.createBiquadFilter();a.type="bandpass",a.frequency.value=500,this.ng=e.createGain(),this.ng.gain.value=0,o.connect(a).connect(this.ng).connect(this.m),o.start(),this.hg=e.createGain(),this.hg.gain.value=0,this.hg.connect(this.m);for(let l of[415,523]){let c=e.createOscillator();c.type="square",c.frequency.value=l,c.connect(this.hg),c.start()}}up(t,e,n){if(!this.a)return;let i=this.a.currentTime,r=t.rpm;this.m.gain.setTargetAtTime(e?0:.5,i,.05);for(let[c,u]of this.o)c.frequency.setTargetAtTime(Math.max(12,r/30*u),i,.03);this.f.frequency.setTargetAtTime(150+r*.11+(t.te||0)*620,i,.05);let o=t.sh<1?.55:1;this.eg.gain.setTargetAtTime(r>200?(.055+(t.te||0)*.15+r*4e-6)*o*(t.ev?0:1):0,i,.05);let a=Math.min(1,Math.abs(t.vy||0)*3),l=Math.abs(t.v);this.ng.gain.setTargetAtTime(Math.min(.16,l*.0045)+a*Math.min(.2,l*.05)+Math.min(.25,(t.slip||0)*.6),i,.08),this.nf.frequency.setTargetAtTime(t.slip>.1?1300:350+l*14,i,.08),this.hg.gain.setTargetAtTime(n?.11:0,i,.01)}blink(t){this.tick(t?1250:900,.5,.045),this.tick(t?2600:1900,.22,.02)}tick(t,e=.1,n=.03){if(!this.a)return;let i=this.a.createOscillator(),r=this.a.createGain(),o=this.a.currentTime;i.frequency.value=t,r.gain.setValueAtTime(e,o),r.gain.exponentialRampToValueAtTime(.001,o+n),i.connect(r).connect(this.m),i.start(o),i.stop(o+n)}};var gs=[-75,0,75],xs=[-32,0,32],Ve=3.85,He=1.75,Zi=6,$n=.35,vs=Zi+$n+He,Zs=-58,ms=50,Ii=12.6,di=[-62,-22],mn=-38,Li={x0:mn-1.75,x1:mn+1.75,gx:mn+6.75,g0:-11.65,g1:-8.65,top:-16.45,line:mn+5.75},En={x0:104,x1:166,z0:-14,z1:23},pi=(s,t,e)=>s+(t-s)*e,am=s=>new Qt(s),ie=(()=>{let t=[[1.7,0,.115],[7,.115,.115],[1.7,.115,0],[4,0,0],[1.2,0,-.08],[11.3,-.08,-.08],[1.2,-.08,0]],e=[[-46,0]],n=-46,i=0,r=[];for(let[o,a,l]of t){r.push(n);for(let c=1;c<=8;c++){let u=(c-1)/8,h=c/8;i+=o/8*pi(a,l,(u+h)/2),e.push([n+o*h,Math.abs(i)<.004?0:i])}n+=o}return{x0:-46,x1:n,P:e,crest:r[2],top:r[3],down:r[4],z0:32-Ve,z1:32+Ve}})();function hy(s){let t=ie.P;if(s<=ie.x0||s>=ie.x1)return 0;for(let e=1;e<t.length;e++)if(s<=t[e][0]){let[n,i]=t[e-1],[r,o]=t[e];return i+(o-i)*(s-n)/(r-n)}return 0}var of=(s,t)=>t>ie.z0-.5&&t<ie.z1+.5?hy(s):0;function Yc(s){let t=[],e=s.length;for(let n=0;n<e;n++){let[i,r,o]=s[n],[a,l]=s[(n+e-1)%e],[c,u]=s[(n+1)%e];if(!o){t.push([i,r]);continue}let h=Math.hypot(a-i,l-r),d=Math.hypot(c-i,u-r),f=(a-i)/h,p=(l-r)/h,x=(c-i)/d,m=(u-r)/d,g=i+(f+x)*o,_=r+(p+m)*o,M=Math.max(4,Math.round(o*1.6)),b=Math.atan2(-m,-x),E=Math.atan2(-p,-f),w=Math.atan2(Math.sin(E-b),Math.cos(E-b));for(let v=0;v<=M;v++){let S=b+w*v/M;t.push([g+Math.cos(S)*o,_+Math.sin(S)*o])}}return t}var af=(s,t,e,n,i)=>Yc([[s,t,i],[e,t,i],[e,n,i],[s,n,i]]);function Ks(s,t,e){let n=1e9,i=!1;for(let r=0,o=s.length-1;r<s.length;o=r++){let[a,l]=s[r],[c,u]=s[o],h=c-a,d=u-l,f=t-a,p=e-l,x=Math.max(0,Math.min(1,(f*h+p*d)/(h*h+d*d||1))),m=f-h*x,g=p-d*x;n=Math.min(n,m*m+g*g),l>e!=u>e&&t<(c-a)*(e-l)/(u-l)+a&&(i=!i)}return(i?-1:1)*Math.sqrt(n)}var _s=[];for(let s=0;s<2;s++)for(let t=0;t<2;t++){let e=gs[s]+Ve,n=gs[s+1]-Ve,i=xs[t]+Ve,r=xs[t+1]-Ve,o=af(e,i,n,r,Zi),a=Li,l=.55,c=s||t?o:Yc([[e,i,Zi],[n,i,Zi],[n,r,Zi],[a.x1+1.2,r,.6],[a.x1+1.2,a.g1+l,.3],[a.gx+l,a.g1+l,.3],[a.gx+l,a.g0-l,.3],[a.x1+l,a.g0-l,.3],[a.x1+l,a.top-l,.3],[a.x0-l,a.top-l,.3],[a.x0-l,r-2,.5],[a.x0-1.2,r,.6],[e,r,Zi]]);_s.push({full:o,poly:c})}var Ki=af(gs[0]-Ve,xs[0]-Ve,gs[2]+Ve,xs[2]+Ve,Zi+2*Ve),ta=af(En.x0,En.z0,En.x1,En.z1,1),lf=(()=>{let s=Li,t=-Ve+$n;return Yc([[s.x0,s.top,0],[s.x1,s.top,0],[s.x1,s.g0,1],[s.gx,s.g0,0],[s.gx,s.g1,0],[s.x1,s.g1,1],[s.x1,t,0],[s.x1,0,0],[s.x0,0,0],[s.x0,t,0]])})(),cf=(()=>{let s=[],t=Zi+Ve+.2;for(let n of xs)for(let i=0;i<2;i++){let r=n===0;s.push([gs[i]+(i&&r?Ii:t),n,gs[i+1]-(!i&&r?Ii:t),n])}for(let n of gs)for(let i=0;i<2;i++){let r=n===0;s.push([n,xs[i]+(i&&r?Ii:t),n,xs[i+1]-(!i&&r?Ii:t)])}let e=Zi+Ve;for(let[n,i]of[[0,0],[2,0],[0,2],[2,2]]){let r=n?-1:1,o=i?-1:1,a=gs[n]+r*e,l=xs[i]+o*e,c=null;for(let u=0;u<=8;u++){let h=Math.PI/2*u/8,d=[a-r*Math.cos(h)*e,l-o*Math.sin(h)*e];c&&s.push([...c,...d]),c=d}}return s})(),Zn=(()=>{let s=He,t=[[-62,32+s],[s,32+s],[s,-s],[-75+s,-s],[-75+s,-32+s],[-s,-32+s],[-s,32+s],[66,32+s]],e=[[...t[0],0]],n=[];for(let a=1;a<t.length-1;a++){let[l,c]=t[a],[u,h]=t[a-1],[d,f]=t[a+1],p=Math.hypot(u-l,h-c),x=Math.hypot(d-l,f-c),m=(u-l)/p,g=(h-c)/p,_=(d-l)/x,M=(f-c)/x,b=l+(m+_)*vs,E=c+(g+M)*vs,w=Math.atan2(-M,-_),v=Math.atan2(Math.sin(Math.atan2(-g,-m)-w),Math.cos(Math.atan2(-g,-m)-w));for(let S=0;S<=26;S++){let C=w+v*S/26;e.push([b+Math.cos(C)*vs,E+Math.sin(C)*vs,S?a-.5:a])}}e.push([...t.at(-1),t.length-1]);let i=[],r=0,o=0;for(let a=1;a<e.length;a++){let[l,c]=e[a-1],[u,h,d]=e[a],f=Math.hypot(u-l,h-c);for(;o<=r+f;){let p=(o-r)/f;i.push([pi(l,u,p),pi(c,h,p),d%1?d:d-1]),o+=.5}r+=f}return{P:i,len:r,leg:a=>i.findIndex(l=>l[2]===a),turn:a=>i.findIndex(l=>l[2]===a-.5)}})(),Gc={cy:45,on:12,ye:3};function Wc(s,t){let e=(s%Gc.cy+Gc.cy)%Gc.cy,n=Math.floor(e/15),i=e%15;return n!==t?0:i<Gc.on?2:1}var sf=class{constructor(){this.obs=[]}curb(t,e){if(t>En.x0-12)return-Ks(ta,t,e);let n=-Ks(Ki,t,e);for(let i of _s)n=Math.min(n,Ks(i.poly,t,e));return n}surface(t,e){if(t<-110||t>200||e<-75||e>75)return{ok:!1,rail:null,h:0};if(t>ie.x0&&t<ie.x1&&(Math.abs(e-ie.z0+.1)<.22||Math.abs(e-ie.z1-.1)<.22))return{ok:!1,rail:null,h:0};let n=this.curb(t,e);if(n>.1)return{ok:!0,h:of(t,e),road:{e:{hi:0}}};let i=Math.min(1,(.1-n)/.1);return{ok:!0,h:i*.1,road:null,raised:i<1,pave:!1}}nearest(){return null}each(){}},Vc=["#0a0f2a","#46528f","#17204d"],qc=class{constructor(t){this.c=t;let e=this.m=document.createElement("canvas"),n=this.k=4;this.o=[-100,-50],e.width=275*n,e.height=100*n;let i=e.getContext("2d");i.fillStyle=Vc[0],i.fillRect(0,0,e.width,e.height);let r=o=>{i.beginPath(),o.forEach(([a,l],c)=>i[c?"lineTo":"moveTo"]((a+100)*n,(l+50)*n)),i.closePath()};i.fillStyle=Vc[1],r(Ki),i.fill(),r(ta),i.fill(),i.fillStyle=Vc[2];for(let o of _s)r(o.poly),i.fill();i.strokeStyle="#ffb45c",i.lineWidth=5,i.lineJoin="round",i.setLineDash([9,7]),i.beginPath(),Zn.P.forEach(([o,a],l)=>i[l?"lineTo":"moveTo"]((o+100)*n,(a+50)*n)),i.stroke()}draw(t,e,n){let i=this.c.getContext("2d"),r=340;i.setTransform(1,0,0,1,0,0),i.fillStyle=Vc[0],i.fillRect(0,0,r,r),i.translate(r/2,r*.62),i.rotate(-n),i.scale(1.35,1.35),i.drawImage(this.m,-(t-this.o[0])*this.k,-(e-this.o[1])*this.k),i.setTransform(1,0,0,1,r/2,r*.62),i.fillStyle="#ff7a1a",i.strokeStyle="#0a0f2a",i.lineWidth=3,i.beginPath(),i.moveTo(0,-17),i.lineTo(12,13),i.lineTo(0,6),i.lineTo(-12,13),i.closePath(),i.stroke(),i.fill()}},tf="attribute vec3 color; varying vec3 vC,vW; void main(){ vC=color; vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",ef=`varying vec3 vC,vW; void main(){ float d=distance(vW,cameraPosition), g=fract(sin(dot(floor(vW.xz*3.),vec2(12.98,78.23)))*43758.5), g2=fract(sin(dot(floor(vW.xz*.6),vec2(12.98,78.23)))*43758.5);
 vec3 c=vC*(1.-.08*g*(1.-smoothstep(12.,50.,d))-.05*g2*(1.-smoothstep(60.,160.,d))); vec3 o=lit(c,vec3(0.,1.,0.))+c*uNight*vec3(.42,.36,.26)+c*vec3(1.35,1.25,1.05)*beam(vW)*(.12+uNight*.75); gl_FragColor=vec4(fogit(o,vW),1.); }`,nf="#f2b632",$i="#eef0ee",Qo="#4a4c50",ea=class{constructor(){this.p=[],this.c=[]}tri(t,e,n,i){for(let[r,o]of[t,e,n])this.p.push(r,of(r,o),o),this.c.push(i.r,i.g,i.b)}quad(t,e,n,i,r){this.tri(t,e,n,r),this.tri(t,n,i,r)}rect(t,e,n,i,r){r=am(r);let o=n>ie.x0&&t<ie.x1&&i>ie.z0&&e<ie.z1,a=o?Math.max(1,Math.ceil((n-t)/.4)):1;for(let l=0;l<a;l++){let c=pi(t,n,l/a),u=pi(t,n,(l+1)/a);this.quad([c,e],[u,e],[u,i],[c,i],r)}return this}line(t,e,n,i,r=!1){i=am(i);let o=t.length,a=t.map((l,c)=>{let u=t[r?(c+o-1)%o:Math.max(0,c-1)],h=t[r?(c+1)%o:Math.min(o-1,c+1)],d=h[0]-u[0],f=h[1]-u[1],p=Math.hypot(d,f)||1;return[-f/p,d/p]});for(let l=0;l<(r?o:o-1);l++){let c=(l+1)%o,u=t[l],h=t[c],d=Math.hypot(h[0]-u[0],h[1]-u[1]),f=Math.max(1,u[1]>ie.z0&&u[1]<ie.z1+1?Math.ceil(d/.4):1);for(let p=0;p<f;p++){let x=(m,g)=>[pi(u[0]+a[l][0]*g,h[0]+a[c][0]*g,m),pi(u[1]+a[l][1]*g,h[1]+a[c][1]*g,m)];this.quad(x(p/f,e),x((p+1)/f,e),x((p+1)/f,n),x(p/f,n),i)}}return this}mesh(t,e){let n=new he;n.setAttribute("position",new ee(this.p,3)),n.setAttribute("color",new ee(this.c,3));let i=new zt(n,t);return i.renderOrder=e,i.frustumCulled=!1,i}},rf=class{constructor(){this.c=document.createElement("canvas"),this.c.width=this.c.height=1024,this.g=this.c.getContext("2d"),this.x=this.y=this.h=0,this.p={g:[],v:[]}}cell(t,e,n){this.x+t>1024&&(this.x=0,this.y+=this.h+2,this.h=0);let i=this.g;i.save(),i.translate(this.x,this.y),i.beginPath(),i.rect(0,0,t,e),i.clip(),i.textAlign="center",i.textBaseline="middle",n(i,t,e),i.restore();let r=[this.x/1024,1-(this.y+e)/1024,(this.x+t)/1024,1-this.y/1024];return this.x+=t+2,this.h=Math.max(this.h,e),r}put(t,e,n){let i=new B;for(let[r,o]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])i.set(r-.5,o-.5,0).applyMatrix4(n),this.p[t].push(i.x,i.y,i.z,pi(e[0],e[2],r),pi(e[1],e[3],o))}floor(t,e,n,i,r,o){this.put("g",t,new kt().makeTranslation(e,of(e,n)+.012,n).multiply(new kt().makeRotationY(-o)).multiply(new kt().makeRotationX(-Math.PI/2)).scale(new B(i,r,1)))}sign(t,e,n,i,r,o,a){this.put("v",t,new kt().makeTranslation(e,n,i).multiply(new kt().makeRotationY(-a)).scale(new B(r,o,1)))}build(t){let e=new Qe(this.c);e.anisotropy=4;for(let n of["g","v"]){let i=new yo(new Float32Array(this.p[n]),5),r=new he;r.setAttribute("position",new wr(i,3,0)),r.setAttribute("uv",new wr(i,2,3));let o=new zt(r,Le("varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",`uniform sampler2D uT; varying vec2 vU; varying vec3 vW; void main(){ vec4 t=texture2D(uT,vU); if(t.a<.02||!gl_FrontFacing) discard; vec3 c=t.rgb/max(t.a,.001); vec3 o=lit(c,vec3(0.,1.,0.))*${n==="v"?".95":"1."}+c*uNight*.35+c*beam(vW)*uNight*.6; gl_FragColor=vec4(fogit(o,vW),t.a); }`,{uniforms:{uT:{value:e}},transparent:!0,depthWrite:!1,side:ue,...n==="g"?{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}:{}}));o.frustumCulled=!1,o.renderOrder=n==="g"?-6:3,t.add(o)}}},lm=(s,t,e)=>{let n=new Rr(s,{depth:t,bevelEnabled:!1,curveSegments:1});return n.rotateX(Math.PI/2),n.translate(0,t,0),n},cm=s=>new Ti(s.map(([t,e])=>new Pt(t,e))),Xc=class{constructor(t){let e=this.scene=new ci;e.matrixWorldAutoUpdate=!0,this.roads=new sf;let n=7,i=this.rnd=()=>(n=n*16807%2147483647)/2147483647;t.traverse(x=>{!this.sky&&x.isMesh&&x.renderOrder===6&&x.geometry.type==="SphereGeometry"&&(this.sky=new zt(x.geometry,x.material),this.sky.renderOrder=6,this.sky.frustumCulled=!1,e.add(this.sky))});let r=Le(tf,ef,{side:ue,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:16}),o=Le(tf,ef,{side:ue,depthWrite:!1}),a=new ea;a.rect(-100,-60,ie.x0,60,Qo).rect(ie.x0,-60,ie.x1,ie.z0,Qo).rect(ie.x0,ie.z0,ie.x1,ie.z1,Qo).rect(ie.x0,ie.z1,ie.x1,60,Qo).rect(ie.x1,-60,180,60,Qo),e.add(a.mesh(r,-8));let l=new Jt,c=new kt,u=cm([[-900,-900],[900,-900],[900,900],[-900,900]]);u.holes.push(new os(Ki.map(([x,m])=>new Pt(x,m))),new os(ta.map(([x,m])=>new Pt(x,m)))),l.add(lm(u,.1),c,"#7f9f63");for(let x of _s)l.add(lm(cm(x.poly),.1),c,"#7ba561");let h=new zt(l.geo(),Le(tf,ef,{side:ue}));h.frustumCulled=!1,h.renderOrder=-7,e.add(h);let d=new Jt,f=(x,m)=>{for(let g=0;g<x.length;g++){let[_,M]=x[g],[b,E]=x[(g+1)%x.length],w=Math.hypot(b-_,E-M);if(w<.01)continue;let v=-(E-M)/w*m,S=(b-_)/w*m;d.box((_+b)/2+v*.075,.06,(M+E)/2+S*.075,w+.04,.13,.15,"#c9c7c0",-Math.atan2(E-M,b-_))}},p=x=>{let m=0;return x.forEach(([g,_],M)=>{let[b,E]=x[(M+1)%x.length];m+=g*E-b*_}),m>0?1:-1};for(let x of _s)f(x.poly,p(x.poly));f(Ki,-p(Ki)),f(ta,-p(ta)),this.lines(e,o),this.props(e,d,i),this.signals(e),this.lotG=new Ce,e.add(this.lotG),this.pm=o,this.carG=qs("#ffffff"),this.cars=[],this.tcar={x:20,z:-32+He,th:Math.PI/2,s:0,v:0},this.tpath=this.loop(),e.updateMatrixWorld(!0)}lines(t,e){let n=new ea,i=$n-.06,r=$n+.06,o=Li,a=(f,p)=>{let x=(()=>{let m=0;return f.forEach(([g,_],M)=>{let[b,E]=f[(M+1)%f.length];m+=g*E-b*_}),m>0?-1:1})();return[x*p-.06,x*p+.06]};_s.forEach((f,p)=>{let[x,m]=a(f.full,$n);if(p)n.line(f.full,x,m,$i,!0);else{let g=f.full,_=g.findIndex(([v,S],C)=>S>-5&&g[(C+1)%g.length][1]>-5&&Math.abs(v-g[(C+1)%g.length][0])>20),M=g[_],b=g[(_+1)%g.length],E=[...g.slice(_+1),...g.slice(0,_+1)],w=Math.sign(b[0]-M[0]);n.line([[mn+w*2.75,M[1]],...E,[mn-w*2.75,M[1]]],x,m,$i)}});{let[f,p]=a(Ki,-$n);n.line(Ki,f,p,$i,!0)}for(let[f,p,x,m]of cf)n.line([[f,p],[x,m]],-.065,.065,nf);let l=lf.slice(0,-4),c=l.length;n.line([[o.x0,-Ve+$n],...l.slice(0),[o.x1,-Ve+$n]],-.07,.07,nf),n.rect(o.line-.075,o.g0+.15,o.line+.075,o.g1-.15,$i);let h=32+.07,d=32+Ve-$n-.06;n.rect(Zs-.25,h,Zs+.25,d,$i).rect(ms-.25,h,ms+.25,d,$i).rect(ie.x0+.85,h,ie.x0+1.15,d,$i).rect(ie.crest-1.15,h,ie.crest-.85,d,$i);for(let f of di)n.rect(f-.15,-32+.07,f+.15,-32+Ve-$n-.06,nf);for(let f=0;f<4;f++){let p=f*Math.PI/2,x=Math.round(Math.cos(p)),m=Math.round(Math.sin(p)),g=(_,M,b,E)=>{let w=(C,y)=>[C*x-y*m,C*m+y*x],v=w(_,M),S=w(b,E);n.rect(Math.min(v[0],S[0]),Math.min(v[1],S[1]),Math.max(v[0],S[0]),Math.max(v[1],S[1]),$i)};g(Ii,-Ve+$n+.06,Ii+.3,-.07);for(let _=-3.4;_<3.2;_+=.95)g(8.6,_+.1,10.6,_+.55)}n.rect(En.x0+4,-.05,En.x1-4,.05,"#8a8d92"),t.add(n.mesh(e,-5))}props(t,e,n){let i=this.at=new rf,r=new Jt,o=e,a="DoHyeonS, sans-serif",l=Math.PI/2,c=0,u=-l,h=Math.PI,d=(y,R=256,L=128,P="#fff",D=null,N=100)=>i.cell(R,L,z=>{D&&(z.fillStyle=D,z.fillRect(0,0,R,L)),z.fillStyle=P,z.font=`400 ${N}px ${a}`,z.fillText(y,R/2,L/2+N*.05)}),f=y=>i.cell(124,124,R=>{R.translate(62,62),y(R)}),p=(y,R,L)=>{y.fillStyle=L,y.beginPath(),y.arc(0,0,R,0,7),y.fill()},x=(y,R,L,P=62)=>{y.fillStyle=L,y.font=`700 ${P}px PlexKR, sans-serif`,y.fillText(R,0,4)},m={start:d("\uCD9C\uBC1C"),end:d("\uC885\uB8CC"),stop:d("\uC815\uC9C0"),accT:d("\uAC00\uC18D"),s20:f(y=>{p(y,60,"#d92b20"),p(y,47,"#fff"),x(y,"20","#15181c")}),m20:f(y=>{p(y,60,"#fff"),p(y,57,"#1c57b5"),x(y,"20","#fff",58),y.fillRect(-32,32,64,6)}),slow:f(y=>{y.fillStyle="#d92b20",y.beginPath(),y.moveTo(-60,-50),y.lineTo(60,-50),y.lineTo(0,56),y.fill(),y.fillStyle="#fff",y.beginPath(),y.moveTo(-42,-40),y.lineTo(42,-40),y.lineTo(0,34),y.fill(),y.fillStyle="#15181c",y.font="700 25px PlexKR, sans-serif",y.fillText("\uCC9C\uCC9C\uD788",0,-22)}),up:f(y=>{y.fillStyle="#d92b20",y.beginPath(),y.moveTo(-60,52),y.lineTo(60,52),y.lineTo(0,-56),y.fill(),y.fillStyle="#f7d038",y.beginPath(),y.moveTo(-43,42),y.lineTo(43,42),y.lineTo(0,-34),y.fill(),y.fillStyle="#15181c",y.beginPath(),y.moveTo(-28,36),y.lineTo(28,36),y.lineTo(28,12),y.fill()}),park:f(y=>{y.fillStyle="#1c57b5",y.fillRect(-58,-58,116,116),x(y,"P","#fff",92)}),arr:["l","r","s"].reduce((y,R)=>(y[R]=i.cell(100,200,L=>{L.translate(50,100),R==="r"&&L.scale(-1,1),L.fillStyle=L.strokeStyle="#fff",L.lineWidth=15,L.beginPath(),R==="s"?(L.moveTo(0,95),L.lineTo(0,-40),L.stroke(),L.beginPath(),L.moveTo(-27,-30),L.lineTo(27,-30),L.lineTo(0,-96),L.fill()):(L.moveTo(14,95),L.lineTo(14,-25),L.lineTo(-14,-25),L.stroke(),L.beginPath(),L.moveTo(-10,-62),L.lineTo(-10,12),L.lineTo(-48,-25),L.fill())}),y),{})};i.floor(m.start,Zs+2.2,32+He,2.2,1.9,l),i.floor(m.end,ms-2.6,32+He,2.2,1.9,l),i.floor(m.stop,ie.x0+3.6,32+He,2,1.8,l),i.floor(m.accT,di[0]+5,-32+He,2.2,2.2,l),i.floor(m.s20,ms-24,32+He,1.5,2.6,l),i.floor(m.arr.l,He,16.8,1.1,3.4,c),i.floor(m.arr.s,-He,-16.8,1.1,3.4,h),i.floor(m.arr.s,17,He*-1,1.1,3.4,u),i.floor(m.arr.r,22,He*-1,1.1,3.4,u),i.floor(m.arr.s,-17,He,1.1,3.4,l),i.floor(m.arr.r,mn+7,-He,1.1,3.4,u);let g=(y,R,L)=>o.box(y,L/2+.05,R,.07,L,.07,"#8d9297"),_=(y,R,L,P,D=2.1,N=.62)=>{g(R,L,D+.25),i.sign(y,R-Math.sin(P)*.06,D,L+Math.cos(P)*.06,N,N,P)},M=Ve+.7;_(m.s20,Zs-5,32+M,l),_(m.up,ie.x0-3,32+M,l),_(m.park,mn+4.4,-M,u),_(m.m20,di[0]-1.5,-32+M,l),_(m.s20,di[1]-8,-32+M,l),_(m.slow,ms-7,32+M,l);let b=(y,R,L,P)=>{let D=d(y,360,74,"#15181c","#f7c62f",52),N=Math.round(Math.abs(Math.cos(P))),z=Math.round(Math.abs(Math.sin(P))),F=Ve+.5;for(let K of[-1,1])o.box(R+N*K*F,2.25,L+z*K*F,.14,4.5,.14,"#8d9297");o.box(R,4.42,L,N?2*F:.12,.12,z?2*F:.12,"#8d9297");let X=1.7,U=R+Math.cos(P)*X,O=L+Math.sin(P)*X;o.box(U,3.98,O,N?3.4:.07,.7,z?3.4:.07,"#5c6167"),i.sign(D,U-Math.sin(P)*.06,3.98,O+Math.cos(P)*.06,3.4,.7,P)};b("\uCD9C\uBC1C \uCF54\uC2A4",Zs+.2,32,l),b("\uACBD\uC0AC\uB85C \uCF54\uC2A4",ie.x0-4.4,32,l),b("\uC2E0\uD638\uAD50\uCC28\uB85C",0,19.6,c),b("\uC9C1\uAC01\uC8FC\uCC28 \uCF54\uC2A4",mn+9,0,u),b("\uAC00\uC18D \uCF54\uC2A4",di[0]-.6,-32,l),b("\uC2E0\uD638\uAD50\uCC28\uB85C",0,-19.6,h),b("\uC885\uB8CC \uCF54\uC2A4",ms,32,l);{let y=[[ie.x0,0],...ie.P.map(([L,P])=>[L,P+.5]),[ie.x1,0]],R=()=>new Rr(new Ti(y.map(([L,P])=>new Pt(L,P))),{depth:.2,bevelEnabled:!1});for(let L of[ie.z0-.2,ie.z1]){o.add(R(),new kt().makeTranslation(0,0,L),"#c5c2ba");for(let P=0;P<ie.P.length-1;P+=2){let[D,N]=ie.P[P],[z,F]=ie.P[Math.min(P+2,ie.P.length-1)];z-D>.01&&o.bar(new B(D,N+.53,L+.1),new B(z,F+.53,L+.1),.1,P%4?"#24282e":"#f2b632")}}}this.heads=[],[[0,-1,c],[0,1,h],[-1,0,u],[1,0,l]].forEach(([y,R,L],P)=>{let D=Math.round(Math.cos(L)),N=Math.round(Math.sin(L)),z=11.4,F=y*z+D*4.3,X=R*z+N*4.3;o.box(F,2.1,X,.16,4.2,.16,"#6f757b"),o.box(F-D*1.4,3.95,X-N*1.4,Math.abs(D)*2.8+.1,.1,Math.abs(N)*2.8+.1,"#6f757b");let U=F-D*2.1,O=X-N*2.1;o.box(U,3.62,O,Math.abs(D)*1.62+.16,.46,Math.abs(N)*1.62+.16,"#22262b"),this.heads.push({x:U-y*.13,z:O-R*.13,rx:D,rz:N,th:L,ap:P<2?P:2})});let E="#d9d8d2",w="#4d6474";o.box(-42,5.4,54,46,10.8,12,E).box(-42,11,54,47,.5,13,"#8c9197").box(-42,.9,47.7,46.2,1.8,.4,"#8b7a6a");for(let y=0;y<3;y++)for(let R=0;R<14;R++)(y||Math.abs(R-6.5)>1.5)&&(o.box(-62.8+R*3.2,2.9+y*3.2,47.96,2.2,1.5,.1,w),n()<.55&&r.box(-62.8+R*3.2,2.9+y*3.2,47.9,2.1,1.4,.02,"#ffdf9a"));o.box(-42,3.2,46.6,9,.3,3,"#7b8086").box(-45.8,1.6,45.4,.25,3.2,.25,"#8c9197").box(-38.2,1.6,45.4,.25,3.2,.25,"#8c9197").box(-42,1.4,47.8,6,2.7,.1,"#2d3a46"),i.sign(d("\uAD11\uC548 \uC6B4\uC804\uBA74\uD5C8\uC2DC\uD5D8\uC7A5",620,90,"#13204d","#eef0ee",66),-42,11.9,47.6,13,1.9,h),o.box(12,3.2,44,3.4,6.4,3.4,E).box(12,7.4,44,5.6,2.2,5.6,"#3f5361").box(12,8.7,44,6.2,.35,6.2,"#8c9197").box(12,6.25,44,6,.25,6,"#8c9197"),r.box(12,7.3,41.16,5,1.3,.02,"#ffdf9a"),o.box(44,3,47,34,.25,6,"#5d7f9c");for(let y=0;y<6;y++)o.box(28+y*6.4,1.5,49.6,.16,3,.16,"#8c9197").box(28+y*6.4,1.5,44.4,.16,3,.16,"#8c9197");o.box(135,4.2,-26,58,8.4,18,"#e4e1da").box(135,7.4,-16.9,58.2,1.6,.3,"#2a6d4b").box(135,1.7,-16.9,26,3.2,.1,"#3a4d5a"),r.box(135,1.9,-16.82,25.6,2.6,.02,"#ffe7b0"),i.sign(d("\uAD11\uC548\uB9C8\uD2B8",300,90,"#fff","#2a6d4b",74),135,7.45,-16.68,5.2,1.5,c);for(let y of[108,135,162])o.box(y,3,13,.14,6,.14,"#6f757b").box(y,6,13,1.6,.1,.3,"#8d9297"),r.box(y,5.93,13,1.4,.04,.24,"#fff1c8");for(let[y,R]of[[-60,-38.5],[-30,-38.5],[20,-38.5],[55,-38.5],[-81.5,-12],[-81.5,16],[81.5,-12],[81.5,16],[-6,14],[6,-14],[30,5],[-55,5]])o.box(y,3.6,R,.13,7.2,.13,"#6f757b").box(y,7.2,R,1.4,.1,.24,"#8d9297"),r.box(y,7.13,R,1.2,.04,.2,"#fff1c8");let v=(y,R,L)=>{o.box(y,L*.7,R,.22*L,1.5*L,.22*L,"#6b5642");let P=new Fs(1.15*L,0),D=["#4f8447","#5c9150","#46793f","#6a9a52"][n()*4|0];o.add(P,new kt().makeRotationY(n()*6).setPosition(y,2.3*L,R),D),o.add(P,new kt().makeRotationY(n()*6).scale(new B(.7,.7,.7)).setPosition(y+.4*L,3.2*L,R),D)};for(let y=0;y<46;y++){let R=-110+y*6.8+n()*3;v(R,-42-n()*6,.9+n()*.5),(R<-70||R>66&&R<98)&&v(R,44+n()*8,.9+n()*.5)}for(let y=0;y<16;y++)v(-84-n()*7,-38+y*5,.9+n()*.5),v(87+n()*9,-38+y*5,.9+n()*.5);for(let[y,R]of[[-60,-22],[-52,-14],[-22,-22],[-16,-12],[-50,14],[-28,12],[-14,20],[18,-20],[38,-14],[58,-22],[22,12],[44,18],[60,12]])v(y,R,.6+n()*.25);for(let y=0;y<70;y++){let R=y/70*Math.PI*2;o.box(40+Math.cos(R)*178,1,Math.sin(R)*76,.1,2,.1,"#aab0b5")}for(let y=0;y<44;y++){let R=y/44*Math.PI*2+n()*.08,L=230+n()*330,P=36+n()*62,D=20+Math.cos(R)*L,N=Math.sin(R)*L,z=24+n()*22,F=-R+l+(n()-.5)*.5;o.box(D,P/2,N,z,P,12,["#d8d6cf","#cfd3d6","#e0dbd0","#c9ccd2"][y%4],F);for(let X=4;X<P-3;X+=3.2)if(o.box(D,X,N,z*.92,1.3,12.2,"#74889a",F),n()<.8)for(let U=0;U<3;U++){let O=(n()-.5)*z*.8;r.box(D+Math.cos(F)*O,X,N-Math.sin(F)*O,2,1.1,12.5,"#ffd98c",F)}o.box(D,P+1.4,N,z*.3,2.8,6,"#aeb1b4",F)}for(let y=0;y<16;y++){let R=y/16*Math.PI*2+n()*.2,L=900+n()*500,P=260+n()*240;o.add(new Vi(P,110+n()*150,9,1),new kt().makeRotationY(n()*3).setPosition(Math.cos(R)*L,50,Math.sin(R)*L),["#55784f","#4d7049","#5d8056"][y%3])}let S=new zt(o.geo(),sn({side:ue}));S.frustumCulled=!1,t.add(S),this.shm=new ln({uniforms:zr.uniforms,vertexShader:zr.vertexShader.replace("p.y=.02","p.y=.115"),fragmentShader:zr.fragmentShader,transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:0,stencilFunc:Yo,stencilZPass:Xo,side:ue,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-6});let C=this.sh=new zt(S.geometry,this.shm);C.frustumCulled=!1,C.renderOrder=-4,C.layers.set(1),t.add(C),this.glow=new zt(r.geo(),un()),this.glow.frustumCulled=!1,t.add(this.glow),i.build(t)}signals(t){let e=new Ns(.155,14),n=new Float32Array([-.13,0,0,0,-.12,0,0,.12,0,0,-.045,0,.13,-.045,0,.13,.045,0,0,-.045,0,.13,.045,0,0,.045,0]),i=new he;i.setAttribute("position",new Ee(n,3)),i.setAttribute("normal",new Ee(new Float32Array(27),3));for(let o of[e,i])o.setAttribute("color",new Ee(new Float32Array(o.attributes.position.count*3).fill(1),3));this.lamp=new je(e,un({side:ue}),12),this.arrow=new je(i,un({side:ue}),4);let r=new kt;this.heads.forEach((o,a)=>{let l=c=>r.makeRotationY(-o.th).setPosition(o.x+o.rx*(c-1.5)*.4,3.62,o.z+o.rz*(c-1.5)*.4);this.lamp.setMatrixAt(a*3,l(0)),this.lamp.setMatrixAt(a*3+1,l(1)),this.arrow.setMatrixAt(a,l(2)),this.lamp.setMatrixAt(a*3+2,l(3))}),this.sk="";for(let o of[this.lamp,this.arrow])o.frustumCulled=!1,t.add(o);this.setSignals(0)}setSignals(t){let e=[0,1,2].map(r=>Wc(t,r)),n=e.join();if(n===this.sk)return;this.sk=n;let i=new Qt;this.heads.forEach((r,o)=>{let a=e[r.ap];this.lamp.setColorAt(o*3,i.set(a?"#3a1512":"#ff3524")),this.lamp.setColorAt(o*3+1,i.set(a===1?"#ffc21f":"#3a2f10")),this.arrow.setColorAt(o,i.set(a===2?"#35ff9a":"#0f2a1e")),this.lamp.setColorAt(o*3+2,i.set(a===2?"#35ff9a":"#0f2a1e"))}),this.lamp.instanceColor.needsUpdate=this.arrow.instanceColor.needsUpdate=!0}loop(){let t=Yc([[He,-32+He,vs],[75-He,-32+He,vs],[75-He,-He,vs],[He,-He,vs]]).reverse(),e=0,n=t.map((i,r)=>{let o=t[(r+1)%t.length],a=e;return e+=Math.hypot(o[0]-i[0],o[1]-i[1]),a});return{P:t,cum:n,len:e}}setLot(t,e,n){for(let d of[...this.lotG.children])this.lotG.remove(d),d.userData.keep||d.geometry.dispose();let i=new ea;for(let d of e)i.rect(...d);if(n){let[d,f,p,x]=n;i.line([[d,f],[p,f],[p,x],[d,x]],.1,.18,"#ff7a1a",!0)}i.p.length&&this.lotG.add(i.mesh(this.pm,-5));let r=[[33,47],[39,47],[52,47],[58,47]].map(([d,f])=>({x:d,z:f,th:0,c:"#f4c430"}));t=[...t,...r],this.roads.obs=t.map(d=>({x:d.x,z:d.z,th:d.th,hl:2.3,hw:.91})),this.mb||(this.mb=[sn({side:ue}),sn({side:ue})]);let o=t.length+1,a=new je(this.carG.body,this.mb[0],o),l=new je(this.carG.glass,this.mb[1],o),c=new je(this.carG.body,this.shm,o),u=new kt,h=new Qt;t.forEach((d,f)=>{u.makeRotationY(-d.th).setPosition(d.x,0,d.z);for(let p of[a,l,c])p.setMatrixAt(f,u);a.setColorAt(f,h.set(d.c))}),a.setColorAt(o-1,h.set("#f4c430")),this.inst=[a,l,c],this.ti=o-1;for(let d of this.inst)d.frustumCulled=!1,d.userData.keep=!0,this.lotG.add(d);c.layers.set(1),c.renderOrder=-4,this.moveCar(0,null),this.lotG.updateMatrixWorld(!0)}moveCar(t,e){let n=this.tcar,{P:i,cum:r,len:o}=this.tpath,a=f=>{f=(f%o+o)%o;let p=r.length-1;for(;p&&r[p]>f;)p--;let x=i[p],m=i[(p+1)%i.length],g=Math.hypot(m[0]-x[0],m[1]-x[1])||1;return[pi(x[0],m[0],(f-r[p])/g),pi(x[1],m[1],(f-r[p])/g)]},l=4.6,c=!Wc(this.time||0,2);if(n.x>14&&n.x<24&&Math.abs(n.z+He)<1&&c&&(l=Math.min(l,Math.max(0,(n.x-Ii-3)*.6))),e){let f=e.x-n.x,p=e.z-n.z,x=f*Math.sin(n.th)-p*Math.cos(n.th),m=Math.abs(f*Math.cos(n.th)+p*Math.sin(n.th));x>0&&x<14&&m<2.4&&(l=Math.min(l,Math.max(0,(x-6.5)*.6)))}n.v+=Math.max(-4*t,Math.min(1.2*t,l-n.v)),n.s+=n.v*t;let u=a(n.s-1.3),h=a(n.s+1.3);n.x=(u[0]+h[0])/2,n.z=(u[1]+h[1])/2,n.th=Math.atan2(h[0]-u[0],-(h[1]-u[1]));let d=new kt().makeRotationY(-n.th).setPosition(n.x,0,n.z);for(let f of this.inst)f.setMatrixAt(this.ti,d),f.instanceMatrix.needsUpdate=!0}update(t,e,n){this.time=e,this.setSignals(e),this.moveCar(t,n),this.glow.visible=fe.uNight.value>.2,this.sh.visible=this.inst[2].visible=fe.uSh.value.z>0}collide(t){let e=this.tcar,n=o=>{let a=Math.sin(o.th),l=Math.cos(o.th);return{x:o.x,z:o.z,f:[a,-l],r:[l,a],hl:2.3,hw:.91}},i=n(t),r=null;for(let o of[...this.roads.obs,e]){if(Math.hypot(o.x-t.x,o.z-t.z)>5.2)continue;let a=n(o),l=t.x-o.x,c=t.z-o.z,u=1e9,h=0,d=0;for(let[f,p]of[i.f,i.r,a.f,a.r]){let x=_=>_.hl*Math.abs(_.f[0]*f+_.f[1]*p)+_.hw*Math.abs(_.r[0]*f+_.r[1]*p),m=l*f+c*p,g=x(i)+x(a)-Math.abs(m);if(g<u){u=g;let _=Math.sign(m)||1;h=f*_,d=p*_}}if(u>0&&(!r||u>r.pen)){let f=-(h*i.f[0]+d*i.f[1]);r={nx:h,nz:d,pen:u,arm:Math.abs(f)>.7?Math.sign(f)*2.2:Math.max(-2,Math.min(2,(o.x-t.x)*i.f[0]+(o.z-t.z)*i.f[1])),ov:0}}}return r}};var Ji=Math.PI/2,hf=2.29,uy=[1.38,1.38,-1.32,-1.32],hm=[-.84,.84,-.84,.84],um=s=>Math.atan2(Math.sin(s),Math.cos(s)),S2=Zn.P.map((s,t)=>t/2),$c=[0,1,2,3,4,5,6,7].map(s=>Zn.leg(s)/2),fy=[0,1,2,3,4,5,6].map(s=>s?Zn.turn(s)/2:0),Zc={1:-1,2:-1,3:1,5:1,6:-1},dy={1:"\uB2E4\uC74C \uC0BC\uAC70\uB9AC\uC5D0\uC11C \uC88C\uD68C\uC804",2:"\uC2E0\uD638\uB97C \uBCF4\uACE0 \uC88C\uD68C\uC804",3:"\uAE38 \uB05D\uC5D0\uC11C \uC6B0\uD68C\uC804",5:"\uB2E4\uC74C \uC0BC\uAC70\uB9AC\uC5D0\uC11C \uC6B0\uD68C\uC804",6:"\uAE38 \uB05D\uC5D0\uC11C \uC88C\uD68C\uC804"},na=[{n:"\uC9C1\uAC01\uC8FC\uCC28",d:"\uC2DC\uD5D8\uACFC \uB611\uAC19\uC740 T\uC790 \uCF54\uC2A4",h:"\uD655\uC778\uC120\uC5D0 \uB4B7\uBC14\uD034 \uB2FF\uAE30"},{n:"\uD6C4\uBA74\uC8FC\uCC28",d:"\uB9C8\uD2B8\uC5D0\uC11C \uB4A4\uB85C \uB123\uAE30"},{n:"\uC804\uBA74\uC8FC\uCC28",d:"\uB9C8\uD2B8\uC5D0\uC11C \uC55E\uC73C\uB85C \uB123\uAE30"},{n:"\uD3C9\uD589\uC8FC\uCC28",d:"\uAE38\uAC00\uC5D0 \uC120 \uCC28 \uC0AC\uC774\uC5D0 \uB123\uAE30"}],uf=["\uC26C\uC6C0","\uBCF4\uD1B5","\uC5B4\uB824\uC6C0"],ff=Math.round(Zn.len/(15/3.6)+40+120+300),py=(s,t,[e,n,i,r])=>{let o=i-e,a=r-n,l=Math.max(0,Math.min(1,((s-e)*o+(t-n)*a)/(o*o+a*a)));return Math.hypot(s-e-o*l,t-n-a*l)},Js=s=>`${Math.floor(Math.max(0,s)/60)}:${String(Math.floor(Math.max(0,s)%60)).padStart(2,"0")}`,Kc=class{constructor(t,e){this.c=t,this.k=e,this.guide=this.title="",this.limit=20}get test(){return this.kind==="exam"}get route(){return this.kind!=="park"}begin(t,e,n,i={}){Object.assign(this,{kind:t,type:i.type||0,level:i.level??1,car:e,st:n,ph:"ready",t:0,wait:0,score:100,log:[],s:0,over:null,belt:!1,lampOn:!1,arm:{},cd:{},turned:{},sigT:{"-1":-9,1:-9},ops:null,op:null,hill:{t:0,ok:!1,max:-1e9,back:0},acc:0,sig:{},bay:{n:0},sd:{on:!1,done:!1},off:0,hits:0,moves:0,lastG:"",parkT:0,overT:0,tip:0}),n.sig=0,n.haz=n.wip=n.hb=n.pb=!1,n.lights=!!i.dark,e.engine=!1,e.rpm=0,e.gear="P",e.cond=100,e.odo=0,this.route?(this.c.setLot(this.scenery(),this.stalls(2.5).lines),this.put(Zn.P[0][0],Zn.P[0][1],Ji),this.sdAt=[$c[2]+52,$c[5]+40,$c[6]+18][Math.random()*3|0]):this.setPark(),this.title=t==="exam"?"\uAE30\uB2A5\uC2DC\uD5D8":t==="course"?"\uCF54\uC2A4 \uC5F0\uC2B5":na[this.type].n}put(t,e,n){let i=this.c.roads.surface(t,e);this.car.reset(t,i.h,e,n)}say(t){this.k.say(t)}stalls(t){let e=[],n=[],i="#eef0ee",o=Math.floor(54/t);for(let a=0;a<=o;a++){let l=108+a*t;e.push([l-.06,3.25,l+.06,8.25,i],[l-.06,-8.25,l+.06,-3.25,i]),a<o&&n.push(l+t/2)}return e.push([108,8.19,108+o*t,8.31,i],[108,-8.31,108+o*t,-8.19,i]),{lines:e,xs:n}}scenery(t=-1,e=2.5){let{xs:n}=this.stalls(e),i=["#e8ebee","#23262b","#8a9098","#c9ccd0","#2456a6","#b3202a","#dcd7ca"],r=a=>{let l=Math.sin(a*12.98+this.type*3+this.level)*43758.5;return l-Math.floor(l)},o=[];return n.forEach((a,l)=>{for(let c of[0,1]){let u=c&&Math.abs(l-t)===1;c&&l===t||!u&&r(l*2+c)>.72||o.push({x:a+(r(l+c*50)-.5)*.16,z:(c?5.75:-5.75)+(r(l+9+c)-.5)*.3,th:(r(l+c*31)>.35?c?0:Math.PI:c?Math.PI:0)+(r(l+77)-.5)*.03,c:i[r(l*3+c)*i.length|0]})}}),o}setPark(){let t=this.type,e=this.level,n=[2.8,2.5,2.35][e],i,r,o=null;if(t===0)i=this.scenery(),r=this.stalls(2.5).lines,this.put(-22,-He,-Ji),this.goal=null;else if(t<3){let a=this.stalls(n),l=Math.floor(a.xs.length*.5),c=a.xs[l];i=this.scenery(l,n),r=a.lines,o=[c-n/2,3.25,c+n/2,8.25],this.put(c-15,t===1?.3:-1,Ji)}else{let a=[8,7,6.2][e],l=136,c=En.z1-1.12;i=[...this.scenery(),{x:l+a/2+2.5,z:c,th:Ji,c:"#c9ccd0"},{x:l-a/2-2.5,z:c,th:Ji+.02,c:"#2456a6"},{x:l+a/2+8.4,z:c,th:Ji,c:"#23262b"}],r=[...this.stalls(2.5).lines];for(let u of[l-a/2,l+a/2])r.push([u-.06,En.z1-2.2,u+.06,En.z1-.1,"#eef0ee"]);r.push([l-a/2-6,En.z1-2.26,l+a/2+12,En.z1-2.14,"#eef0ee"]),o=[l-a/2,En.z1-2.2,l+a/2,En.z1],this.put(l-15,En.z1-3.6,Ji)}this.goal=o,this.c.setLot(i,r,o)}minus(t,e){this.score=Math.max(0,this.score-t),this.log.push({n:t,m:e,t:this.t}),this.k.toast(`${e}  -${t}\uC810`,!0),this.k.tone("bad")}fail(t){this.over||(this.test?(this.over="fail",this.log.push({n:0,m:t,t:this.t,dq:!0}),this.k.tone("fail"),this.say(`${t}. \uC2E4\uACA9\uC785\uB2C8\uB2E4.`),this.end(t)):this.t-(this.cd["f"+t]??-99)>6&&(this.cd["f"+t]=this.t,this.log.push({n:0,m:t,t:this.t,dq:!0}),this.k.toast(`\uC2DC\uD5D8\uC774\uB77C\uBA74 \uC2E4\uACA9: ${t}`,!0),this.k.tone("bad")))}end(t){let e=!t&&this.score>=80;this.over=e?"pass":"fail",t||(this.k.tone(e?"pass":"fail"),this.say(this.test?e?`${this.score}\uC810, \uD569\uACA9\uC785\uB2C8\uB2E4.`:`${this.score}\uC810, \uBD88\uD569\uACA9\uC785\uB2C8\uB2E4.`:"\uCF54\uC2A4 \uC5F0\uC2B5\uC744 \uB9C8\uCCE4\uC2B5\uB2C8\uB2E4.")),this.k.done({kind:this.kind,ok:e,why:t,score:this.score,log:this.log,t:this.t})}once(t,e){let n=this.arm;if(e){let i=!n[t];return n[t]=1,n[t+"t"]=this.t,i}return n[t]&&this.t-n[t+"t"]>1&&(n[t]=0),!1}hit(t){if(!this.over){if(this.route){this.fail("\uCDA9\uB3CC");return}this.t-(this.cd.hit??-9)>1&&(this.cd.hit=this.t,this.hits++,this.k.toast("\uBD80\uB52A\uD614\uC5B4\uC694",!0),this.k.tone("bad"))}}n(t){return this.k.key(t)}key(t,e){return this.touch?`${{\uC548\uC804\uB760:"\uC0AC\uB78C \uBAA8\uC591",\uC2DC\uB3D9:"\uC804\uC6D0 \uBAA8\uC591",\uBE44\uC0C1\uB4F1:"\uC0BC\uAC01\uD615"}[e]||""} ${e} \uBC84\uD2BC\uC73C\uB85C`:`${this.n(t)} \uD0A4\uB85C`}setBelt(){this.belt=!this.belt,this.k.toast(this.belt?"\uC548\uC804\uB760\uB97C \uB9F8\uC5B4\uC694":"\uC548\uC804\uB760\uB97C \uD480\uC5C8\uC5B4\uC694")}update(t,e,n){if(this.over)return;this.touch=n,this.t+=t;let{car:i,st:r}=this,o=Math.sin(i.th),a=Math.cos(i.th);this.v=Math.abs(i.v)*3.6,this.bx=i.x+o*hf,this.bz=i.z-a*hf,this.inp=e,this.wh=uy.map((l,c)=>[i.x+o*l+a*hm[c],i.z-a*l+o*hm[c]]),this.rearX=i.x-o*1.32,this.rearZ=i.z+a*1.32,r.sig&&(this.sigT[r.sig]=this.t),e.hand&&this.v<.3?this.handT=(this.handT||0)+t:e.hand||(this.handT=0),this.route?this.runExam(t):this.runPark(t)}sign(t,e=2){return this.t-this.sigT[t]<e}runExam(t){let{car:e,st:n}=this;if(this.ph==="ready"){if(this.guide=this.belt?e.engine?"":`${this.key("engine","\uC2DC\uB3D9")} \uC2DC\uB3D9\uC744 \uAC70\uC138\uC694`:`${this.key("belt","\uC548\uC804\uB760")} \uC548\uC804\uB760\uB97C \uB9E4\uC138\uC694`,this.t=0,!this.guide){this.ph="ops",this.wait=2.6,this.say("\uC2DC\uD5D8\uC744 \uC2DC\uC791\uD569\uB2C8\uB2E4. \uC548\uB0B4\uC5D0 \uB530\uB77C \uC870\uC791\uD558\uC138\uC694."),this.guide="\uC548\uB0B4\uC5D0 \uB530\uB77C \uC870\uC791\uD558\uC138\uC694";let r=["light","sig","wiper","gear"];for(let o=3;o;o--){let a=Math.random()*(o+1)|0;[r[o],r[a]]=[r[a],r[o]]}this.ops=r.slice(0,3)}return}if(this.test&&!this.belt)return this.fail("\uC548\uC804\uB760 \uBBF8\uCC29\uC6A9");if(this.ph!=="end"&&this.once("stall",!e.engine)&&this.ph!=="ready"&&this.minus(5,"\uC2DC\uB3D9 \uAEBC\uC9D0"),this.once("rpm",e.rpm>4e3)&&this.minus(5,"\uC5D4\uC9C4 \uD68C\uC804\uC218 4,000 \uCD08\uACFC"),this.ph==="ops"){this.runOps(t);return}if(this.t>ff+this.overT+5&&(this.overT+=5,this.minus(3,"\uC9C0\uC815 \uC2DC\uAC04 \uCD08\uACFC")),this.lines(),this.over)return;if(this.ph==="go"){this.wait-=t,this.guide=this.v<1?`\uC67C\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uACE0 \uCD9C\uBC1C\uD558\uC138\uC694  ${Math.ceil(Math.max(0,this.wait))}`:"\uCD9C\uBC1C\uC120\uC744 \uC9C0\uB098\uC138\uC694",this.wait<0&&(this.wait=1e9,this.fail("30\uCD08 \uC548\uC5D0 \uCD9C\uBC1C\uD558\uC9C0 \uBABB\uD568")),this.bx>Zs&&(this.ph="run",this.sign(-1,5)||this.minus(5,"\uCD9C\uBC1C\uD560 \uB54C \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C"));return}if(this.progress(t),this.over)return;let i=this.s;this.guide="",this.hillStep(t),this.turns(),this.signal(t),this.bayStep(t),this.accel(),this.sudden(t),!this.over&&(this.once("spd",this.v>20.6&&!this.inAcc)&&this.minus(3,"\uC2DC\uC18D 20 km \uCD08\uACFC"),i>$c[6]+4&&(this.title="\uC885\uB8CC \uCF54\uC2A4",this.guide||(this.guide=this.sign(1,1)?"\uC885\uB8CC\uC120\uC744 \uC9C0\uB098\uC138\uC694":"\uC624\uB978\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uACE0 \uC885\uB8CC\uC120\uC744 \uC9C0\uB098\uC138\uC694"),this.once("fin",!0)&&this.say("\uC885\uB8CC \uC9C0\uC810\uC785\uB2C8\uB2E4. \uC6B0\uCE21 \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uC138\uC694."),this.bx>ms&&(this.sign(1,3)||this.minus(5,"\uC885\uB8CC\uD560 \uB54C \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C"),this.sd.on&&!this.sd.done&&!this.sd.failed&&this.minus(10,"\uB3CC\uBC1C\uC0C1\uD669 \uB300\uCC98"),this.ph="end",this.end())))}runOps(t){let{car:e,st:n}=this;if(Math.abs(e.v)>.6&&this.once("roll",!0)&&this.k.toast("\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uACE0 \uC788\uC73C\uC138\uC694"),!this.op){if((this.wait-=t)>0)return;let o=this.ops.shift();if(!o){this.ph="go",this.wait=30,n.sig=0,this.say("\uCD9C\uBC1C\uD558\uC138\uC694.");return}let a=Math.random()<.5?-1:1,l={light:["\uC804\uC870\uB4F1\uC744 \uCF1C\uACE0 \uC0C1\uD5A5\uB4F1\uC744 \uCF30\uB2E4\uAC00 \uB044\uC138\uC694",`${this.n("light")} \uC804\uC870\uB4F1, ${this.n("high")} \uC0C1\uD5A5\uB4F1`],sig:[`${a<0?"\uC67C\uCABD":"\uC624\uB978\uCABD"} \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uC138\uC694`,this.n(a<0?"left":"right")],wiper:["\uC640\uC774\uD37C\uB97C \uCF1C\uC138\uC694",this.n("wiper")],gear:["\uAE30\uC5B4\uB97C D\uB85C \uBC14\uAFE8\uB2E4\uAC00 \uB2E4\uC2DC P\uB85C \uBC14\uAFB8\uC138\uC694",`\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uACE0 ${this.n("gD")}, \uADF8\uB2E4\uC74C ${this.n("gP")}`]}[o];this.op={id:o,d:a,t:12,a:0,m:l[0],key:l[1]},n.sig=0,this.st.wip=!1,this.st.hb=!1,this.say(l[0]+".")}let i=this.op;i.t-=t,this.guide=`${i.m}${this.touch?"":` (${i.key})`}  ${Math.ceil(Math.max(0,i.t))}`;let r=!1;i.id==="light"?(n.lights&&this.st.hb&&(i.a=1),r=i.a&&!this.st.hb):i.id==="sig"?r=n.sig===i.d:i.id==="wiper"?r=this.st.wip:(e.gear==="D"&&(i.a=1),r=i.a&&e.gear==="P"),(r||i.t<0)&&(r?this.k.tone("ok"):this.minus(5,{light:"\uC804\uC870\uB4F1 \uC870\uC791",sig:"\uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC870\uC791",wiper:"\uC640\uC774\uD37C \uC870\uC791",gear:"\uAE30\uC5B4 \uC870\uC791"}[i.id]+" \uBABB \uD568"),this.op=null,this.wait=1.6,this.guide=r?"\uC88B\uC544\uC694":"",this.opEnd=!0),this.opEnd&&!this.op&&(this.opEnd=!1,i.id==="wiper"&&setTimeout(()=>this.st.wip=!1,1500))}progress(t){if(this.bay.in)return;let{car:e}=this,n=Zn.P,i=Math.round(this.s*2),r=i,o=1e9;for(let l=Math.max(0,i-16);l<Math.min(n.length,i+24);l++){let c=Math.hypot(n[l][0]-e.x,n[l][1]-e.z)+Math.abs(l-i)*.002;c<o&&(o=c,r=l)}this.s=r/2,this.k0=n[r][2];let a=Math.abs(e.x-mn)<9&&e.z<2&&e.z>-20&&this.k0===2;o>4.5&&!a?(this.off+=t,this.off>.5&&(this.off=-4,this.test?this.fail("\uCF54\uC2A4 \uC774\uD0C8"):this.k.toast(this.touch?"\uCF54\uC2A4\uB97C \uBC97\uC5B4\uB0AC\uC5B4\uC694":`\uCF54\uC2A4\uB97C \uBC97\uC5B4\uB0AC\uC5B4\uC694. ${this.n("road")} \uD0A4\uB97C \uB204\uB974\uBA74 \uB3CC\uC544\uAC00\uC694`,!0))):this.off>0&&(this.off=0)}back(){let{car:t}=this;if(!this.route){this.setPark();return}if(this.test||this.ph!=="run")return;let e=Math.max(4,Math.round(this.s*2)-6),n=Zn.P[e],i=Zn.P[Math.min(e+1,Zn.P.length-1)];this.put(n[0],n[1],Math.atan2(i[0]-n[0],-(i[1]-n[1]))),this.bay.in=!1,this.s=e/2,this.hill.max=-1e9}lines(){let t=!1,e=!1,n=!1,i=(r,o)=>Math.abs(r-mn)<3.4&&o<-2.4&&o>-8.25||r>Li.x0-1.4&&r<Li.gx+1.4&&o<=-5&&o>Li.top-1.4;for(let[r,o]of this.wh){if(this.c.roads.curb(r,o)<.03&&(n=!0),i(r,o)){o<-Ve+.1&&Ks(lf,r,o)>-.1&&(e=!0);continue}let a=-Ks(Ki,r,o);for(let l of _s)a=Math.min(a,Ks(l.full,r,o));if(a<$n+.13)t=!0;else for(let l of cf)if(py(r,o,l)<.14){t=!0;break}}n&&!this.onHill()?this.once("curb",!0)&&this.fail("\uBC14\uD034\uAC00 \uC5F0\uC11D\uC5D0 \uB2FF\uC74C"):this.once("curb",!1),!this.over&&(this.once("lane",t)&&this.minus(15,"\uCC28\uB85C \uC774\uD0C8(\uC120 \uBC1F\uC74C)"),this.once("bayl",e)&&(this.kind==="park"?(this.hits++,this.k.toast("\uAC80\uC9C0\uC120\uC744 \uBC1F\uC558\uC5B4\uC694",!0),this.k.tone("bad")):this.minus(10,"\uC9C1\uAC01\uC8FC\uCC28 \uAC80\uC9C0\uC120 \uC811\uCD09")))}onHill(){return this.car.x>ie.x0&&this.car.x<ie.x1&&this.car.z>28}hillStep(t){if(this.k0!==0)return;let e=this.hill,n=this.bx,i=ie.x0+1,r=ie.crest-1;if(!(n<ie.x0-9)&&!(n>ie.x1+hf)){if(this.title="\uACBD\uC0AC\uB85C \uCF54\uC2A4",this.once("hs",!0)&&this.say("\uACBD\uC0AC\uB85C \uAD6C\uAC04\uC785\uB2C8\uB2E4. \uC815\uC9C0 \uAD6C\uAC04\uC5D0 \uBA48\uCD94\uC138\uC694."),!e.ok){let o=n>i&&n<r;o&&this.v<.25?(e.t+=t,e.max=Math.max(e.max,n),this.guide=`\uBA48\uCD98 \uCC44\uB85C \uAE30\uB2E4\uB9AC\uC138\uC694  ${Math.max(1,Math.ceil(3-e.t))}`,e.t>=3&&(e.ok=!0,e.go=30,e.max=n,this.k.tone("ok"),this.say("\uCD9C\uBC1C\uD558\uC138\uC694."))):(this.guide=n<i?"\uC624\uB974\uB9C9 \uD770 \uC120 \uB450 \uC904 \uC0AC\uC774\uC5D0 \uBA48\uCD94\uC138\uC694":"\uC9C0\uAE08 \uBA48\uCD94\uC138\uC694",(!o||e.max<-1e8)&&(e.t=0)),n>r+.4&&(e.ok=!0,e.go=1e9,e.miss=!0,this.fail("\uACBD\uC0AC\uB85C\uC5D0\uC11C \uBA48\uCD94\uC9C0 \uC54A\uC74C"))}if(e.max>-1e8&&!e.miss){e.max=Math.max(e.max,n);let o=e.max-n;o>1&&!e.dq?(e.dq=!0,this.fail("\uACBD\uC0AC\uB85C\uC5D0\uC11C 1 m \uB118\uAC8C \uBC00\uB9BC")):o>.5&&!e.back&&(e.back=1,this.minus(10,"\uACBD\uC0AC\uB85C\uC5D0\uC11C 50 cm \uB118\uAC8C \uBC00\uB9BC"))}e.ok&&!e.miss&&n<ie.down&&(e.go-=t,this.guide=`\uB4A4\uB85C \uBC00\uB9AC\uC9C0 \uC54A\uAC8C \uCD9C\uBC1C\uD558\uC138\uC694  ${Math.max(0,Math.ceil(e.go))}`,e.go<0&&(e.go=1e9,this.fail("\uACBD\uC0AC\uB85C\uC5D0\uC11C 30\uCD08 \uC548\uC5D0 \uCD9C\uBC1C\uD558\uC9C0 \uBABB\uD568")))}}turns(){let t=this.s;for(let e in Zc){let n=fy[e]-(e==2?5:1);if(!(this.turned[e]||t<n-24)){if(t<n){if(e==3&&!this.bay.done&&this.bay.n<1||this.k0===0&&this.bx<ie.down)break;let i=Zc[e];this.title=e==2?"\uC2E0\uD638\uAD50\uCC28\uB85C":"\uCF54\uC2A4 \uC8FC\uD589",this.guide=`${i<0?"\u25C0 ":""}${dy[e]}${this.sign(i,1)?"":", \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uCF1C\uAE30"}${i>0?" \u25B6":""}`,this.arm["say"+e]||(this.arm["say"+e]=1,this.say(i<0?"\uC88C\uD68C\uC804\uD558\uC138\uC694.":"\uC6B0\uD68C\uC804\uD558\uC138\uC694."))}else this.turned[e]=1,this.sign(Zc[e],3)||this.minus(5,Zc[e]<0?"\uC88C\uD68C\uC804 \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C":"\uC6B0\uD68C\uC804 \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C");break}}}signal(t){var n;let e=this.st.time;for(let[i,r,o,a]of[[0,1,Ii,-1],[1,5,-Ii,1]]){let l=(n=this.sig)[i]||(n[i]={t:0});if(l.done||this.k0!==r)continue;let c=(o-this.bz)*a,u=Wc(e,i);c>24||(this.title="\uC2E0\uD638\uAD50\uCC28\uB85C",c>-.05?(u!==2?(this.guide="\uC815\uC9C0\uC120 \uC55E\uC5D0\uC11C \uC2E0\uD638\uB97C \uAE30\uB2E4\uB9AC\uC138\uC694",this.v<.5&&c<10&&(this.overT+=t),l.t=0):(this.guide=i?"\uCD08\uB85D\uBD88\uC774\uC5D0\uC694. \uC9C1\uC9C4\uD558\uC138\uC694":"\uCD08\uB85D\uBD88\uC774\uC5D0\uC694. \uC88C\uD68C\uC804\uD558\uC138\uC694"+(this.sign(-1,1)?"":", \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uCF1C\uAE30"),this.v<.5&&(l.t+=t,l.t>20&&(l.t=-1e9,this.minus(5,"\uC2E0\uD638\uAD50\uCC28\uB85C\uC5D0\uC11C 20\uCD08 \uB118\uAC8C \uC815\uCC28")))),l.c=u,l.y=u===1?(l.y||0)+t:0):(l.done=!0,(u===0||u===1&&l.y>1.2)&&this.fail("\uC2E0\uD638 \uC704\uBC18(\uC815\uC9C0\uC120 \uB118\uC74C)")))}}bayStep(t){let e=this.bay,{car:n}=this;if(!(this.kind!=="park"&&this.k0!==2&&!e.in))if(!e.in&&!e.done&&n.x<mn+26&&n.x>mn-4&&n.z>-5&&(this.title="\uC9C1\uAC01\uC8FC\uCC28 \uCF54\uC2A4",this.guide="\uC624\uB978\uCABD \uB178\uB780 \uC120 \uC548\uC73C\uB85C \uB4E4\uC5B4\uAC00\uC138\uC694",this.once("bs",!0)&&this.say("\uC9C1\uAC01\uC8FC\uCC28 \uAD6C\uAC04\uC785\uB2C8\uB2E4.")),!e.in&&!e.done&&!e.n&&n.z<-4.85&&Math.abs(n.x-mn)<4&&(e.in=!0,e.n=1,e.t=0,e.over=0),e.in){this.title="\uC9C1\uAC01\uC8FC\uCC28 \uCF54\uC2A4",e.t+=t;let i=this.rearZ>Li.g0&&this.rearZ<Li.g1&&Math.abs(um(n.th+Ji))<.5;if(!e.touch&&i&&this.rearX>Li.line-.16&&(e.touch=!0,this.k.tone("ok"),this.say("\uD655\uC778\uB418\uC5C8\uC2B5\uB2C8\uB2E4.")),e.touch&&!e.hand&&this.handT>.4&&(e.hand=!0,this.k.tone("ok")),this.guide=(e.touch?e.hand?this.inp.hand?this.touch?"\uB3D9\uADF8\uB77C\uBBF8 P \uBAA8\uC591 \uC0AC\uC774\uB4DC \uBC84\uD2BC\uC744 \uB2E4\uC2DC \uB20C\uB7EC \uD478\uC138\uC694":`${this.n("hand")} \uD0A4\uB97C \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uCC28\uBE0C\uB808\uC774\uD06C\uB97C \uD478\uC138\uC694`:"\uC67C\uCABD\uC73C\uB85C \uB098\uAC00 \uB3C4\uB85C\uC5D0\uC11C \uC6B0\uD68C\uC804\uD558\uC138\uC694":this.touch?"\uBA48\uCD94\uACE0 \uB3D9\uADF8\uB77C\uBBF8 P \uBAA8\uC591 \uC0AC\uC774\uB4DC \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694":`\uBA48\uCD94\uACE0 ${this.n("hand")} \uD0A4\uB85C \uC8FC\uCC28\uBE0C\uB808\uC774\uD06C\uB97C \uAC70\uC138\uC694`:i||n.x>mn+1.2?"\uD770 \uD655\uC778\uC120\uC5D0 \uB4B7\uBC14\uD034\uAC00 \uB2FF\uC744 \uB54C\uAE4C\uC9C0 \uD6C4\uC9C4\uD558\uC138\uC694":n.z<-8.75?"\uD578\uB4E4\uC744 \uB3CC\uB824 \uC624\uB978\uCABD \uCC28\uACE0\uB85C \uD6C4\uC9C4\uD558\uC138\uC694":"\uCC28\uACE0\uB97C \uC9C0\uB098 \uC55E\uC73C\uB85C \uAC00\uC138\uC694")+`  ${Js(e.t)}`,e.t>120+e.over&&(e.over+=120,this.kind==="park"?this.k.toast("\uC2DC\uD5D8\uC774\uB77C\uBA74 \uC2DC\uAC04 \uCD08\uACFC -10\uC810",!0):this.minus(10,"\uC9C1\uAC01\uC8FC\uCC28 120\uCD08 \uCD08\uACFC")),n.z>-Ve&&(e.in=!1,e.done=!0,e.touch?e.hand||(this.kind==="park"?this.hits++:this.minus(10,"\uC8FC\uCC28\uBE0C\uB808\uC774\uD06C \uC548 \uAC78\uC74C")):this.fail("\uD655\uC778\uC120\uC5D0 \uB2FF\uC9C0 \uC54A\uACE0 \uB098\uC634"),!this.over&&this.kind!=="park")){this.k.toast(`\uC9C1\uAC01\uC8FC\uCC28 ${Js(e.t)}`);let r=0;Zn.P.forEach((o,a)=>{o[2]===2&&Math.abs(o[0]-n.x)<.3&&(r=a)}),r&&(this.s=r/2)}}else!e.done&&this.kind!=="park"&&n.x<mn-8&&(e.done=!0,this.fail("\uC9C1\uAC01\uC8FC\uCC28\uB97C \uD558\uC9C0 \uC54A\uC74C"))}accel(){let t=this.bx;if(this.inAcc=this.k0===4&&t>di[0]&&this.car.x<di[1]+6,!(this.k0!==4||t>di[1]+4)){if(t<di[0]){this.title="\uAC00\uC18D \uCF54\uC2A4",this.guide="\uB178\uB780 \uC120\uBD80\uD130 \uC2DC\uC18D 20 km\uB97C \uB118\uAE30\uC138\uC694",this.once("as",!0)&&this.say("\uAC00\uC18D \uAD6C\uAC04\uC785\uB2C8\uB2E4. \uC18D\uB3C4\uB97C \uB192\uC774\uC138\uC694.");return}this.title="\uAC00\uC18D \uCF54\uC2A4",this.acc=Math.max(this.acc,this.v),t<di[1]?this.guide=this.acc>20?"\uC88B\uC544\uC694. \uAD6C\uAC04 \uB05D\uC5D0\uC11C \uB2E4\uC2DC 20 km \uC544\uB798\uB85C \uC904\uC774\uC138\uC694":`\uB354 \uBC1F\uC73C\uC138\uC694  ${Math.round(this.v)} km/h`:this.arm.accd||(this.arm.accd=1,this.acc<=20&&this.minus(10,"\uAC00\uC18D \uAD6C\uAC04\uC5D0\uC11C \uC2DC\uC18D 20 km\uB97C \uB118\uC9C0 \uBABB\uD568"))}}sudden(t){let e=this.sd,{st:n,car:i}=this;if(e.done)return;if(!e.on){if(this.s>=this.sdAt&&this.s<this.sdAt+8&&this.v>5&&!this.bay.in)Object.assign(e,{on:!0,t:0,st:0,step:0});else return;this.k.tone("siren")}e.t+=t,this.lampOn=e.step<2,this.title="\uB3CC\uBC1C";let r=o=>{e.failed||(e.failed=!0,this.minus(10,o))};e.step===0?(this.guide="\uB3CC\uBC1C! \uBC14\uB85C \uBA48\uCD94\uC138\uC694",(e.b=(e.b||0)-t)<0&&(e.b=.5,this.k.tone("siren")),this.v<.4?e.step=1:e.t>2&&r("\uB3CC\uBC1C\uC0C1\uD669\uC5D0 2\uCD08 \uC548\uC5D0 \uBA48\uCD94\uC9C0 \uBABB\uD568"),e.t>8&&(e.done=!(this.lampOn=!1))):e.step===1?(e.st+=t,this.guide=`${this.key("haz","\uBE44\uC0C1\uB4F1")} \uBE44\uC0C1\uB4F1\uC744 \uCF1C\uC138\uC694`,n.haz?(e.step=2,e.st=0,e.odo=i.odo,this.k.tone("ok")):e.st>3&&(r("3\uCD08 \uC548\uC5D0 \uBE44\uC0C1\uB4F1\uC744 \uCF1C\uC9C0 \uC54A\uC74C"),(e.st>8||this.v>3)&&(e.done=!(this.lampOn=!1)))):(this.guide=n.haz?"\uBE44\uC0C1\uB4F1\uC744 \uB044\uACE0 \uCD9C\uBC1C\uD558\uC138\uC694":"\uCD9C\uBC1C\uD558\uC138\uC694",n.haz&&i.odo-e.odo>1&&r("\uBE44\uC0C1\uB4F1\uC744 \uB044\uC9C0 \uC54A\uACE0 \uCD9C\uBC1C"),i.odo-e.odo>1.5&&(e.done=!0))}runPark(t){let{car:e,st:n}=this,i=this.type;if(this.ph==="ready"){if(this.guide=e.engine?"":`${this.key("engine","\uC2DC\uB3D9")} \uC2DC\uB3D9\uC744 \uAC70\uC138\uC694`,this.t=0,this.guide)return;this.ph="run"}let r=e.v>.15?1:e.v<-.15?-1:0;if(r&&r!==this.lastG&&(this.lastG&&this.moves++,this.lastG=r),i===0){this.lines(),this.k0=2,this.guide="",this.bayStep(t),this.bay.done&&this.parkEnd();return}let{x0:o,z0:a,x1:l,z1:c}={x0:this.goal[0],z0:this.goal[1],x1:this.goal[2],z1:this.goal[3]},u=(o+l)/2,h=Math.sin(e.th),d=Math.cos(e.th),f=[[2.29,-.9],[2.29,.9],[-2.29,-.9],[-2.29,.9]].map(([b,E])=>[e.x+h*b+d*E,e.z-d*b+h*E]),p=0;for(let[b,E]of f)p=Math.max(p,o-b,b-l,a-E,i===3?0:E-c);let x=i===1?0:i===2?Math.PI:Ji,m=um(e.th-x),g=i===3?c-Math.max(...f.map(b=>b[1])):e.x-u;this.m={out:p,da:m,lat:g},i===3&&this.once("cb",this.wh.some(([b,E])=>this.c.roads.curb(b,E)<.02))&&this.hit(1);let _=Math.abs(m)*180/Math.PI,M=e.x-u;this.guide=p<.04&&_<12?this.v<.3?this.touch?"P\uB97C \uB20C\uB7EC \uC8FC\uCC28\uB97C \uB05D\uB0B4\uC138\uC694":`${this.n("gP")} \uD0A4\uB97C \uB20C\uB7EC \uAE30\uC5B4\uB97C P\uB85C \uBC14\uAFB8\uC138\uC694`:"\uC88B\uC544\uC694. \uCC9C\uCC9C\uD788 \uBA48\uCD94\uC138\uC694":i===1?_>50?M<3.2&&e.v>=0&&e.gear!=="R"?"\uC8FC\uD669 \uCE78\uC744 \uC9C0\uB098 \uC55E\uC73C\uB85C \uAC00\uC138\uC694":"R\uB85C \uBC14\uAFB8\uACE0 \uD578\uB4E4\uC744 \uC624\uB978\uCABD\uC73C\uB85C \uB3CC\uB824 \uD6C4\uC9C4\uD558\uC138\uC694":"\uAC70\uC6B8\uB85C \uC606 \uCC28 \uAC04\uACA9\uC744 \uBCF4\uBA70 \uB611\uBC14\uB85C \uD6C4\uC9C4\uD558\uC138\uC694":i===2?_>50?"\uBA40\uB9AC \uBD99\uC5B4\uC11C \uC624\uB978\uCABD\uC73C\uB85C \uD06C\uAC8C \uB3C4\uC138\uC694":"\uCC28\uB97C \uB611\uBC14\uB85C \uC138\uC6B0\uACE0 \uB4E4\uC5B4\uAC00\uC138\uC694":e.gear!=="R"&&_<8&&M<this.goal[2]-u+1.6?"\uC55E\uCC28 \uC606\uAE4C\uC9C0 \uB098\uB780\uD788 \uAC00\uC138\uC694":_<12&&g>1.2?"\uC624\uB978\uCABD\uC73C\uB85C \uB3CC\uB9AC\uBA70 \uD6C4\uC9C4\uD558\uC138\uC694":"\uB4A4\uAC00 \uB4E4\uC5B4\uAC00\uBA74 \uD578\uB4E4\uC744 \uC67C\uCABD\uC73C\uB85C \uB3CC\uB9AC\uC138\uC694",e.gear==="P"&&this.v<.2&&e.odo>3?(this.parkT+=t,this.parkT>.6&&(p<.04&&_<12?this.parkEnd():this.arm.po||(this.arm.po=1,this.k.toast(_>=12&&_<90&&p<.3?`\uCC28\uAC00 ${Math.round(_)}\xB0 \uAE30\uC6B8\uC5C8\uC5B4\uC694`:_>=90&&p<.04?i===1?"\uD6C4\uBA74\uC8FC\uCC28\uB294 \uB4A4\uB85C \uB123\uC5B4\uC57C \uD574\uC694":"\uC804\uBA74\uC8FC\uCC28\uB294 \uC55E\uC73C\uB85C \uB123\uC5B4\uC57C \uD574\uC694":p>2?"\uC8FC\uD669 \uCE78 \uC548\uC5D0 \uC138\uC6B0\uC138\uC694":`\uCE78 \uBC16\uC73C\uB85C ${Math.max(1,Math.round(p*100))} cm \uB098\uAC14\uC5B4\uC694`,!0)))):(this.parkT=0,this.arm.po=0)}parkEnd(){let t=this.type,e={kind:"park",type:t,level:this.level,hits:this.hits,moves:this.moves,t:this.t};t?(e.ang=Math.abs(this.m.da)*180/Math.PI,e.lat=t===3?Math.max(0,this.m.lat):Math.abs(this.m.lat)):(e.ok=!!this.bay.touch,e.bt=this.bay.t),e.stars=t?this.hits===0&&e.ang<3&&e.lat<(t===3?.35:.2)?3:this.hits<=1&&e.ang<7?2:1:e.ok?this.hits===0&&e.bt<=120?3:this.hits<=1?2:1:0,this.over="done",this.k.tone(e.stars?"pass":"fail"),this.say(e.stars?"\uC8FC\uCC28\uB97C \uB9C8\uCCE4\uC2B5\uB2C8\uB2E4.":"\uD655\uC778\uC120\uC5D0 \uB2FF\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4."),this.k.done(e)}};var ke=s=>document.querySelector(s),fm=s=>[...document.querySelectorAll(s)],my=[{n:"\uAE30\uB2A5\uC2DC\uD5D8 \uBCF4\uAE30",d:"2\uC885 \uBCF4\uD1B5 \uC790\uB3D9, 80\uC810 \uC774\uC0C1\uC774\uBA74 \uD569\uACA9"},{n:"\uCF54\uC2A4 \uC5F0\uC2B5",d:"\uC2E4\uACA9 \uC5C6\uC774 \uAC10\uC810 \uC774\uC720\uB97C \uBCF4\uBA70 \uB3CC\uAE30"}],Jc=class{constructor(t){this.g=t,this.on=!1,this.top=!0;try{this.rec=JSON.parse(localStorage.getItem("busan-drive-exam")||"{}")}catch{this.rec={}}let{S:e}=t;this.buildDash();for(let n of fm("#tabs button"))n.onclick=()=>{e.tab=n.dataset.t,t.save(),t.syncMenu()}}sync(){ke("#result").hidden=!0;let{S:t,save:e,syncMenu:n}=this.g,i=t.tab,r=ke("#spots2");if(fm("#tabs button").forEach(l=>l.setAttribute("aria-pressed",l.dataset.t===i)),ke("#spots").hidden=ke("#pickmap").hidden=i!=="free",r.hidden=i==="free",ke("#startt").textContent=i==="free"?ke("#resume").hidden?"\uCD9C\uBC1C\uD558\uAE30":"\uC0C8\uB85C \uCD9C\uBC1C":i==="exam"&&!t.exam?"\uC2DC\uD5D8 \uC2DC\uC791":"\uC5F0\uC2B5 \uC2DC\uC791",i==="free")return;if(i==="bus"){ke("#startt").textContent=ke("#resume").hidden?"\uC6B4\uD589 \uC2DC\uC791":"\uC0C8\uB85C \uC6B4\uD589",this.g.busMenu?.(r);return}let o=i==="exam"?my:na,a=i==="exam"?"exam":"park";if(r.replaceChildren(),o.forEach((l,c)=>{let u=document.createElement("li"),h=document.createElement("button"),d=document.createElement("small"),f=l.d;if(i==="exam"&&!c&&this.rec.best!==void 0&&(f+=` \xB7 \uCD5C\uACE0 ${this.rec.best}\uC810${this.rec.pass?" \uD569\uACA9":""}`),i==="park"){let p=this.rec["p"+c+(c?"-"+t.plevel:"")];p&&(f+=" \xB7 "+"\u2605".repeat(p))}h.textContent=l.n,d.textContent=f,h.append(d),h.setAttribute("aria-pressed",t[a]===c),h.onclick=()=>{t[a]=c,e(),n()},u.append(h),r.append(u)}),i==="park"&&t.park){let l=document.createElement("li");l.className="lvl",uf.forEach((c,u)=>{let h=document.createElement("button");h.textContent=c,h.setAttribute("aria-pressed",t.plevel===u),h.onclick=()=>{t.plevel=u,e(),n()},l.append(h)}),r.append(l)}}buildDash(){let{cock:t}=this.g,e=sn({side:ue}),n=this.dash=new Ce;this.arms=[[-.58,.6],[.12,.56]].map(([o,a])=>{let l=new Ce,c=new Ce;return l.position.set(o,.93,-1.19),l.rotation.x=.98,c.add(new zt(new Jt().box(0,a/2,0,.012,a,.012,"#0b0d12").box(0,a*.62,-.006,.02,a*.72,.01,"#14171d").geo(),e)),l.add(c),n.add(l),c}),this.lampM=new zt(new Jt().box(0,.975,-.8,.16,.07,.06,"#ff2a1c").geo(),un()),n.add(this.lampM,new zt(new Jt().box(0,.935,-.8,.19,.02,.08,"#14171d").geo(),e)),this.rrt=new an(320,176,{depthBuffer:!0,stencilBuffer:!0});let i=this.rearQ=new zt(new Ie(.305,.168),new Ke({map:this.rrt.texture}));i.position.set(.12,.9,-.7065);let r=i.geometry.attributes.uv;for(let o=0;o<4;o++)r.setX(o,1-r.getX(o));n.add(i),this.rcam=new Ge(82,320/176,.1,200),this.rcam.rotation.order="YXZ",this.rcam.layers.enable(1),t.g.add(n),this.lampM.visible=this.rearQ.visible=!1,this.wt=0}wipe(t){let e=this.wt%1;this.wt=this.g.st.wip||e>.02&&e+t*.85<1?e+t*.85:0;let n=(1-Math.cos(this.wt%1*Math.PI*2))/2;for(let i of this.arms)i.rotation.z=-1.5+n*1.75}build(){let{scene:t}=this.g;this.course=new Xc(t),this.map=new qc(ke("#map")),this.x=new Kc(this.course,{toast:this.g.toast,say:o=>this.say(o),key:this.g.key,tone:o=>this.tone(o),done:o=>{clearTimeout(this.rt),this.rt=setTimeout(()=>this.on&&this.result(o),o.kind==="park"?900:1800)}});let e=14,n=e*2+3,i=this.guideL=new zt(new he,new Ke({vertexColors:!0,depthTest:!1,side:ue})),r=[];for(let o=0;o<n;o++)r.push(o*4,o*4+1,o*4+2,o*4,o*4+2,o*4+3);for(let o of["position","color"])i.geometry.setAttribute(o,new Ee(new Float32Array(n*12),3));i.geometry.setIndex(r),i.frustumCulled=!1,i.renderOrder=20,i.visible=!1,this.course.scene.add(i),this.gn=e,this.ocam=new Cr(-9,9,9,-9,1,60),this.ocam.layers.enable(1)}enter(){let{S:t,st:e,car:n,cock:i,model:r}=this.g;this.course||this.build(),this.on=!0,this.g.clear(),this.hist=[],n.roads=this.course.roads,this.home||(this.home=r.group.parent),this.course.scene.add(r.group),document.body.classList.add("examing"),ke("#result").hidden=!0,this.top=t.tab==="park",e.time=this.g.time(),this.x.begin(t.tab==="park"?"park":t.exam?"course":"exam",n,e,{type:t.park,level:t.park?t.plevel:1,dark:t.time!=="day"}),this.course.update(0,e.time,null),ke("#guide").textContent=""}leave(){if(clearTimeout(this.rt),ke("#result").hidden=!0,!this.on)return;let{car:t,model:e,roads:n,st:i}=this.g;this.on=!1,ke("#limit").style.display="",i.haz=i.high=!1,i.sig=0,t.roads=n,t.pf=null,t.surf=null,this.home.add(e.group),document.body.classList.remove("examing"),this.lampM.visible=this.rearQ.visible=!1,ke("#topv").style.display="none",ke("#guide").textContent="";try{speechSynthesis.cancel()}catch{}}get frozen(){return this.on&&!!this.x.over}back(){this.x.back(),this.g.clear()}say(t){let{S:e}=this.g;if(!(!e.sound||!e.voice||!window.speechSynthesis))try{let n=new SpeechSynthesisUtterance(t);n.lang="ko-KR",n.rate=1.05;let i=speechSynthesis.getVoices().find(r=>r.lang.replace("_","-").startsWith("ko"));i&&(n.voice=i),speechSynthesis.pending&&speechSynthesis.cancel(),speechSynthesis.speak(n)}catch{}}tone(t){if(!this.g.S.sound)return;let e={ok:[[880,.12,.12],[1320,.12,.18,120]],bad:[[330,.2,.16],[247,.2,.3,150]],siren:[[960,.2,.22],[720,.2,.24,230]],pass:[[660,.16,.15],[880,.16,.15,150],[1320,.16,.4,300]],fail:[[392,.2,.25],[262,.2,.5,240]]}[t]||[];for(let[n,i,r,o]of e)o?setTimeout(()=>this.g.snd.tick(n,i,r),o):this.g.snd.tick(n,i,r)}update(t){let{car:e,st:n,inp:i}=this.g;n.time=this.g.time(),this.x.update(t,i,!ke("#touch").hidden),this.course.update(t,n.time,e),this.lampM.visible=this.x.lampOn&&n.time*4%1<.6}ui(){let{x:t}=this,{car:e,S:n}=this.g;this.map.draw(e.x,e.z,e.th),ke("#rname").textContent=t.title;let i=ke("#limit");i.textContent=20,i.style.display=t.kind==="park"?"none":"",i.classList.toggle("over",Math.abs(e.v)*3.6>20.6&&!t.inAcc),ke("#score").textContent=t.kind==="park"?`${Js(t.t)} \xB7 ${t.type?"\uBD80\uB52A\uD798":"\uC2E4\uC218"} ${t.hits}`:t.ph==="ready"?"100\uC810\uC5D0\uC11C \uC2DC\uC791\uD574\uC694":`${t.score}\uC810 \xB7 \uB0A8\uC740 \uC2DC\uAC04 ${Js(ff+t.overT-t.t)}`;let r=ke("#guide");r.textContent!==t.guide&&(r.textContent=t.guide)}render(){let{r:t,cam:e,cock:n,car:i,st:r,S:o,model:a,inp:l}=this.g,c=this.course.scene,u=o.view==="cockpit",h=t.getContext();if(this.f=(this.f||0)+1,a.update(i,r),a.group.visible=!0,u){n.renderMirrors(t,c,i,o.quality==="low"?this.f&1:o.quality==="high"?2:1,a);let p=i.gear==="R";this.rearQ.visible=p,p&&(o.quality==="high"||this.f&1)&&this.rear(t,c,i,l,a)}a.group.visible=o.view==="chase",t.clear(),u&&(h.depthRange(0,.02),t.render(n.scene,n.cam),h.depthRange(.02,1)),t.render(c,e),u&&h.depthRange(0,1);let d=ke("#topv"),f=this.top&&!this.x.over;if(d.style.display=f?"block":"none",f){let p=innerWidth,x=innerHeight,m=Math.round(Math.min(236,p*.27,x*.36)),g=p-16-m,_;this.tz!==m&&(this.tz=m,d.style.width=d.style.height=m+"px");let M=u&&x>520,b=M?ke("#touch").hidden?14:122:66,E=M?16:g;d.style.left=E+"px",d.style.top=b+"px",_=x-b-m;let w=this.ocam,v=Math.sin(i.th),S=-Math.cos(i.th);w.position.set(i.x,40,i.z),w.up.set(v,0,S),w.lookAt(i.x,0,i.z),w.updateMatrixWorld(),a.group.visible=!0;let C=this.course.sky;C&&(C.visible=!1);let y=fe.uFogD.value;fe.uFogD.value=1e6,t.setViewport(E,_,m,m),t.setScissor(E,_,m,m),t.setScissorTest(!0),t.clear(!0,!0,!0),t.render(c,w),t.setScissorTest(!1),t.setViewport(0,0,p,x),C&&(C.visible=!0),fe.uFogD.value=y,a.group.visible=o.view==="chase"}}rear(t,e,n,i,r){let o=this.rcam,a=Math.sin(n.th),l=Math.cos(n.th),c=(w,v)=>[n.x+a*v+l*w,n.z-l*v+a*w],[u,h]=c(0,-2.34);o.position.set(u,n.y+.98,h),o.rotation.set(-.62,-n.th+Math.PI,0),o.updateMatrixWorld();let d=this.guideL.geometry.attributes.position,f=this.guideL.geometry.attributes.color,p=i.steer*.6,x=Math.tan(p)/2.7,m=0,g=(w,v,S,C)=>{let y=Math.hypot(v[0]-w[0],v[1]-w[1])||1,R=-(v[1]-w[1])/y*C,L=(v[0]-w[0])/y*C;for(let[P,D]of[[w,1],[w,-1],[v,-1],[v,1]])d.setXYZ(m,P[0]+R*D,n.y+.03,P[1]+L*D),f.setXYZ(m++,...S)},_=(w,v)=>{let S=-x*v,C=Math.abs(x)<.001?[0,-v]:[(1-Math.cos(S))/x,Math.sin(S)/x];return c(C[0]+w*Math.cos(S)-1.02*Math.sin(S),-1.32+C[1]-w*Math.sin(S)-1.02*Math.cos(S))},M=[1,.2,.15],b=[1,.8,.2],E=[.3,1,.5];for(let w of[-.95,.95])for(let v=0;v<this.gn;v++){let S=.1+v*.28,C=S+.28;g(_(w,S),_(w,C),S<.6?M:S<1.7?b:E,.035)}for(let[w,v]of[[.5,M],[1.5,b],[3,E]])g(_(-.95,w),_(.95,w),v,.03);d.needsUpdate=f.needsUpdate=!0,r.group.visible=!1,this.guideL.visible=!0,t.setRenderTarget(this.rrt),t.clear(),t.render(e,o),t.setRenderTarget(null),this.guideL.visible=!1}result(t){let{S:e,start:n,menu:i}=this.g,r=ke("#result .sheet"),o=(h,d,f)=>{let p=document.createElement(h);return d&&(p.className=d),f!==void 0&&(p.textContent=f),p};r.replaceChildren();let a=o("div","top"),l=o("div"),c=o("div","bt"),u=(h,d)=>{let f=o("button","",h);return f.onclick=d,c.append(f),f};if(t.kind==="park"){let h="p"+t.type+(t.type?"-"+t.level:""),d=t.type<3?t.type+1:0;this.rec[h]=Math.max(this.rec[h]||0,t.stars),r.className="sheet"+(t.stars?"":" bad"),l.append(o("h3","",t.stars===3?"\uC644\uBCBD\uD574\uC694":t.stars===2?"\uC798\uD588\uC5B4\uC694":t.stars?"\uC8FC\uCC28 \uC644\uB8CC":"\uB2E4\uC2DC \uD574 \uBD10\uC694"),o("p","",na[t.type].n+(t.type?" \xB7 "+uf[t.level]:"")));let f=o("div","stars","\u2605".repeat(t.stars));f.append(o("i","","\u2605".repeat(3-t.stars))),f.setAttribute("aria-label",`\uBCC4 ${t.stars}\uAC1C`),a.append(l,f);let p=o("ol"),x=(m,g)=>{let _=o("li");_.style.gridTemplateColumns="1fr auto",_.append(o("span","",m),o("span","",g)),p.append(_)};x("\uAC78\uB9B0 \uC2DC\uAC04",Js(t.t)),t.type?(x("\uAE30\uC6B8\uAE30",t.ang.toFixed(1)+"\xB0"),x(t.type===3?"\uC5F0\uC11D\uACFC \uAC70\uB9AC":"\uAC00\uC6B4\uB370\uC5D0\uC11C \uBC97\uC5B4\uB0A8",Math.round(t.lat*100)+" cm"),x("\uBD80\uB52A\uD798",t.hits+"\uBC88")):(x("\uD655\uC778\uC120",t.ok?"\uB2FF\uC74C":"\uC548 \uB2FF\uC74C"),x("\uAC80\uC9C0\uC120 \uC811\uCD09 \uB4F1 \uC2E4\uC218",t.hits+"\uBC88")),x("\uC55E\uB4A4\uB85C \uBC14\uAFBC \uD69F\uC218",t.moves+"\uBC88"),r.append(a,p,c),u("\uB2E4\uC2DC \uD558\uAE30",()=>n(!0)),u("\uB2E4\uC74C: "+na[d].n,()=>{e.park=d,this.g.save(),this.g.syncMenu(),n(!0)})}else{let h=t.kind==="exam";h&&(t.why||(this.rec.best=Math.max(this.rec.best||0,t.score)),t.ok&&(this.rec.pass=1)),r.className="sheet"+(t.ok?"":" bad"),l.append(o("h3","",h?t.ok?"\uD569\uACA9":t.why?"\uC2E4\uACA9":"\uBD88\uD569\uACA9":"\uC5F0\uC2B5 \uB05D"),o("p","",t.why||(h?"2\uC885 \uBCF4\uD1B5 \uC7A5\uB0B4 \uAE30\uB2A5\uC2DC\uD5D8":t.log.some(p=>p.dq)?"\uC2DC\uD5D8\uC774\uB77C\uBA74 \uC2E4\uACA9\uC774\uC5D0\uC694":t.ok?"\uC2DC\uD5D8\uC774\uB77C\uBA74 \uD569\uACA9\uC774\uC5D0\uC694":"\uC2DC\uD5D8\uC774\uB77C\uBA74 \uBD88\uD569\uACA9\uC774\uC5D0\uC694")));let d=o("div","big",String(t.score));d.append(o("small","","\uC810")),a.append(l,d);let f=o("ol");for(let p of t.log){let x=o("li");x.append(o("time","",Js(p.t)),o("span","",p.m),o("b","",p.dq?"\uC2E4\uACA9":`-${p.n}`)),f.append(x)}r.append(a),t.log.length?r.append(f):r.append(o("p","","\uAC10\uC810\uC774 \uD558\uB098\uB3C4 \uC5C6\uC5B4\uC694.")),r.append(c),u(h?"\uB2E4\uC2DC \uC2DC\uD5D8 \uBCF4\uAE30":"\uB2E4\uC2DC \uC5F0\uC2B5\uD558\uAE30",()=>n(!0)),h&&u(t.ok?"\uC8FC\uCC28 \uC5F0\uC2B5 \uD558\uAE30":"\uCF54\uC2A4 \uC5F0\uC2B5 \uD558\uAE30",()=>{t.ok?e.tab="park":e.exam=1,this.g.save(),this.g.syncMenu(),n(!0)})}u("\uBA54\uB274",()=>{ke("#result").hidden=!0,i()});try{localStorage.setItem("busan-drive-exam",JSON.stringify(this.rec))}catch{}ke("#result").hidden=!1,ke("#guide").textContent="",c.firstChild.focus()}};var dm=[["\uC6B4\uC804",[["up","\uAC00\uC18D","ArrowUp","KeyW"],["dn","\uBE0C\uB808\uC774\uD06C","ArrowDown","KeyS"],["lt","\uD578\uB4E4 \uC67C\uCABD","ArrowLeft","KeyA"],["rt","\uD578\uB4E4 \uC624\uB978\uCABD","ArrowRight","KeyD"],["engine","\uC2DC\uB3D9","KeyE"],["gup","\uAE30\uC5B4 \uC5C5","ShiftLeft","ShiftRight"],["gdn","\uAE30\uC5B4 \uB2E4\uC6B4","KeyQ"],["gP","\uAE30\uC5B4 P","Digit1"],["gR","\uAE30\uC5B4 R","Digit2"],["gN","\uAE30\uC5B4 N","Digit3"],["gD","\uAE30\uC5B4 D","Digit4"],["hand","\uC8FC\uCC28 \uBE0C\uB808\uC774\uD06C","Space"],["eb","\uC5D4\uC9C4 \uBE0C\uB808\uC774\uD06C","KeyB"],["cruise","\uD06C\uB8E8\uC988 \uCEE8\uD2B8\uB864","KeyT"],["belt","\uC548\uC804\uB760 (\uC2DC\uD5D8)","KeyV"]]],["\uB4F1\uD654\uC640 \uC18C\uB9AC",[["left","\uC67C\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1","BracketLeft"],["right","\uC624\uB978\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1","BracketRight"],["haz","\uBE44\uC0C1\uB4F1","KeyF"],["light","\uC804\uC870\uB4F1","KeyL"],["high","\uC0C1\uD5A5\uB4F1","KeyK"],["flash","\uD558\uC774\uBE54 (\uB204\uB974\uB294 \uB3D9\uC548)","KeyJ"],["horn","\uACBD\uC801","KeyH"],["wiper","\uC640\uC774\uD37C","KeyP"]]],["\uD654\uBA74",[["cam","\uC2DC\uC810 \uBC14\uAFB8\uAE30","KeyC"],["ll","\uC67C\uCABD \uBCF4\uAE30","KeyZ"],["lr","\uC624\uB978\uCABD \uBCF4\uAE30","KeyX"],["disp","\uACC4\uAE30\uD310 \uC815\uBCF4","KeyI"],["topv","\uC704\uC5D0\uC11C \uBCF4\uAE30 (\uC2DC\uD5D8\xB7\uC8FC\uCC28)","KeyY"],["road","\uB3C4\uB85C\uB85C \uB3CC\uC544\uAC00\uAE30","KeyR"],["mirror","\uAC70\uC6B8 \uACE0\uB974\uAE30","KeyG"],["atlas","\uC804\uCCB4 \uC9C0\uB3C4","KeyM"]]],["\uBC84\uC2A4",[["door1","\uC55E\uBB38","Comma"],["door2","\uB4B7\uBB38","Period"],["multi","\uB2E4\uC778\uC2B9 \uC694\uAE08","Enter"],["annc","\uC548\uB0B4\uBC29\uC1A1","KeyN"]]],["\uAC70\uC6B8\uC744 \uACE0\uB978 \uB3D9\uC548",[["mi","\uAC70\uC6B8 \uC704\uB85C","KeyI"],["mk","\uAC70\uC6B8 \uC544\uB798\uB85C","KeyK"],["mj","\uAC70\uC6B8 \uC67C\uCABD","KeyJ"],["ml","\uAC70\uC6B8 \uC624\uB978\uCABD","KeyL"]]]],df=dm.flatMap(([,s])=>s),pf=new Set(["mi","mk","mj","ml"]),gy={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Space:"Space",ShiftLeft:"Shift",ShiftRight:"\uC624\uB978\uCABD Shift",ControlLeft:"Ctrl",ControlRight:"\uC624\uB978\uCABD Ctrl",BracketLeft:"[",BracketRight:"]",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backslash:"\\",Minus:"-",Equal:"=",Backquote:"`",Enter:"Enter",Tab:"Tab",CapsLock:"Caps",Backspace:"Backspace"},jc=s=>s?gy[s]||s.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"\uC22B\uC790\uD310 "):"\uC5C6\uC74C",xy=new Set(["Escape","MetaLeft","MetaRight","OSLeft","OSRight","AltLeft","AltRight","ContextMenu","F5","F11","F12"]),Qc=class{constructor(t,e,n){this.S=t,this.save=e,this.box=n,this.down=new Set,this.wait=null,this.bad="",(!t.keys||typeof t.keys!="object")&&(t.keys={}),this.index(),this.draw()}of(t){let e=df.find(n=>n[0]===t);return this.S.keys[t]||[e[2]||null,e[3]||null]}index(){this.map=new Map,this.mmap=new Map;for(let[t]of df)for(let e of this.of(t))e&&(pf.has(t)?this.mmap:this.map).set(e,t);this.ctrl=[...this.map.keys()].some(t=>t.startsWith("Control"))}act(t,e){return e&&this.mmap.get(t)||this.map.get(t)}has(t,e){for(let n of this.down)if(this.act(n,e)===t)return!0;return!1}name(t){let[e,n]=this.of(t);return jc(e||n)}set(t,e,n){if(this.bad="",xy.has(n)){this.bad="\uC774 \uD0A4\uB294 \uBE0C\uB77C\uC6B0\uC800\uB098 \uBA54\uB274\uAC00 \uC4F0\uACE0 \uC788\uC5B4\uC11C \uACE0\uB97C \uC218 \uC5C6\uC5B4\uC694.";return}if(n)for(let[r,o]of df){if(pf.has(r)!==pf.has(t))continue;let a=[...this.of(r)],l=!1;a.forEach((c,u)=>{c===n&&!(r===t&&u===e)&&(a[u]=null,l=!0,r!==t&&(this.bad=`\u2018${o}\u2019\uC5D0 \uC788\uB358 ${jc(n)} \uD0A4\uB97C \uC62E\uACBC\uC5B4\uC694.`))}),l&&(this.S.keys[r]=a)}let i=[...this.of(t)];i[e]=n,this.S.keys[t]=i,n?.startsWith("Control")&&(this.bad+=" Ctrl\uC744 \uB204\uB978 \uCC44 W\uB97C \uB204\uB974\uBA74 \uBE0C\uB77C\uC6B0\uC800\uAC00 \uD0ED\uC744 \uB2EB\uC73C\uB824\uACE0 \uD574\uC694. \uAC00\uC18D\uC740 \u2191 \uD0A4\uB85C \uD558\uB294 \uAC8C \uC548\uC804\uD574\uC694."),this.index(),this.save()}listen(t){if(!this.wait)return!1;if(t.preventDefault(),t.repeat)return!0;let[e,n]=this.wait;return this.wait=null,t.code!=="Escape"&&this.set(e,n,t.code==="Backspace"||t.code==="Delete"?null:t.code),this.draw([e,n]),!0}stop(){this.wait&&(this.wait=null,this.draw())}draw(t){let e=this.box,n=(o,a,l)=>{let c=document.createElement(o);return a&&(c.className=a),l!==void 0&&(c.textContent=l),c};e.replaceChildren(),e.append(n("p","kh","\uCE78\uC744 \uB204\uB974\uACE0 \uC4F0\uACE0 \uC2F6\uC740 \uD0A4\uB97C \uB204\uB974\uC138\uC694. Backspace\uB294 \uBE44\uC6B0\uAE30, Esc\uB294 \uCDE8\uC18C\uC608\uC694."));let i=n("p","km",this.bad);i.setAttribute("role","status"),i.hidden=!this.bad;for(let[o,a]of dm){let l=n("div","kt");l.append(n("b","",o),n("i","","\uAE30\uBCF8"),n("i","","\uBCF4\uC870"));for(let[c,u]of a)l.append(n("span","",u)),this.of(c).slice(0,2).forEach((h,d)=>{let f=this.wait&&this.wait[0]===c&&this.wait[1]===d,p=n("button",f?"w":h?"":"no",f?"\uD0A4 \uB204\uB974\uAE30":h?jc(h):"\uC5C6\uC74C");p.setAttribute("aria-label",`${u} ${d?"\uBCF4\uC870":"\uAE30\uBCF8"} \uD0A4: ${jc(h)}`),p.onclick=()=>{this.bad="",this.wait=[c,d],this.draw([c,d])},t&&t[0]===c&&t[1]===d&&(this.fb=p),l.append(p)});e.append(l)}let r=n("button","kr","\uCC98\uC74C \uD0A4 \uBC30\uCE58\uB85C \uB418\uB3CC\uB9AC\uAE30");if(r.onclick=()=>{this.S.keys={},this.wait=null,this.bad="\uCC98\uC74C \uD0A4 \uBC30\uCE58\uB85C \uB418\uB3CC\uB838\uC5B4\uC694.",this.index(),this.save(),this.draw()},e.append(r),this.fb){this.fb.focus({preventScroll:!0});let o=this.fb;if(this.fb=null,this.bad){i.style.gridColumn="1/-1";let a=o;for(;a.previousElementSibling&&a.tagName!=="SPAN";)a=a.previousElementSibling;a.before(i)}}else e.children[0].after(i)}};var ia=(s,t,e)=>s<t?t:s>e?e:s,sa=-3,js=2.6,pm=js-sa,vy=.74,eh=class extends Vs{constructor(t){super(t),this.ev=!0,this.K={len:11},this.fat=.18,this.nose=5.4,this.pts=[-4.5,-3,-1.5,0,1.5,3,4.5],this.eye=[-.72,2.38,-4.3],this.hoodEye=[0,1.9,-5.6],this.chase=[15,4.8],this.doorLock=!1}pick(){return 0}reset(t,e,n,i){super.reset(t,e,n,i),this.gh=[e,e,e,e,e,e]}start(){return this.engine=!this.engine,this.engine?"":"\uC2DC\uB3D9\uC744 \uAED0\uC5B4\uC694"}knock(t,e,n){let i=Math.sin(this.th),r=Math.cos(this.th),o=t*i-e*r,a=this.u*o-n;return a>=0?0:(this.u-=a*o*.45,-a)}step(t,e){let n=this.roads,i=this.engine,r=this.u;this.thr=i?e.thr:0,this.brk=e.brk,this.hit=0,this.steer=e.steer;let o=Math.max(1,Math.ceil(t/.006)),a=t/o;this.wa=e.steer*vy;for(let l=0;l<o;l++){let c=this.u;this.te+=(this.thr-this.te)*Math.min(1,a/.22),this.pb+=(e.brk-this.pb)*Math.min(1,a/.16);let u=this.doorLock||this.gear==="P"||e.hand,h=0;i&&!u&&this.gear==="D"&&(h=this.te*Math.min(1.35,11/Math.max(1,c))*(1-ia((c-20)/2.5,0,1))),i&&!u&&this.gear==="R"&&(h=-this.te*.8*(c>-3?1:0)),c+=h*a;let d=Math.pow(this.pb,1.35)*5.6+.09+.0011*c*c;i&&this.te<.03&&this.gear==="D"&&c>1.5&&(d+=.42),u&&(d+=this.gear==="P"?6:3.4);let f=d*a;c=Math.abs(c)<=f?0:c-Math.sign(c)*f;let p=c*Math.tan(this.wa)/pm,x=3.2/Math.max(1,Math.abs(c));p=ia(p,-x,x),this.r+=(p-this.r)*Math.min(1,a/.09),c||(this.r=0),this.u=c,this.w=this.r*js,this.th+=this.r*a;let m=Math.sin(this.th),g=Math.cos(this.th);this.x+=(m*c+g*this.w)*a,this.z+=(-g*c+m*this.w)*a,this.spin+=c*a/.48}this.odo+=Math.abs(this.u)*t,this.ax+=((this.u-r)/(t||1)-this.ax)*Math.min(1,t*7),this.lat+=(this.r*this.u-this.lat)*Math.min(1,t*7),this.rpm=i?Math.abs(this.u)*155:0,this.slip=0,this.ground(t)}ground(t){let e=this.roads,n=Math.sin(this.th),i=Math.cos(this.th),r=[[-1.05,sa],[1.05,sa],[-1.05,js],[1.05,js],[-1.15,-5.35],[1.15,-5.35]],o=null,a=null,l=null,c=this.surf?.road?.e;if(c&&(c.hi>.06||this.pf)){let b=e.nearest(this.x,this.z,this.y,1.2,n,-i);this.pf=b&&b.e.hi>.06?b.e:null}for(let b=0;b<6;b++){let[E,w]=r[b],v=this.x-n*w+i*E,S=this.z+i*w+n*E,C=e.surface(v,S,this.gh[b],n,-i,this.pf);C.ok?(this.gh[b]=C.h,(!o||C.road&&!o.road)&&(o=C)):(!a||C.rail&&!a.rail)&&(a=C,l=[E,w,v,S,this.gh[b]])}o&&(this.surf=o);let[u,h,d,f]=this.gh,p=(u+h-(d+f))/2/pm,x=(d+f)/2+p*js,m=this.fresh?1:Math.min(1,t*9);this.fresh=!1,this.y+=(x-this.y)*m;let g=p+ia(this.ax,-5,3)*.0042,_=ia(this.lat,-4,4)*.0085,M=6.5;this.pr+=((g-this.pitch)*M*M-2*.5*M*this.pr)*t,this.pitch+=this.pr*t,this.rr+=((_-this.roll)*M*M-2*.55*M*this.rr)*t,this.roll+=this.rr*t,this.vy=0;for(let b=0;b<4;b++)this.wy[b]=0;a&&this.bump(a,l,n,i)}bump(t,[e,n,i,r,o],a,l){let c=0,u=0,h=.08,d=t.rail;if(d&&d.over<3){let m=-Math.sign(d.lat);c=-d.dz*m,u=d.dx*m,h=ia(d.over+.02,.02,.35)}else{for(let g=0;g<12;g++){let _=g*Math.PI/6;this.roads.surface(i+Math.cos(_)*2.6,r+Math.sin(_)*2.6,o,a,-l).ok&&(c+=Math.cos(_),u+=Math.sin(_))}let m=Math.hypot(c,u);m<.3&&(c=this.x-i,u=this.z-r,m=Math.hypot(c,u)||1),c/=m,u/=m}this.x+=c*h,this.z+=u*h;let f=c*a-u*l,p=c*l+u*a,x=(this.u-this.r*e)*f+(this.w-this.r*n)*p;x<0&&(this.hit=-x,this.u-=x*f*1.05,this.u*=1-Math.min(.4,-x*.03),this.r*=.5)}},th="#1f8f8a",mm="#eef1f2",mf="#16202b",Wr="#23262c";function _y(s,t,e){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let i=new Qe(n);return i.anisotropy=4,i}var gm=()=>{let s=_y(512,96,()=>{});return s.set=(t,e)=>{let n=s.image.getContext("2d");n.fillStyle="#0b0905",n.fillRect(0,0,512,96),n.fillStyle="#ffb02e",n.textBaseline="middle",n.font="68px DoHyeonS, sans-serif",n.fillText(t,16,52);let i=54;do n.font=i+"px DoHyeonS, sans-serif";while(n.measureText(e).width>350&&(i-=2)>20);n.textAlign="right",n.fillText(e,498,52),n.textAlign="left",s.needsUpdate=!0},s},nh=class{constructor(t,e){let n=this.group=new Ce,i=Yn({side:ue}),r=new Jt;r.box(0,.78,0,2.5,.82,10.9,th).box(0,.42,0,2.52,.14,10.92,Wr).box(0,1.28,0,2.52,.18,10.92,mm).box(0,2.97,0,2.48,.38,10.9,mm).box(0,3.3,.6,2.2,.3,7.6,"#d6dde0").box(0,2.07,5.4,2.5,1.42,.1,th).box(0,2.25,5.47,2,.85,.04,mf).box(0,.95,5.47,.6,.16,.04,"#f2c230"),r.box(0,2.07,-5.45,2.3,1.42,.04,mf).box(0,1.33,-5.47,2.44,.1,.05,Wr);for(let d of[-1,1]){r.box(d*1.235,2.07,0,.04,1.42,10.7,mf);for(let f=0;f<6;f++)r.box(d*1.25,2.07,-3.6+f*1.7,.03,1.42,.1,th);r.box(d*1.21,2.07,-5.38,.1,1.42,.14,Wr).box(d*1.21,2.07,5.3,.14,1.42,.3,th),r.box(d*1.5,2.2,-5.75,.16,.42,.22,Wr).box(d*1.36,2.62,-5.6,.36,.06,.08,Wr)}n.add(new zt(r.geo(),i)),this.doors=[-4.35,.4].map(d=>[-1,1].map(f=>{let p=new Jt().box(0,1.6,0,.05,2.3,.58,Wr).box(.012,1.9,0,.05,1.45,.46,"#2b3d4d").geo(),x=new zt(p,i);return x.position.set(1.25,0,d+f*.29),x.userData={z:d+f*.29,s:f},n.add(x),x}));let o=sn(),a=new Jt;a.add(new Sn(.48,.48,.34,18).rotateZ(Math.PI/2),new kt,"#17181b").add(new Sn(.29,.29,.35,12).rotateZ(Math.PI/2),new kt,"#b6bcc2");for(let d=0;d<6;d++)a.box(0,Math.sin(d*1.047)*.18,Math.cos(d*1.047)*.18,.36,.06,.06,"#6a7178");let l=a.geo();this.wheels=[[-1.1,sa],[1.1,sa],[-1.1,js],[1.1,js]].map(([d,f])=>{let p=new Ce,x=new zt(l,o);return p.position.set(d,.48,f),p.add(x),n.add(p),[p,x]});let c=(d,f)=>{let p=new Jt;f(p,d);let x=new zt(p.geo(),un());return n.add(x),x};this.head=c("#fff6dc",(d,f)=>{for(let p of[-1,1])d.box(p*.9,.8,-5.47,.42,.14,.04,f)}),this.tail=c("#ff2a1c",(d,f)=>{for(let p of[-1,1])d.box(p*.98,1.05,5.47,.26,.4,.04,f)}),this.brake=c("#ff6a50",(d,f)=>{for(let p of[-1,1])d.box(p*.98,1.05,5.49,.27,.41,.03,f);d.box(0,2.85,5.47,.6,.07,.03,f)}),this.bl=[-1,1].map(d=>c("#ffa21f",(f,p)=>f.box(d*1.05,.8,-5.48,.16,.14,.05,p).box(d*.98,1.4,5.48,.24,.2,.05,p).box(d*1.27,1,-2,.03,.1,.22,p)));let u=(d,f,p,x,m,g)=>{let _=new zt(new Ie(d,f),new Ke({map:e}));_.position.set(p,x,m),_.rotation.y=g,n.add(_)};u(1.7,.32,0,2.97,-5.46,Math.PI),u(1.3,.25,1.255,2.95,-2.4,Math.PI/2),u(.7,.14,0,2.97,5.46,0);let h=new zt(new Ie(3.2,11.8).rotateX(-Math.PI/2).translate(0,.05,0),Xs);n.add(h),n.traverse(d=>{d.frustumCulled=!1}),n.rotation.order="YXZ",n.visible=!1,t.add(n)}setColor(){}doorsAt(t){this.doors.forEach((e,n)=>e.forEach(i=>{i.position.z=i.userData.z+i.userData.s*.56*t[n],i.position.x=1.25+.05*t[n]}))}update(t,e){let n=this.group;n.position.set(t.x,t.y,t.z),n.rotation.set(t.pitch,-t.th,-t.roll),this.wheels.forEach(([i,r],o)=>{o<2&&(i.rotation.y=-(t.wa||0)),r.rotation.x=-(t.spin||0)%(Math.PI*2)}),this.head.visible=e.lights,this.tail.visible=e.lights,this.brake.visible=t.brk>.05,this.bl[0].visible=e.blinkL,this.bl[1].visible=e.blinkR}},ra=class{constructor(t,e,n){this.scene=new ci;let i=this.g=new Ce;this.scene.add(i),this.cam=new Ge(62,1,.05,24);let r=this.mat=new ln({uniforms:fe,vertexShader:"attribute vec3 color; varying vec3 c; uniform float uAmb,uDif,uNight; uniform vec3 uTint,uSun; void main(){ vec3 n=normalize(mat3(modelMatrix)*normal); c=color*(uTint*uAmb*(.78+.22*n.y)+uSun*uDif*max(n.y*.8+n.z*.35,0.))*1.25+color*uNight*vec3(.2,.16,.12); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 c; void main(){ gl_FragColor=vec4(c,1.); }",side:ue}),o=new Jt,a="#343a48",l="#242834",c="#c9ced4",u="#5b6068",h="#f2b90c",d="#2f6f8f";o.box(0,.42,0,2.4,.06,10.8,u).box(-.72,.74,-4.4,.95,.6,1.7,"#4a4f59").box(0,3.14,0,2.44,.06,10.9,"#dfe2e6").box(0,3.02,-5.4,2.4,.2,.12,l).box(0,.95,5.36,2.4,1.1,.1,c).box(0,2.9,5.36,2.4,.45,.1,c),o.box(-1.21,1.06,0,.05,1.3,10.8,c).box(-1.21,2.93,0,.06,.36,10.8,c).box(1.21,2.93,0,.06,.36,10.8,c);for(let[_,M]of[[-3.55,-.35],[1.15,5.4]])o.box(1.21,1.06,(_+M)/2,.05,1.3,M-_,c);for(let _ of[-3.5,-1.8,-.1,1.6,3.3,5])o.box(-1.2,2.22,_,.06,1.1,.09,l),Math.abs(_-.4)>.8&&o.box(1.2,2.22,_,.06,1.1,.09,l);for(let _ of[-1,1])o.bar(new B(_*1.19,1.62,-5.36),new B(_*1.17,3,-5.32),.075,l);o.box(.16,2.3,-5.39,.025,1.35,.025,l);for(let _ of[-5.02,-3.68])o.box(1.2,1.7,_,.09,2.6,.07,l);for(let _ of[-.33,1.13])o.box(1.2,1.7,_,.09,2.6,.07,l);o.box(0,1.5,-5.22,2.36,.5,.34,a).box(0,1.76,-5.28,2.36,.04,.34,l).box(-.72,1.79,-5.1,.6,.04,.26,a).box(.06,1.68,-4.98,.36,.22,.2,l).box(-1.08,1.6,-4.85,.22,.22,.55,l),o.box(-1.08,1.72,-4.98,.05,.04,.05,"#ff5a45").box(-1.08,1.72,-4.86,.05,.04,.05,"#3dff9a").box(-1.08,1.72,-4.74,.05,.04,.05,"#ffc46b"),o.box(0,.95,-5.34,2.36,.6,.05,c),o.box(-.72,1.28,-4.05,.5,.12,.48,l).box(-.72,1.75,-3.8,.5,.9,.1,l).box(-.72,1.1,-4.05,.14,.3,.14,a).box(-.75,1.25,-3.55,.85,1.15,.05,"#8b949c"),o.box(.34,.95,-4.55,.34,1,.34,"#8d949b").box(.34,1.5,-4.55,.36,.1,.36,l).box(.62,1.5,-3.85,.14,.22,.1,"#1f8f8a").box(.62,1.55,-3.79,.1,.09,.012,"#bff3d0").box(.62,.95,-3.85,.05,1,.05,h).box(1,1.45,.95,.14,.2,.1,"#1f8f8a");for(let _ of[-3.55,-1.9,-.4,1.2,2.9,4.4])for(let M of[-1,1])M>0&&_<-3||o.box(M*.42,1.8,_,.035,2.68,.035,h);for(let _ of[-1,1])o.box(_*.42,2.72,.45,.035,.035,7.9,h);this.seats=[];for(let _=0;_<9;_++)for(let M of[-1,1]){let b=-2.9+_*.93;if(M>0&&b>-.5&&b<1.4)continue;let E=b>1.6?.98:.88,w=M*.86;o.box(w,E,b,.62,.1,.44,d).box(w,E+.42,b+.22,.62,.72,.09,d).box(w,E-.24,b,.5,.4,.08,l).box(M*.58,E+.82,b+.22,.05,.05,.09,h),this.seats.push([w,E,b])}i.add(new zt(o.geo(),r)),this.doors=[-4.35,.4].map(_=>[-1,1].map(M=>{let b=new Jt;for(let w of[-.29,.29])b.box(0,1.6,w,.04,2.35,.04,l);b.box(0,.44,0,.04,.1,.6,l).box(0,1.05,0,.04,.06,.6,l).box(0,2.76,0,.04,.08,.6,l).box(0,.75,0,.03,.6,.56,"#7d868f");let E=new zt(b.geo(),r);return E.position.set(1.17,0,_+M*.3),E.userData={z:_+M*.3,s:M},i.add(E),E}));let f=new Jt;f.add(new Os(.25,.022,8,32),new kt,"#15171d").box(0,0,0,.17,.12,.04,l).box(.13,0,0,.18,.035,.025,"#4a505c").box(-.13,0,0,.18,.035,.025,"#4a505c").box(0,-.14,0,.035,.2,.025,"#4a505c").box(0,.25,0,.02,.045,.045,"#ff7a1a"),this.wheel=new Ce;let p=new Ce;p.position.set(-.72,1.74,-4.84),p.rotation.x=-.95,p.add(this.wheel),this.wheel.add(new zt(f.geo(),r)),i.add(p),i.add(new zt(new Jt().box(-.72,1.52,-4.95,.09,.36,.09,l).geo(),r));let x=(_,M,b,E,w,v,S,C=0)=>{let y=new zt(new Ie(M,b),new Ke({map:_}));return y.position.set(E,w,v),y.rotation.set(S,C,0,"YXZ"),i.add(y),y},m=_=>{let M=new Qe(_);return M.minFilter=Ze,M.generateMipmaps=!1,M};this.gt=m(t),x(this.gt,.44,.165,-.72,1.94,-5.08,-.45),this.mt=m(e),this.mt.repeat.set(1,.7),this.mt.offset.set(0,.1),x(this.mt,.3,.21,-.22,1.9,-5.05,-.35,-.3),x(n,.7,.13,.6,2.9,-5.25,.15),this.bell=new Ce;let g=new Jt;g.box(-.38,1.9,-5.16,.13,.07,.03,"#ff3b26");for(let _ of[-1,1])for(let M of[-2,2.4])g.box(_*1.17,2.65,M,.02,.06,.1,"#ff3b26");this.bell.add(new zt(g.geo(),un())),this.bell.visible=!1,i.add(this.bell),this.mirrors=[{n:"\uC67C\uCABD",p:[-1.38,2.22,-5.42],s:[.24,.38],ry:.6,yaw:-.16,pitch:-.1,cp:[-1.55,2.2,-5.6],fov:40,a:.64},{n:"\uC624\uB978\uCABD",p:[.9,2.16,-6.25],s:[.26,.4],ry:-.5,yaw:.16,pitch:-.1,cp:[1.55,2.2,-5.6],fov:40,a:.64},{n:"\uB8F8",p:[-.28,2.7,-5.2],s:[.46,.13],ry:-.25,yaw:0,pitch:-.05,cp:[0,2.4,5.9],fov:18,a:3.4}];for(let _ of this.mirrors){_.cam=new Ge(_.fov,_.a,.4,450),_.cam.rotation.order="YXZ",_.dy=0,_.dp=0,_.rt=null,_.mesh=new zt(new Ie(..._.s),new Ke({color:16777215})),_.mesh.position.set(..._.p),_.mesh.rotation.order="YXZ",_.mesh.rotation.y=_.ry;let M=_.mesh.geometry.attributes.uv;for(let E=0;E<4;E++)M.setX(E,1-M.getX(E));i.add(_.mesh);let b=new zt(new Jt().box(0,0,-.035,_.s[0]+.03,_.s[1]+.03,.05,l).geo(),r);b.position.copy(_.mesh.position),b.rotation.copy(_.mesh.rotation),i.add(b),_.frame=new zt(new Ie(_.s[0]+.035,_.s[1]+.035),new Ke({color:"#ff7a1a"})),_.frame.position.z=-.004,_.frame.visible=!1,_.mesh.add(_.frame)}this.setRes(256),this.turn=0}setColor(){}setRes(t){for(let e of this.mirrors){e.rt?.dispose();let n=t?e.a>2?t*1.25|0:e.a<1?t*.75|0:t:0;e.rt=t?new an(n,n/e.a|0,{depthBuffer:!0}):null,e.mesh.material.map=e.rt?.texture||null,e.mesh.material.color.set(t?"#ffffff":"#30384a"),e.mesh.material.needsUpdate=!0}}doorsAt(t){this.doors.forEach((e,n)=>e.forEach(i=>{i.position.z=i.userData.z+i.userData.s*.52*t[n]}))}};ra.prototype.renderMirrors=Gr.prototype.renderMirrors;var mi={id:"77",name:"\uD30C\uB3C4 77\uBC88",company:"\uD30C\uB3C4\uAD50\uD1B5",stops:[["\uB0A8\uCC9C\uC5ED",129.1082,35.142],["\uAE08\uB828\uC0B0\uC5ED",129.1112,35.1495],["\uAD11\uC548\uC5ED",129.1131,35.158],["\uC218\uC601\uC5ED",129.1144,35.163],["\uC13C\uD140\uC2DC\uD2F0\uC5ED",129.1315,35.169],["\uBCA1\uC2A4\uCF54",129.1366,35.1691],["\uC2DC\uB9BD\uBBF8\uC220\uAD00",129.141,35.1681],["\uB3D9\uBC31\uC0AC\uAC70\uB9AC",129.1495,35.1622],["\uD574\uC6B4\uB300\uC5ED",129.159,35.1636],["\uC911\uB3D9\uC5ED",129.168,35.1667]]},yy=s=>Math.atan2(Math.sin(s),Math.cos(s));function xm(s,t,e,n){let i=[],r={};for(let o of s.around(t,e,n)){if(o.cls>3||o.link||o.hi>.06||o.low||o.len<30)continue;let a=1e9,l=0;for(let u=8;u<o.len-8;u+=4){s.at(o,u,r);let h=Math.hypot(r.x-t,r.z-e);h<a&&(a=h,l=u)}if(a>n)continue;let c=Math.max(Math.min(24,o.len/2),Math.min(o.len-Math.min(24,o.len/2),l));for(let u of o.dir?[1]:[1,-1])i.push({e:o,dir:u,s:u>0?c:o.len-c,off:a+o.cls*12+(o.len<60?25:0)})}return i.sort((o,a)=>o.off-a.off).slice(0,10)}function*My(s,t,e){let n=e>0?t.b:t.a,i={};s.at(t,e>0?t.len:0,i);let r=Math.atan2(i.dz*e,i.dx*e),o=i.x,a=i.z,l=t.sig.find(c=>c.dir===e&&c.mv);for(let[c,u]of s.out[n]){if(c===t||c.cls>4||(s.at(c,u>0?0:c.len,i),Math.hypot(i.x-o,i.z-a)>30))continue;let h=yy(Math.atan2(i.dz*u,i.dx*u)-r);if(Math.abs(h)>2.2)continue;let d=h>.6?4:h<-.6?1:2;if(l){let f=s.turn(l,s.legAng(c,u<0));if(f&&!(l.mv&f))continue}yield[c,u,(d===1?45:d===4?25:0)+(l?15:0)]}}function by(s,t,e,n){let i=(p,x)=>p.i*2+(x>0?0:1),r=new Map,o=new Array(e.length);e.forEach((p,x)=>{let m=i(p.e,p.dir);if(m===i(t.e,t.dir)&&p.s>t.s+20)o[x]={cost:p.s-t.s,path:[t]};else{let g=r.get(m);g||r.set(m,g=[]),g.push(x)}});let a=[],l=(p,x)=>{let m=a.push([p,x])-1;for(;m;){let g=m-1>>1;if(a[g][0]<=p)break;a[m]=a[g],m=g}a[m]=[p,x]},c=()=>{let p=a[0],x=a.pop();if(a.length){let m=0;for(;;){let g=m*2+1;if(g>=a.length||(g+1<a.length&&a[g+1][0]<a[g][0]&&g++,a[g][0]>=x[0]))break;a[m]=a[g],m=g}a[m]=x}return p},u=new Map,h=p=>1+Math.max(0,p.cls-1)*.35,d=(p,x)=>{for(let[m,g,_]of My(s,p.e,p.dir)){let M=i(m,g),b=x+_;b<(u.get(M)??1e9)&&(u.set(M,b),l(b,{e:m,dir:g,prev:p}))}};d({e:t.e,dir:t.dir,prev:null},(t.e.len-t.s)*h(t.e));let f=e.length-o.filter(Boolean).length;for(;a.length&&f>0;){let[p,x]=c();if(p>n)break;let m=i(x.e,x.dir);if(!(p>u.get(m))){for(let g of r.get(m)||[])if(!o[g]){let _=[];for(let M=x;M;M=M.prev)_.unshift(M);o[g]={cost:p+e[g].s*h(x.e),path:_},f--}d(x,p+x.e.len*h(x.e))}}return o}function vm(s,t,e=!1){let n=e?[...mi.stops].reverse():mi.stops,i=n.map(([a,l,c])=>{let[u,h]=t(l,c),d=xm(s,u,h,90);if(d.length||(d=xm(s,u,h,250)),!d.length)throw new Error(a+" \uC815\uB958\uC7A5 \uB458\uB808\uC5D0 \uAE38\uC774 \uC5C6\uC5B4\uC694");return d}),r=i[0].map(a=>({cost:a.off*6,chain:[a],paths:[]}));for(let a=1;a<i.length;a++){let l=i[a].map(()=>null),c=i[a-1],u=i[a];if(r.forEach((h,d)=>{h&&by(s,c[d],u,5e3).forEach((f,p)=>{if(!f)return;let x=h.cost+f.cost+u[p].off*6;(!l[p]||x<l[p].cost)&&(l[p]={cost:x,chain:[...h.chain,u[p]],paths:[...h.paths,f.path]})})}),!l.some(Boolean))throw new Error(n[a][0]+" \uC815\uB958\uC7A5\uAE4C\uC9C0 \uAC00\uB294 \uAE38\uC744 \uBABB \uCC3E\uC558\uC5B4\uC694");r=l}let o=r.filter(Boolean).sort((a,l)=>a.cost-l.cost)[0];return Sy(s,n,o)}function Sy(s,t,e){let n=[],i=[],r=[],o={},a=(h,d,f)=>{let p=n[n.length-1],x=p?Math.hypot(h-p[0],f-p[2]):0;if(p&&x<.5)return;let m=n[n.length-2];m&&x<20&&(h-p[0])*(p[0]-m[0])+(f-p[2])*(p[2]-m[2])<0||n.push([h,d,f,p?p[3]+x:0])},l=(h,d,f)=>{s.at(h,d>0?f:h.len-f,o);let p=s.laneOff(h,h.lanes-1,d>0?f:h.len-f);return{x:o.x-o.dz*d*p,y:o.y,z:o.z+o.dx*d*p,dx:o.dx*d,dz:o.dz*d}},c=[];e.chain.forEach((h,d)=>{if(!d)c.push({e:h.e,dir:h.dir,s0:h.s,marks:[[0,h.s]]});else{let f=e.paths[d-1];for(let p=1;p<f.length;p++)c.push({e:f[p].e,dir:f[p].dir,s0:0,marks:[]});c[c.length-1].marks.push([d,h.s])}});let u=null;return c.forEach((h,d)=>{let{e:f,dir:p}=h,x=d===c.length-1,m=w=>Math.min(f.len*.4,w?w.w/2+2:0),g=d?m(c[d-1].e):h.s0,_=x?h.marks[h.marks.length-1][1]:f.len-m(c[d+1].e),M=l(f,p,g);if(u){let w=u.dx*M.dz-u.dz*M.dx,v=null;if(Math.abs(w)>.3){let C=((M.x-u.x)*M.dz-(M.z-u.z)*M.dx)/w;C>0&&C<Math.min(80,Math.hypot(M.x-u.x,M.z-u.z)*1.2)&&(v=[u.x+u.dx*C,u.z+u.dz*C])}v||(v=[(u.x+M.x)/2,(u.z+M.z)/2]);for(let C=1;C<8;C++){let y=C/8,R=1-y;a(R*R*u.x+2*R*y*v[0]+y*y*M.x,u.y+(M.y-u.y)*y,R*R*u.z+2*R*y*v[1]+y*y*M.z)}let S=Math.atan2(u.dx*M.dz-u.dz*M.dx,u.dx*M.dx+u.dz*M.dz);Math.abs(S)>.6&&r.push({d:n[n.length-1][3]-8,t:S>0?1:-1,name:f.name})}let b=[...h.marks],E=g;for(;;){for(;b.length&&b[0][1]<=E+4;){let[v,S]=b.shift(),C=l(f,p,S);s.at(f,p>0?S:f.len-S,o);let y=f.w/2;i[v]={name:t[v][0],x:C.x,y:C.y,z:C.z,dx:C.dx,dz:C.dz,cx:o.x-o.dz*p*y,cz:o.z+o.dx*p*y,th:Math.atan2(C.dx,-C.dz),d:n.length?n[n.length-1][3]+Math.hypot(C.x-n[n.length-1][0],C.z-n[n.length-1][2]):0,e:f}}if(E>_)break;let w=l(f,p,E);a(w.x,w.y,w.z),E+=4}u=l(f,p,Math.max(g,_))}),{pts:n,stops:i,turns:r,len:n[n.length-1][3]}}var gf=[129.1415,35.1535],wy=111320*Math.cos(gf[1]*Math.PI/180)*1.0012,Ey=110950,aa=(s,t)=>[(s-gf[0])*wy,-(t-gf[1])*Ey],Ty=[["\uD574\uC6B4\uB300",129.16,35.163,1],["\uAD11\uC548\uB9AC",129.118,35.153,1],["\uC13C\uD140\uC2DC\uD2F0",129.131,35.169,1],["\uB9C8\uB9B0\uC2DC\uD2F0",129.1435,35.157],["\uC218\uC601",129.1145,35.1665],["\uAD11\uC548\uB300\uAD50",129.1275,35.1455],["\uC11C\uBA74",129.0593,35.1577,1],["\uBD80\uC0B0\uC5ED",129.0403,35.115,1],["\uB0A8\uD3EC\uB3D9",129.03,35.098,1],["\uC601\uB3C4",129.065,35.09,1],["\uD0DC\uC885\uB300",129.0845,35.053],["\uC624\uB959\uB3C4",129.124,35.101],["\uC5F0\uC0B0\uB3D9",129.0815,35.186],["\uB3D9\uB798",129.0785,35.205,1],["\uBD80\uC0B0\uB300",129.0845,35.23],["\uB178\uD3EC",129.095,35.2838,1],["\uB355\uCC9C",129.005,35.2105],["\uAD6C\uD3EC",128.997,35.205,1],["\uC0AC\uC0C1",128.985,35.1625,1],["\uAE40\uD574\uACF5\uD56D",128.9485,35.173,1],["\uD558\uB2E8",128.9667,35.1063,1],["\uB2E4\uB300\uD3EC",128.966,35.047,1],["\uBA85\uC9C0",128.925,35.093,1],["\uC1A1\uC815",129.2,35.1785,1],["\uAE30\uC7A5",129.2135,35.244,1],["\uC815\uAD00",129.18,35.325,1]],ni=1500,Ay=[["#ffb45c",5,15],["#d5dcfa",4,13],["#a3afe0",2.6,8],["#56639f",1.2,6]],oa=(s,t,e)=>s<t?t:s>e?e:s,ih=class{constructor(t,e){this.src=t,this.on=e,this.open=!1,this.car=null,this.pin=null,this.pt=new Map;let n=this.el=document.createElement("div");n.id="atlas",n.hidden=!0,n.setAttribute("role","dialog"),n.setAttribute("aria-label","\uC804\uCCB4 \uC9C0\uB3C4"),n.innerHTML='<canvas tabindex="0" aria-label="\uBD80\uC0B0 \uC9C0\uB3C4"></canvas><div class="at"><button data-m="close">\uB2EB\uAE30</button></div><div class="az"><button data-m="in" aria-label="\uD06C\uAC8C">+</button><button data-m="out" aria-label="\uC791\uAC8C">\u2212</button><button data-m="all">\uC804\uCCB4</button><button data-m="me">\uB0B4 \uCC28</button></div><div class="ag" hidden><span></span><button data-m="go">\uC5EC\uAE30\uC11C \uB2EC\uB9AC\uAE30</button></div>',document.body.append(n),this.c=n.querySelector("canvas"),this.box=n.querySelector(".ag");for(let o of n.querySelectorAll("button"))o.onclick=()=>this.act(o.dataset.m);let i=this.c;i.addEventListener("wheel",o=>{o.preventDefault(),this.zoom(Math.exp(-o.deltaY*.0015),o.offsetX,o.offsetY)},{passive:!1}),i.addEventListener("pointerdown",o=>{i.setPointerCapture(o.pointerId),this.pt.set(o.pointerId,[o.offsetX,o.offsetY]),this.pt.size===1?this.tap=[o.offsetX,o.offsetY]:this.tap=null}),i.addEventListener("pointermove",o=>{let a=this.pt.get(o.pointerId);if(!a)return;let l=o.offsetX,c=o.offsetY;if(this.pt.size===2){let u=[...this.pt].find(([f])=>f!==o.pointerId)[1],h=Math.hypot(a[0]-u[0],a[1]-u[1])||1,d=Math.hypot(l-u[0],c-u[1])||1;this.zoom(d/h,(l+u[0])/2,(c+u[1])/2),this.x-=(l-a[0])/2/this.k,this.z-=(c-a[1])/2/this.k}else this.tap&&Math.hypot(l-this.tap[0],c-this.tap[1])>7&&(this.tap=null),this.tap||(this.x-=(l-a[0])/this.k,this.z-=(c-a[1])/this.k);a[0]=l,a[1]=c,this.ask()});let r=o=>{this.pt.delete(o.pointerId)&&o.type==="pointerup"&&this.tap&&!this.pt.size&&this.pick(o.offsetX,o.offsetY)};i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r),addEventListener("resize",()=>this.open&&this.size())}build(){var h;let{roads:t}=this.src,e=t.p;this.cells=new Map;let n=(d,f)=>{let p=Math.floor(d/ni)+"_"+Math.floor(f/ni),x=this.cells.get(p);return x||this.cells.set(p,x={i:Math.floor(d/ni),j:Math.floor(f/ni),p:[null,null,null,null],n:[]}),x};for(let d of t.edges){let f=Math.min(3,d.cls),p=(d.o+(d.n>>1))*3,x=n(e[p],e[p+2]),m=(h=x.p)[f]||(h[f]=new Path2D);for(let g=0;g<d.n;g++){let _=(d.o+g)*3;m[g?"lineTo":"moveTo"](e[_],e[_+2])}d.name&&!d.link&&d.len>60&&x.n.push(d)}for(let d of this.cells.values())d.n.sort((f,p)=>f.cls-p.cls||p.len-f.len);let[i,r,o,a]=this.src.dom,l=this.lk=Math.min(.25,3e3/Math.max(o-i,a-r)),c=this.land=document.createElement("canvas");c.width=(o-i)*l,c.height=(a-r)*l;let u=c.getContext("2d");u.setTransform(l,0,0,l,-i*l,-r*l),this.src.land(u)}show(t){this.cells||this.build(),this.car=t,this.open=!0,this.el.querySelector("[data-m=me]").hidden=!t,this.el.hidden=!1,this.setPin(null),this.size(),(this.k===void 0||!t)&&this.fit(),t&&(this.x=t.x,this.z=t.z,this.k=Math.max(this.k,this.k0*2)),this.keep(),this.ask(),this.c.focus()}hide(){this.open=!1,this.el.hidden=!0,this.pt.clear()}size(){let t=Math.min(devicePixelRatio||1,2);this.w=innerWidth,this.h=innerHeight,this.r=t,this.c.width=this.w*t,this.c.height=this.h*t;let[e,n,i,r]=this.src.dom;this.k0=Math.min(this.w/(i-e),this.h/(r-n))*.94,this.ask()}fit(){let[t,e,n,i]=this.src.dom;this.x=(t+n)/2,this.z=(e+i)/2,this.k=this.k0}keep(){let[t,e,n,i]=this.src.dom;this.k=oa(this.k,this.k0*.8,2.5),this.x=oa(this.x,t,n),this.z=oa(this.z,e,i)}zoom(t,e,n){let i=this.x+(e-this.w/2)/this.k,r=this.z+(n-this.h/2)/this.k;this.k*=t,this.keep(),this.x=i-(e-this.w/2)/this.k,this.z=r-(n-this.h/2)/this.k,this.ask()}act(t){if(t==="close")return this.on.close();if(t==="go")return this.pin&&this.on.go(this.pin);t==="in"||t==="out"?this.zoom(t==="in"?1.6:1/1.6,this.w/2,this.h/2):t==="all"?this.fit():this.car&&(this.x=this.car.x,this.z=this.car.z,this.k=Math.max(this.k,.22)),this.ask()}key(t){let e=90/this.k,n={ArrowLeft:[-e,0],ArrowRight:[e,0],ArrowUp:[0,-e],ArrowDown:[0,e]}[t.code];if(n)this.x+=n[0],this.z+=n[1],this.keep(),this.ask();else if(t.key==="+"||t.key==="=")this.act("in");else if(t.key==="-")this.act("out");else if(t.code==="Enter"&&this.pin&&t.target.tagName!=="BUTTON")this.act("go");else return!1;return t.preventDefault(),!0}pick(t,e){let n=this.x+(t-this.w/2)/this.k,i=this.z+(e-this.h/2)/this.k,{roads:r}=this.src,o=r.p,a=null,l=Math.max(60,26/this.k),c=Math.floor(n/ni),u=Math.floor(i/ni);for(let h of r.edges){let d=Math.min(3,h.cls),f=(h.o+(h.n>>1))*3;if(!(Math.abs(Math.floor(o[f]/ni)-c)>1||Math.abs(Math.floor(o[f+2]/ni)-u)>1||h.link||h.len<25||!this.seen(d)))for(let p=1;p<h.n;p++){let x=(h.o+p)*3,m=o[x-3],g=o[x-1],_=o[x]-m,M=o[x+2]-g,b=oa(((n-m)*_+(i-g)*M)/(_*_+M*M||1),0,1),E=Math.hypot(n-m-_*b,i-g-M*b);E<l&&(l=E,a={x:m+_*b,z:g+M*b,e:h,s:r.cum[h.o+p-1]+Math.hypot(_,M)*b})}}this.setPin(a)}setPin(t){this.pin=t,this.box.hidden=!t,t&&(this.box.firstChild.textContent=t.e.name||"\uC774\uB984 \uC5C6\uB294 \uAE38"),this.ask()}seen(t){return t<2||t===2&&this.k>.035||this.k>.11}ask(){!this.rq&&this.open&&(this.rq=requestAnimationFrame(()=>{this.rq=0,this.open&&this.draw()}))}draw(){let t=this.c.getContext("2d"),{w:e,h:n,k:i,r}=this,o=E=>(E-this.x)*i+e/2,a=E=>(E-this.z)*i+n/2,[l,c,u,h]=this.src.dom;t.setTransform(r,0,0,r,0,0),t.fillStyle="#0a1233",t.fillRect(0,0,e,n),t.drawImage(this.land,o(l),a(c),(u-l)*i,(h-c)*i);let d=Math.floor((this.x-e/2/i)/ni)-1,f=Math.floor((this.x+e/2/i)/ni)+1,p=Math.floor((this.z-n/2/i)/ni)-1,x=Math.floor((this.z+n/2/i)/ni)+1,m=[...this.cells.values()].filter(E=>E.i>=d&&E.i<=f&&E.j>=p&&E.j<=x);t.setTransform(r*i,0,0,r*i,r*(e/2-this.x*i),r*(n/2-this.z*i)),t.lineCap=t.lineJoin="round";for(let E=3;E>=0;E--){if(!this.seen(E))continue;let[w,v,S]=Ay[E],C=Math.max(S*.8,v*oa(i/.25,.3,1)/i);for(let y of i>.12&&E<3?[0,1]:[1]){t.strokeStyle=y?w:"#101842",t.lineWidth=y?C:C+2.4/i;for(let R of m)R.p[E]&&t.stroke(R.p[E])}}this.route&&(t.strokeStyle="#3dff9a",t.lineWidth=5/i,t.stroke(this.route)),t.setTransform(r,0,0,r,0,0),t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";let g=[],_=(E,w,v,S,C,y)=>{t.font=S;let R=t.measureText(E).width/2+5,L=C/2+4;return w+R<0||w-R>e||v<-L||v>n+L||g.some(P=>Math.abs(P[0]-w)<P[2]+R&&Math.abs(P[1]-v)<P[3]+L)?!1:(g.push([w,v,R,L]),t.lineWidth=4,t.strokeStyle="rgba(10,15,42,.88)",t.strokeText(E,w,v),t.fillStyle=y,t.fillText(E,w,v),!0)};this.car&&g.push([o(this.car.x),a(this.car.z),14,14]);for(let[E,w,v,S]of[...Ty].sort((C,y)=>(y[3]||0)-(C[3]||0))){let[C,y]=aa(w,v);if(C<l||C>u||y<c||y>h||!S&&i<.06)continue;let R=S?21:16;_(E,o(C),a(y),`400 ${R}px DoHyeonS,sans-serif`,R,"#eaeeff")}if(i>.1){let E={},w=new Map;for(let v=0;v<=(i>.5?3:i>.22?2:1);v++)for(let S of m)for(let C of S.n){if(Math.min(3,C.cls)!==v||C.len*i<(v?34:50))continue;this.src.roads.at(C,C.len/2,E);let y=o(E.x),R=a(E.z),L=w.get(C.name)||[];L.some(P=>Math.hypot(P[0]-y,P[1]-R)<260)||_(C.name,y,R,"500 13px PlexKR,sans-serif",13,"#ffd9a0")&&(L.push([y,R]),w.set(C.name,L))}}if(this.pin){let E=o(this.pin.x),w=a(this.pin.z);t.fillStyle="#fff",t.strokeStyle="#ff7a1a",t.lineWidth=4,t.beginPath(),t.arc(E,w,8,0,7),t.fill(),t.stroke()}this.car&&(t.save(),t.translate(o(this.car.x),a(this.car.z)),t.rotate(this.car.th),t.fillStyle="#ff7a1a",t.strokeStyle="#fff",t.lineWidth=2.5,t.beginPath(),t.moveTo(0,-14),t.lineTo(10,11),t.lineTo(0,5),t.lineTo(-10,11),t.closePath(),t.stroke(),t.fill(),t.restore());let M=[50,100,200,500,1e3,2e3,5e3,1e4].find(E=>E*i>60)||1e4,b=M*i;t.fillStyle="#eaeeff",t.fillRect(18,n-24,b,3),t.textAlign="left",t.font="500 13px PlexKR,sans-serif",t.fillText(M<1e3?M+" m":M/1e3+" km",18,n-36)}};function _m(s,t){return e=>{for(let[n,i]of[["land","#1d2856"],["green","#1c3d42"],["sand","#6d6650"],["out","#111a3d"]])e.fillStyle=i,e.fill(t(s,n),"evenodd")}}var gi=s=>document.querySelector(s),Ry={\uC131\uC778:1550,\uCCAD\uC18C\uB144:800,\uC5B4\uB9B0\uC774:0,\uD658\uC2B9:0},xf=[{n:"\uD574\uC6B4\uB300 \uBC29\uD5A5 \uC804 \uAD6C\uAC04",d:"\uB0A8\uCC9C\uC5ED\uC5D0\uC11C \uC911\uB3D9\uC5ED\uAE4C\uC9C0 10\uAC1C \uC815\uB958\uC7A5, 25\uBD84 \uC548\uD30E",back:!1},{n:"\uB0A8\uCC9C \uBC29\uD5A5 \uC804 \uAD6C\uAC04",d:"\uC911\uB3D9\uC5ED\uC5D0\uC11C \uB0A8\uCC9C\uC5ED\uAE4C\uC9C0, 30\uBD84 \uC548\uD30E",back:!0},{n:"\uC9E7\uC740 \uAD6C\uAC04",d:"\uBCA1\uC2A4\uCF54\uC5D0\uC11C \uD574\uC6B4\uB300\uC5ED\uAE4C\uC9C0 5\uAC1C \uC815\uB958\uC7A5, 10\uBD84 \uC548\uD30E",back:!1,from:"\uBCA1\uC2A4\uCF54",to:"\uD574\uC6B4\uB300\uC5ED"}],qr=s=>Math.round(s).toLocaleString("ko-KR")+"\uC6D0",Qs=s=>`${Math.floor(Math.abs(s)/60)}:${String(Math.floor(Math.abs(s)%60)).padStart(2,"0")}`,Cy=s=>s[Math.random()*s.length|0],Py=["#e9e6df","#23262d","#3f5f8f","#a33b3b","#6f7f5f","#d8b56a","#8892a6","#4a3f5e","#c97b9b","#2f6f6a"],sh,vf,rh;function _f(s){sh||(sh=sn()),vf||(vf=new Jt().box(0,-.44,0,.15,.88,.17,"#2c3140").geo()),rh||(rh=Py.map(i=>new Jt().box(0,1.17,0,.4,.56,.22,i).box(0,1.58,0,.19,.24,.2,"#d9a987").box(0,1.69,.02,.22,.13,.24,"#1d1a19").box(-.25,1.14,0,.1,.56,.13,i).box(.25,1.14,0,.1,.56,.13,i).geo()));let t=new Ce,e=new zt(rh[s%rh.length],sh),n=[-.1,.1].map(i=>{let r=new zt(vf,sh);return r.position.set(i,.9,0),t.add(r),r});return t.add(e),t.userData={legs:n,f:0},t}var Iy=(s,t,e)=>{let n=s.userData;n.f+=t*7;let i=e?Math.sin(n.f)*.5:0;n.legs[0].rotation.x=i,n.legs[1].rotation.x=-i},oh=class{constructor(t){var n,i;this.g=t,this.on=!1,this.routes={};try{this.rec=JSON.parse(localStorage.getItem("busan-drive-bus")||"{}")}catch{this.rec={}}(n=this.rec).cash||(n.cash=0),(i=this.rec).runs||(i.runs=0);let e=this.el=document.createElement("div");e.id="bus",e.hidden=!0,e.innerHTML='<div class="bi"><p class="bn"></p><b class="bs"></b><p class="bd"></p><p class="bt"></p><p class="bp"></p></div><div class="bm" role="status" hidden></div><div class="bk"><button data-b="door1">\uC55E\uBB38</button><button data-b="door2">\uB4B7\uBB38</button><button data-b="multi">\uB2E4\uC778\uC2B9</button><button data-b="annc">\uBC29\uC1A1</button></div>',gi("#hud").after(e);for(let r of e.querySelectorAll("button"))r.addEventListener("pointerdown",o=>{o.button>0||(o.preventDefault(),this.act(r.dataset.b),gi("#view").focus())}),r.onclick=o=>{o.detail===0&&o.pointerType!=="touch"&&this.act(r.dataset.b)}}save(){try{localStorage.setItem("busan-drive-bus",JSON.stringify(this.rec))}catch{}}menu(t){let{S:e,save:n,syncMenu:i}=this.g;t.replaceChildren(),xf.forEach((o,a)=>{let l=document.createElement("li"),c=document.createElement("button"),u=document.createElement("small");c.textContent=`${mi.id}\uBC88 ${o.n}`,u.textContent=o.d,c.append(u),c.setAttribute("aria-pressed",e.run===a),c.onclick=()=>{e.run=a,n(),i()},l.append(c),t.append(l)});let r=document.createElement("li");r.className="cash",r.textContent=`${mi.company} \xB7 \uBAA8\uC740 \uCE90\uC2DC ${qr(this.rec.cash)}`,t.append(r)}build(){let{roads:t,scene:e}=this.g;this.led=gm(),this.bus=new eh(t),this.model=new nh(e,this.led),this.cock=new ra(this.g.gauge,gi("#map"),this.led),this.group=new Ce,e.add(this.group);let n=this.N=60,i=new he;i.setAttribute("position",new Ee(new Float32Array(n*6),3)),i.setAttribute("a",new Ee(new Float32Array(n*2),1));let r=[];for(let o=0;o<n-1;o++)r.push(o*2,o*2+1,o*2+2,o*2+1,o*2+3,o*2+2);i.setIndex(r),this.ribbon=new zt(i,Le("attribute float a; varying float vA; void main(){ vA=a; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }","varying float vA; void main(){ gl_FragColor=vec4(1.,.48,.1,vA*.5); }",{transparent:!0,depthWrite:!1,side:ue,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-12})),this.ribbon.frustumCulled=!1,this.ribbon.layers.set(1),this.group.add(this.ribbon),this.mark=new zt(new Jt().box(0,0,-5.9,3,.02,.18,"#ffd23e").box(-1.5,0,0,.14,.02,11.8,"#ffd23e").box(1.5,0,0,.14,.02,11.8,"#ffd23e").box(0,0,5.9,3,.02,.18,"#ffd23e").geo(),sn()),this.group.add(this.mark),this.furn=[],this.seated=[],this.walkers=[]}route(t){var n;let e=t?"b":"f";return(n=this.routes)[e]||(n[e]=vm(this.g.roads,aa,t))}enter(){let{S:t,st:e}=this.g;this.bus||this.build();let n=xf[t.run]||xf[0],i=this.route(n.back),r=0,o=i.stops.length-1;n.from&&(r=i.stops.findIndex(p=>p.name===n.from),o=i.stops.findIndex(p=>p.name===n.to)),this.R=i,this.run=n;let a=i.stops.slice(r,o+1);this.stops=a,this.on=!0,this.g.use({car:this.bus,cock:this.cock,model:this.model});let l=a[0];this.bus.reset(l.x,l.y,l.z,l.th),this.bus.doorLock=!1;let c=30;this.sched=a.map((p,x)=>(x&&(c+=(p.d-a[x-1].d)/(21/3.6)+20),Math.round(c/10)*10)),this.i=0,this.t=0,this.door=[0,0],this.want=[!1,!1],this.queue=[],this.qt=0,this.riders=[],this.phase="at",this.bell=!1,this.bellAt=null,this.multi=null,this.pos=0,this.hint=0,this.score={fare:0,taps:0,off:0,onTime:0,checked:0,comfort:100,miss:0,early:0,park:0},this.cd=0,this.served=!1,this.departed=!1,this.over=!1,this.msg="",this.msgT=0,this.led.set(mi.id,a[a.length-1].name);for(let p of this.furn)this.group.remove(p.g);this.furn=[];for(let p of this.walkers)this.group.remove(p.g);this.walkers=[];for(let p of this.seated)this.cock.g.remove(p.g);this.seated=[],a.forEach((p,x)=>this.furnish(p,x,x===a.length-1?0:x?Math.floor(Math.random()*5):3+Math.floor(Math.random()*3))),this.g.W.noStop=p=>a.some(x=>Math.hypot(p.x-x.cx,p.z-x.cz)<35),this.g.W.fresh=!0;let u=new Path2D,h=i.stops[r].d,d=i.stops[o].d,f=!0;for(let p of i.pts)p[3]>=h-5&&p[3]<=d+5&&(u[f?"moveTo":"lineTo"](p[0],p[2]),f=!1);this.g.map.route=u,this.g.map.x=1e9,this.path=u,this.end=d,this.pos=h,this.k=i.pts.findIndex(p=>p[3]>=h),this.k<0&&(this.k=0),document.body.classList.add("busing"),this.el.hidden=!1,e.guide=3,this.ribT=-1,this.say(`${mi.company} ${mi.id}\uBC88, ${a[a.length-1].name} \uBC29\uBA74\uC785\uB2C8\uB2E4.`)}leave(){if(this.on){this.on=!1,document.body.classList.remove("busing"),this.el.hidden=!0,gi("#result").hidden=!0;for(let t of this.furn)this.group.remove(t.g);this.furn=[];for(let t of this.walkers)this.group.remove(t.g);this.walkers=[],this.ribbon.visible=this.mark.visible=!1,this.model.group.visible=!1,this.g.W.noStop=null,this.g.W.fresh=!0,this.g.map.route=null,this.g.map.x=1e9,this.g.use(null);try{speechSynthesis.cancel()}catch{}}}furnish(t,e,n){let i=new Ce,r=[t.cx-t.x,t.cz-t.z],o=Math.hypot(...r)||1,a=r[0]/o,l=r[1]/o;i.position.set(t.cx,Math.max(0,t.y)+.12,t.cz),i.rotation.y=-t.th;let c=new Jt,u="#5d666f";for(let g of[-1.9,1.9])c.box(2.5,1.25,g,.09,2.5,.09,u).box(1.6,1.25,g,.09,2.5,.09,u);c.box(2,2.55,0,1.6,.12,4.5,"#dfe5ea").box(2,2.68,0,1.4,.12,4.2,"#1f8f8a").box(2.52,1.3,0,.03,1.7,3.7,"#9fc0cf").box(2.25,.48,0,.4,.08,2.8,"#a9744a").box(.55,1.45,-5.6,.08,2.9,.08,u),i.add(new zt(c.geo(),sn()));let h=document.createElement("canvas");h.width=256,h.height=192;let d=h.getContext("2d");d.fillStyle="#17508f",d.fillRect(0,0,256,192),d.fillStyle="#fff",d.textAlign="center",d.textBaseline="middle";let f=52;do d.font=f+"px DoHyeonS, sans-serif";while(d.measureText(t.name).width>236&&(f-=2)>20);d.fillText(t.name,128,56),d.fillStyle="#ffd23e",d.fillRect(20,100,216,70),d.fillStyle="#16202b",d.font="56px DoHyeonS, sans-serif",d.fillText(mi.id+"\uBC88",128,138);let p=new Qe(h);p.anisotropy=4;let x=new Ke({map:p});for(let g of[0,Math.PI]){let _=new zt(new Ie(1.15,.86),x);_.position.set(.55,2.75,-5.6+(g?-.02:.02)),_.rotation.y=g,i.add(_)}let m=[];for(let g=0;g<n;g++){let _=_f(e*3+g*7),M=.7+g%2*.65+Math.random()*.2,b=-3.6+g*.85;_.position.set(M,0,b),_.rotation.y=Math.PI/2+(Math.random()-.5),i.add(_),m.push(_)}this.group.add(i),this.furn[e]={g:i,wait:m,s:t,rx:a,rz:l}}say(t,e){let{S:n}=this.g;if(!(!n.sound||!n.voice||!window.speechSynthesis))try{let i=new SpeechSynthesisUtterance(t);i.lang="ko-KR",i.rate=1.05;let r=speechSynthesis.getVoices().find(o=>o.lang.replace("_","-").startsWith("ko"));r&&(i.voice=r),e||speechSynthesis.cancel(),speechSynthesis.speak(i)}catch{}}tone(t){let{S:e,snd:n}=this.g;if(e.sound)for(let[i,r,o,a]of t)a?setTimeout(()=>n.tick(i,r,o),a):n.tick(i,r,o)}announce(){let t=this.stops,e=t[this.i+1];this.phase==="at"||this.near?this.say(`\uC774\uBC88 \uC815\uB958\uC7A5\uC740 ${t[this.i].name}, ${t[this.i].name}\uC785\uB2C8\uB2E4.`+(e?` \uB2E4\uC74C \uC815\uB958\uC7A5\uC740 ${e.name}\uC785\uB2C8\uB2E4.`:" \uB9C8\uC9C0\uB9C9 \uC815\uB958\uC7A5\uC785\uB2C8\uB2E4. \uC548\uB155\uD788 \uAC00\uC2ED\uC2DC\uC624.")):this.say(`\uB2E4\uC74C \uC815\uB958\uC7A5\uC740 ${t[this.i].name}, ${t[this.i].name}\uC785\uB2C8\uB2E4.`)}note(t,e=3){this.msg=t,this.msgT=e}act(t){if(!this.on||this.over||this.g.mode()!=="drive")return;let e=this.bus;if(t==="door1"||t==="door2"){let n=t==="door1"?0:1;if(!this.want[n]&&Math.abs(e.v)>.3)return this.g.toast("\uBC84\uC2A4\uB97C \uC644\uC804\uD788 \uC138\uC6B0\uACE0 \uBB38\uC744 \uC5EC\uC138\uC694");if(this.want[n]&&this.queue.some(i=>i.door===n&&i.t>0))return this.tone([[300,.15,.2]]),this.note("\u201C\uC7A0\uAE50\uB9CC\uC694, \uC544\uC9C1 \uD0C0\uB294 \uC911\uC774\uC5D0\uC694!\u201D");if(!this.want[n]&&!e.engine)return this.g.toast("\uC2DC\uB3D9\uC774 \uAEBC\uC838 \uC788\uC5B4\uC694");this.want[n]=!this.want[n],this.hiss(),this.want[n]?this.opened():!this.want[0]&&!this.want[1]&&this.closed()}else t==="multi"?this.multi?(this.multi.ok=!0,this.tone([[1200,.12,.08]]),this.note("\uB450 \uBA85 \uC694\uAE08\uC73C\uB85C \uBC14\uAFE8\uC5B4\uC694. \uCE74\uB4DC\uB97C \uB300 \uC8FC\uC138\uC694",2)):this.note("\uB2E4\uC778\uC2B9\uC740 \u201C\uB450 \uBA85\uC774\uC694\u201D \uD560 \uB54C \uB20C\uB7EC\uC694",2):t==="annc"&&this.announce()}hiss(){let{snd:t,S:e}=this.g,n=t.a;if(!n||!e.sound)return;let i=n.createBuffer(1,n.sampleRate*.5,n.sampleRate),r=i.getChannelData(0);for(let c=0;c<r.length;c++)r[c]=(Math.random()*2-1)*Math.pow(1-c/r.length,2);let o=n.createBufferSource(),a=n.createBiquadFilter(),l=n.createGain();o.buffer=i,a.type="highpass",a.frequency.value=2200,l.gain.value=.22,o.connect(a).connect(l).connect(t.m),o.start()}opened(){if(this.served&&this.queue.length)return;let t=this.stops[this.i],e=this.errs();if(Math.abs(e.along)>9||e.curb>3.6){this.note(Math.abs(e.along)>9?"\uC815\uB958\uC7A5 \uD45C\uC2DC \uCE78\uC5D0 \uB9DE\uCDB0 \uC138\uC6CC \uC8FC\uC138\uC694":"\uBCF4\uB3C4 \uCABD\uC73C\uB85C \uB354 \uBD99\uC5EC \uC138\uC6CC \uC8FC\uC138\uC694",4);return}if(this.served)return;this.served=!0,this.phase="at";let n=this.score;n.checked++;let i=this.t-this.sched[this.i];i<60&&i>-60&&n.onTime++,n.park+=Math.max(0,1-Math.abs(e.along)/9)*Math.max(0,1-Math.max(0,e.curb-.6)/3),this.g.toast(e.curb<.9&&Math.abs(e.along)<2?`${t.name}: \uB531 \uB9DE\uAC8C \uC138\uC6E0\uC5B4\uC694`:`${t.name}\uC5D0 \uB3C4\uCC29\uD588\uC5B4\uC694`);let r=this.furn[this.i],o=this.i===this.stops.length-1;for(let a of this.riders)(a.to<=this.i||o)&&this.queue.push({door:1,off:a,t:0});r.wait.forEach(a=>this.queue.push({door:0,on:a,t:0})),this.bell=!1,this.cock.bell.visible=!1}closed(){this.multi=null}errs(){let t=this.stops[this.i],e=this.bus,n=e.x-t.x,i=e.z-t.z,r=n*t.dx+i*t.dz,o=Math.hypot(t.cx-t.x,t.cz-t.z),a=-n*t.dz+i*t.dx;return{along:r,curb:Math.abs(o-a-1.26),d:Math.hypot(n,i)}}track(){let t=this.R.pts,e=this.bus,n=1e9,i=this.k;for(let c=Math.max(0,this.k-12);c<Math.min(t.length,this.k+40);c++){let u=(t[c][0]-e.x)**2+(t[c][2]-e.z)**2;u<n&&(n=u,i=c)}if(n>3600)for(let c=0;c<t.length;c++){let u=(t[c][0]-e.x)**2+(t[c][2]-e.z)**2;u<n&&Math.abs(t[c][3]-this.pos)<900&&(n=u,i=c)}this.k=i;let r=t[i],o=t[Math.min(t.length-1,i+1)],a=Math.hypot(o[0]-r[0],o[2]-r[2])||1,l=Math.max(-3,Math.min(a,((e.x-r[0])*(o[0]-r[0])+(e.z-r[2])*(o[2]-r[2]))/a));this.pos=r[3]+l,this.off=Math.sqrt(n)}back(){let t=this.R.pts,e=Math.min(t.length-2,this.k),n=t[e],i=t[e+1];this.bus.reset(n[0],n[1],n[2],Math.atan2(i[0]-n[0],-(i[2]-n[2]))),this.g.toast("\uB178\uC120 \uC704\uB85C \uC62E\uACBC\uC5B4\uC694")}pointAt(t){let e=this.R.pts,n=0,i=e.length-1;for(;i-n>1;){let c=n+i>>1;e[c][3]<=t?n=c:i=c}let r=e[n],o=e[i],a=Math.max(0,Math.min(1,(t-r[3])/(o[3]-r[3]||1))),l=Math.hypot(o[0]-r[0],o[2]-r[2])||1;return[r[0]+(o[0]-r[0])*a,r[1]+(o[1]-r[1])*a,r[2]+(o[2]-r[2])*a,(o[0]-r[0])/l,(o[2]-r[2])/l]}ribbonAt(){if(Math.abs(this.pos-this.ribT)<2)return;this.ribT=this.pos;let t=this.ribbon.geometry.attributes.position,e=this.ribbon.geometry.attributes.a,n=this.g.roads;for(let i=0;i<this.N;i++){let r=this.pos+9+i*2.6,[o,a,l,c,u]=this.pointAt(Math.min(r,this.end+4)),h=(Math.abs(a)<.06?n.raised(o,l)*.14:a)+.07;t.setXYZ(i*2,o+u*.45,h,l-c*.45),t.setXYZ(i*2+1,o-u*.45,h,l+c*.45);let d=r>this.end+4?0:Math.min(1,i/4)*Math.min(1,(this.N-i)/14)*(i%3===2?.25:1);e.setX(i*2,d),e.setX(i*2+1,d)}t.needsUpdate=e.needsUpdate=!0}update(t,e){if(this.over)return;let n=this.bus,i=this.stops,r=this.score;this.t+=t,this.msgT-=t,this.track();let o=this.want[0]||this.want[1];n.doorLock=o||this.door[0]>.05||this.door[1]>.05;for(let u of[0,1])this.door[u]=Math.max(0,Math.min(1,this.door[u]+(this.want[u]?t:-t)/.9));this.model.doorsAt(this.door),this.cock.doorsAt(this.door),n.doorLock&&e.thr>.3&&(this.hint-=t)<0&&(this.hint=4,this.g.toast("\uBB38\uC774 \uC5F4\uB824 \uC788\uC73C\uBA74 \uCD9C\uBC1C\uD560 \uC218 \uC5C6\uC5B4\uC694"));let a=i[this.i],l=a.d-this.pos,c=this.errs();if(this.phase==="run"&&!this.near&&l<220&&l>0&&(this.near=!0,this.announce()),this.bellAt!==null&&!this.bell&&this.pos>this.bellAt&&(this.bell=!0,this.cock.bell.visible=!0,this.tone([[988,.25,.3],[784,.25,.5,220]]),this.note("\uC090\u2014 \uD558\uCC28\uBCA8\uC774 \uC6B8\uB838\uC5B4\uC694",3)),!this.served&&l<-22&&this.phase==="run"){(this.bell||this.furn[this.i].wait.length)&&(r.miss++,r.checked++,this.g.penalty(10,`${a.name} \uBB34\uC815\uCC28 \uD1B5\uACFC`));for(let h of this.riders)h.to===this.i&&(h.to=this.i+1);this.arriveDone()}if(this.served&&!o&&Math.abs(n.v)>1.5&&this.i<i.length-1){let u=this.sched[this.i]-this.t;u>60&&(r.early++,this.g.toast(`${a.name}\uC5D0\uC11C ${Qs(u)} \uC77C\uCC0D \uCD9C\uBC1C\uD588\uC5B4\uC694`,!0));for(let d of this.queue)d.off&&(d.off.to=this.i+1),d.on&&d.t>0&&this.board(d.on);let h=this.queue.filter(d=>d.on&&d.t<=0).length;h&&(r.miss++,this.g.penalty(5,`\uC2B9\uAC1D ${h}\uBA85\uC744 \uB450\uACE0 \uCD9C\uBC1C`)),this.queue=[],this.arriveDone()}if(this.serve(t),this.cd-=t,this.riders.length&&this.cd<0){let u=n.ax<-3.1?"\u201C\uC544\uC774\uACE0, \uC0B4\uC0B4 \uC880 \uBC1F\uC544\uC694!\u201D":n.ax>1.9?"\u201C\uC5B4\uC5B4, \uCC9C\uCC9C\uD788 \uCD9C\uBC1C\uD574 \uC8FC\uC138\uC694\u201D":Math.abs(n.lat)>2.3?"\u201C\uAE30\uC0AC\uB2D8, \uB108\uBB34 \uBE68\uB9AC \uB3CC\uC544\uC694\u201D":"";u&&(this.cd=5,r.comfort=Math.max(0,r.comfort-6),this.note(u,3),this.tone([[220,.18,.2]]))}for(let u of this.walkers){if(u.t+=t,u.t>u.life){this.group.remove(u.g),u.dead=!0;continue}let h=Math.min(1,u.t/u.dur);u.g.position.lerpVectors(u.a,u.b,h),Iy(u.g,t,h<1)}if(this.walkers=this.walkers.filter(u=>!u.dead),this.mark.visible=!this.served&&l<150,this.mark.visible){let u=Math.hypot(a.cx-a.x,a.cz-a.z),h=u-1.26-.5;this.mark.position.set(a.x-a.dz*h,Math.max(0,a.y)+.06,a.z+a.dx*h),this.mark.rotation.y=-a.th}this.ribbonAt(),this.ribbon.visible=!0,this.whine(n),this.served&&this.i===i.length-1&&!this.queue.length&&!this.riders.length?(this.endT=(this.endT||0)+t)>2.5&&this.finish():this.endT=0}arriveDone(){if(this.i>=this.stops.length-1){this.served||this.finish();return}this.i++,this.served=!1,this.near=!1,this.phase="run",this.bell=!1,this.cock.bell.visible=!1;let t=this.stops,e=t[this.i-1].d,n=t[this.i];this.bellAt=this.riders.some(i=>i.to<=this.i)?e+(n.d-e)*(.35+Math.random()*.35):null,this.say(`\uB2E4\uC74C \uC815\uB958\uC7A5\uC740 ${n.name}, ${n.name}\uC785\uB2C8\uB2E4.`,!0)}serve(t){if(!this.queue.length)return;let e=this.furn[this.i],n=this.bus;for(let i of[1,0]){if(this.door[i]<.95)continue;let r=this.queue.find(o=>o.door===i);if(r){if(i===0&&r.on){if(r.t||(r.t=.001,r.two=Math.random()<.08,r.two&&(this.multi={q:r,ok:!1,t:6},this.note("\u201C\uAE30\uC0AC\uB2D8, \uB450 \uBA85\uC774\uC694!\u201D  [\uB2E4\uC778\uC2B9]\uC744 \uB20C\uB7EC \uC8FC\uC138\uC694",6),this.say("\uB450 \uBA85\uC774\uC694",!0))),r.t+=t,r.two&&!this.multi?.ok&&r.t<6||r.t<1.3)continue;this.board(r.on,r.two,r.two&&this.multi?.ok),this.multi=null,this.queue.splice(this.queue.indexOf(r),1),e.wait.splice(e.wait.indexOf(r.on),1)}else if(r.off){if(r.t+=t,r.t<.9)continue;this.queue.splice(this.queue.indexOf(r),1),this.alight(r.off,e)}}}this.want[0]&&this.door[0]>.95&&!this.want[1]&&this.queue.some(i=>i.off)&&(this.hint-=t)<0&&(this.hint=4,this.note("\u201C\uB4B7\uBB38 \uC5F4\uC5B4 \uC8FC\uC138\uC694!\u201D",3),this.say("\uB4B7\uBB38 \uC5F4\uC5B4 \uC8FC\uC138\uC694",!0)),this.queue.length||(this.g.toast("\uD0C0\uACE0 \uB0B4\uB9AC\uAE30\uAC00 \uB05D\uB0AC\uC5B4\uC694. \uBB38\uC744 \uB2EB\uACE0 \uCD9C\uBC1C\uD558\uC138\uC694"),this.t<this.sched[this.i]-60&&this.note(`\uC2DC\uAC04\uD45C\uBCF4\uB2E4 \uBE68\uB77C\uC694. ${Qs(this.sched[this.i]-this.t)} \uB4A4 \uCD9C\uBC1C`,6))}board(t,e,n){let i=this.stops,r=this.score,o=i.length-1-this.i,a=()=>{let u=this.i+1+Math.floor(Math.random()*o),h={to:u},d=this.cock.seats.map((f,p)=>p).filter(f=>!this.seated.some(p=>p.seat===f));if(d.length){let f=Cy(d),[p,x,m]=this.cock.seats[f],g=_f(this.seated.length*3+f);g.userData.legs.forEach(_=>_.rotation.x=-1.45),g.position.set(p,x-.86,m+.04),this.cock.g.add(g),h.fig={g,seat:f},this.seated.push(h.fig)}this.riders.push(h)},l=Math.random(),c=e||l<.68?"\uC131\uC778":l<.8?"\uCCAD\uC18C\uB144":l<.85?"\uC5B4\uB9B0\uC774":l<.97?"\uD658\uC2B9":"\uC794\uC561 \uBD80\uC871";if(c==="\uC794\uC561 \uBD80\uC871")this.tone([[330,.2,.15],[262,.2,.3,160]]),this.note("\u201C\uC794\uC561\uC774 \uBD80\uC871\uD569\uB2C8\uB2E4\u201D \uB2E4\uC74C\uC5D0 \uB0B4\uACA0\uB2E4\uACE0 \uD574\uC694");else{let u=Ry[c]*(n?2:1);r.fare+=u,r.taps++,this.tone([[1760,.16,.09],...c==="\uD658\uC2B9"?[[2090,.14,.09,110]]:[]]),this.note(`\uC091 \xB7 ${n?"\uC131\uC778 2\uBA85":c} ${qr(u)}`,2),c==="\uD658\uC2B9"?this.say("\uD658\uC2B9\uC785\uB2C8\uB2E4",!0):Math.random()<.35&&this.say("\uAC10\uC0AC\uD569\uB2C8\uB2E4",!0)}t.parent?.remove(t),a(),n&&a()}alight(t,e){this.riders.splice(this.riders.indexOf(t),1),this.score.off++,t.fig&&(this.cock.g.remove(t.fig.g),this.seated.splice(this.seated.indexOf(t.fig),1)),this.tone([[1760,.08,.07]]);let n=this.bus,i=Math.sin(n.th),r=Math.cos(n.th),o=(h,d)=>new B(n.x+r*h-i*d,Math.max(0,n.y)+.14,n.z+i*h+r*d),a=o(1.5,.4),l=Math.random()<.5?-1:1,c=o(3.4,.4+l*(6+Math.random()*5)),u=_f(Math.random()*10|0);u.position.copy(a),u.rotation.y=Math.atan2(-(c.x-a.x),-(c.z-a.z))+Math.PI,this.group.add(u),this.walkers.push({g:u,a,b:c,t:0,dur:6,life:7})}whine(t){let{snd:e,S:n}=this.g,i=e.a;if(!i)return;this.o||(this.og=i.createGain(),this.og.gain.value=0,this.og.connect(e.m),this.o=[1,2.51].map(a=>{let l=i.createOscillator(),c=i.createGain();return l.type="sine",c.gain.value=a>1?.35:1,l.connect(c).connect(this.og),l.start(),[l,a]}));let r=Math.abs(t.v),o=i.currentTime;for(let[a,l]of this.o)a.frequency.setTargetAtTime((170+r*34)*l,o,.04);this.og.gain.setTargetAtTime(t.engine&&n.sound&&r>.15?.012+t.te*.045:0,o,.06)}quiet(){this.og&&(this.og.gain.value=0)}ui(){let t=this.stops,e=t[this.i],n=this.score,i=x=>this.el.querySelector(x),r=e.d-this.pos,o=this.t-this.sched[this.i],a=(x,m)=>{let g=i(x);g.textContent!==m&&(g.textContent=m)};a(".bn",`${mi.id}\uBC88 \xB7 ${t[t.length-1].name} \uBC29\uBA74 \xB7 ${this.i+1}/${t.length}`),a(".bs",e.name);let l=this.R.turns.find(x=>x.d>this.pos+2&&x.d<this.pos+250);a(".bd",this.off>35?"\uB178\uC120\uC744 \uBC97\uC5B4\uB0AC\uC5B4\uC694 (R \uD0A4\uB85C \uB3CC\uC544\uAC00\uAE30)":this.served?"\uC815\uCC28 \uC911":(r>0?`${r>1e3?(r/1e3).toFixed(1)+" km":Math.round(r/10)*10+" m"} \uC55E`:"\uC9C0\uAE08 \uC815\uB958\uC7A5\uC774\uC5D0\uC694")+(l?` \xB7 ${Math.round((l.d-this.pos)/10)*10} m \uB4A4 ${l.t>0?"\uC6B0\uD68C\uC804":"\uC88C\uD68C\uC804"}`:"")),a(".bt",`\uB3C4\uCC29 \uC608\uC815 ${Qs(this.sched[this.i])} \xB7 \uC9C0\uAE08 ${Qs(this.t)} \xB7 ${o>30?Qs(o)+" \uB2A6\uC74C":this.served&&o<-30?Qs(-o)+" \uBE60\uB984":"\uC815\uC2DC"}`),a(".bp",`\uC190\uB2D8 ${this.riders.length}\uBA85 \xB7 \uC694\uAE08 ${qr(n.fare)} \xB7 \uC2B9\uCC28\uAC10 ${n.comfort}`);let c=i(".bm");c.hidden=!(this.msgT>0),!c.hidden&&c.textContent!==this.msg&&(c.textContent=this.msg);for(let[x,m]of[["door1",this.want[0]],["door2",this.want[1]],["multi",!!this.multi&&!this.multi.ok]])i(`[data-b=${x}]`).classList.toggle("on",m);let u=this.bus,h=gi("#guide"),d=!gi("#touch").hidden,f=this.g.key,p="";u.engine?this.served&&!this.want[0]&&!this.want[1]&&this.queue.length?p=d?"\uC55E\uBB38\xB7\uB4B7\uBB38\uC744 \uC5EC\uC138\uC694":`[${f("door1")}] \uC55E\uBB38 \xB7 [${f("door2")}] \uB4B7\uBB38\uC744 \uC5EC\uC138\uC694`:!this.served&&r<12&&r>-12&&Math.abs(u.v)<.4?p=d?"\uC55E\uBB38\xB7\uB4B7\uBB38\uC744 \uC5EC\uC138\uC694":`[${f("door1")}] \uC55E\uBB38 \xB7 [${f("door2")}] \uB4B7\uBB38`:u.gear!=="D"&&u.gear!=="R"&&(p=d?"\uBE0C\uB808\uC774\uD06C\uB97C \uB204\uB978 \uCC44 D\uB97C \uB204\uB974\uC138\uC694":`${f("dn")} \uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uACE0 ${f("gD")} \uD0A4\uB85C D`):p=d?"\uC2DC\uB3D9 \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694":`${f("engine")} \uD0A4\uB85C \uC2DC\uB3D9\uC744 \uAC70\uC138\uC694`,h.textContent!==p&&(h.textContent=p)}finish(){if(this.over)return;this.over=!0,this.quiet();let t=this.score,e=this.stops.length,n=this.g.st.score,i=t.checked?t.park/t.checked:0,r=[["\uC694\uAE08 \uC218\uC785",t.fare],[`\uC815\uC2DC \uC6B4\uD589 ${t.onTime}/${e}`,t.onTime*1e3],["\uC815\uB958\uC7A5 \uC815\uCC28 \uC19C\uC528",Math.round(i*50)*100],["\uC2B9\uCC28\uAC10 \uC218\uB2F9",t.comfort*60],["\uC548\uC804 \uC6B4\uC804 \uC218\uB2F9",this.g.S.rules?n*60:0],[`\uBB34\uC815\uCC28\xB7\uB450\uACE0 \uCD9C\uBC1C ${t.miss}\uBC88`,-t.miss*2e3],[`\uC77C\uCC0D \uCD9C\uBC1C ${t.early}\uBC88`,-t.early*1e3]],o=Math.max(0,r.reduce((p,x)=>p+x[1],0));this.rec.cash+=o,this.rec.runs++,this.save();let a=gi("#result .sheet"),l=(p,x,m)=>{let g=document.createElement(p);return x&&(g.className=x),m!==void 0&&(g.textContent=m),g};a.replaceChildren(),a.className="sheet";let c=l("div","top"),u=l("div");u.append(l("h3","","\uC6B4\uD589 \uB05D"),l("p","",`${mi.id}\uBC88 ${this.run.n} \xB7 ${Qs(this.t)} \xB7 \uD0DC\uC6B4 \uC190\uB2D8 ${t.taps}\uBA85`)),c.append(u);let h=l("ol");for(let[p,x]of r){let m=l("li");m.style.gridTemplateColumns="1fr auto",m.append(l("span","",p),l("span","",qr(x+0))),h.append(m)}let d=l("div","bt"),f=(p,x)=>{let m=l("button","",p);m.onclick=x,d.append(m)};f("\uB2E4\uC2DC \uC6B4\uD589",()=>{gi("#result").hidden=!0,this.g.start(!0)}),f("\uBA54\uB274",()=>{gi("#result").hidden=!0,this.g.menu()}),a.append(c,h,l("p","",`\uC774\uBC88\uC5D0 \uBC88 \uCE90\uC2DC ${qr(o)} \xB7 \uBAA8\uC740 \uCE90\uC2DC ${qr(this.rec.cash)}`),d),gi("#result").hidden=!1,gi("#guide").textContent="",d.firstChild.focus()}};var ce=s=>document.querySelector(s),$r=s=>[...document.querySelectorAll(s)],Am=[{n:"\uAD11\uC548\uB9AC \uD574\uBCC0",d:"\uAD11\uC548\uB300\uAD50\uB97C \uBCF4\uBA70 \uD574\uBCC0\uB85C \uB2EC\uB9AC\uAE30",at:[129.1176,35.1518],road:"\uAD11\uC548\uD574\uBCC0\uB85C",h:30},{n:"\uAD11\uC548\uB300\uAD50",d:"\uBC14\uB2E4 \uC704 \uBCF5\uCE35 \uB2E4\uB9AC, \uD574\uC6B4\uB300 \uBC29\uD5A5",at:[129.1215,35.1405],road:"\uAD11\uC548\uB300\uB85C",h:40},{n:"\uD574\uC6B4\uB300 \uD574\uC218\uC695\uC7A5",d:"\uBC31\uC0AC\uC7A5 \uC606 \uD574\uC6B4\uB300\uD574\uBCC0\uB85C",at:[129.159,35.16],road:"\uD574\uC6B4\uB300\uD574\uBCC0\uB85C",h:80},{n:"\uB9C8\uB9B0\uC2DC\uD2F0",d:"\uCD08\uACE0\uCE35 \uBE4C\uB529 \uC0AC\uC774 \uBC14\uB451\uD310 \uAE38",at:[129.1435,35.158],road:"",h:120},{n:"\uC13C\uD140\uC2DC\uD2F0",d:"\uBCA1\uC2A4\uCF54\uC640 \uC601\uD654\uC758\uC804\uB2F9 \uC55E \uD070\uAE38",at:[129.13,35.17],road:"\uC13C\uD140\uB0A8\uB300\uB85C",h:60},{n:"\uC11C\uBA74",d:"\uBD80\uC0B0 \uD55C\uAC00\uC6B4\uB370, \uC911\uC559\uB300\uB85C",at:[129.059,35.156],road:"\uC911\uC559\uB300\uB85C",h:0},{n:"\uBD80\uC0B0\uC5ED",d:"\uC5ED \uC55E \uC911\uC559\uB300\uB85C\uC5D0\uC11C \uB0A8\uD3EC\uB3D9\uC73C\uB85C",at:[129.0405,35.115],road:"\uC911\uC559\uB300\uB85C",h:200},{n:"\uC601\uB3C4",d:"\uD0DC\uC885\uB300\uB85C \uAC00\uB294 \uD0DC\uC885\uB85C",at:[129.069,35.08],road:"\uD0DC\uC885\uB85C",h:150},{n:"\uB3D9\uB798",d:"\uCDA9\uB82C\uB300\uB85C\uC640 \uB3D9\uB798\uC5ED \uB458\uB808",at:[129.079,35.205],road:"\uCDA9\uB82C\uB300\uB85C",h:90},{n:"\uAE40\uD574\uACF5\uD56D",d:"\uACF5\uD56D \uC55E \uACF5\uD56D\uB85C",at:[128.953,35.172],road:"\uACF5\uD56D\uB85C",h:180},{n:"\uB2E4\uB300\uD3EC",d:"\uB099\uB3D9\uAC15 \uD558\uAD6C\uC640 \uB2E4\uB300\uB85C",at:[128.968,35.056],road:"\uB2E4\uB300\uB85C",h:180},{n:"\uAE30\uC7A5",d:"\uB3D9\uCABD \uBC14\uB2F7\uAC00\uB85C \uAC00\uB294 \uAE30\uC7A5\uB300\uB85C",at:[129.215,35.244],road:"\uAE30\uC7A5\uB300\uB85C",h:20}],Rm=["#e8ebee","#23262b","#ff7a1a","#2456a6","#b3202a","#8fa39a"],Ly=[["time","\uC2DC\uAC04",[["day","\uB0AE"],["dusk","\uB178\uC744"],["night","\uBC24"]]],["traffic","\uB2E4\uB978 \uCC28",[[0,"\uC5C6\uC74C"],[30,"\uC801\uAC8C"],[56,"\uBCF4\uD1B5"],[90,"\uB9CE\uC774"]]],["view","\uC2DC\uC810",[["cockpit","\uC6B4\uC804\uC11D"],["chase","\uB4A4\uC5D0\uC11C"],["hood","\uC55E"]]],["color","\uCC28 \uC0C9\uC0C1",Rm.map(s=>[s,s])],["rules","\uC704\uBC18 \uAC10\uC810",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["damage","\uCDA9\uB3CC \uD30C\uC190",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["touch","\uD130\uCE58 \uC870\uC791",[["auto","\uC790\uB3D9"],["on","\uCF1C\uAE30"],["off","\uB044\uAE30"]]],["pedal","\uD130\uCE58 \uD398\uB2EC",[["slide","\uC2AC\uB77C\uC774\uB4DC"],["button","\uBC84\uD2BC"]]],["quality","\uD654\uC9C8",[["auto","\uC790\uB3D9"],["low","\uB0AE\uC74C"],["mid","\uBCF4\uD1B5"],["high","\uB192\uC74C"]]],["mirror","\uAC70\uC6B8 \uD654\uC9C8",[[128,"\uB0AE\uC74C"],[256,"\uBCF4\uD1B5"],[384,"\uB192\uC74C"]]],["sound","\uC18C\uB9AC",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["turnlook","\uD68C\uC804\uD560 \uB54C \uC2DC\uC810",[[1,"\uB530\uB77C \uB3CC\uAE30"],[0,"\uACE0\uC815"]]],["fps","\uD504\uB808\uC784 \uD45C\uC2DC",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["voice","\uC548\uB0B4 \uC74C\uC131",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]]],Yt={time:"dusk",traffic:56,view:"cockpit",color:Rm[0],rules:1,damage:0,touch:"auto",pedal:"slide",quality:"auto",mirror:256,sound:1,turnlook:0,fps:0,spot:0,res:.95,tab:"free",exam:0,park:0,plevel:1,voice:1,keys:{},run:0};try{let s=JSON.parse(localStorage.getItem("busan-drive")||"{}");for(let t in Yt)t in s&&(Yt[t]=s[t]);Yt.traffic={16:30,46:90}[Yt.traffic]??(Yt.traffic===30&&!s.v?56:Yt.traffic)}catch{}var nr=()=>{try{localStorage.setItem("busan-drive",JSON.stringify({...Yt,v:2}))}catch{}},Qi=ce("#view"),Tn;try{Tn=new Tc({canvas:Qi,antialias:Yt.quality!=="low"&&!new URLSearchParams(location.search).has("noaa"),powerPreference:"high-performance",stencil:!0})}catch{throw ce("#err").textContent="\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C 3D \uD654\uBA74(WebGL)\uC744 \uCF24 \uC218 \uC5C6\uC5B4\uC694. \uD06C\uB86C \uC124\uC815\uC5D0\uC11C \uADF8\uB798\uD53D \uAC00\uC18D\uC744 \uCF1C \uC8FC\uC138\uC694.",new Error("no webgl")}Tn.outputColorSpace=Is;Tn.autoClear=!1;Tn.info.autoReset=!1;var Di=new ci,Xe=new Ge(62,1,.4,9e3),la=new Un;la.rotation.order="YXZ";Xe.rotation.order="YXZ";Xe.layers.enable(1);Di.matrixWorldAutoUpdate=!0;var Sf=ce("#gauge"),Dn=new Hc,de={thr:0,brk:0,steer:0,hand:!1},tr,Je,Se,ct,xi,tn,Ms,ah,Me="load",Ln=0,ys=1,er=0,lh=!1,J={lights:!1,sig:0,blinkL:!1,blinkR:!1,horn:!1,look:0,lookT:0,pitch:0,mir:-1,score:100,spdT:0,spdCd:0,hitCd:0,blinkOn:!1,turned:0},Ye=new Qc(Yt,()=>nr(),ce("#keys"));Am.forEach((s,t)=>{let e=document.createElement("li"),n=document.createElement("button");n.innerHTML=`${s.n}<small>${s.d}</small>`,n.onclick=()=>{Yt.spot=t,nr(),Zr()},e.append(n),ce("#spots").append(e)});for(let[s,t,e]of Ly){let n=document.createElement("div");n.className="opt",n.innerHTML=`<span>${t}</span><div class="seg" role="group" aria-label="${t}"></div>`,e.forEach(([i,r],o)=>{let a=document.createElement("button");s==="color"?(a.className="sw",a.style.background=i,a.setAttribute("aria-label","\uC0C9\uC0C1 "+["\uD770\uC0C9","\uAC80\uC815","\uC8FC\uD669","\uD30C\uB791","\uBE68\uAC15","\uC5F0\uB179\uC0C9"][o])):a.textContent=r,a.dataset.v=i,a.onclick=()=>{Yt[s]=i,nr(),Zr(),ch(s)},n.lastChild.append(a)}),n.dataset.k=s,ce("#opts").append(n)}function Zr(){$r("#spots button").forEach((s,t)=>s.setAttribute("aria-pressed",t===Yt.spot)),me?.sync(),$r(".opt").forEach(s=>s.querySelectorAll("button").forEach(t=>t.setAttribute("aria-pressed",t.dataset.v===String(Yt[s.dataset.k]))))}var me=null,en=null,Cm=null;Zr();ce("#menu").classList.add("in");function ch(s){if(!Se)return;let t=!s;(t||s==="time")&&(Zp(Yt.time),(Me==="drive"||t)&&(J.lights=Yt.time!=="day")),(t||s==="traffic")&&Ms.setCount(me?.on?0:Yt.traffic),(t||s==="color")&&(xi.setColor(Yt.color),tn.setColor(Yt.color)),(t||s==="mirror"||s==="quality")&&tn.setRes(Yt.quality==="low"?Math.min(Yt.mirror,192):Yt.mirror),(t||s==="quality")&&(ys=Yt.quality==="auto"?Yt.res:1,fe.uFogD.value={low:1100,mid:1700,high:2400,auto:1700}[Yt.quality],Tf()),(s==="view"||t)&&ce("#hud").classList.toggle("cock",Yt.view==="cockpit"),(t||s==="touch")&&Pm(Yt.touch==="on"||Yt.touch==="auto"&&lh),ce("#score").hidden=!Yt.rules&&!me?.on,ce("#fps").hidden=!Yt.fps}function Pm(s){ce("#touch").hidden=!s||Me!=="drive",document.body.classList.toggle("touching",s)}function Tf(){let s=innerWidth,t=innerHeight,e={low:.75,mid:1,high:Math.min(devicePixelRatio,1.5),auto:1}[Yt.quality];Tn.setPixelRatio(e*ys),Tn.setSize(s,t,!1);let n=s/t,i=n>=1.7?62:Math.min(82,2*Math.atan(Math.tan(31*Math.PI/180)*1.7/n)*180/Math.PI);for(let r of[Xe,tn?.cam])r&&(r.aspect=n,r.fov=i,r.updateProjectionMatrix())}addEventListener("resize",Tf);var ym=0;function An(s,t){if(!s)return;let e=ce("#toast");e.textContent=s,e.className="on"+(t?" bad":""),clearTimeout(ym),ym=setTimeout(()=>e.className="",2600)}function wf(s,t,e,n,i){let r=null,o=1e9,a={};for(let h of Je.around(s,t,1500))if(!(h.cls>2||e&&h.name!==e)&&!(h.len<25||i!==void 0&&Math.abs(h.hi-i)>6||i===void 0&&h.low))for(let d=12;d<h.len-8;d+=8){Je.at(h,d,a);let f=Math.hypot(a.x-s,a.z-t);for(let p of h.dir?[1]:[1,-1]){let x=Math.atan2(a.dx*p,-a.dz*p),m=n===void 0?0:(1-Math.cos(x-n))*80;f+m<o&&(o=f+m,r={e:h,s:d,dir:p,th:x})}}if(!r)return!1;Je.at(r.e,r.s,a);let l=Je.laneOff(r.e,r.e.lanes-1),c=a.dx*r.dir,u=a.dz*r.dir;return ct.reset(a.x-u*l,a.y,a.z+c*l,r.th),!0}function Af(){let s=Am[Yt.spot],[t,e]=aa(...s.at);wf(t,e,s.road,s.h*Math.PI/180)||wf(t,e,"",s.h*Math.PI/180)}function Im(s){let t=s.e,e=Math.max(8,Math.min(t.len-8,s.s)),n={};Je.at(t,e,n);let i=Je.laneOff(t,t.lanes-1);ct.reset(n.x-n.dz*i,n.y,n.z+n.dx*i,Math.atan2(n.dx,-n.dz))}var Yr=null,ua="menu";function Lm(){!Se||me.on||(ua=Me,Me="map",Ye.stop(),Ye.down.clear(),J.horn=!1,bs.thr=bs.brk=0,gn.id=Fn=null,Dn.up({rpm:0,thr:0,v:0},!0,!1),Yr||(Yr=new ih({dom:tr.meta.dom,roads:Je,land:_m(tr,Gu)},{close:Rf,go:Dy})),Yr.route=ah.route,Yr.show(ua==="drive"?ct:null))}function Rf(){Yr.hide(),Me=ua,er=0,Me==="drive"?Qi.focus():ce("#pickmap").focus()}function Dy(s){let t=ua;if(Rf(),en.on&&t==="drive")return An("\uBC84\uC2A4 \uC6B4\uD589 \uC911\uC5D0\uB294 \uC9C0\uB3C4\uC5D0\uC11C \uC62E\uAE38 \uC218 \uC5C6\uC5B4\uC694");if(t!=="drive")return Kr(!0,s);Im(s),Object.assign(J,{cross:null,cruise:0,ci:0,sig:0,road:null}),ca=null,Ms.cars.forEach(e=>e.dead=!0),An((s.e.name||"\uACE0\uB978 \uAE38")+"\uC5D0\uC11C \uB2EC\uB824\uC694"),Dm(ct.x,ct.z)}ce("#pickmap").onclick=Lm;function Ny(){if(me.on)return me.back();if(en.on)return en.back();let s=ct.y,t=null,e=1e9,n={};for(let l of Je.around(ct.x,ct.z,600))if(!(l.cls>5))for(let c=4;c<l.len;c+=10){Je.at(l,c,n);let u=Math.hypot(n.x-ct.x,n.z-ct.z)+Math.abs(n.y-s)*6+l.cls;u<e&&(e=u,t={e:l,s:c,dir:l.dir||(n.dx*Math.sin(ct.th)-n.dz*Math.cos(ct.th)>=0?1:-1)})}if(!t)return Af();let i=t.e;Je.at(i,t.s,n);let r=n.dx*t.dir,o=n.dz*t.dir,a=Je.laneOff(i,i.lanes-1);ct.reset(n.x-o*a,n.y,n.z+r*a,Math.atan2(r,-o)),An("\uAC00\uAE4C\uC6B4 \uB3C4\uB85C\uB85C \uC62E\uACBC\uC5B4\uC694")}function Kr(s,t){Dn.init(),s&&(me.leave(),en.leave(),Object.assign(J,{pb:!1,hh:!1,haz:!1,wip:!1,hb:!1,cruise:0,ci:0,tt:0,gq:null})),s&&(Yt.tab==="exam"||Yt.tab==="park")?(J.guide=3,me.enter()):s&&(Yt.tab==="bus"&&!t?en.enter():t?Im(t):Af(),ct.engine=!1,ct.rpm=0,ct.gear="P",ct.cond=100,ct.odo=0,J.score=100,J.sig=0,Ms.cars.forEach(e=>e.dead=!0),Ln=0,J.guide=0),Ye.stop(),Me="drive",ce("#menu").hidden=!0,ce("#hud").hidden=!1,ch(),Qi.focus(),er=0,me.on||Dm(ct.x,ct.z)}function Uy(s){xi.group.visible=!1,{car:ct,cock:tn,model:xi}=s||Cm,Ms.all=null}function Dm(s,t){Se.stream(s,t),J.wait=Se.ready(260)<1,ce("#wait").hidden=!J.wait}function fa(){en?.quiet(),Me="menu",ce("#wait").hidden=!0,Ye.down.clear(),J.horn=!1,bs.thr=bs.brk=0,gn.id=Fn=null,ce("#menu").hidden=!1,ce("#hud").hidden=!0,ce("#touch").hidden=!0,ce("#resume").hidden=me.on&&!!me.x.over,me.sync()}ce("#start").onclick=()=>Kr(!0);ce("#resume").onclick=()=>Kr(!1);var ji={engine(){let s=ct.start(de.brk);An(s||"\uC2DC\uB3D9\uC744 \uAC78\uC5C8\uC5B4\uC694"),Dn.tick(90,.25,.3)},gear(s){let t=ct.setGear(s,de.brk);J.gq=t?{g:s,t:3}:null,An(t&&(/멈춘/.test(t)?`\uCC28\uAC00 \uBA48\uCD94\uBA74 ${s}\uB85C \uBC14\uB00C\uC5B4\uC694`:`\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uC73C\uBA74 ${s}${s==="N"?"\uC73C\uB85C":"\uB85C"} \uBC14\uB00C\uC5B4\uC694`)),t||Dn.tick(220,.12,.05)},left(){J.sig=J.sig===-1?0:-1,J.turned=0},right(){J.sig=J.sig===1?0:1,J.turned=0},light(){J.lights=!J.lights},haz(){J.haz=!J.haz},wiper(){J.wip=!J.wip},high(){J.hb=!J.hb,J.hb&&!J.lights&&An("\uC804\uC870\uB4F1\uC744 \uCF1C\uC57C \uC0C1\uD5A5\uB4F1\uC774 \uCF1C\uC838\uC694")},belt(){me.on&&me.x.setBelt()},topv(){me.on&&(me.top=!me.top)},disp(){J.disp=((J.disp||0)+1)%3},pbrake(){J.pb=!J.pb,Dn.tick(J.pb?140:190,.3,.07)},cruise(){J.cruise?(J.cruise=0,J.ci=0,An("\uD06C\uB8E8\uC988\uB97C \uAED0\uC5B4\uC694")):ct.gear==="D"&&ct.v*3.6>=30?(J.cruise=Math.round(ct.v*3.6),J.ci=de.thr,An(`\uD06C\uB8E8\uC988 ${J.cruise} km/h`)):An("\uC2DC\uC18D 30 km\uBD80\uD130 \uD06C\uB8E8\uC988\uB97C \uC4F8 \uC218 \uC788\uC5B4\uC694")},door1(){en.act("door1")},door2(){en.act("door2")},multi(){en.act("multi")},annc(){en.act("annc")},cam(){let s=["cockpit","chase","hood"];Yt.view=s[(s.indexOf(Yt.view)+1)%3],nr(),Zr(),ch("view")},menu:fa,atlas:Lm,mirror(){J.mir=J.mir>=2?-1:J.mir+1,tn.mirrors.forEach((s,t)=>s.frame.visible=t===J.mir),An(J.mir<0?"\uAC70\uC6B8 \uC870\uC808 \uB05D":tn.mirrors[J.mir].n+" \uAC70\uC6B8: "+["mi","mj","mk","ml"].map(s=>Ye.name(s)).join(" ")+"\uB85C \uAC01\uB3C4 \uC870\uC808")}},Fy={...Object.fromEntries("PRND".split("").map(s=>["g"+s,()=>ji.gear(s)])),gup:()=>Mm(1),gdn:()=>Mm(-1),road:()=>Ny(),hand(){J.pb||Math.abs(ct.v)<.3?ji.pbrake():J.hh=!0}};function Mm(s){let t="PRND"["PRND".indexOf(J.gq?J.gq.g:ct.gear)+s];t&&ji.gear(t)}addEventListener("keydown",s=>{if(Ye.listen(s))return;if(Me==="map"){if(s.metaKey||s.altKey||s.ctrlKey)return;s.code==="Escape"||Ye.act(s.code,!1)==="atlas"?(s.preventDefault(),Rf()):Yr.key(s);return}if(s.metaKey||s.altKey||s.ctrlKey&&!Ye.ctrl)return;if(s.code==="Escape"){Me==="drive"?fa():Me==="menu"&&!ce("#resume").hidden&&Kr(!1);return}if(Me!=="drive"||me.frozen||en.on&&en.over)return;let t=Ye.act(s.code,J.mir>=0);t&&(Ye.down.add(s.code),s.preventDefault(),!s.repeat&&(Fy[t]||ji[t])?.())});addEventListener("keyup",s=>{Ye.down.delete(s.code)});addEventListener("beforeunload",s=>{Ye.ctrl&&Me==="drive"&&s.preventDefault()});addEventListener("blur",()=>{Ye.down.clear()});document.addEventListener("visibilitychange",()=>{document.hidden&&Me==="drive"&&fa(),document.hidden?Dn.a?.suspend():Dn.a?.resume()});addEventListener("pointerdown",s=>{s.pointerType==="touch"&&!lh&&(lh=!0,Yt.touch==="auto"&&Me==="drive"&&Pm(!0))},!0);document.addEventListener("contextmenu",s=>{s.target.closest("#touch,#view")&&s.preventDefault()});for(let s of $r("#touch button,#tools button")){let t=s.dataset,e=()=>{t.g?ji.gear(t.g):ji[t.a](),Qi.focus()};if(t.a==="horn"){let n=new Set;s.onpointerdown=i=>{n.add(i.pointerId),J.horn=!0};for(let i of["pointerup","pointercancel","pointerleave"])s.addEventListener(i,r=>{n.delete(r.pointerId),n.size||(J.horn=!1)});continue}s.addEventListener(t.a==="menu"?"pointerup":"pointerdown",n=>{n.button>0||(n.preventDefault(),s.classList.add("hit"),setTimeout(()=>s.classList.remove("hit"),140),e())}),s.onclick=n=>{n.detail===0&&n.pointerType!=="touch"&&e()}}var Fn=null;Qi.addEventListener("pointerdown",s=>{Fn||(Fn=[s.clientX,s.clientY,J.look,J.pitch,s.pointerId],Qi.setPointerCapture(s.pointerId))});Qi.addEventListener("pointermove",s=>{Fn&&s.pointerId===Fn[4]&&(J.look=Math.max(-2.6,Math.min(2.6,Fn[2]-(s.clientX-Fn[0])*.005)),J.pitch=Math.max(-.6,Math.min(.5,Fn[3]+(s.clientY-Fn[1])*.003)))});var Nm=s=>{Fn&&s.pointerId===Fn[4]&&(Fn=null)};Qi.addEventListener("pointerup",Nm);Qi.addEventListener("pointercancel",Nm);var gn={id:null,a:0,ang:0};{let s=ce("#wheel"),t=e=>{let n=s.getBoundingClientRect();return Math.atan2(e.clientY-n.top-n.height/2,e.clientX-n.left-n.width/2)};s.onpointerdown=e=>{gn.id===null&&(gn.id=e.pointerId,gn.a=t(e),s.setPointerCapture(e.pointerId))},s.onpointermove=e=>{if(e.pointerId!==gn.id)return;let n=t(e),i=n-gn.a;i=Math.atan2(Math.sin(i),Math.cos(i)),gn.a=n,gn.ang=Math.max(-Ws,Math.min(Ws,gn.ang+i*180/Math.PI))},s.onpointerup=s.onpointercancel=s.onlostpointercapture=e=>{e.pointerId===gn.id&&(gn.id=null)}}var bs={thr:0,brk:0};for(let s of $r(".ped")){let t=s.dataset.p,e=i=>{let r=s.getBoundingClientRect();bs[t]=Yt.pedal==="button"?1:Math.max(0,Math.min(1,(r.bottom-i.clientY)/r.height*1.15-.05))},n=null;s.onpointerdown=i=>{n===null&&(n=i.pointerId,s.setPointerCapture(n),e(i))},s.onpointermove=i=>{i.pointerId===n&&e(i)},s.onpointerup=s.onpointercancel=s.onlostpointercapture=i=>{i.pointerId===n&&(n=null,bs[t]=0)}}function Oy(s){if(!J.cruise)return;if(de.brk>.05||de.hand||ct.gear!=="D"||!ct.engine||ct.v<5){J.cruise=0,J.ci=0,An("\uD06C\uB8E8\uC988\uB97C \uAED0\uC5B4\uC694");return}let t=J.cruise/3.6-ct.v;J.ci=Math.max(0,Math.min(.7,(J.ci||0)+t*s*.12)),t<-1.2&&(de.brk=Math.min(.25,(-t-1.2)*.08)),de.thr=Math.max(de.thr,Math.max(0,Math.min(.85,J.ci+t*.28)))}function ky(s){let t=a=>Ye.has(a,J.mir>=0),e=(a,l,c)=>a+Math.max(-c,Math.min(c,l-a)),n=Math.abs(ct.v),i=t("up")?1:0,r=t("dn")?1:0;if(de.kt=e(de.kt||0,i,s*(i?de.kt<.4?2.4:.42:5)),de.kb=e(de.kb||0,r,s*(r?de.kb<.3?3:.75:6)),de.thr=Math.max(de.kt,bs.thr),de.brk=Math.max(de.kb,bs.brk),t("hand")||(J.hh=!1),de.hand=J.pb||!!J.hh,de.eb=t("eb"),Oy(s),J.gq){let a=J.gq;(a.t-=s)<0?J.gq=null:ct.setGear(a.g,de.brk)||(J.gq=null,Dn.tick(220,.12,.05))}J.pb&&de.thr>.25&&n<1&&ct.gear!=="P"&&Ln-(J.pbT??-9)>4&&(J.pbT=Ln,An("\uC8FC\uCC28 \uBE0C\uB808\uC774\uD06C\uAC00 \uAC78\uB824 \uC788\uC5B4\uC694"));let o=(t("rt")?1:0)-(t("lt")?1:0);if(gn.id!==null)de.steer=gn.ang/Ws;else{let a=ct.ev?.7:1,l=1/(1+Math.pow(n/10,1.7)),c=Math.min(1,(Math.atan(2.7*5/Math.max(1,n*n))+Math.min(.02,n*.001))/.6),u=(Math.max(.045,l)+c)/2,h=o*u,d=o===0||o*de.steer<0,f=d?Math.max(1.1,Math.abs(de.steer)*3)*(n<.5&&!o?.25:1):.35+l*.95,p=d?o?.95:Math.min(.85,n*.11):.22+c*.55,x=(f+p)/2*a,m=h-de.steer,g=Math.max(-x,Math.min(x,m*10));de.sv=e(de.sv||0,g,s*(x*14+1.2)),de.steer=Math.max(-1,Math.min(1,de.steer+de.sv*s)),gn.ang=de.steer*Ws}if(J.horn=t("horn")||J.horn&&lh,J.lookT=t("ll")?1.05:t("lr")?-1.05:0,J.mir>=0){let a=tn.mirrors[J.mir];a.dy=Math.max(-.5,Math.min(.5,a.dy+((t("mj")?1:0)-(t("ml")?1:0))*s*.25)),a.dp=Math.max(-.3,Math.min(.3,a.dp+((t("mi")?1:0)-(t("mk")?1:0))*s*.2))}}function ha(s,t){Yt.rules&&(J.score=Math.max(0,J.score-s),An(`${t}  -${s}\uC810`,!0),Dn.tick(160,.3,.35))}var ca=null;function zy(s){let t=Math.sin(ct.th),e=-Math.cos(ct.th),n=Je.nearest(ct.x,ct.z,ct.y,1.5,t,e);if(J.road=n,!n)return;let i=n.e,r=Math.abs(ct.v)*3.6;J.spdCd-=s,r>i.spd+10?(J.spdT+=s,J.spdT>2.5&&J.spdCd<=0&&(ha(5,`\uACFC\uC18D: \uC81C\uD55C\uC18D\uB3C4 ${i.spd}`),J.spdCd=12)):J.spdT=0;let o=n.dx*t+n.dz*e,a=o>=0?1:-1,l=null;for(let c of i.sig)if(c.dir===a&&Math.abs(o)>.7){let u=(a>0?i.len-n.s:n.s)-c.off-(ct.nose||2.2);l={a:c,rem:u}}if(Math.abs(ct.v)<.8&&(J.halt=Ln),J.next=l&&l.rem>-2&&l.rem<150?l:null,l&&ca&&ca.a===l.a&&ca.rem>0&&l.rem<=0&&ct.v>.5){let c=Gs(l.a,Ln,{});J.cross={a:l.a,s:c.s,l:c.l,r:c.r,th:ct.th,d:ct.odo,halt:Ln-(J.halt??-9)<6}}if(ca=l,J.cross){let c=J.cross,u=ct.th-c.th;u=Math.atan2(Math.sin(u),Math.cos(u));let h=ct.odo-c.d,d="";u>.6?(c.a.rs?c.r||(d="\uC6B0\uD68C\uC804 \uC2E0\uD638 \uC704\uBC18"):!c.s&&c.l!==2&&!c.halt&&(d="\uBE68\uAC04\uBD88 \uC6B0\uD68C\uC804\uC740 \uBA48\uCDC4\uB2E4\uAC00 \uAC00\uC57C \uD574\uC694"),J.cross=null):u<-.6?(c.l||c.a.perm&&c.s||(d=c.s?"\uC88C\uD68C\uC804 \uC2E0\uD638\uAC00 \uC544\uB2C8\uC5D0\uC694":"\uC2E0\uD638 \uC704\uBC18"),J.cross=null):h>24&&(!c.s&&c.a.mv&2&&(d="\uC2E0\uD638 \uC704\uBC18"),J.cross=null),d&&ha(10,d)}i.dir&&Math.abs(ct.v)>4&&o*Math.sign(ct.v)<-.7&&Math.abs(n.lat)<i.w/2?(J.wrong=(J.wrong||0)+s,J.wrong>2.5&&(J.wrong=-8,ha(10,"\uC5ED\uC8FC\uD589\uC774\uC5D0\uC694"))):J.wrong>0&&(J.wrong=0)}function By(){let s=!ce("#touch").hidden,t=ce("#guide"),e="";if(J.guide>=3){t.textContent="";return}ct.engine?ct.gear!=="D"&&ct.gear!=="R"?e=s?"\uBE0C\uB808\uC774\uD06C\uB97C \uB204\uB978 \uCC44 D\uB97C \uB204\uB974\uC138\uC694":`${Ye.name("dn")} \uBE0C\uB808\uC774\uD06C\uB97C \uB204\uB978 \uCC44 ${Ye.name("gD")} \uD0A4\uB97C \uB20C\uB7EC D\uB85C \uBC14\uAFB8\uC138\uC694`:ct.odo<6?e=s?"\uC561\uC140\uC744 \uBC00\uC5B4 \uC62C\uB9AC\uBA74 \uCD9C\uBC1C\uD574\uC694":`${Ye.name("up")} \uD0A4\uB85C \uCD9C\uBC1C\uD558\uC138\uC694`:J.guide=3:e=s?"\uC804\uC6D0 \uBAA8\uC591 \uC2DC\uB3D9 \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694":`${Ye.name("engine")} \uD0A4\uB85C \uC2DC\uB3D9\uC744 \uAC70\uC138\uC694`,t.textContent!==e&&(t.textContent=e)}var yf=new B,Hy=new B,Xr={x:0,y:0,z:0,th:0,on:!1};function bm(s){Fn||(J.lk=(J.lk??0)+(J.lookT-(J.lk??0))*Math.min(1,s*9),Math.abs(ct.v)>3&&(J.look*=1-Math.min(1,s*1.5),J.pitch*=1-Math.min(1,s*1.5)));let t=Yt.turnlook&&Yt.view==="cockpit"&&ct.u>.5?-Math.sign(ct.steer)*Math.min(.42,Math.max(0,Math.abs(ct.steer)-.12)*.75):0;J.auto=(J.auto||0)+(t-(J.auto||0))*Math.min(1,s*2.2);let e=Math.max(-5,Math.min(5,ct.lat)),n=Math.max(-7,Math.min(4,ct.ax)),i=Math.min(1,s*5);J.hx=(J.hx||0)+(-e*.007-(J.hx||0))*i,J.hz=(J.hz||0)+(n*.009-(J.hz||0))*i;let r=J.look+(J.lk||0)+J.auto;if(Yt.view==="chase"){let a=ct.th-Xr.th;a=Math.atan2(Math.sin(a),Math.cos(a)),Xr.th+=Xr.on?a*Math.min(1,s*3.2):a,Xr.on=!0;let l=Xr.th-r*1.2,c=(ct.chase?.[0]||6.4)+Math.abs(ct.v)*.035,u=(ct.chase?.[1]||2.5)-J.pitch*5;Xe.position.set(ct.x-Math.sin(l)*c,ct.y<-.6?Math.min(ct.y+Math.max(u,.6),ct.y+4):Math.max(ct.y+u,.5),ct.z+Math.cos(l)*c),Xe.lookAt(ct.x+Math.sin(l)*2,ct.y+1.15,ct.z-Math.cos(l)*2),Xe.updateMatrixWorld();return}Xr.on=!1,la.position.set(ct.x,ct.y,ct.z),la.rotation.set(ct.pitch,-ct.th,-ct.roll),la.updateMatrixWorld();let o=ct.eye||[-.37,1.235,.06];Yt.view==="hood"?yf.set(...ct.hoodEye||[0,1.08,-1.2]):yf.set(o[0]-Math.sin(r)*.05+J.hx,o[1],o[2]+J.hz),tn.cam.position.copy(yf),tn.cam.rotation.set(J.pitch-(ct.ev?.14:.07),r,0,"YXZ"),tn.cam.updateMatrixWorld(),Xe.matrixWorld.multiplyMatrices(la.matrixWorld,tn.cam.matrixWorld),Xe.matrixWorld.decompose(Xe.position,Xe.quaternion,Hy)}function Gy(){if(me?.on&&Me==="drive")return;let s=Me==="drive"||ua==="drive"&&Me==="map",t=Se.bridge,e=s?ct.x:t.c.x,n=s?ct.z:t.c.z;if(Se.stream(e,n),Se.work(J.wait?24:Me==="menu"?8:pe.fps<40?2:3.5),J.wait&&s){let i=Se.ready(260);ce("#wait b").textContent=Se.err>2?"\uC778\uD130\uB137\uC774 \uB04A\uACBC\uC5B4\uC694. \uB2E4\uC2DC \uBC1B\uB294 \uC911":"\uB458\uB808 \uAE38\uC744 \uBD88\uB7EC\uC624\uB294 \uC911",ce("#wait i").style.width=i*100+"%",i>=1&&(J.wait=!1,ce("#wait").hidden=!0,Math.abs(ct.v)<.1&&(ct.fresh=!0),er=0)}else Me==="drive"&&Se.ready(1)<1&&(J.wait=!0,ce("#wait").hidden=!1)}var Sm=0;function Vy(){let s=Me==="drive"&&!me.on?Math.max(0,Math.min(1,(-ct.y-2)/3)):0;if(s===Sm&&!s)return;Sm=s;let t=qu[Yt.time],e=t.night;fe.uAmb.value=t.amb+(.5-t.amb)*s,fe.uDif.value=t.dif*(1-s),fe.uTint.value.copy(t.tint).lerp(Wy,s*(1-e*.4)),fe.uFog.value.copy(t.fog).lerp(qy,s*.8)}var Wy=new Qt("#ffe6bd"),qy=new Qt("#6b5f4c"),pe={n:0,t:0,fps:60,slow:0,good:0};var Mf=0,wm=0;function Um(s){if(requestAnimationFrame(Um),Me==="map"){er=0;return}let t=er?(s-er)/1e3:.016;er=s;let e=Math.min(t,.06);if(Tn.info.reset(),fe.uTime.value+=e,Se&&Gy(),Me==="drive"&&!me.on&&J.wait)bm(e);else if(Me==="drive"&&(me.frozen||en.on&&en.over))Ln+=e;else if(Me==="drive"){Ln+=e,ky(e);let n=Math.max(1,Math.ceil(e/.0125)),i=0;for(let a=0;a<n;a++)ct.step(e/n,de,Yt.damage),i=Math.max(i,ct.hit);me.on||Ms.update(e,Ln,ct,xi);let r=me.on?me.course.collide(ct):Ms.collide(ct,Se.solid(ct.x,ct.z));if(r){ct.x+=r.nx*r.pen,ct.z+=r.nz*r.pen,Je.surface(ct.x,ct.z,ct.y).ok||(ct.x-=r.nx*r.pen,ct.z-=r.nz*r.pen);let l=ct.knock(r.nx,r.nz,r.ov,r.arm);l>.3&&(i=Math.max(i,l),me.on?me.x.hit(l):r.c.v=Math.max(0,r.c.v-l*.5),me.on||(r.c.a=0),Yt.damage&&l>2.5&&(ct.cond=Math.max(0,ct.cond-l*1.6),ct.cond||(ct.engine=!1)))}J.hitCd-=e,i>2.5&&J.hitCd<=0&&(J.hitCd=1.5,Dn.tick(60,.6,.25),me.on?me.x.hit(i):Yt.rules&&ha(5,"\uCDA9\uB3CC")),Yt.damage&&ct.cond<=0&&!J.dead&&(J.dead=!0,An("\uCC28\uAC00 \uACE0\uC7A5 \uB0AC\uC5B4\uC694. \uBA54\uB274\uC5D0\uC11C \uC0C8\uB85C \uCD9C\uBC1C\uD558\uC138\uC694",!0)),ct.cond>0&&(J.dead=!1),J.high=J.lights&&!!J.hb||Ye.has("flash",J.mir>=0),(ct.v>.3||ct.v<-.3)&&(J.tt=(J.tt||0)+e),me.wipe(e),me.on?me.update(e):zy(e),en.on&&en.update(e,de);let o=Ln*1.45%1<.5;(J.sig||J.haz)&&o!==J.blinkOn&&Dn.blink(o),J.blinkOn=o,J.blinkL=(J.sig<0||!!J.haz)&&o,J.blinkR=(J.sig>0||!!J.haz)&&o,J.sig!==J.sg0&&(J.sg0=J.sig,J.sth=ct.th),J.sig&&((de.steer*J.sig>.29||(ct.th-J.sth)*J.sig>.96)&&(J.turned=1),J.turned&&Math.abs(de.steer)<.03&&(J.sig=0,J.turned=0)),bm(e),tn.wheel.rotation.z=-de.steer*Ws*Math.PI/180,Dn.up(ct,!Yt.sound,J.horn),fe.uCar.value.set(ct.x,ct.z,Math.sin(ct.th),-Math.cos(ct.th)),fe.uCarY.value=ct.y,fe.uBeam.value=J.high?1.9:J.lights?1:0}else if(Se){Ln+=e,wm+=e;let n=Se.bridge,i=wm*.035-.35;Xe.position.set(n.c.x-n.rt.x*-1*620*Math.cos(i)+n.ax.x*620*Math.sin(i),46,n.c.z+n.rt.z*620*Math.cos(i)+n.ax.z*620*Math.sin(i)),Xe.lookAt(n.c.x,58,n.c.z),Xe.rotateY(.3),Xe.updateMatrixWorld(),fe.uBeam.value=0,Dn.up({rpm:0,thr:0,v:0},!0,!1)}if(Se&&Me==="drive"&&me.on)me.render();else if(Se){Se.shadowOn=Yt.quality!=="low",Se.cull(Xe.position.x,Xe.position.z,Yt.quality==="auto"&&pe.far||1),Se.updateSignals(Ln),Vy(),Se.updateProps(Me==="drive"?ct.x:Xe.position.x,Me==="drive"?ct.z:Xe.position.z,330);let n=Me==="drive"?ct.x:Xe.position.x,i=Me==="drive"?ct.z:Xe.position.z;Se.updateStreet(n,i),Se.updatePeople(e,n,i),Se.pool.visible=fe.uNight.value>.2,xi.group.visible=Me==="drive",Me==="drive"&&xi.update(ct,J);let r=Me==="drive"&&Yt.view==="cockpit",o=Tn.getContext();r&&tn.renderMirrors(Tn,Di,ct,Yt.quality==="low"||Yt.quality==="auto"&&pe.half?(pe.odd=!pe.odd)?1:0:Yt.quality==="high"?2:1,xi),xi.group.visible=Me==="drive"&&Yt.view==="chase",Tn.clear(),r&&(o.depthRange(0,.02),Tn.render(tn.scene,tn.cam),o.depthRange(.02,1)),Tn.render(Di,Xe),r&&o.depthRange(0,1)}Mf+=e,Me==="drive"&&Mf>.05&&(Mf=0,Ef()),(t>.3||Ln<3)&&(pe.n=pe.t=0),pe.n++,pe.t+=t,pe.t>1&&(pe.fps=pe.n/pe.t,pe.n=pe.t=0,Yt.fps&&(ce("#fps").textContent=`${Math.round(pe.fps)} fps \xB7 \uD574\uC0C1\uB3C4 ${Math.round(Tn.getPixelRatio()*100)}% \xB7 \uADF8\uB9AC\uAE30 ${Tn.info.render.calls}`),Yt.quality==="auto"&&Se&&!document.hidden&&Xy())}function Xy(){let s=t=>{Yt.res=ys=t,Tf(),nr()};if(pe.hold=Math.max(0,(pe.hold||0)-1),pe.fps<47){if(pe.good=0,++pe.slow<2)return;if(pe.slow=0,!pe.half){pe.half=!0;return}if(pe.was){let[t,e]=pe.was;if(pe.was=null,pe.fps<e*1.06){s(t),pe.far=.55,pe.hold=30;return}}!pe.hold&&ys>.6&&(pe.was=[ys,pe.fps],s(Math.max(.6,ys-.1)))}else pe.slow=0,pe.was=null,pe.fps>57&&++pe.good>10&&(pe.good=0,ys<1?s(Math.min(1,ys+.05)):pe.far?pe.far=0:pe.half=!1)}var Em="",bf=0;function Ef(){if(om(Sf,{rpm:ct.rpm,kmh:Math.abs(ct.v)*3.6,gear:ct.gear,g:ct.g,L:J.blinkL,R:J.blinkR,lights:J.lights,high:J.high,hand:de.hand||ct.gear==="P",odo:ct.odo,tt:J.tt||0,disp:J.disp||0,cruise:J.cruise,on:ct.engine,dmg:Yt.damage&&!ct.ev,cond:ct.cond,ev:ct.ev}),Yt.view==="cockpit"&&(tn.gt.needsUpdate=!0,(Ef.n=(Ef.n||0)+1)%3===0&&(tn.mt.needsUpdate=!0)),me.on){me.ui(),Tm();return}ah.draw(ct.x,ct.z,ct.th,ct.v);let s=J.road?.e;if(s){let t=s.name||(s.link?"\uC5F0\uACB0\uB85C":"\uC774\uB984 \uC5C6\uB294 \uAE38");t!==Em?++bf>4&&(Em=t,ce("#rname").textContent=t,bf=0):bf=0;let e=ce("#limit");e.textContent=s.spd,e.classList.toggle("over",Math.abs(ct.v)*3.6>s.spd+5)}Yt.rules&&(ce("#score").textContent=`\uC548\uC804 \uC810\uC218 ${J.score}`),en.on?en.ui():By(),Tm()}function Tm(){if(!ce("#touch").hidden){ce("#wheelg").setAttribute("transform",`rotate(${de.steer*Ws})`);for(let s of $r(".ped"))s.firstChild.style.height=de[s.dataset.p]*100+"%";for(let s of $r("#tb [data-g]"))s.classList.toggle("on",s.dataset.g===ct.gear);for(let[s,t]of[["belt",me.on&&me.x.belt],["haz",J.haz],["wiper",J.wip],["high",J.hb],["pbrake",J.pb]])ce(`#tb3 [data-a=${s}]`).classList.toggle("on",!!t)}}(async()=>{try{tr=await Pc("map/city.bin?v=c0808f87",s=>ce("#bar").style.width=s*60+"%"),Vp(tr),Je=new Cc(tr),fe.uNz.value=sm(),fe.uSg.value=ju(),fe.uNm.value=Qu(),Se=Jp(tr,Je,Di,"map/"),rm(Je,Di,Se,Se.clear),ct=new Vs(Je),xi=new Uc(Di,Yt.color),tn=new Gr(Sf,ce("#map")),Ms=new kc(Je,Di),ah=new Bc(Je,ce("#map"),Gu(tr,"land")),Cm={car:ct,cock:tn,model:xi},en=new oh({S:Yt,st:J,roads:Je,scene:Di,W:Se,map:ah,gauge:Sf,snd:Dn,toast:An,penalty:ha,menu:fa,start:Kr,save:nr,syncMenu:Zr,use:Uy,mode:()=>Me,key:s=>Ye.name(s)}),me=new Jc({busMenu:s=>en.menu(s),S:Yt,st:J,inp:de,car:ct,cock:tn,model:xi,snd:Dn,r:Tn,cam:Xe,scene:Di,roads:Je,act:ji,toast:An,menu:fa,start:Kr,save:nr,syncMenu:Zr,clear:()=>{Ye.down.clear(),gn.ang=0,gn.id=null,de.steer=0},time:()=>Ln,key:s=>Ye.name(s)}),document.fonts&&await Promise.race([Promise.all([document.fonts.load("78px DSEG","8"),document.fonts.load("30px DoHyeonS","\uBD80"),document.fonts.load("500 20px PlexKR","\uBD80")]),new Promise(s=>setTimeout(s,2500))]).catch(()=>{}),Se.refont();for(let s=performance.now();performance.now()-s<2e4;){Se.stream(Se.bridge.c.x,Se.bridge.c.z),Se.work(30);let t=Se.ready(700);if(ce("#bar").style.width=60+t*40+"%",t>=1)break;await new Promise(e=>setTimeout(e,4))}Af(),Me="menu",ch(),ce("#bar").style.width=0,ce("#start").disabled=ce("#pickmap").disabled=!1,me.sync(),window.__g={X:me,B:en,K:Ye,get car(){return ct},S:Yt,st:J,inp:de,roads:Je,traffic:Ms,r:Tn,pf:pe,place:wf,get time(){return Ln},cam:Xe,cock:tn,W:Se,scene:Di,act:ji,U:fe,sig:(s,t)=>Gs(s,t,{})}}catch(s){console.error(s),ce("#err").textContent="\uB9F5\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694. "+(s.message||"")}})();requestAnimationFrame(Um);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
