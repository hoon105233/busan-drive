var Jf=0,Ph=1,jf=2;var Sa=1,Qf=2,br=3,rs=0,cn=1,xe=2,Ls=0,Sr=1,wr=2,Ih=3,Lh=4,td=5;var Ns=100,ed=101,nd=102,id=103,sd=104,rd=200,ad=201,od=202,ld=203,Nh=204,Dh=205,cd=206,hd=207,ud=208,fd=209,dd=210,pd=211,md=212,gd=213,xd=214,Do=0,Uo=1,Fo=2,hr=3,Oo=4,Bo=5,zo=6,ko=7,Uh=0,vd=1,_d=2,bi=0,Fh=1,Oh=2,Bh=3,zh=4,kh=5,Hh=6,Gh=7;var Vh=300,zi=301,as=302,wa=303,Ea=304,ur=1e3,xi=1001,Ho=1002,Ge=1003,Ml=1004;var Wh=1005;var Je=1006,yd=1007;var ki=1008;var Wn=1009,Xh=1010,qh=1011,Er=1012,bl=1013,oi=1014,Xn=1015,li=1016,Sl=1017,wl=1018,Ds=1020,Yh=35902,Zh=35899,$h=1021,Kh=1022,ci=1023,_i=1026,Si=1027,El=1028,Tl=1029,os=1030,Al=1031;var Rl=1033,Ta=33776,Aa=33777,Ra=33778,Ca=33779,Cl=35840,Pl=35841,Il=35842,Ll=35843,Nl=36196,Dl=37492,Ul=37496,Fl=37488,Ol=37489,Pa=37490,Bl=37491,zl=37808,kl=37809,Hl=37810,Gl=37811,Vl=37812,Wl=37813,Xl=37814,ql=37815,Yl=37816,Zl=37817,$l=37818,Kl=37819,Jl=37820,jl=37821,Ql=36492,tc=36494,ec=36495,nc=36283,ic=36284,Ia=36285,sc=36286;var $r=2300,Go=2301,Lo=2302,_h=2303,yh=2400,Mh=2401,bh=2402;var Md=3200;var Jh=0,bd=1,Hi="",kn="srgb",Ts="srgb-linear",Kr="linear",Re="srgb";var No=7680;var La=7682;var Na=514;var Sd=519,wd=512,Ed=513,Td=514,jh=515,Ad=516,Rd=517,Qh=518,tu=519,eu=35044;var nu="300 es",$n=2e3,Jr=2001;function pm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var mm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mm.Float16Array=Float16Array);function gm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function jr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Cd(){let s=jr("canvas");return s.style.display="block",s}var ff={},fr=null;function Qr(...s){let t="THREE."+s.shift();fr?fr("log",t,...s):console.log(t,...s)}function Pd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ie(...s){s=Pd(s);let t="THREE."+s.shift();if(fr)fr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function re(...s){s=Pd(s);let t="THREE."+s.shift();if(fr)fr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function vi(...s){let t=s.join(" ");t in ff||(ff[t]=!0,ie(...s))}function Id(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ld={[Do]:Do,[Fo]:zo,[Oo]:Oo,[hr]:Bo,[Uo]:Uo,[zo]:Fo,[ko]:ko,[Bo]:hr},yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qc=Math.PI/180,Vo=180/Math.PI;function ls(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[s&255]+pn[s>>8&255]+pn[s>>16&255]+pn[s>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ye(s,t,e){return Math.max(t,Math.min(e,s))}function xm(s,t){return(s%t+t)%t}function Yc(s,t,e){return(1-e)*s+e*t}function rc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function ac(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Dd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var lu=class lu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lu.prototype.isVector2=!0;var Pt=lu,gn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);g=Math.sin(g*y)/w,o=Math.sin(o*y)/w,l=l*g+d*o,c=c*g+f*o,u=u*g+p*o,h=h*g+x*o}else{l=l*g+d*o,c=c*g+f*o,u=u*g+p*o,h=h*g+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-o*f,t[e+2]=c*p+u*f+o*d-l*h,t[e+3]=u*p-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cu=class cu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(df.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(df.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-r*i),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=i+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zc.copy(this).projectOnVector(t),this.sub(Zc)}reflect(t){return this.sub(Zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cu.prototype.isVector3=!0;var H=cu,Zc=new H,df=new gn,hu=class hu{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],y=i[1],w=i[4],S=i[7],E=i[2],b=i[5],v=i[8];return r[0]=a*x+o*y+l*E,r[3]=a*m+o*w+l*b,r[6]=a*g+o*S+l*v,r[1]=c*x+u*y+h*E,r[4]=c*m+u*w+h*b,r[7]=c*g+u*S+h*v,r[2]=d*x+f*y+p*E,r[5]=d*m+f*w+p*b,r[8]=d*g+f*S+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,p=e*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(i*c-u*n)*x,t[2]=(o*n-i*a)*x,t[3]=d*x,t[4]=(u*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($c.makeScale(t,e)),this}rotate(t){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($c.makeRotation(-t)),this}translate(t,e){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hu.prototype.isMatrix3=!0;var oe=hu,$c=new oe,pf=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mf=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vm(){let s={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(i.r=Di(i.r),i.g=Di(i.g),i.b=Di(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(i.r=cr(i.r),i.g=cr(i.g),i.b=cr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hi?Kr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ts]:{primaries:t,whitePoint:n,transfer:Kr,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),s}var _e=vm();function Di(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function cr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var $s,Wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$s===void 0&&($s=jr("canvas")),$s.width=t.width,$s.height=t.height;let i=$s.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=$s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_m=0,dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Kc(i[a].image)):r.push(Kc(i[a]))}else r=Kc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Kc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var ym=0,Jc=new H,Tn=class s extends yi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=xi,i=xi,r=Je,a=ki,o=ci,l=Wn,c=s.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=ls(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ur:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ur:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Vh;Tn.DEFAULT_ANISOTROPY=1;var uu=class uu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ye(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,S=(f+1)/2,E=(g+1)/2,b=(u+d)/4,v=(h+x)/4,M=(p+m)/4;return w>S&&w>E?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=b/n,r=v/n):S>E?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=b/i,r=M/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=v/r,i=M/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uu.prototype.isVector4=!0;var Le=uu,Xo=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends Xo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ta=class extends Tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qo=class extends Tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var yl=class yl{constructor(t,e,n,i,r,a,o,l,c,u,h,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,u,h,d,f,p,x,m)}set(t,e,n,i,r,a,o,l,c,u,h,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),a=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,f=a*h,p=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d-x*o,e[4]=-a*h,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,f=a*h,p=o*u,x=o*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=x-d*h,e[8]=p*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-x*h}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=a*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=o*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mm,t,bm)}lookAt(t,e,n){let i=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Ki.crossVectors(n,Bn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Ki.crossVectors(n,Bn)),Ki.normalize(),Qa.crossVectors(Bn,Ki),i[0]=Ki.x,i[4]=Qa.x,i[8]=Bn.x,i[1]=Ki.y,i[5]=Qa.y,i[9]=Bn.y,i[2]=Ki.z,i[6]=Qa.z,i[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],w=n[7],S=n[11],E=n[15],b=i[0],v=i[4],M=i[8],I=i[12],_=i[1],R=i[5],L=i[9],C=i[13],N=i[2],D=i[6],z=i[10],F=i[14],X=i[3],U=i[7],O=i[11],$=i[15];return r[0]=a*b+o*_+l*N+c*X,r[4]=a*v+o*R+l*D+c*U,r[8]=a*M+o*L+l*z+c*O,r[12]=a*I+o*C+l*F+c*$,r[1]=u*b+h*_+d*N+f*X,r[5]=u*v+h*R+d*D+f*U,r[9]=u*M+h*L+d*z+f*O,r[13]=u*I+h*C+d*F+f*$,r[2]=p*b+x*_+m*N+g*X,r[6]=p*v+x*R+m*D+g*U,r[10]=p*M+x*L+m*z+g*O,r[14]=p*I+x*C+m*F+g*$,r[3]=y*b+w*_+S*N+E*X,r[7]=y*v+w*R+S*D+E*U,r[11]=y*M+w*L+S*z+E*O,r[15]=y*I+w*C+S*F+E*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*f-c*d,w=o*f-c*h,S=o*d-l*h,E=a*f-c*u,b=a*d-l*u,v=a*h-o*u;return e*(x*y-m*w+g*S)-n*(p*y-m*E+g*b)+i*(p*w-x*E+g*v)-r*(p*S-x*b+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*o-n*a,w=e*l-i*a,S=e*c-r*a,E=n*l-i*o,b=n*c-r*o,v=i*c-r*l,M=u*x-h*p,I=u*m-d*p,_=u*g-f*p,R=h*m-d*x,L=h*g-f*x,C=d*g-f*m,N=y*C-w*L+S*R+E*_-b*I+v*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/N;return t[0]=(o*C-l*L+c*R)*D,t[1]=(i*L-n*C-r*R)*D,t[2]=(x*v-m*b+g*E)*D,t[3]=(d*b-h*v-f*E)*D,t[4]=(l*_-a*C-c*I)*D,t[5]=(e*C-i*_+r*I)*D,t[6]=(m*S-p*v-g*w)*D,t[7]=(u*v-d*S+f*w)*D,t[8]=(a*L-o*_+c*M)*D,t[9]=(n*_-e*L-r*M)*D,t[10]=(p*b-x*S+g*y)*D,t[11]=(h*S-u*b-f*y)*D,t[12]=(o*I-a*R-l*M)*D,t[13]=(e*R-n*I+i*M)*D,t[14]=(x*w-p*E-m*y)*D,t[15]=(u*E-h*w+d*y)*D,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,p=r*h,x=a*u,m=a*h,g=o*h,y=l*c,w=l*u,S=l*h,E=n.x,b=n.y,v=n.z;return i[0]=(1-(x+g))*E,i[1]=(f+S)*E,i[2]=(p-w)*E,i[3]=0,i[4]=(f-S)*b,i[5]=(1-(d+g))*b,i[6]=(m+y)*b,i[7]=0,i[8]=(p+w)*v,i[9]=(m-y)*v,i[10]=(1-(d+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ks.set(i[0],i[1],i[2]).length(),o=Ks.set(i[4],i[5],i[6]).length(),l=Ks.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ni.copy(this);let c=1/a,u=1/o,h=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,e.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=$n,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===$n)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Jr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=$n,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===$n)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Jr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};yl.prototype.isMatrix4=!0;var Vt=yl,Ks=new H,ni=new Vt,Mm=new H(0,0,0),bm=new H(1,1,1),Ki=new H,Qa=new H,Bn=new H,gf=new Vt,xf=new gn,Kn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xf.setFromEuler(this),this.setFromQuaternion(xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sm=0,vf=new H,Js=new gn,Ci=new Vt,to=new H,zr=new H,wm=new H,Em=new gn,_f=new H(1,0,0),yf=new H(0,1,0),Mf=new H(0,0,1),bf={type:"added"},Tm={type:"removed"},js={type:"childadded",child:null},jc={type:"childremoved",child:null},Qc=!0,th=!0,Pn=class s extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new H,e=new Kn,n=new gn,i=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Vt},normalMatrix:{value:new oe}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=Qc,this.matrixWorldAutoUpdate=th,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(_f,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(Mf,t)}translateOnAxis(t,e){return vf.copy(t).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_f,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(Mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?to.copy(t):to.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(zr,to,this.up):Ci.lookAt(to,zr,this.up),this.quaternion.setFromRotationMatrix(Ci),i&&(Ci.extractRotation(i.matrixWorld),Js.setFromRotationMatrix(Ci),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bf),js.child=t,this.dispatchEvent(js),js.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tm),jc.child=t,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bf),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),th}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),th=t}};Pn.DEFAULT_UP=new H(0,1,0);var tn=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function eh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=_e.workingColorSpace){if(t=xm(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=eh(a,r,t+1/3),this.g=eh(a,r,t),this.b=eh(a,r,t-1/3)}return _e.colorSpaceToWorking(this,i),this}setStyle(t,e=kn){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=kn){let n=Ud[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=kn){return _e.workingToColorSpace(mn.copy(this),t),Math.round(ye(mn.r*255,0,255))*65536+Math.round(ye(mn.g*255,0,255))*256+Math.round(ye(mn.b*255,0,255))}getHexString(t=kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(mn.copy(this),e);let n=mn.r,i=mn.g,r=mn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=kn){_e.workingToColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,i=mn.b;return t!==kn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Ms),ii.s===0&&(ii.h=Ms.h),Ms.s===0&&(Ms.h=ii.h);let n=Yc(ii.h,Ms.h,e),i=Yc(ii.s,Ms.s,e),r=Yc(ii.l,Ms.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Jt;Jt.NAMES=Ud;var Ui=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},si=new H,Pi=new H,nh=new H,Ii=new H,Qs=new H,tr=new H,Sf=new H,ih=new H,sh=new H,rh=new H,ah=new Le,oh=new Le,lh=new Le,na=class s{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),si.subVectors(t,e),i.cross(si);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){si.subVectors(i,e),Pi.subVectors(n,e),nh.subVectors(t,e);let a=si.dot(si),o=si.dot(Pi),l=si.dot(nh),c=Pi.dot(Pi),u=Pi.dot(nh),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return ah.setScalar(0),oh.setScalar(0),lh.setScalar(0),ah.fromBufferAttribute(t,e),oh.fromBufferAttribute(t,n),lh.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ah,r.x),a.addScaledVector(oh,r.y),a.addScaledVector(lh,r.z),a}static isFrontFacing(t,e,n,i){return si.subVectors(n,e),Pi.subVectors(t,e),si.cross(Pi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),si.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Qs.subVectors(i,n),tr.subVectors(r,n),ih.subVectors(t,n);let l=Qs.dot(ih),c=tr.dot(ih);if(l<=0&&c<=0)return e.copy(n);sh.subVectors(t,i);let u=Qs.dot(sh),h=tr.dot(sh);if(u>=0&&h<=u)return e.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Qs,a);rh.subVectors(t,r);let f=Qs.dot(rh),p=tr.dot(rh);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(tr,o);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return Sf.subVectors(r,i),o=(h-u)/(h-u+(f-p)),e.copy(i).addScaledVector(Sf,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(n).addScaledVector(Qs,a).addScaledVector(tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(t.matrixWorld),this.union(eo)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(kr),no.subVectors(this.max,kr),er.subVectors(t.a,kr),nr.subVectors(t.b,kr),ir.subVectors(t.c,kr),!ch(Rm,er,nr,ir,no)))return!1;Ji.subVectors(nr,er),ji.subVectors(ir,nr),bs.subVectors(er,ir);let e=[0,-Ji.z,Ji.y,0,-ji.z,ji.y,0,-bs.z,bs.y,Ji.z,0,-Ji.x,ji.z,0,-ji.x,bs.z,0,-bs.x,-Ji.y,Ji.x,0,-ji.y,ji.x,0,-bs.y,bs.x,0];return ch(e,er,nr,ir,no)?(io.crossVectors(Ji,ji),e=[io.x,io.y,io.z],ch(e,er,nr,ir,no)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new H,new H,new H,new H,new H,new H,new H,new H],ri=new H,eo=new Jn,er=new H,nr=new H,ir=new H,Ji=new H,ji=new H,bs=new H,kr=new H,no=new H,io=new H,Ss=new H,Rm=[1,0,0,0,1,0,0,0,1];function ch(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ss.fromArray(s,r);let o=i.x*Math.abs(Ss.x)+i.y*Math.abs(Ss.y)+i.z*Math.abs(Ss.z),l=t.dot(Ss),c=e.dot(Ss),u=n.dot(Ss);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ke=new H,so=new Pt,Cm=0,Ce=class extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=eu,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=t!==void 0?ac(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)so.fromBufferAttribute(this,e),so.applyMatrix3(t),this.setXY(e,so.x,so.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dd(t,this.array)}};var ia=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sa=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pm=new Jn,Hr=new H,hh=new H,xn=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Hr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(hh)),this.expandByPoint(Hr.copy(t.center).sub(hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Im=0,Zn=new Vt,uh=new Pn,sr=new H,zn=new Jn,Gr=new Jn,mi=new H,ro=new H,ao=new H,he=class s extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pm(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return uh.lookAt(t),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(ro.addVectors(this.boundingBox.min,zn.min),ao.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(ro),this.boundingBox.expandByPoint(ao)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(ro.addVectors(zn.min,Gr.min),ao.addVectors(zn.max,Gr.max),zn.expandByPoint(ro),zn.expandByPoint(ao)):(zn.expandByPoint(Gr.min),zn.expandByPoint(Gr.max))}zn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)mi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(mi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)mi.fromBufferAttribute(o,c),l&&(sr.fromBufferAttribute(t,c),mi.add(sr)),i=Math.max(i,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new H,l[I]=new H;let u=new H,h=new H,d=new H,f=new Pt,p=new Pt,x=new Pt,m=new H,g=new H;function y(I,_,R){c[I]=c[_]=c[R]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,_),d.fromBufferAttribute(n,R),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,_),x.fromBufferAttribute(r,R),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(L),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(L),o[I].add(m),o[_].add(m),o[R].add(m),l[I].add(g),l[_].add(g),l[R].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,_=w.length;I<_;++I){let R=w[I],L=R.start,C=R.count;for(let N=L,D=Math.min(t.count,L+C);N<D;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let S=new H,E=new H,b=new H,v=new H;function M(I){b.fromBufferAttribute(i,I),v.copy(b);let _=o[I];S.copy(_),S.sub(b.multiplyScalar(b.dot(_))).normalize(),S.lengthSq()===0&&(Math.abs(v.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(v,S).normalize()),E.crossVectors(v,_);let L=E.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,L)}for(let I=0,_=n.count;I<_;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new H,r=new H,a=new H,o=new H,l=new H,c=new H,u=new H,h=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mi.fromBufferAttribute(t,e),mi.normalize(),t.setXYZ(e,mi.x,mi.y,mi.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new Ce(d,u,h)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ra=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=eu,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ls()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var wn=new H,mr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?ac(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dd(t,this.data.array)}},fh=new H,Lm=new H,Nm=new oe,ai=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=fh.subVectors(n,e).cross(Lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(fh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Nm.getNormalMatrix(t),i=this.coplanarPoint(fh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dm=0,Fi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Sr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Dh,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ni=new H,dh=new H,oo=new H,lo=new H,gr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){dh.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),lo.copy(this.origin).sub(dh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(oo),o=lo.dot(this.direction),l=-lo.dot(oo),c=lo.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(dh).addScaledVector(oo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ni.subVectors(t.center,this.origin);let n=Ni.dot(this.direction),i=Ni.dot(Ni)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,y=n.y-a.y,w=n.z-a.z,S=Math.abs(l),E=Math.abs(c),b=Math.abs(u),v,M,I,_,R,L,C,N,D,z,F,X;if(S>=E&&S>=b?(I=l,L=h,D=p,X=g,l>=0?(v=c,M=u,_=d,R=f,C=x,N=m,z=y,F=w):(v=u,M=c,_=f,R=d,C=m,N=x,z=w,F=y)):E>=b?(I=c,L=d,D=x,X=y,c>=0?(v=u,M=l,_=f,R=h,C=m,N=p,z=w,F=g):(v=l,M=u,_=h,R=f,C=p,N=m,z=g,F=w)):(I=u,L=f,D=m,X=w,u>=0?(v=l,M=c,_=h,R=d,C=p,N=x,z=g,F=y):(v=c,M=l,_=d,R=h,C=x,N=p,z=y,F=g)),I===0)return null;let U=v/I,O=M/I,$=1/I,Y=_-U*L,Z=R-O*L,B=C-U*D,W=N-O*D,J=z-U*X,lt=F-O*X,j=J*W-lt*B,ut=Y*lt-Z*J,Ct=B*Z-W*Y;if(i){if(j<0||ut<0||Ct<0)return null}else if((j<0||ut<0||Ct<0)&&(j>0||ut>0||Ct>0))return null;let xt=j+ut+Ct;if(xt===0)return null;let yt=$*(j*L+ut*D+Ct*X);return(xt>0?yt<0:yt>0)?null:this.at(yt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},An=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ef=new Vt,ws=new gr,co=new xn,Tf=new H,ho=new H,uo=new H,fo=new H,Af=new H,Rf=new H,Cf=new H,po=new Pt,mo=new Pt,go=new Pt,ph=new Le,xo=new Le,Pf=new H,vo=new H,ee=class extends Pn{constructor(t=new he,e=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){xo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(ph.fromBufferAttribute(a[c],e),o?xo.addScaledVector(ph,h):xo.addScaledVector(ph.sub(n),h))}n.add(xo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(co.containsPoint(ws.origin)===!1&&(ws.intersectSphere(co,Tf)===null||ws.origin.distanceToSquared(Tf)>(t.far-t.near)**2))&&(Ef.copy(r).invert(),ws.copy(t.ray).applyMatrix4(Ef),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,E=w;S<E;S+=3){let b=o.getX(S),v=o.getX(S+1),M=o.getX(S+2);i=_o(this,g,t,n,c,u,h,b,v,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=o.getX(m),w=o.getX(m+1),S=o.getX(m+2);i=_o(this,a,t,n,c,u,h,y,w,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,E=w;S<E;S+=3){let b=S,v=S+1,M=S+2;i=_o(this,g,t,n,c,u,h,b,v,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,w=m+1,S=m+2;i=_o(this,a,t,n,c,u,h,y,w,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Um(s,t,e,n,i,r,a,o){let l;if(t.side===cn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===rs,o),l===null)return null;vo.copy(o),vo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(vo);return c<e.near||c>e.far?null:{distance:c,point:vo.clone(),object:s}}function _o(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,ho),s.getVertexAttribute("position",l,uo),s.getVertexAttribute("position",c,fo);let u=Um(s,t,e,n,ho,uo,fo,Pf);if(u){let h=new H;na.getBarycoord(Pf,ho,uo,fo,h),i&&(s.getVertexAttribute("uv",o,po),s.getVertexAttribute("uv",l,mo),s.getVertexAttribute("uv",c,go),u.uv=new Pt().addScaledVector(po,h.x).addScaledVector(mo,h.y).addScaledVector(go,h.z)),r&&(s.getVertexAttribute("uv1",o,po),s.getVertexAttribute("uv1",l,mo),s.getVertexAttribute("uv1",c,go),u.uv1=new Pt().addScaledVector(po,h.x).addScaledVector(mo,h.y).addScaledVector(go,h.z)),a&&(s.getVertexAttribute("normal",o,Af),s.getVertexAttribute("normal",l,Rf),s.getVertexAttribute("normal",c,Cf),u.normal=new H().addScaledVector(Af,h.x).addScaledVector(Rf,h.y).addScaledVector(Cf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new H,materialIndex:0};na.getNormal(ho,uo,fo,d.normal),u.face=d,u.barycoord=h}return u}var As=class extends Tn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ge,u=Ge,h,d){super(null,a,o,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ts=class extends Ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rr=new Vt,If=new Vt,yo=[],Lf=new Jn,Fm=new Vt,Vr=new ee,Wr=new xn,Ye=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),Lf.copy(t.boundingBox).applyMatrix4(rr),this.boundingBox.union(Lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),Wr.copy(t.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,rr),If.multiplyMatrices(n,rr),Vr.matrixWorld=If,Vr.raycast(t,yo);for(let a=0,o=yo.length;a<o;a++){let l=yo[a];l.instanceId=r,l.object=this,e.push(l)}yo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new As(new Float32Array(i*this.count),i,this.count,El,Xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Es=new xn,Om=new Pt(.5,.5),Mo=new H,Rs=class{constructor(t=new ai,e=new ai,n=new ai,i=new ai,r=new ai,a=new ai){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],w=r[13],S=r[14],E=r[15];if(i[0].setComponents(c-a,f-u,g-p,E-y).normalize(),i[1].setComponents(c+a,f+u,g+p,E+y).normalize(),i[2].setComponents(c+o,f+h,g+x,E+w).normalize(),i[3].setComponents(c-o,f-h,g-x,E-w).normalize(),n)i[4].setComponents(l,d,m,S).normalize(),i[5].setComponents(c-l,f-d,g-m,E-S).normalize();else if(i[4].setComponents(c-l,f-d,g-m,E-S).normalize(),e===$n)i[5].setComponents(c+l,f+d,g+m,E+S).normalize();else if(e===Jr)i[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=Om.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Mo.x=i.normal.x>0?t.max.x:t.min.x,Mo.y=i.normal.y>0?t.max.y:t.min.y,Mo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nf=new Vt,Yo=class s{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Nf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Rs),n[i].setFromProjectionMatrix(Nf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Rs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Zo=class extends Fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$o=new H,Ko=new H,Df=new Vt,Xr=new gr,bo=new xn,mh=new H,Uf=new H,Jo=class extends Pn{constructor(t=new he,e=new Zo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)$o.fromBufferAttribute(e,i-1),Ko.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=$o.distanceTo(Ko);t.setAttribute("lineDistance",new Qt(n,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(i),bo.radius+=r,t.ray.intersectsSphere(bo)===!1)return;Df.copy(i).invert(),Xr.copy(t.ray).applyMatrix4(Df);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=u.getX(x),y=u.getX(x+1),w=So(this,t,Xr,l,g,y,x);w&&e.push(w)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(f),g=So(this,t,Xr,l,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=So(this,t,Xr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=So(this,t,Xr,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function So(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if($o.fromBufferAttribute(o,i),Ko.fromBufferAttribute(o,r),e.distanceSqToSegment($o,Ko,mh,Uf)>n)return;mh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(mh);if(!(c<t.near||c>t.far))return{distance:c,point:Uf.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Ff=new H,Of=new H,aa=class extends Jo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Ff.fromBufferAttribute(e,i),Of.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ff.distanceTo(Of);t.setAttribute("lineDistance",new Qt(n,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var jo=class extends Fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bf=new Vt,Sh=new gr,wo=new xn,Eo=new H,oa=class extends Pn{constructor(t=new he,e=new jo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(i),wo.radius+=r,t.ray.intersectsSphere(wo)===!1)return;Bf.copy(i).invert(),Sh.copy(t.ray).applyMatrix4(Bf);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Eo.fromBufferAttribute(h,m),zf(Eo,m,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Eo.fromBufferAttribute(h,p),zf(Eo,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zf(s,t,e,n,i,r,a){let o=Sh.distanceSqToPoint(s);if(o<e){let l=new H;Sh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var la=class extends Tn{constructor(t=[],e=zi,n,i,r,a,o,l,c,u){super(t,e,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vn=class extends Tn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends Tn{constructor(t,e,n=oi,i,r,a,o=Ge,l=Ge,c,u=_i,h=1){if(u!==_i&&u!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ca=class extends Oi{constructor(t,e=oi,n=zi,i,r,a=Ge,o=Ge,l,c=_i){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,i,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ha=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jn=class s extends he{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2));function p(x,m,g,y,w,S,E,b,v,M,I){let _=S/v,R=E/M,L=S/2,C=E/2,N=b/2,D=v+1,z=M+1,F=0,X=0,U=new H;for(let O=0;O<z;O++){let $=O*R-C;for(let Y=0;Y<D;Y++){let Z=Y*_-L;U[x]=Z*y,U[m]=$*w,U[g]=N,c.push(U.x,U.y,U.z),U[x]=0,U[m]=0,U[g]=b>0?1:-1,u.push(U.x,U.y,U.z),h.push(Y/v),h.push(1-O/M),F+=1}}for(let O=0;O<M;O++)for(let $=0;$<v;$++){let Y=d+$+D*O,Z=d+$+D*(O+1),B=d+($+1)+D*(O+1),W=d+($+1)+D*O;l.push(Y,Z,W),l.push(Z,B,W),X+=6}o.addGroup(f,X,I),f+=X,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Cs=class s extends he{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new H,u=new Pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hn=class s extends he{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],m=n/2,g=0;y(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(f,2));function y(){let S=new H,E=new H,b=0,v=(e-t)/n;for(let M=0;M<=r;M++){let I=[],_=M/r,R=_*(e-t)+t;for(let L=0;L<=i;L++){let C=L/i,N=C*l+o,D=Math.sin(N),z=Math.cos(N);E.x=R*D,E.y=-_*n+m,E.z=R*z,h.push(E.x,E.y,E.z),S.set(D,v,z).normalize(),d.push(S.x,S.y,S.z),f.push(C,1-_),I.push(p++)}x.push(I)}for(let M=0;M<i;M++)for(let I=0;I<r;I++){let _=x[I][M],R=x[I+1][M],L=x[I+1][M+1],C=x[I][M+1];(t>0||I!==0)&&(u.push(_,R,C),b+=3),(e>0||I!==r-1)&&(u.push(R,L,C),b+=3)}c.addGroup(g,b,0),g+=b}function w(S){let E=p,b=new Pt,v=new H,M=0,I=S===!0?t:e,_=S===!0?1:-1;for(let L=1;L<=i;L++)h.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),p++;let R=p;for(let L=0;L<=i;L++){let N=L/i*l+o,D=Math.cos(N),z=Math.sin(N);v.x=I*z,v.y=m*_,v.z=I*D,h.push(v.x,v.y,v.z),d.push(0,_,0),b.x=D*.5+.5,b.y=z*.5*_+.5,f.push(b.x,b.y),p++}for(let L=0;L<i;L++){let C=E+L,N=R+L;S===!0?u.push(N,N+1,C):u.push(N+1,N,C),M+=3}c.addGroup(g,M,S===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bi=class s extends Hn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qo=class s extends he{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),u(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let w=new H,S=new H,E=new H;for(let b=0;b<e.length;b+=3)f(e[b+0],w),f(e[b+1],S),f(e[b+2],E),l(w,S,E,y)}function l(y,w,S,E){let b=E+1,v=[];for(let M=0;M<=b;M++){v[M]=[];let I=y.clone().lerp(S,M/b),_=w.clone().lerp(S,M/b),R=b-M;for(let L=0;L<=R;L++)L===0&&M===b?v[M][L]=I:v[M][L]=I.clone().lerp(_,L/R)}for(let M=0;M<b;M++)for(let I=0;I<2*(b-M)-1;I++){let _=Math.floor(I/2);I%2===0?(d(v[M][_+1]),d(v[M+1][_]),d(v[M][_])):(d(v[M][_+1]),d(v[M+1][_+1]),d(v[M+1][_]))}}function c(y){let w=new H;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(y),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function u(){let y=new H;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let S=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;a.push(S,1-E)}p(),h()}function h(){for(let y=0;y<a.length;y+=6){let w=a[y+0],S=a[y+2],E=a[y+4],b=Math.max(w,S,E),v=Math.min(w,S,E);b>.9&&v<.1&&(w<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,w){let S=y*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function p(){let y=new H,w=new H,S=new H,E=new H,b=new Pt,v=new Pt,M=new Pt;for(let I=0,_=0;I<r.length;I+=9,_+=6){y.set(r[I+0],r[I+1],r[I+2]),w.set(r[I+3],r[I+4],r[I+5]),S.set(r[I+6],r[I+7],r[I+8]),b.set(a[_+0],a[_+1]),v.set(a[_+2],a[_+3]),M.set(a[_+4],a[_+5]),E.copy(y).add(w).add(S).divideScalar(3);let R=m(E);x(b,_+0,y,R),x(v,_+2,w,R),x(M,_+4,S,R)}}function x(y,w,S,E){E<0&&y.x===1&&(a[w]=y.x-1),S.x===0&&S.z===0&&(a[w]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],d=n[i+1]-u,f=(a-u)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Pt:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,i=[],r=[],a=[],o=new H,l=new Vt;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ye(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ye(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends Gn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Pt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tl=class extends xr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function iu(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var kf=new H,Hf=new H,gh=new iu,xh=new iu,vh=new iu,el=class extends Gn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new H){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(Hf.subVectors(i[0],i[1]).add(i[0]),c=Hf);let h=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(kf.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=kf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),gh.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,m),xh.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,m),vh.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(gh.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),xh.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),vh.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(gh.calc(l),xh.calc(l),vh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new H().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gf(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Bm(s,t){let e=1-s;return e*e*t}function zm(s,t){return 2*(1-s)*s*t}function km(s,t){return s*s*t}function Yr(s,t,e,n){return Bm(s,t)+zm(s,e)+km(s,n)}function Hm(s,t){let e=1-s;return e*e*e*t}function Gm(s,t){let e=1-s;return 3*e*e*s*t}function Vm(s,t){return 3*(1-s)*s*s*t}function Wm(s,t){return s*s*s*t}function Zr(s,t,e,n,i){return Hm(s,t)+Gm(s,e)+Vm(s,n)+Wm(s,i)}var ua=class extends Gn{constructor(t=new Pt,e=new Pt,n=new Pt,i=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Pt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,i.x,r.x,a.x,o.x),Zr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nl=class extends Gn{constructor(t=new H,e=new H,n=new H,i=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new H){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,i.x,r.x,a.x,o.x),Zr(t,i.y,r.y,a.y,o.y),Zr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends Gn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends Gn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends Gn{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Yr(t,i.x,r.x,a.x),Yr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends Gn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Yr(t,i.x,r.x,a.x),Yr(t,i.y,r.y,a.y),Yr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(Gf(o,l.x,c.x,u.x,h.x),Gf(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Pt().fromArray(i))}return this}},wh=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:el,CubicBezierCurve:ua,CubicBezierCurve3:nl,EllipseCurve:xr,LineCurve:fa,LineCurve3:il,QuadraticBezierCurve:da,QuadraticBezierCurve3:sl,SplineCurve:pa}),rl=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new wh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},es=class extends rl{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fa(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new da(this.currentPoint.clone(),new Pt(t,e),new Pt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new ua(this.currentPoint.clone(),new Pt(t,e),new Pt(n,i),new Pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new pa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new xr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mi=class extends es{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new es().fromJSON(i))}return this}};function Xm(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Fd(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Km(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let u=o,h=l;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return ma(r,a,e,o,l,c,0),a}function Fd(s,t,e,n,i){let r;if(i===o0(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Vf(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Vf(a/n|0,s[a],s[a+1],r);return r&&vr(r,r.next)&&(xa(r),r=r.next),r}function Ps(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(vr(e,e.next)||He(e.prev,e,e.next)===0)){if(xa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ma(s,t,e,n,i,r,a){if(!s)return;!a&&r&&e0(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Ym(s,n,i,r):qm(s)){t.push(l.i,s.i,c.i),xa(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Zm(Ps(s),t),ma(s,t,e,n,i,r,2)):a===2&&$m(s,t,e,n,i,r):ma(Ps(s),t,e,n,i,r,1);break}}}function qm(s){let t=s.prev,e=s,n=s.next;if(He(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(i,r,a),h=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&qr(i,o,r,l,a,c,p.x,p.y)&&He(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ym(s,t,e,n){let i=s.prev,r=s,a=s.next;if(He(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,h=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(u,h,d),x=Math.max(o,l,c),m=Math.max(u,h,d),g=Eh(f,p,t,e,n),y=Eh(x,m,t,e,n),w=s.prevZ,S=s.nextZ;for(;w&&w.z>=g&&S&&S.z<=y;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=m&&w!==i&&w!==a&&qr(o,u,l,h,c,d,w.x,w.y)&&He(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==i&&S!==a&&qr(o,u,l,h,c,d,S.x,S.y)&&He(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=m&&w!==i&&w!==a&&qr(o,u,l,h,c,d,w.x,w.y)&&He(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=y;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==i&&S!==a&&qr(o,u,l,h,c,d,S.x,S.y)&&He(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Zm(s,t){let e=s;do{let n=e.prev,i=e.next.next;!vr(n,i)&&Bd(n,e,e.next,i)&&ga(n,i)&&ga(i,n)&&(t.push(n.i,e.i,i.i),xa(e),xa(e.next),e=s=i),e=e.next}while(e!==s);return Ps(e)}function $m(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&s0(a,o)){let l=zd(a,o);a=Ps(a,a.next),l=Ps(l,l.next),ma(a,t,e,n,i,r,0),ma(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Km(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Fd(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(i0(c))}i.sort(Jm);for(let r=0;r<i.length;r++)e=jm(i[r],e);return e}function Jm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function jm(s,t){let e=Qm(s,t);if(!e)return t;let n=zd(e,s);return Ps(n,n.next),Ps(e,e.next)}function Qm(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(vr(s,e))return e;do{if(vr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Od(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);ga(e,s)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&t0(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function t0(s,t){return He(s.prev,s,t.prev)<0&&He(t.next,s,s.next)<0}function e0(s,t,e,n){let i=s;do i.z===0&&(i.z=Eh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,n0(i)}function n0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Eh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function i0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Od(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function qr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Od(s,t,e,n,i,r,a,o)}function s0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!r0(s,t)&&(ga(s,t)&&ga(t,s)&&a0(s,t)&&(He(s.prev,s,t.prev)||He(s,t.prev,t))||vr(s,t)&&He(s.prev,s,s.next)>0&&He(t.prev,t,t.next)>0)}function He(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function vr(s,t){return s.x===t.x&&s.y===t.y}function Bd(s,t,e,n){let i=Ao(He(s,t,e)),r=Ao(He(s,t,n)),a=Ao(He(e,n,s)),o=Ao(He(e,n,t));return!!(i!==r&&a!==o||i===0&&To(s,e,t)||r===0&&To(s,n,t)||a===0&&To(e,s,n)||o===0&&To(e,t,n))}function To(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ao(s){return s>0?1:s<0?-1:0}function r0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Bd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ga(s,t){return He(s.prev,s,s.next)<0?He(s,t,s.next)>=0&&He(s,s.prev,t)>=0:He(s,t,s.prev)<0||He(s,s.next,t)<0}function a0(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function zd(s,t){let e=Th(s.i,s.x,s.y),n=Th(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vf(s,t,e,n){let i=Th(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function xa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Th(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function o0(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Ah=class{static triangulate(t,e,n=2){return Xm(t,e,n)}},En=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Wf(t),Xf(n,t);let a=t.length;e.forEach(Wf);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Xf(n,e[l]);let o=Ah.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Wf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Xf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var _r=class s extends he{constructor(t=new Mi([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Qt(i,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:l0,w,S=!1,E,b,v,M;if(g){w=g.getSpacedPoints(u),S=!0,d=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,nt),b=new H,v=new H,M=new H}d||(m=0,f=0,p=0,x=0);let I=o.extractPoints(c),_=I.shape,R=I.holes;!En.isClockWise(_)&&(_=_.reverse());for(let nt=0,gt=R.length;nt<gt;nt++){let vt=R[nt];En.isClockWise(vt)&&(R[nt]=vt.reverse())}function C(nt){let vt=10000000000000001e-36,Rt=nt[0];for(let St=1;St<=nt.length;St++){let Gt=St%nt.length,Ft=nt[Gt],Lt=Ft.x-Rt.x,Bt=Ft.y-Rt.y,qt=Lt*Lt+Bt*Bt,V=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Rt.x),Math.abs(Rt.y)),Ee=vt*V*V;if(qt<=Ee){nt.splice(Gt,1),St--;continue}Rt=Ft}}C(_),R.forEach(C);let N=R.length,D=_;for(let nt=0;nt<N;nt++){let gt=R[nt];_=_.concat(gt)}function z(nt,gt,vt){return gt||re("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(gt,vt)}let F=_.length;function X(nt,gt,vt){let Rt,St,Gt,Ft=nt.x-gt.x,Lt=nt.y-gt.y,Bt=vt.x-nt.x,qt=vt.y-nt.y,V=Ft*Ft+Lt*Lt,Ee=Ft*qt-Lt*Bt;if(Math.abs(Ee)>Number.EPSILON){let se=Math.sqrt(V),me=Math.sqrt(Bt*Bt+qt*qt),Et=gt.x-Lt/se,Wt=gt.y+Ft/se,at=vt.x-qt/me,rt=vt.y+Bt/me,A=((at-Et)*qt-(rt-Wt)*Bt)/(Ft*qt-Lt*Bt);Rt=Et+Ft*A-nt.x,St=Wt+Lt*A-nt.y;let T=Rt*Rt+St*St;if(T<=2)return new Pt(Rt,St);Gt=Math.sqrt(T/2)}else{let se=!1;Ft>Number.EPSILON?Bt>Number.EPSILON&&(se=!0):Ft<-Number.EPSILON?Bt<-Number.EPSILON&&(se=!0):Math.sign(Lt)===Math.sign(qt)&&(se=!0),se?(Rt=-Lt,St=Ft,Gt=Math.sqrt(V)):(Rt=Ft,St=Lt,Gt=Math.sqrt(V/2))}return new Pt(Rt/Gt,St/Gt)}let U=[];for(let nt=0,gt=D.length,vt=gt-1,Rt=nt+1;nt<gt;nt++,vt++,Rt++)vt===gt&&(vt=0),Rt===gt&&(Rt=0),U[nt]=X(D[nt],D[vt],D[Rt]);let O=[],$,Y=U.concat();for(let nt=0,gt=N;nt<gt;nt++){let vt=R[nt];$=[];for(let Rt=0,St=vt.length,Gt=St-1,Ft=Rt+1;Rt<St;Rt++,Gt++,Ft++)Gt===St&&(Gt=0),Ft===St&&(Ft=0),$[Rt]=X(vt[Rt],vt[Gt],vt[Ft]);O.push($),Y=Y.concat($)}let Z;if(m===0)Z=En.triangulateShape(D,R);else{let nt=[],gt=[];for(let vt=0;vt<m;vt++){let Rt=vt/m,St=f*Math.cos(Rt*Math.PI/2),Gt=p*Math.sin(Rt*Math.PI/2)+x;for(let Ft=0,Lt=D.length;Ft<Lt;Ft++){let Bt=z(D[Ft],U[Ft],Gt);ut(Bt.x,Bt.y,-St),Rt===0&&nt.push(Bt)}for(let Ft=0,Lt=N;Ft<Lt;Ft++){let Bt=R[Ft];$=O[Ft];let qt=[];for(let V=0,Ee=Bt.length;V<Ee;V++){let se=z(Bt[V],$[V],Gt);ut(se.x,se.y,-St),Rt===0&&qt.push(se)}Rt===0&&gt.push(qt)}}Z=En.triangulateShape(nt,gt)}let B=Z.length,W=p+x;for(let nt=0;nt<F;nt++){let gt=d?z(_[nt],Y[nt],W):_[nt];S?(v.copy(E.normals[0]).multiplyScalar(gt.x),b.copy(E.binormals[0]).multiplyScalar(gt.y),M.copy(w[0]).add(v).add(b),ut(M.x,M.y,M.z)):ut(gt.x,gt.y,0)}for(let nt=1;nt<=u;nt++)for(let gt=0;gt<F;gt++){let vt=d?z(_[gt],Y[gt],W):_[gt];S?(v.copy(E.normals[nt]).multiplyScalar(vt.x),b.copy(E.binormals[nt]).multiplyScalar(vt.y),M.copy(w[nt]).add(v).add(b),ut(M.x,M.y,M.z)):ut(vt.x,vt.y,h/u*nt)}for(let nt=m-1;nt>=0;nt--){let gt=nt/m,vt=f*Math.cos(gt*Math.PI/2),Rt=p*Math.sin(gt*Math.PI/2)+x;for(let St=0,Gt=D.length;St<Gt;St++){let Ft=z(D[St],U[St],Rt);ut(Ft.x,Ft.y,h+vt)}for(let St=0,Gt=R.length;St<Gt;St++){let Ft=R[St];$=O[St];for(let Lt=0,Bt=Ft.length;Lt<Bt;Lt++){let qt=z(Ft[Lt],$[Lt],Rt);S?ut(qt.x,qt.y+w[u-1].y,w[u-1].x+vt):ut(qt.x,qt.y,h+vt)}}}J(),lt();function J(){let nt=i.length/3;if(d){let gt=0,vt=F*gt;for(let Rt=0;Rt<B;Rt++){let St=Z[Rt];Ct(St[2]+vt,St[1]+vt,St[0]+vt)}gt=u+m*2,vt=F*gt;for(let Rt=0;Rt<B;Rt++){let St=Z[Rt];Ct(St[0]+vt,St[1]+vt,St[2]+vt)}}else{for(let gt=0;gt<B;gt++){let vt=Z[gt];Ct(vt[2],vt[1],vt[0])}for(let gt=0;gt<B;gt++){let vt=Z[gt];Ct(vt[0]+F*u,vt[1]+F*u,vt[2]+F*u)}}n.addGroup(nt,i.length/3-nt,0)}function lt(){let nt=i.length/3,gt=0;j(D,gt),gt+=D.length;for(let vt=0,Rt=R.length;vt<Rt;vt++){let St=R[vt];j(St,gt),gt+=St.length}n.addGroup(nt,i.length/3-nt,1)}function j(nt,gt){let vt=nt.length;for(;--vt>=0;){let Rt=vt,St=vt-1;St<0&&(St=nt.length-1);for(let Gt=0,Ft=u+m*2;Gt<Ft;Gt++){let Lt=F*Gt,Bt=F*(Gt+1),qt=gt+Rt+Lt,V=gt+St+Lt,Ee=gt+St+Bt,se=gt+Rt+Bt;xt(qt,V,Ee,se)}}}function ut(nt,gt,vt){l.push(nt),l.push(gt),l.push(vt)}function Ct(nt,gt,vt){yt(nt),yt(gt),yt(vt);let Rt=i.length/3,St=y.generateTopUV(n,i,Rt-3,Rt-2,Rt-1);_t(St[0]),_t(St[1]),_t(St[2])}function xt(nt,gt,vt,Rt){yt(nt),yt(gt),yt(Rt),yt(gt),yt(vt),yt(Rt);let St=i.length/3,Gt=y.generateSideWallUV(n,i,St-6,St-3,St-2,St-1);_t(Gt[0]),_t(Gt[1]),_t(Gt[3]),_t(Gt[1]),_t(Gt[2]),_t(Gt[3])}function yt(nt){i.push(l[nt*3+0]),i.push(l[nt*3+1]),i.push(l[nt*3+2])}function _t(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return c0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new wh[i.type]().fromJSON(i)),new s(n,t.options)}},l0={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new Pt(r,a),new Pt(o,l),new Pt(c,u)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Pt(a,1-l),new Pt(c,1-h),new Pt(d,1-p),new Pt(x,1-g)]:[new Pt(o,1-l),new Pt(u,1-h),new Pt(f,1-p),new Pt(m,1-g)]}};function c0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Is=class s extends Qo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Ze=class s extends he{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=t/o,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let y=g*d-a;for(let w=0;w<c;w++){let S=w*h-r;p.push(S,-y,0),x.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let w=y+c*g,S=y+c*(g+1),E=y+1+c*(g+1),b=y+1+c*g;f.push(w,S,b),f.push(S,E,b)}this.setIndex(f),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var va=class s extends he{constructor(t=new Mi([new Pt(0,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qt(i,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(a,2));function c(u){let h=i.length/3,d=u.extractPoints(e),f=d.shape,p=d.holes;En.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];En.isClockWise(y)===!0&&(p[m]=y.reverse())}let x=En.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){let y=f[m];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){let y=x[m],w=y[0]+h,S=y[1]+h,E=y[2]+h;n.push(w,S,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return h0(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function h0(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var _a=class s extends he{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new H,d=new H,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],w=g/n,S=a+w*o,E=t*Math.cos(S),b=Math.sqrt(t*t-E*E),v=0;g===0&&a===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let I=M/e,_=i+I*r;h.x=-b*Math.cos(_),h.y=E,h.z=b*Math.sin(_),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(I+v,1-w),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let w=u[g][y+1],S=u[g][y],E=u[g+1][y],b=u[g+1][y+1];(g!==0||a>0)&&f.push(w,S,b),(g!==n-1||l<Math.PI)&&f.push(S,E,b)}this.setIndex(f),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ya=class s extends he{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],h=[],d=new H,f=new H,p=new H;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let y=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/i),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,y=(i+1)*(x-1)+m-1,w=(i+1)*(x-1)+m,S=(i+1)*x+m;l.push(g,y,S),l.push(y,w,S)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Us(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(qf(i))i.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(qf(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function _n(s){let t={};for(let e=0;e<s.length;e++){let n=Us(s[e]);for(let i in n)t[i]=n[i]}return t}function qf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function u0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function su(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var kd={clone:Us,merge:_n},f0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f0,this.fragmentShader=d0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=u0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Pt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(i.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},al=class extends ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ol=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ll=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ar(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ro(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ns=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends ns{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yh,endingEnd:yh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mh:r=t,o=2*e-n;break;case bh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mh:a=t,l=2*n-e;break;case bh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,w=(-1-f)*m+(1.5+f)*x+.5*p,S=f*m-f*x;for(let E=0;E!==o;++E)r[E]=g*a[u+E]+y*a[c+E]+w*a[l+E]+S*a[h+E];return r}},hl=class extends ns{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(i-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},ul=class extends ns{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},fl=class extends ns{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,y=h[g],w=h[g+1],S=t*d+p*2,E=u[S],b=u[S+1],v=m0(n,e,y,E,i);r[p]=Hd(v,x,w,b,m)}return r}};function Hd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function p0(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function m0(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Hd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=p0(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Vn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ar(e,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ar(t.times,Array),values:ar(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ro(t.settings)&&(n.settings={inTangents:ar(t.settings.inTangents,Array),outTangents:ar(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $r:e=this.InterpolantFactoryMethodDiscrete;break;case Go:e=this.InterpolantFactoryMethodLinear;break;case Lo:e=this.InterpolantFactoryMethodSmooth;break;case _h:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Lo;case this.InterpolantFactoryMethodBezier:return _h}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ro(this.settings)&&(Yf(this.settings.inTangents,t),Yf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ro(this.settings)&&(Zf(this.settings.inTangents,t),Zf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&gm(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Lo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(i)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=e[h+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ro(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Yf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Zf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Go;var is=class extends Vn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=$r;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};dl.prototype.ValueTypeName="color";var pl=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};pl.prototype.ValueTypeName="number";var ml=class extends ns{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let u=c+o;c!==u;c+=4)gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ma=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Vn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=$r;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};gl.prototype.ValueTypeName="vector";var xl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gd=new xl,vl=class{constructor(t){this.manager=t!==void 0?t:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Co=new H,Po=new gn,gi=new H,ba=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Co,Po,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Po,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Co,Po,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Po,gi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Qi=new H,$f=new Pt,Kf=new Pt,qe=class extends ba{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(qc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,$f,Kf),e.subVectors(Kf,$f)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var yr=class extends ba{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var or=-90,lr=1,Mr=class extends Pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qe(or,lr,t,e);i.layers=this.layers,this.add(i);let r=new qe(or,lr,t,e);r.layers=this.layers,this.add(r);let a=new qe(or,lr,t,e);a.layers=this.layers,this.add(a);let o=new qe(or,lr,t,e);o.layers=this.layers,this.add(o);let l=new qe(or,lr,t,e);l.layers=this.layers,this.add(l);let c=new qe(or,lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_l=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ru="\\[\\]\\.:\\/",g0=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",x0="[^"+ru.replace("\\.","")+"]",v0=/((?:WC+[\/:])*)/.source.replace("WC",au),_0=/(WCOD+)?/.source.replace("WCOD",x0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),M0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),b0=new RegExp("^"+v0+_0+y0+M0+"$"),S0=["material","materials","bones","map"],Io=["__proto__","constructor","prototype"],Rh=class{constructor(t,e,n){let i=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(g0,"")}static parseTrackName(t){let e=b0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);S0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(Io.includes(n)||Io.includes(e.objectIndex)||Io.includes(i)||Io.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=Rh;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hy=new Float32Array(1);var fu=class fu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};fu.prototype.isMatrix2=!0;var Ch=fu;function ou(s,t,e,n){let i=w0(n);switch(e){case $h:return s*t;case El:return s*t/i.components*i.byteLength;case Tl:return s*t/i.components*i.byteLength;case os:return s*t*2/i.components*i.byteLength;case Al:return s*t*2/i.components*i.byteLength;case Kh:return s*t*3/i.components*i.byteLength;case ci:return s*t*4/i.components*i.byteLength;case Rl:return s*t*4/i.components*i.byteLength;case Ta:case Aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Ll:return Math.max(s,16)*Math.max(t,8)/4;case Cl:case Il:return Math.max(s,8)*Math.max(t,8)/2;case Nl:case Dl:case Fl:case Ol:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ul:case Pa:case Bl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ql:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case $l:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case jl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ql:case tc:case ec:return Math.ceil(s/4)*Math.ceil(t/4)*16;case nc:case ic:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ia:case sc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w0(s){switch(s){case Wn:case Xh:return{byteLength:1,components:1};case Er:case qh:case li:return{byteLength:2,components:1};case Sl:case wl:return{byteLength:2,components:4};case oi:case bl:case Xn:return{byteLength:4,components:1};case Yh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hp(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function T0(s){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=s.HALF_FLOAT;else if(u instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(s.bindBuffer(u,l),d.length===0)s.bufferSubData(u,0,h);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];s.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var A0=`#ifdef USE_ALPHAHASH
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
}`,ge={alphahash_fragment:A0,alphahash_pars_fragment:R0,alphamap_fragment:C0,alphamap_pars_fragment:P0,alphatest_fragment:I0,alphatest_pars_fragment:L0,aomap_fragment:N0,aomap_pars_fragment:D0,batching_pars_vertex:U0,batching_vertex:F0,begin_vertex:O0,beginnormal_vertex:B0,bsdfs:z0,iridescence_fragment:k0,bumpmap_pars_fragment:H0,clipping_planes_fragment:G0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:W0,clipping_planes_vertex:X0,color_fragment:q0,color_pars_fragment:Y0,color_pars_vertex:Z0,color_vertex:$0,common:K0,defaultnormal_vertex:J0,displacementmap_pars_vertex:j0,displacementmap_vertex:Q0,emissivemap_fragment:tg,emissivemap_pars_fragment:eg,colorspace_fragment:ng,colorspace_pars_fragment:ig,envmap_fragment:sg,envmap_common_pars_fragment:rg,envmap_pars_fragment:ag,envmap_pars_vertex:og,envmap_physical_pars_fragment:vg,envmap_vertex:lg,fog_vertex:cg,fog_pars_vertex:hg,fog_fragment:ug,fog_pars_fragment:fg,gradientmap_pars_fragment:dg,lightmap_pars_fragment:pg,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:xg,lights_toon_fragment:_g,lights_toon_pars_fragment:yg,lights_phong_fragment:Mg,lights_phong_pars_fragment:bg,lights_physical_fragment:Sg,lights_physical_pars_fragment:wg,lights_fragment_begin:Eg,lights_fragment_maps:Tg,lights_fragment_end:Ag,lightprobes_pars_fragment:Rg,logdepthbuf_fragment:Cg,logdepthbuf_pars_fragment:Pg,logdepthbuf_pars_vertex:Ig,logdepthbuf_vertex:Lg,map_fragment:Ng,map_pars_fragment:Dg,map_particle_fragment:Ug,map_particle_pars_fragment:Fg,metalnessmap_fragment:Og,metalnessmap_pars_fragment:Bg,morphinstance_vertex:zg,morphcolor_vertex:kg,morphnormal_vertex:Hg,morphtarget_pars_vertex:Gg,morphtarget_vertex:Vg,normal_fragment_begin:Wg,normal_fragment_maps:Xg,normal_pars_fragment:qg,normal_pars_vertex:Yg,normal_vertex:Zg,normalmap_pars_fragment:$g,clearcoat_normal_fragment_begin:Kg,clearcoat_normal_fragment_maps:Jg,clearcoat_pars_fragment:jg,iridescence_pars_fragment:Qg,opaque_fragment:tx,packing:ex,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:sx,dithering_pars_fragment:rx,roughnessmap_fragment:ax,roughnessmap_pars_fragment:ox,shadowmap_pars_fragment:lx,shadowmap_pars_vertex:cx,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:fx,skinning_pars_vertex:dx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:xx,tonemapping_fragment:vx,tonemapping_pars_fragment:_x,transmission_fragment:yx,transmission_pars_fragment:Mx,uv_pars_fragment:bx,uv_pars_vertex:Sx,uv_vertex:wx,worldpos_vertex:Ex,background_vert:Tx,background_frag:Ax,backgroundCube_vert:Rx,backgroundCube_frag:Cx,cube_vert:Px,cube_frag:Ix,depth_vert:Lx,depth_frag:Nx,distance_vert:Dx,distance_frag:Ux,equirect_vert:Fx,equirect_frag:Ox,linedashed_vert:Bx,linedashed_frag:zx,meshbasic_vert:kx,meshbasic_frag:Hx,meshlambert_vert:Gx,meshlambert_frag:Vx,meshmatcap_vert:Wx,meshmatcap_frag:Xx,meshnormal_vert:qx,meshnormal_frag:Yx,meshphong_vert:Zx,meshphong_frag:$x,meshphysical_vert:Kx,meshphysical_frag:Jx,meshtoon_vert:jx,meshtoon_frag:Qx,points_vert:tv,points_frag:ev,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},Fa=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new la(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new jn(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Ls});r.uniforms.tEquirect.value=e;let a=new ee(i,r),o=e.minFilter;return e.minFilter===ki&&(e.minFilter=Je),new Mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},cc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new ee(new jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===zi||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hc(s,t,e){return new Fa(s,{minFilter:ki,generateMipmaps:t,type:li,colorSpace:Ts,depthBuffer:e})}function Ar(s,t,e){return new ln({name:s,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:cn,blending:Ls,depthTest:!1,depthWrite:!1})}function Vd(s){return Ar(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wd(s){return Ar(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var av=256,Xd=256,ov=512,mu=class{constructor(t){this._cubeMapGenerator=new cc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(rc(6/r),16),av),o=Math.min(2*a,Xd),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hc(a,!1,!1),n.texture.minFilter=Je);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=lv());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===zi||t.mapping===as?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(rc(i),Xd),ov);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function lv(){return Ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Ei={basic:{uniforms:_n([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:_n([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:_n([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:_n([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:_n([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:_n([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:_n([Ot.points,Ot.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:_n([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:_n([Ot.common,Ot.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:_n([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:_n([Ot.sprite,Ot.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:_n([Ot.common,Ot.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:_n([Ot.lights,Ot.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Ei.physical={uniforms:_n([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var oc={r:0,b:0,g:0},cv=new Vt,up=new oe;up.set(-1,0,0,0,1,0,0,0,1);function hv(s,t,e,n,i,r){let a=new Jt(0),o=i===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,p=null;function x(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let v=b.mapping;(v===zi||v===as||v===wa||v===Ea)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=t.get(b)}return b}function m(E){let b=E.background,v=f.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(E,v));let M=E.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==M){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new mu(s)),v.renderTarget=p.fromTexture(b,M,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function g(E){let b=!1,v=x(E);v===null?w(a,o):v&&v.isColor&&(w(v,1),b=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(E,b){let v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new ee(new jn(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Us(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,I,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cv.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(up),c.material.toneMapped=_e.getTransfer(v.colorSpace)!==Re,(u!==v||h!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ee(new Ze(2,2),new ln({name:"BackgroundMaterial",uniforms:Us(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=_e.getTransfer(v.colorSpace)!==Re,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,b){E.getRGB(oc,su(s)),e.buffers.color.setClear(oc.r,oc.g,oc.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,w(a,o)},render:g,addToRenderList:y,dispose:S}}function uv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(R,L,C,N,D){let z=!1,F=h(R,N,C,L);r!==F&&(r=F,c(r.object)),z=f(R,N,C,D),z&&p(R,N,C,D),D!==null&&t.update(D,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,S(R,L,C,N),D!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function u(R){return s.deleteVertexArray(R)}function h(R,L,C,N){let D=N.wireframe===!0,z=n[L.id];z===void 0&&(z={},n[L.id]=z);let F=R.isInstancedMesh===!0?R.id:0,X=z[F];X===void 0&&(X={},z[F]=X);let U=X[C.id];U===void 0&&(U={},X[C.id]=U);let O=U[D];return O===void 0&&(O=d(l()),U[D]=O),O}function d(R){let L=[],C=[],N=[];for(let D=0;D<e;D++)L[D]=0,C[D]=0,N[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:C,attributeDivisors:N,object:R,attributes:{},index:null}}function f(R,L,C,N){let D=r.attributes,z=L.attributes,F=0,X=C.getAttributes();for(let U in X)if(X[U].location>=0){let $=D[U],Y=z[U];if(Y===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),$===void 0||$.attribute!==Y||Y&&$.data!==Y.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function p(R,L,C,N){let D={},z=L.attributes,F=0,X=C.getAttributes();for(let U in X)if(X[U].location>=0){let $=z[U];$===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&($=R.instanceColor));let Y={};Y.attribute=$,$&&$.data&&(Y.data=$.data),D[U]=Y,F++}r.attributes=D,r.attributesNum=F,r.index=N}function x(){let R=r.newAttributes;for(let L=0,C=R.length;L<C;L++)R[L]=0}function m(R){g(R,0)}function g(R,L){let C=r.newAttributes,N=r.enabledAttributes,D=r.attributeDivisors;C[R]=1,N[R]===0&&(s.enableVertexAttribArray(R),N[R]=1),D[R]!==L&&(s.vertexAttribDivisor(R,L),D[R]=L)}function y(){let R=r.newAttributes,L=r.enabledAttributes;for(let C=0,N=L.length;C<N;C++)L[C]!==R[C]&&(s.disableVertexAttribArray(C),L[C]=0)}function w(R,L,C,N,D,z,F){F===!0?s.vertexAttribIPointer(R,L,C,D,z):s.vertexAttribPointer(R,L,C,N,D,z)}function S(R,L,C,N){x();let D=N.attributes,z=C.getAttributes(),F=L.defaultAttributeValues;for(let X in z){let U=z[X];if(U.location>=0){let O=D[X];if(O===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(O=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(O=R.instanceColor)),O!==void 0){let $=O.normalized,Y=O.itemSize,Z=t.get(O);if(Z===void 0)continue;let B=Z.buffer,W=Z.type,J=Z.bytesPerElement,lt=W===s.INT||W===s.UNSIGNED_INT||O.gpuType===bl;if(O.isInterleavedBufferAttribute){let j=O.data,ut=j.isInterleavedBuffer===!0?j.stride:j.itemSize,Ct=O.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let xt=0;xt<U.locationSize;xt++)g(U.location+xt,j.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xt=0;xt<U.locationSize;xt++)m(U.location+xt);s.bindBuffer(s.ARRAY_BUFFER,B);for(let xt=0;xt<U.locationSize;xt++)w(U.location+xt,Y/U.locationSize,W,$,ut*J,(Ct+Y/U.locationSize*xt)*J,lt)}else{if(O.isInstancedBufferAttribute){for(let j=0;j<U.locationSize;j++)g(U.location+j,O.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let j=0;j<U.locationSize;j++)m(U.location+j);s.bindBuffer(s.ARRAY_BUFFER,B);for(let j=0;j<U.locationSize;j++)w(U.location+j,Y/U.locationSize,W,$,Y*J,Y/U.locationSize*j*J,lt)}}else if(F!==void 0){let $=F[X];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(U.location,$);break;case 3:s.vertexAttrib3fv(U.location,$);break;case 4:s.vertexAttrib4fv(U.location,$);break;default:s.vertexAttrib1fv(U.location,$)}}}}y()}function E(){I();for(let R in n){let L=n[R];for(let C in L){let N=L[C];for(let D in N){let z=N[D];for(let F in z)u(z[F].object),delete z[F];delete N[D]}}delete n[R]}}function b(R){if(n[R.id]===void 0)return;let L=n[R.id];for(let C in L){let N=L[C];for(let D in N){let z=N[D];for(let F in z)u(z[F].object),delete z[F];delete N[D]}}delete n[R.id]}function v(R){for(let L in n){let C=n[L];for(let N in C){let D=C[N];if(D[R.id]===void 0)continue;let z=D[R.id];for(let F in z)u(z[F].object),delete z[F];delete D[R.id]}}}function M(R){for(let L in n){let C=n[L],N=R.isInstancedMesh===!0?R.id:0,D=C[N];if(D!==void 0){for(let z in D){let F=D[z];for(let X in F)u(F[X].object),delete F[X];delete D[z]}delete C[N],Object.keys(C).length===0&&delete n[L]}}}function I(){_(),a=!0,r!==i&&(r=i,c(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:_,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function fv(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==ci&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Wn&&v!==Xn&&!M&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ie("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:S,maxSamples:E,samples:b}}function pv(s){let t=this,e=null,n=0,i=!1,r=!1,a=new ai,o=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=s.get(h);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,w=y*4,S=g.clippingState||null;l.value=S,S=u(p,d,w,f);for(let E=0;E!==w;++E)S[E]=e[E];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,S=f;w!==x;++w,S+=4)a.copy(h[w]).applyMatrix4(y,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var qd=256,mv=3,gv=20,fp=256,dp=16,xv=3,vv=new H,_v=new Jt,uc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=vv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(_v));let m=new Mr(n,i,u);return m.position.copy(o),m.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qd,rc(t))}_fromTexture(t,e){t.mapping===zi||t.mapping===as?this._setSize(t.image.length===0?qd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hc(t,!1,!1),n=Math.log2(t)-mv;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yv(),this._integrationMaterial=Mv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/dp);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-xv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(fp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=bv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function yv(){return Ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Mv(){return Ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dp}},`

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
	`)}function bv(){return Ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Sv(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===wa||f===Ea)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Fa(p.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===wa||f===Ea,x=f===zi||f===as;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new uc(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new uc(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===wa?d.mapping=zi:f===Ea&&(d.mapping=as),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function wv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&vi("WebGLRenderer: "+n+" extension not supported."),i}}}function Ev(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,w=m.count>=65535?sa:ia,S=new w(Math.ceil(y/3)*6,1),E=S.array;if(x!==null){let v=x.array;g=x.version;for(let M=0,I=0;M<y;M+=3){let _=v[M+0],R=v[M+1],L=v[M+2];E[I++]=_,E[I++]=R,E[I++]=R,E[I++]=L,E[I++]=L,E[I++]=_}}else{g=m.version;for(let v=0,M=0;v<y;v+=3){let I=v+0,_=v+1,R=v+2;E[M++]=I,E[M++]=_,E[M++]=_,E[M++]=R,E[M++]=R,E[M++]=I}}S.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,S)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Tv(s,t,e){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){s.drawElements(n,d,r,h*a),e.update(d,n,1)}function c(h,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,h*a,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Av(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Rv(s,t,e){let n=new WeakMap,i=new Le;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let I=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let S=o.attributes.position.count*w,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let b=new Float32Array(S*E*4*h),v=new ta(b,S,E,h);v.type=Xn,v.needsUpdate=!0;let M=w*4;for(let _=0;_<h;_++){let R=m[_],L=g[_],C=y[_],N=S*E*4*_;for(let D=0;D<R.count;D++){let z=D*M;f===!0&&(i.fromBufferAttribute(R,D),b[N+z+0]=i.x,b[N+z+1]=i.y,b[N+z+2]=i.z,b[N+z+3]=0),p===!0&&(i.fromBufferAttribute(L,D),b[N+z+4]=i.x,b[N+z+5]=i.y,b[N+z+6]=i.z,b[N+z+7]=0),x===!0&&(i.fromBufferAttribute(C,D),b[N+z+8]=i.x,b[N+z+9]=i.y,b[N+z+10]=i.z,b[N+z+11]=C.itemSize===4?i.w:1)}}d={count:h,texture:v,size:new Pt(S,E)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Cv(s,t,e,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Pv={[Fh]:"LINEAR_TONE_MAPPING",[Oh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[zh]:"ACES_FILMIC_TONE_MAPPING",[Hh]:"AGX_TONE_MAPPING",[Gh]:"NEUTRAL_TONE_MAPPING",[kh]:"CUSTOM_TONE_MAPPING"};function Iv(s,t,e,n,i,r){let a=new on(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new he;u.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let h=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ee(u,h),f=new yr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,w=[],S=!1,E=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let M=0;M<w.length;M++){let I=w[M];I.setSize&&I.setSize(b,v)}},this.setEffects=function(b){w=b,S=w.length>0&&w[0].isRenderPass===!0;let v=a.width,M=a.height;w.length>0&&o===null&&(o=new on(v,M,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new on(v,M,{type:li,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&w.some(_=>_.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Oi(v,M),r===!0&&(c.format=Si,c.type=Ds)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let _=0;_<w.length;_++){let R=w[_];R.setSize&&R.setSize(v,M),I&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,v){if(m||b.toneMapping===bi&&w.length===0)return!1;if(y=v,v!==null){let M=v.width,I=v.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return S===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=bi,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=g,m=!0;let v=performance.now(),M=(v-E)/1e3;E=v;let I=a,_=o;for(let R=0;R<w.length;R++){let L=w[R];L.enabled!==!1&&(L.render(b,_,I,M),L.needsSwap!==!1&&(I=_,_=_===o?l:o))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,h.defines={},_e.getTransfer(p)===Re&&(h.defines.SRGB_TRANSFER="");let R=Pv[x];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(y),b.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var pp=new Tn,mp=new Oi(1,1),gp=new ca(1),xp=new ta,vp=new qo,_p=new la,Yd=[],Zd=[],$d=new Float32Array(16),Kd=new Float32Array(9),Jd=new Float32Array(4);function Rr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Yd[i];if(r===void 0&&(r=new Float32Array(i),Yd[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function en(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function nn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function dc(s,t){let e=Zd[t];e===void 0&&(e=new Int32Array(t),Zd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Lv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Nv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;s.uniform2fv(this.addr,t),nn(e,t)}}function Dv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;s.uniform3fv(this.addr,t),nn(e,t)}}function Uv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;s.uniform4fv(this.addr,t),nn(e,t)}}function Fv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Jd.set(n),s.uniformMatrix2fv(this.addr,!1,Jd),nn(e,n)}}function Ov(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Kd.set(n),s.uniformMatrix3fv(this.addr,!1,Kd),nn(e,n)}}function Bv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;$d.set(n),s.uniformMatrix4fv(this.addr,!1,$d),nn(e,n)}}function zv(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function kv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;s.uniform2iv(this.addr,t),nn(e,t)}}function Hv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;s.uniform3iv(this.addr,t),nn(e,t)}}function Gv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;s.uniform4iv(this.addr,t),nn(e,t)}}function Vv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Wv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;s.uniform2uiv(this.addr,t),nn(e,t)}}function Xv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;s.uniform3uiv(this.addr,t),nn(e,t)}}function qv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;s.uniform4uiv(this.addr,t),nn(e,t)}}function pc(s){return s.version===0&&(s.compareFunction=tu,s.needsUpdate=!0),s}function Yv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=pc(mp):r=pp,e.setTexture2D(t||r,i)}function Zv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||vp,i)}function $v(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=pc(gp):r=_p,e.setTextureCube(t||r,i)}function Kv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||xp,i)}function Jv(s){switch(s){case 5126:return Lv;case 35664:return Nv;case 35665:return Dv;case 35666:return Uv;case 35674:return Fv;case 35675:return Ov;case 35676:return Bv;case 5124:case 35670:return zv;case 35667:case 35671:return kv;case 35668:case 35672:return Hv;case 35669:case 35673:return Gv;case 5125:return Vv;case 36294:return Wv;case 36295:return Xv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Kv}}function jv(s,t){s.uniform1fv(this.addr,t)}function Qv(s,t){let e=Rr(t,this.size,2);s.uniform2fv(this.addr,e)}function t_(s,t){let e=Rr(t,this.size,3);s.uniform3fv(this.addr,e)}function e_(s,t){let e=Rr(t,this.size,4);s.uniform4fv(this.addr,e)}function n_(s,t){let e=Rr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function i_(s,t){let e=Rr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function s_(s,t){let e=Rr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function r_(s,t){s.uniform1iv(this.addr,t)}function a_(s,t){s.uniform2iv(this.addr,t)}function o_(s,t){s.uniform3iv(this.addr,t)}function l_(s,t){s.uniform4iv(this.addr,t)}function c_(s,t){s.uniform1uiv(this.addr,t)}function h_(s,t){s.uniform2uiv(this.addr,t)}function u_(s,t){s.uniform3uiv(this.addr,t)}function f_(s,t){s.uniform4uiv(this.addr,t)}function d_(s,t,e){let n=this.cache,i=t.length,r=dc(e,i);en(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=pc(mp):a=pp;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function p_(s,t,e){let n=this.cache,i=t.length,r=dc(e,i);en(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||vp,r[a])}function m_(s,t,e){let n=this.cache,i=t.length,r=dc(e,i);en(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=pc(gp):a=_p;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function g_(s,t,e){let n=this.cache,i=t.length,r=dc(e,i);en(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||xp,r[a])}function x_(s){switch(s){case 5126:return jv;case 35664:return Qv;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}var gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jv(e.type)}},xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x_(e.type)}},vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function jd(s,t){s.seq.push(t),s.map[t.id]=t}function v_(s,t,e){let n=s.name,i=n.length;for(du.lastIndex=0;;){let r=du.exec(n),a=du.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){jd(e,c===void 0?new gu(o,s,t):new xu(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new vu(o),jd(e,h)),e=h}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);v_(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Qd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var __=37297,y_=0;function M_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var tp=new oe;function b_(s){_e._getMatrix(tp,_e.workingColorSpace,s);let t=`mat3( ${tp.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(s)){case Kr:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ep(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+M_(s.getShaderSource(t),o)}else return r}function S_(s,t){let e=b_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var w_={[Fh]:"Linear",[Oh]:"Reinhard",[Bh]:"Cineon",[zh]:"ACESFilmic",[Hh]:"AgX",[Gh]:"Neutral",[kh]:"Custom"};function E_(s,t){let e=w_[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lc=new H;function T_(){_e.getLuminanceCoefficients(lc);let s=lc.x.toFixed(4),t=lc.y.toFixed(4),e=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function R_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ua(s){return s!==""}function np(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ip(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(s){return s.replace(P_,I_)}function I_(s,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _u(e)}var L_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(s){return s.replace(L_,N_)}function N_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function rp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var D_={[Sa]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function U_(s){return D_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var F_={[as]:"ENVMAP_MODE_REFRACTION"};function O_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":F_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var B_={[Uh]:"ENVMAP_BLENDING_MULTIPLY",[vd]:"ENVMAP_BLENDING_MIX",[_d]:"ENVMAP_BLENDING_ADD"};function z_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":B_[s.combine]||"ENVMAP_BLENDING_NONE"}function k_(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=U_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=O_(e),h=z_(e),d=A_(e),f=R_(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ua).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ua).join(`
`),m.length>0&&(m+=`
`)):(x=[rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),m=[rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?ge.tonemapping_pars_fragment:"",e.toneMapping!==bi?E_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,S_("linearToOutputTexel",e.outputColorSpace),T_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ua).join(`
`)),a=_u(a),a=np(a,e),a=ip(a,e),o=_u(o),o=np(o,e),o=ip(o,e),a=sp(a),o=sp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+a,w=g+m+o,S=Qd(i,i.VERTEX_SHADER,y),E=Qd(i,i.FRAGMENT_SHADER,w);i.attachShader(p,S),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(_){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(p)||"",L=i.getShaderInfoLog(S)||"",C=i.getShaderInfoLog(E)||"",N=R.trim(),D=L.trim(),z=C.trim(),F=!0,X=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,S,E);else{let U=ep(i,S,"vertex"),O=ep(i,E,"fragment");re("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+N+`
`+U+`
`+O)}else N!==""?ie("WebGLProgram: Program Info Log:",N):(D===""||z==="")&&(X=!1);X&&(_.diagnostics={runnable:F,programLog:N,vertexShader:{log:D,prefix:x},fragmentShader:{log:z,prefix:m}})}i.deleteShader(S),i.deleteShader(E),v=new Tr(i,p),M=C_(i,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(p,__)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=E,this}var H_=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mu(t),e.set(t,n)),n}},Mu=class{constructor(t){this.id=H_++,this.code=t,this.usedTimes=0}};function G_(s){return s===os||s===Pa||s===Ia}function V_(s,t,e,n,i,r){let a=new ea,o=new yu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,I,_,R,L){let C=_.fog,N=R.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?_.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=t.get(v.envMap||D,z),X=d[v.type],U=n.precision;v.precision!==null&&(U=n.getMaxPrecision(v.precision),U!==v.precision&&ie("WebGLProgram.getParameters:",v.precision,"not supported, using",U,"instead."));let O=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,$=O!==void 0?O.length:0,Y=0;N.morphAttributes.position!==void 0&&(Y=1),N.morphAttributes.normal!==void 0&&(Y=2),N.morphAttributes.color!==void 0&&(Y=3);let Z,B,W,J;if(X){let It=Ei[X];Z=It.vertexShader,B=It.fragmentShader}else{Z=v.vertexShader,B=v.fragmentShader;let It=o.getVertexShaderStage(v),te=o.getFragmentShaderStage(v);o.update(v,It,te),W=It.id,J=te.id}let lt=s.getRenderTarget(),j=s.state.buffers.depth.getReversed(),ut=R.isInstancedMesh===!0,Ct=R.isBatchedMesh===!0,xt=!!v.map,yt=!!v.matcap,_t=!!F,nt=_t&&F.isPMREMTexture===!0,gt=!!v.aoMap,vt=!!v.lightMap,Rt=!!v.bumpMap&&v.wireframe===!1,St=!!v.normalMap,Gt=!!v.displacementMap,Ft=!!v.emissiveMap,Lt=!!v.metalnessMap,Bt=!!v.roughnessMap,qt=v.anisotropy>0,V=v.clearcoat>0,Ee=v.diffuseRoughness>0,se=v.dispersion>0,me=v.retroreflectivity>0,Et=v.iridescence>0,Wt=v.sheen>0,at=v.transmission>0,rt=qt&&!!v.anisotropyMap,A=V&&!!v.clearcoatMap,T=V&&!!v.clearcoatNormalMap,G=V&&!!v.clearcoatRoughnessMap,mt=Ee&&!!v.diffuseRoughnessMap,ot=Et&&!!v.iridescenceMap,Tt=Et&&!!v.iridescenceThicknessMap,tt=Wt&&!!v.sheenColorMap,Q=Wt&&!!v.sheenRoughnessMap,ct=!!v.specularMap,At=!!v.specularColorMap,kt=!!v.specularIntensityMap,k=at&&!!v.transmissionMap,ft=at&&!!v.thicknessMap,bt=!!v.gradientMap,wt=!!v.alphaMap,it=v.alphaTest>0,Mt=!!v.alphaHash,zt=!!v.extensions,dt=bi;v.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(dt=s.toneMapping);let Xt=nt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Nt={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:Z,fragmentShader:B,defines:v.defines,customVertexShaderID:W,customFragmentShaderID:J,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:U,batching:Ct,batchingColor:Ct&&R._colorsTexture!==null,instancing:ut,instancingColor:ut&&R.instanceColor!==null,instancingMorph:ut&&R.morphTexture!==null,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:xt,matcap:yt,envMap:_t,envMapMode:_t&&F.mapping,envMapPMREM:nt,envMapMaxLod:nt?Xt.length-1:null,envMapSize:nt?Xt[0].width:null,aoMap:gt,lightMap:vt,bumpMap:Rt,normalMap:St,displacementMap:Gt,emissiveMap:Ft,normalMapObjectSpace:St&&v.normalMapType===bd,normalMapTangentSpace:St&&v.normalMapType===Jh,packedNormalMap:St&&v.normalMapType===Jh&&G_(v.normalMap.format),metalnessMap:Lt,roughnessMap:Bt,anisotropy:qt,anisotropyMap:rt,clearcoat:V,clearcoatMap:A,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:Ee,diffuseRoughnessMap:mt,dispersion:se,retroreflection:me,iridescence:Et,iridescenceMap:ot,iridescenceThicknessMap:Tt,sheen:Wt,sheenColorMap:tt,sheenRoughnessMap:Q,specularMap:ct,specularColorMap:At,specularIntensityMap:kt,transmission:at,transmissionMap:k,thicknessMap:ft,gradientMap:bt,opaque:v.transparent===!1&&v.blending===Sr&&v.alphaToCoverage===!1,alphaMap:wt,alphaTest:it,alphaHash:Mt,combine:v.combine,mapUv:xt&&f(v.map.channel),aoMapUv:gt&&f(v.aoMap.channel),lightMapUv:vt&&f(v.lightMap.channel),bumpMapUv:Rt&&f(v.bumpMap.channel),normalMapUv:St&&f(v.normalMap.channel),displacementMapUv:Gt&&f(v.displacementMap.channel),emissiveMapUv:Ft&&f(v.emissiveMap.channel),metalnessMapUv:Lt&&f(v.metalnessMap.channel),roughnessMapUv:Bt&&f(v.roughnessMap.channel),anisotropyMapUv:rt&&f(v.anisotropyMap.channel),clearcoatMapUv:A&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(v.sheenRoughnessMap.channel),specularMapUv:ct&&f(v.specularMap.channel),specularColorMapUv:At&&f(v.specularColorMap.channel),specularIntensityMapUv:kt&&f(v.specularIntensityMap.channel),transmissionMapUv:k&&f(v.transmissionMap.channel),thicknessMapUv:ft&&f(v.thicknessMap.channel),alphaMapUv:wt&&f(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(St||qt),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(xt||wt),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&St===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:j,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:Y,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:dt,decodeVideoTexture:xt&&v.map.isVideoTexture===!0&&_e.getTransfer(v.map.colorSpace)===Re,decodeVideoTextureEmissive:Ft&&v.emissiveMap.isVideoTexture===!0&&_e.getTransfer(v.emissiveMap.colorSpace)===Re,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===xe,flipSided:v.side===cn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:zt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&v.extensions.multiDraw===!0||Ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function x(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)M.push(I),M.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(M,v),g(M,v)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function g(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let M=d[v.type],I;if(M){let _=Ei[M];I=kd.clone(_.uniforms)}else I=v.uniforms;return I}function w(v,M){let I=u.get(M);return I!==void 0?++I.usedTimes:(I=new k_(s,M,v,i),c.push(I),u.set(M,I)),I}function S(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:b}}function W_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function X_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ap(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function op(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,f,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let w=o(d,f,p,x,m,g);p.transmission>0?n.push(w):p.transparent===!0?i.push(w):e.push(w)}function c(d,f,p,x,m,g){let y=o(d,f,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function u(d,f){e.length>1&&e.sort(d||X_),n.length>1&&n.sort(f||ap),i.length>1&&i.sort(f||ap)}function h(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function q_(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new op,s.set(n,[a])):i>=r.length?(a=new op,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Y_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Jt};break;case"SpotLight":e={position:new H,direction:new H,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new H,halfWidth:new H,halfHeight:new H};break}return s[t.id]=e,e}}}function Z_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var $_=0;function K_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function J_(s){let t=new Y_,e=Z_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,r=new Vt,a=new Vt;function o(c){let u=0,h=0,d=0,f=0,p=0,x=0,m=0,g=0,y=0,w=0,S=0,E=0,b=0,v=0,M=0,I=0;c.sort(K_);for(let R=0,L=c.length;R<L;R++){let C=c[R],N=C.color,D=C.intensity,z=C.distance,F=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===os?F=C.shadow.map.texture:F=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=N.r*D,h+=N.g*D,d+=N.b*D;else if(C.isSunLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let U=C.shadow,O=e.get(C);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[p]=O,n.sunShadowMap[p]=F;let $=U.getViewportCount();for(let Y=0;Y<$;Y++)n.sunShadowMatrix[x+Y]=U.getMatrix(Y),n.sunShadowCascade[x+Y]=U._cascadeData[Y];x+=$,p++}n.sun[f]=X,f++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let U=C.shadow,O=e.get(C);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,n.directionalShadow[m]=O,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=C.shadow.matrix,E++}n.directional[m]=X,m++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(N).multiplyScalar(D),X.distance=z,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[y]=X;let U=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,U.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[y]=U.matrix,C.castShadow){let O=e.get(C);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,n.spotShadow[y]=O,n.spotShadowMap[y]=F,v++}y++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(N).multiplyScalar(D),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=X,w++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let U=C.shadow,O=e.get(C);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,O.shadowCameraNear=U.camera.near,O.shadowCameraFar=U.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=X,g++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(D),X.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[S]=X,S++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let _=n.hash;(_.sunLength!==f||_.directionalLength!==m||_.pointLength!==g||_.spotLength!==y||_.rectAreaLength!==w||_.hemiLength!==S||_.numSunShadows!==p||_.numDirectionalShadows!==E||_.numPointShadows!==b||_.numSpotShadows!==v||_.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=w,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,_.sunLength=f,_.directionalLength=m,_.pointLength=g,_.spotLength=y,_.rectAreaLength=w,_.hemiLength=S,_.numSunShadows=p,_.numDirectionalShadows=E,_.numPointShadows=b,_.numSpotShadows=v,_.numSpotMaps=M,n.version=$_++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let S=c[y];if(S.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),h++}else if(S.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),d++}else if(S.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function lp(s){let t=new J_(s),e=[],n=[],i=[];function r(h){u.camera=h,e.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),i.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function j_(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new lp(s),t.set(i,[o])):r>=a.length?(o=new lp(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Q_=`void main() {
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
}`,e1=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],n1=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],cp=new Vt,Da=new H,pu=new H;function i1(s,t,e){let n=new Rs,i=new Pt,r=new Pt,a=new Le,o=new ol,l=new ll,c={},u=e.maxTextureSize,h={[rs]:cn,[cn]:rs,[xe]:xe},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:Q_,fragmentShader:t1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new he;p.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ee(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sa;let g=this.type;this.render=function(b,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Qf&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sa);let I=s.getRenderTarget(),_=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Ls),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let C=g!==this.type;C&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(D=>D.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,D=b.length;N<D;N++){let z=b[N],F=z.shadow;if(F===void 0){ie("WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let X=F.getFrameExtents();i.multiply(X),r.copy(F.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/X.x),i.x=r.x*X.x,F.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/X.y),i.y=r.y*X.y,F.mapSize.y=r.y));let U=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=U,F.map===null||C===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===br){if(z.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new on(i.x,i.y,{format:os,type:li,minFilter:Je,magFilter:Je,generateMipmaps:!1}),F.map.texture.name=z.name+".shadowMap",F.map.depthTexture=new Oi(i.x,i.y,Xn),F.map.depthTexture.name=z.name+".shadowMapDepth",F.map.depthTexture.format=_i,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ge,F.map.depthTexture.magFilter=Ge}else z.isPointLight?(F.map=new Fa(i.x),F.map.depthTexture=new ca(i.x,oi)):(F.map=new on(i.x,i.y),F.map.depthTexture=new Oi(i.x,i.y,oi)),F.map.depthTexture.name=z.name+".shadowMap",F.map.depthTexture.format=_i,this.type===Sa?(F.map.depthTexture.compareFunction=U?Qh:jh,F.map.depthTexture.minFilter=Je,F.map.depthTexture.magFilter=Je):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ge,F.map.depthTexture.magFilter=Ge);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);let O=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();z.isPointLight!==!0&&F.updateMatrices(z,M);let $=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:M.layers;for(let Y=0;Y<O;Y++){let Z=F.getCamera(Y);if(z.isPointLight){let B=F.camera,W=F.matrix,J=z.distance||B.far;J!==B.far&&(B.far=J,B.updateProjectionMatrix()),Da.setFromMatrixPosition(z.matrixWorld),B.position.copy(Da),pu.copy(B.position),pu.add(e1[Y]),B.up.copy(n1[Y]),B.lookAt(pu),B.updateMatrixWorld(),W.makeTranslation(-Da.x,-Da.y,-Da.z),cp.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),F._frustum.setFromProjectionMatrix(cp,B.coordinateSystem,B.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,Y),s.clear();else{Y===0&&(s.setRenderTarget(F.map),s.clear());let B=F.getViewport(Y);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),L.viewport(a)}n=F.getFrustum(Y),S(v,M,Z,z,$,this.type)}F.isPointLightShadow!==!0&&this.type===br&&y(F,M),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(I,_,R)};function y(b,v){let M=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new on(i.x,i.y,{format:os,type:li}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(v,null,M,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(v,null,M,f,x,null)}function w(b,v,M,I){let _=null,R=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)_=R;else if(_=M.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=_.uuid,C=v.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let D=N[C];D===void 0&&(D=_.clone(),N[C]=D,v.addEventListener("dispose",E)),_=D}if(_.visible=v.visible,_.wireframe=v.wireframe,I===br?_.side=v.shadowSide!==null?v.shadowSide:v.side:_.side=v.shadowSide!==null?v.shadowSide:h[v.side],_.alphaMap=v.alphaMap,_.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,_.map=v.map,_.clipShadows=v.clipShadows,_.clippingPlanes=v.clippingPlanes,_.clipIntersection=v.clipIntersection,_.displacementMap=v.displacementMap,_.displacementScale=v.displacementScale,_.displacementBias=v.displacementBias,_.wireframeLinewidth=v.wireframeLinewidth,_.linewidth=v.linewidth,M.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=s.properties.get(_);L.light=M}return _}function S(b,v,M,I,_,R){if(b.visible===!1)return;if(b.layers.test(_)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===br)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let N=t.update(b),D=b.material;if(Array.isArray(D)){let z=N.groups;for(let F=0,X=z.length;F<X;F++){let U=z[F],O=D[U.materialIndex];if(O&&O.visible){let $=w(b,O,I,R);b.onBeforeShadow(s,b,v,M,N,$,U),s.renderBufferDirect(M,null,N,$,b,U),b.onAfterShadow(s,b,v,M,N,$,U)}}}else if(D.visible){let z=w(b,D,I,R);b.onBeforeShadow(s,b,v,M,N,z,null),s.renderBufferDirect(M,null,N,z,b,null),b.onAfterShadow(s,b,v,M,N,z,null)}}let C=b.children;for(let N=0,D=C.length;N<D;N++)S(C[N],v,M,I,_,R)}function E(b){b.target.removeEventListener("dispose",E);for(let M in c){let I=c[M],_=b.target.uuid;_ in I&&(I[_].dispose(),delete I[_])}}}function s1(s,t){function e(){let k=!1,ft=new Le,bt=null,wt=new Le(0,0,0,0);return{setMask:function(it){bt!==it&&!k&&(s.colorMask(it,it,it,it),bt=it)},setLocked:function(it){k=it},setClear:function(it,Mt,zt,dt,Xt){Xt===!0&&(it*=dt,Mt*=dt,zt*=dt),ft.set(it,Mt,zt,dt),wt.equals(ft)===!1&&(s.clearColor(it,Mt,zt,dt),wt.copy(ft))},reset:function(){k=!1,bt=null,wt.set(-1,0,0,0)}}}function n(){let k=!1,ft=!1,bt=null,wt=null,it=null;return{setReversed:function(Mt){if(ft!==Mt){let zt=t.get("EXT_clip_control");Mt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),ft=Mt;let dt=it;it=null,this.setClear(dt)}},getReversed:function(){return ft},setTest:function(Mt){Mt?j(s.DEPTH_TEST):ut(s.DEPTH_TEST)},setMask:function(Mt){bt!==Mt&&!k&&(s.depthMask(Mt),bt=Mt)},setFunc:function(Mt){if(ft&&(Mt=Ld[Mt]),wt!==Mt){switch(Mt){case Do:s.depthFunc(s.NEVER);break;case Uo:s.depthFunc(s.ALWAYS);break;case Fo:s.depthFunc(s.LESS);break;case hr:s.depthFunc(s.LEQUAL);break;case Oo:s.depthFunc(s.EQUAL);break;case Bo:s.depthFunc(s.GEQUAL);break;case zo:s.depthFunc(s.GREATER);break;case ko:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}wt=Mt}},setLocked:function(Mt){k=Mt},setClear:function(Mt){it!==Mt&&(it=Mt,ft&&(Mt=1-Mt),s.clearDepth(Mt))},reset:function(){k=!1,bt=null,wt=null,it=null,ft=!1}}}function i(){let k=!1,ft=null,bt=null,wt=null,it=null,Mt=null,zt=null,dt=null,Xt=null;return{setTest:function(Nt){k||(Nt?j(s.STENCIL_TEST):ut(s.STENCIL_TEST))},setMask:function(Nt){ft!==Nt&&!k&&(s.stencilMask(Nt),ft=Nt)},setFunc:function(Nt,It,te){(bt!==Nt||wt!==It||it!==te)&&(s.stencilFunc(Nt,It,te),bt=Nt,wt=It,it=te)},setOp:function(Nt,It,te){(Mt!==Nt||zt!==It||dt!==te)&&(s.stencilOp(Nt,It,te),Mt=Nt,zt=It,dt=te)},setLocked:function(Nt){k=Nt},setClear:function(Nt){Xt!==Nt&&(s.clearStencil(Nt),Xt=Nt)},reset:function(){k=!1,ft=null,bt=null,wt=null,it=null,Mt=null,zt=null,dt=null,Xt=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,w=null,S=null,E=null,b=null,v=null,M=new Jt(0,0,0),I=0,_=!1,R=null,L=null,C=null,N=null,D=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=X>=1):U.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=X>=2);let O=null,$={},Y=s.getParameter(s.SCISSOR_BOX),Z=s.getParameter(s.VIEWPORT),B=new Le().fromArray(Y),W=new Le().fromArray(Z);function J(k,ft,bt,wt){let it=new Uint8Array(4),Mt=s.createTexture();s.bindTexture(k,Mt),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<bt;zt++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(ft,0,s.RGBA,1,1,wt,0,s.RGBA,s.UNSIGNED_BYTE,it):s.texImage2D(ft+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,it);return Mt}let lt={};lt[s.TEXTURE_2D]=J(s.TEXTURE_2D,s.TEXTURE_2D,1),lt[s.TEXTURE_CUBE_MAP]=J(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[s.TEXTURE_2D_ARRAY]=J(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),lt[s.TEXTURE_3D]=J(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(s.DEPTH_TEST),a.setFunc(hr),St(!1),Gt(Ph),j(s.CULL_FACE),vt(Ls);function j(k){u[k]!==!0&&(s.enable(k),u[k]=!0)}function ut(k){u[k]!==!1&&(s.disable(k),u[k]=!1)}function Ct(k,ft){return k===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===ft&&d[s.READ_FRAMEBUFFER]===ft?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ft),d[s.DRAW_FRAMEBUFFER]=ft,d[s.READ_FRAMEBUFFER]=ft,!0):d[k]===ft?!1:(s.bindFramebuffer(k,ft),d[k]=ft,!0)}function xt(k){return k===s.FRAMEBUFFER&&(k=s.DRAW_FRAMEBUFFER),d[k]||null}function yt(k,ft){let bt=p,wt=!1;if(k){bt=f.get(ft),bt===void 0&&(bt=[],f.set(ft,bt));let it=k.textures;if(bt.length!==it.length||bt[0]!==s.COLOR_ATTACHMENT0){for(let Mt=0,zt=it.length;Mt<zt;Mt++)bt[Mt]=s.COLOR_ATTACHMENT0+Mt;bt.length=it.length,wt=!0}}else bt[0]!==s.BACK&&(bt[0]=s.BACK,wt=!0);wt&&s.drawBuffers(bt)}function _t(k){return x!==k?(s.useProgram(k),x=k,!0):!1}let nt={[Ns]:s.FUNC_ADD,[ed]:s.FUNC_SUBTRACT,[nd]:s.FUNC_REVERSE_SUBTRACT};nt[id]=s.MIN,nt[sd]=s.MAX;let gt={[rd]:s.ZERO,[ad]:s.ONE,[od]:s.SRC_COLOR,[Nh]:s.SRC_ALPHA,[dd]:s.SRC_ALPHA_SATURATE,[ud]:s.DST_COLOR,[cd]:s.DST_ALPHA,[ld]:s.ONE_MINUS_SRC_COLOR,[Dh]:s.ONE_MINUS_SRC_ALPHA,[fd]:s.ONE_MINUS_DST_COLOR,[hd]:s.ONE_MINUS_DST_ALPHA,[pd]:s.CONSTANT_COLOR,[md]:s.ONE_MINUS_CONSTANT_COLOR,[gd]:s.CONSTANT_ALPHA,[xd]:s.ONE_MINUS_CONSTANT_ALPHA};function vt(k,ft,bt,wt,it,Mt,zt,dt,Xt,Nt){if(k===Ls){m===!0&&(ut(s.BLEND),m=!1);return}if(m===!1&&(j(s.BLEND),m=!0),k!==td){if(k!==g||Nt!==_){if((y!==Ns||E!==Ns)&&(s.blendEquation(s.FUNC_ADD),y=Ns,E=Ns),Nt)switch(k){case Sr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wr:s.blendFunc(s.ONE,s.ONE);break;case Ih:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Lh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:re("WebGLState: Invalid blending: ",k);break}else switch(k){case Sr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ih:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",k);break}w=null,S=null,b=null,v=null,M.set(0,0,0),I=0,g=k,_=Nt}return}it=it||ft,Mt=Mt||bt,zt=zt||wt,(ft!==y||it!==E)&&(s.blendEquationSeparate(nt[ft],nt[it]),y=ft,E=it),(bt!==w||wt!==S||Mt!==b||zt!==v)&&(s.blendFuncSeparate(gt[bt],gt[wt],gt[Mt],gt[zt]),w=bt,S=wt,b=Mt,v=zt),(dt.equals(M)===!1||Xt!==I)&&(s.blendColor(dt.r,dt.g,dt.b,Xt),M.copy(dt),I=Xt),g=k,_=!1}function Rt(k,ft){k.side===xe?ut(s.CULL_FACE):j(s.CULL_FACE);let bt=k.side===cn;ft&&(bt=!bt),St(bt),k.blending===Sr&&k.transparent===!1?vt(Ls):vt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let wt=k.stencilWrite;o.setTest(wt),wt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Lt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?j(s.SAMPLE_ALPHA_TO_COVERAGE):ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function St(k){R!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),R=k)}function Gt(k){k!==Jf?(j(s.CULL_FACE),k!==L&&(k===Ph?s.cullFace(s.BACK):k===jf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ut(s.CULL_FACE),L=k}function Ft(k){k!==C&&(F&&s.lineWidth(k),C=k)}function Lt(k,ft,bt){k?(j(s.POLYGON_OFFSET_FILL),(N!==ft||D!==bt)&&(N=ft,D=bt,a.getReversed()&&(ft=-ft,bt=-bt),s.polygonOffset(ft,bt))):ut(s.POLYGON_OFFSET_FILL)}function Bt(k){k?j(s.SCISSOR_TEST):ut(s.SCISSOR_TEST)}function qt(k){k===void 0&&(k=s.TEXTURE0+z-1),O!==k&&(s.activeTexture(k),O=k)}function V(k,ft,bt){bt===void 0&&(O===null?bt=s.TEXTURE0+z-1:bt=O);let wt=$[bt];wt===void 0&&(wt={type:void 0,texture:void 0},$[bt]=wt),(wt.type!==k||wt.texture!==ft)&&(O!==bt&&(s.activeTexture(bt),O=bt),s.bindTexture(k,ft||lt[k]),wt.type=k,wt.texture=ft)}function Ee(){let k=$[O];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function se(){try{s.compressedTexImage2D(...arguments)}catch(k){re("WebGLState:",k)}}function me(){try{s.compressedTexImage3D(...arguments)}catch(k){re("WebGLState:",k)}}function Et(){try{s.texSubImage2D(...arguments)}catch(k){re("WebGLState:",k)}}function Wt(){try{s.texSubImage3D(...arguments)}catch(k){re("WebGLState:",k)}}function at(){try{s.compressedTexSubImage2D(...arguments)}catch(k){re("WebGLState:",k)}}function rt(){try{s.compressedTexSubImage3D(...arguments)}catch(k){re("WebGLState:",k)}}function A(){try{s.texStorage2D(...arguments)}catch(k){re("WebGLState:",k)}}function T(){try{s.texStorage3D(...arguments)}catch(k){re("WebGLState:",k)}}function G(){try{s.texImage2D(...arguments)}catch(k){re("WebGLState:",k)}}function mt(){try{s.texImage3D(...arguments)}catch(k){re("WebGLState:",k)}}function ot(k){return h[k]!==void 0?h[k]:s.getParameter(k)}function Tt(k,ft){h[k]!==ft&&(s.pixelStorei(k,ft),h[k]=ft)}function tt(k){B.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),B.copy(k))}function Q(k){W.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),W.copy(k))}function ct(k,ft){let bt=c.get(ft);bt===void 0&&(bt=new WeakMap,c.set(ft,bt));let wt=bt.get(k);wt===void 0&&(wt=s.getUniformBlockIndex(ft,k.name),s.uniformBlockBinding(ft,wt,wt),bt.set(k,wt))}function At(k,ft,bt){let it=c.get(ft).get(k);l[it]!==bt&&(s.bindBufferBase(s.UNIFORM_BUFFER,it,bt),l[it]=bt)}function kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},O=null,$={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,w=null,S=null,E=null,b=null,v=null,M=new Jt(0,0,0),I=0,_=!1,R=null,L=null,C=null,N=null,D=null,B.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:ut,bindFramebuffer:Ct,getBoundFramebuffer:xt,drawBuffers:yt,useProgram:_t,setBlending:vt,setMaterial:Rt,setFlipSided:St,setCullFace:Gt,setLineWidth:Ft,setPolygonOffset:Lt,setScissorTest:Bt,activeTexture:qt,bindTexture:V,unbindTexture:Ee,compressedTexImage2D:se,compressedTexImage3D:me,texImage2D:G,texImage3D:mt,pixelStorei:Tt,getParameter:ot,updateUBOMapping:ct,uniformBlockBinding:At,texStorage2D:A,texStorage3D:T,texSubImage2D:Et,texSubImage3D:Wt,compressedTexSubImage2D:at,compressedTexSubImage3D:rt,scissor:tt,viewport:Q,reset:kt}}function r1(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,T){return m?new OffscreenCanvas(A,T):jr("canvas")}function y(A,T,G){let mt=1,ot=rt(A);if((ot.width>G||ot.height>G)&&(mt=G/Math.max(ot.width,ot.height)),mt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Tt=Math.floor(mt*ot.width),tt=Math.floor(mt*ot.height);d===void 0&&(d=g(Tt,tt));let Q=T?g(Tt,tt):d;return Q.width=Tt,Q.height=tt,Q.getContext("2d").drawImage(A,0,0,Tt,tt),ie("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Tt+"x"+tt+")."),Q}else return"data"in A&&ie("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),A;return A}function w(A){return A.type===Xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function S(A){s.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(A,T,G,mt,ot,Tt=!1){if(A!==null){if(s[A]!==void 0)return s[A];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let tt;mt&&(tt=t.get("EXT_texture_norm16"),tt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===s.RED&&(G===s.FLOAT&&(Q=s.R32F),G===s.HALF_FLOAT&&(Q=s.R16F),G===s.UNSIGNED_BYTE&&(Q=s.R8),G===s.UNSIGNED_SHORT&&tt&&(Q=tt.R16_EXT),G===s.SHORT&&tt&&(Q=tt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.R8UI),G===s.UNSIGNED_SHORT&&(Q=s.R16UI),G===s.UNSIGNED_INT&&(Q=s.R32UI),G===s.BYTE&&(Q=s.R8I),G===s.SHORT&&(Q=s.R16I),G===s.INT&&(Q=s.R32I)),T===s.RG&&(G===s.FLOAT&&(Q=s.RG32F),G===s.HALF_FLOAT&&(Q=s.RG16F),G===s.UNSIGNED_BYTE&&(Q=s.RG8),G===s.UNSIGNED_SHORT&&tt&&(Q=tt.RG16_EXT),G===s.SHORT&&tt&&(Q=tt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.RG8UI),G===s.UNSIGNED_SHORT&&(Q=s.RG16UI),G===s.UNSIGNED_INT&&(Q=s.RG32UI),G===s.BYTE&&(Q=s.RG8I),G===s.SHORT&&(Q=s.RG16I),G===s.INT&&(Q=s.RG32I)),T===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),G===s.UNSIGNED_INT&&(Q=s.RGB32UI),G===s.BYTE&&(Q=s.RGB8I),G===s.SHORT&&(Q=s.RGB16I),G===s.INT&&(Q=s.RGB32I)),T===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),G===s.UNSIGNED_INT&&(Q=s.RGBA32UI),G===s.BYTE&&(Q=s.RGBA8I),G===s.SHORT&&(Q=s.RGBA16I),G===s.INT&&(Q=s.RGBA32I)),T===s.RGB&&(G===s.UNSIGNED_SHORT&&tt&&(Q=tt.RGB16_EXT),G===s.SHORT&&tt&&(Q=tt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),T===s.RGBA){let ct=Tt?Kr:_e.getTransfer(ot);G===s.FLOAT&&(Q=s.RGBA32F),G===s.HALF_FLOAT&&(Q=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Q=ct===Re?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&tt&&(Q=tt.RGBA16_EXT),G===s.SHORT&&tt&&(Q=tt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(A,T){let G;return A?T===null||T===oi||T===Ds?G=s.DEPTH24_STENCIL8:T===Xn?G=s.DEPTH32F_STENCIL8:T===Er&&(G=s.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===oi||T===Ds?G=s.DEPTH_COMPONENT24:T===Xn?G=s.DEPTH_COMPONENT32F:T===Er&&(G=s.DEPTH_COMPONENT16),G}function M(A,T){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ge&&A.minFilter!==Je?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function I(A){let T=new WeakRef(A);n.get(A).__ref=T,p.add(T),x.register(A,T,T)}function _(A){let T=n.get(A).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function R(A){C(A.target)}function L(A){N(A.target)}function C(A){A.removeEventListener("dispose",R),_(A),z(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function N(A){A.removeEventListener("dispose",L),_(A),X(A)}function D(){for(let A of p){let T=A.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):C(T))}p.clear(),h.clear()}function z(A){let T=n.get(A);if(T.__webglInit===void 0)return;let G=A.source,mt=f.get(G);if(mt){let ot=mt[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&F(A),Object.keys(mt).length===0&&f.delete(G)}n.remove(A)}function F(A){let T=n.get(A);s.deleteTexture(T.__webglTexture);let G=A.source,mt=f.get(G);delete mt[T.__cacheKey],a.memory.textures--}function X(A){let T=n.get(A);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&C(G),A.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(T.__webglFramebuffer[ot]))for(let Tt=0;Tt<T.__webglFramebuffer[ot].length;Tt++)s.deleteFramebuffer(T.__webglFramebuffer[ot][Tt]);else s.deleteFramebuffer(T.__webglFramebuffer[ot]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ot])}else{if(Array.isArray(T.__webglFramebuffer))for(let ot=0;ot<T.__webglFramebuffer.length;ot++)s.deleteFramebuffer(T.__webglFramebuffer[ot]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ot=0;ot<T.__webglColorRenderbuffer.length;ot++)T.__webglColorRenderbuffer[ot]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ot]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let mt=A.textures;for(let ot=0,Tt=mt.length;ot<Tt;ot++){let tt=n.get(mt[ot]);tt.__webglTexture&&(s.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(mt[ot])}n.remove(A)}let U=0;function O(){U=0}function $(){return U}function Y(A){U=A}function Z(){let A=U;return A>=i.maxTextures&&ie("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),U+=1,A}function B(A){let T=[];return T.push(A.wrapS),T.push(A.wrapT),T.push(A.wrapR||0),T.push(A.magFilter),T.push(A.minFilter),T.push(A.anisotropy),T.push(A.internalFormat),T.push(A.format),T.push(A.type),T.push(A.generateMipmaps),T.push(A.mipmapsAutoUpdate),T.push(A.premultiplyAlpha),T.push(A.flipY),T.push(A.unpackAlignment),T.push(A.colorSpace),T.join()}function W(A,T){let G=n.get(A);if(A.isVideoTexture&&Wt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let mt=A.image;if(mt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(G,A,T);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+T)}function J(A,T){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){vt(G,A,T);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+T)}function lt(A,T){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){vt(G,A,T);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+T)}function j(A,T){let G=n.get(A);if(A.version>0&&G.__version!==A.version){Rt(G,A,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+T)}let ut={[ur]:s.REPEAT,[xi]:s.CLAMP_TO_EDGE,[Ho]:s.MIRRORED_REPEAT},Ct={[Ge]:s.NEAREST,[Ml]:s.NEAREST_MIPMAP_NEAREST,[Wh]:s.NEAREST_MIPMAP_LINEAR,[Je]:s.LINEAR,[yd]:s.LINEAR_MIPMAP_NEAREST,[ki]:s.LINEAR_MIPMAP_LINEAR},xt={[wd]:s.NEVER,[tu]:s.ALWAYS,[Ed]:s.LESS,[jh]:s.LEQUAL,[Td]:s.EQUAL,[Qh]:s.GEQUAL,[Ad]:s.GREATER,[Rd]:s.NOTEQUAL};function yt(A,T){let G=T.magFilter,mt=T.minFilter;if(T.type===Xn&&T.format!==_i&&T.format!==Si&&t.has("OES_texture_float_linear")===!1&&((G!==Ge||mt!==Ge&&mt!==Ml)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ge,mt=mt!==Ge&&mt!==Je&&T.mipmaps.length>0?Ml:Ge),s.texParameteri(A,s.TEXTURE_WRAP_S,ut[T.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,ut[T.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,ut[T.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Ct[G]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Ct[mt]),T.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,xt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ge||T.minFilter!==Wh&&T.minFilter!==ki||T.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function _t(A,T){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",R),I(T));let mt=T.source,ot=f.get(mt);ot===void 0&&(ot={},f.set(mt,ot));let Tt=B(T);if(Tt!==A.__cacheKey){ot[Tt]===void 0&&(ot[Tt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ot[Tt].usedTimes++;let tt=ot[A.__cacheKey];tt!==void 0&&(ot[A.__cacheKey].usedTimes--,tt.usedTimes===0&&F(T)),A.__cacheKey=Tt,A.__webglTexture=ot[Tt].texture}return G}function nt(A,T,G){return Math.floor(Math.floor(A/G)/T)}function gt(A,T,G,mt){let Tt=A.updateRanges;if(Tt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,G,mt,T.data);else{Tt.sort((kt,k)=>kt.start-k.start);let tt=0;for(let kt=1;kt<Tt.length;kt++){let k=Tt[tt],ft=Tt[kt],bt=k.start+k.count,wt=nt(ft.start,T.width,4),it=nt(k.start,T.width,4);ft.start<=bt+1&&wt===it&&nt(ft.start+ft.count-1,T.width,4)===wt?k.count=Math.max(k.count,ft.start+ft.count-k.start):(++tt,Tt[tt]=ft)}Tt.length=tt+1;let Q=e.getParameter(s.UNPACK_ROW_LENGTH),ct=e.getParameter(s.UNPACK_SKIP_PIXELS),At=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let kt=0,k=Tt.length;kt<k;kt++){let ft=Tt[kt],bt=Math.floor(ft.start/4),wt=Math.ceil(ft.count/4),it=bt%T.width,Mt=Math.floor(bt/T.width),zt=wt,dt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(s.TEXTURE_2D,0,it,Mt,zt,dt,G,mt,T.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(s.UNPACK_SKIP_ROWS,At)}}function vt(A,T,G){let mt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(mt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(mt=s.TEXTURE_3D);let ot=_t(A,T),Tt=T.source;e.bindTexture(mt,A.__webglTexture,s.TEXTURE0+G);let tt=n.get(Tt);if(Tt.version!==tt.__version||ot===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let dt=_e.getPrimaries(_e.workingColorSpace),Xt=T.colorSpace===Hi?null:_e.getPrimaries(T.colorSpace),Nt=T.colorSpace===Hi||dt===Xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let ct=y(T.image,!1,i.maxTextureSize);ct=at(T,ct);let At=r.convert(T.format,T.colorSpace),kt=r.convert(T.type),k=b(T.internalFormat,At,kt,T.normalized,T.colorSpace,T.isVideoTexture);yt(mt,T);let ft,bt=T.mipmaps,wt=T.isVideoTexture!==!0,it=tt.__version===void 0||ot===!0,Mt=Tt.dataReady,zt=M(T,ct);if(T.isDepthTexture)k=v(T.format===Si,T.type),it&&(wt?e.texStorage2D(s.TEXTURE_2D,1,k,ct.width,ct.height):e.texImage2D(s.TEXTURE_2D,0,k,ct.width,ct.height,0,At,kt,null));else if(T.isDataTexture)if(bt.length>0){wt&&it&&e.texStorage2D(s.TEXTURE_2D,zt,k,bt[0].width,bt[0].height);for(let dt=0,Xt=bt.length;dt<Xt;dt++)ft=bt[dt],wt?Mt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,ft.width,ft.height,At,kt,ft.data):e.texImage2D(s.TEXTURE_2D,dt,k,ft.width,ft.height,0,At,kt,ft.data);T.generateMipmaps=!1}else wt?(it&&e.texStorage2D(s.TEXTURE_2D,zt,k,ct.width,ct.height),Mt&&gt(T,ct,At,kt)):e.texImage2D(s.TEXTURE_2D,0,k,ct.width,ct.height,0,At,kt,ct.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){wt&&it&&e.texStorage3D(s.TEXTURE_2D_ARRAY,zt,k,bt[0].width,bt[0].height,ct.depth);for(let dt=0,Xt=bt.length;dt<Xt;dt++)if(ft=bt[dt],T.format!==ci)if(At!==null)if(wt){if(Mt)if(T.layerUpdates.size>0){let Nt=ou(ft.width,ft.height,T.format,T.type);for(let It of T.layerUpdates){let te=ft.data.subarray(It*Nt/ft.data.BYTES_PER_ELEMENT,(It+1)*Nt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,It,ft.width,ft.height,1,At,te)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,0,ft.width,ft.height,ct.depth,At,ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,dt,k,ft.width,ft.height,ct.depth,0,ft.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,0,ft.width,ft.height,ct.depth,At,kt,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,dt,k,ft.width,ft.height,ct.depth,0,At,kt,ft.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{wt&&it&&e.texStorage2D(s.TEXTURE_2D,zt,k,bt[0].width,bt[0].height);for(let dt=0,Xt=bt.length;dt<Xt;dt++)ft=bt[dt],T.format!==ci?At!==null?wt?Mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,dt,0,0,ft.width,ft.height,At,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,dt,k,ft.width,ft.height,0,ft.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Mt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,ft.width,ft.height,At,kt,ft.data):e.texImage2D(s.TEXTURE_2D,dt,k,ft.width,ft.height,0,At,kt,ft.data)}else if(T.isDataArrayTexture)if(wt){if(it&&e.texStorage3D(s.TEXTURE_2D_ARRAY,zt,k,ct.width,ct.height,ct.depth),Mt)if(T.layerUpdates.size>0){let dt=ou(ct.width,ct.height,T.format,T.type);for(let Xt of T.layerUpdates){let Nt=ct.data.subarray(Xt*dt/ct.data.BYTES_PER_ELEMENT,(Xt+1)*dt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Xt,ct.width,ct.height,1,At,kt,Nt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,At,kt,ct.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,k,ct.width,ct.height,ct.depth,0,At,kt,ct.data);else if(T.isData3DTexture)wt?(it&&e.texStorage3D(s.TEXTURE_3D,zt,k,ct.width,ct.height,ct.depth),Mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,At,kt,ct.data)):e.texImage3D(s.TEXTURE_3D,0,k,ct.width,ct.height,ct.depth,0,At,kt,ct.data);else if(T.isFramebufferTexture){if(it)if(wt)e.texStorage2D(s.TEXTURE_2D,zt,k,ct.width,ct.height);else{let dt=ct.width,Xt=ct.height;for(let Nt=0;Nt<zt;Nt++)e.texImage2D(s.TEXTURE_2D,Nt,k,dt,Xt,0,At,kt,null),dt>>=1,Xt>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let dt=s.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==dt){dt.appendChild(ct),h.add(T),dt.onpaint=te=>{let Te=te.changedElements;for(let je of h)Te.includes(je.image)&&(je.needsUpdate=!0)},dt.requestPaint();return}let Xt;try{Xt=dt.getElementImageDefaultSize(ct)}catch(te){if(te.name!=="InvalidStateError")throw te;dt.requestPaint();return}let Nt=Math.ceil(Xt.width),It=Math.ceil(Xt.height);if(Nt===0||It===0)return;(it||A.__width!==Nt||A.__height!==It)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Nt,It,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=Nt,A.__height=It),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ct,{width:Nt,height:It}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(bt.length>0){if(wt&&it){let dt=rt(bt[0]);e.texStorage2D(s.TEXTURE_2D,zt,k,dt.width,dt.height)}for(let dt=0,Xt=bt.length;dt<Xt;dt++)ft=bt[dt],wt?Mt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,At,kt,ft):e.texImage2D(s.TEXTURE_2D,dt,k,At,kt,ft);T.generateMipmaps=!1}else if(wt){if(it){let dt=rt(ct);e.texStorage2D(s.TEXTURE_2D,zt,k,dt.width,dt.height)}Mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,kt,ct)}else e.texImage2D(s.TEXTURE_2D,0,k,At,kt,ct);w(T)&&T.mipmapsAutoUpdate===!0&&S(mt),tt.__version=Tt.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function Rt(A,T,G){if(T.image.length!==6)return;let mt=_t(A,T),ot=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+G);let Tt=n.get(ot);if(ot.version!==Tt.__version||mt===!0){e.activeTexture(s.TEXTURE0+G);let tt=_e.getPrimaries(_e.workingColorSpace),Q=T.colorSpace===Hi?null:_e.getPrimaries(T.colorSpace),ct=T.colorSpace===Hi||tt===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let At=T.isCompressedTexture||T.image[0].isCompressedTexture,kt=T.image[0]&&T.image[0].isDataTexture,k=[];for(let It=0;It<6;It++)!At&&!kt?k[It]=y(T.image[It],!0,i.maxCubemapSize):k[It]=kt?T.image[It].image:T.image[It],k[It]=at(T,k[It]);let ft=k[0],bt=r.convert(T.format,T.colorSpace),wt=r.convert(T.type),it=b(T.internalFormat,bt,wt,T.normalized,T.colorSpace),Mt=T.isVideoTexture!==!0,zt=Tt.__version===void 0||mt===!0,dt=ot.dataReady,Xt=M(T,ft);yt(s.TEXTURE_CUBE_MAP,T);let Nt;if(T.isDepthTexture){if(it=v(T.format===Si,T.type),zt)if(Mt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,it,ft.width,ft.height);else for(let It=0;It<6;It++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,it,ft.width,ft.height,0,bt,wt,null)}else if(At){Mt&&zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Xt,it,ft.width,ft.height);for(let It=0;It<6;It++){Nt=k[It].mipmaps;for(let te=0;te<Nt.length;te++){let Te=Nt[te];T.format!==ci?bt!==null?Mt?dt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,te,0,0,Te.width,Te.height,bt,Te.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,te,it,Te.width,Te.height,0,Te.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,te,0,0,Te.width,Te.height,bt,wt,Te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,te,it,Te.width,Te.height,0,bt,wt,Te.data)}}}else{if(Nt=T.mipmaps,Mt&&zt){Nt.length>0&&Xt++;let It=rt(k[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Xt,it,It.width,It.height)}for(let It=0;It<6;It++)if(kt){Mt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,k[It].width,k[It].height,bt,wt,k[It].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,it,k[It].width,k[It].height,0,bt,wt,k[It].data);for(let te=0;te<Nt.length;te++){let je=Nt[te].image[It].image;Mt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,te+1,0,0,je.width,je.height,bt,wt,je.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,te+1,it,je.width,je.height,0,bt,wt,je.data)}}else{Mt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,bt,wt,k[It]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,it,bt,wt,k[It]);for(let te=0;te<Nt.length;te++){let Te=Nt[te];Mt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,te+1,0,0,bt,wt,Te.image[It]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,te+1,it,bt,wt,Te.image[It])}}}w(T)&&T.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),Tt.__version=ot.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function St(A,T,G,mt,ot,Tt){let tt=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),ct=b(G.internalFormat,tt,Q,G.normalized,G.colorSpace),At=n.get(T),kt=n.get(G);if(kt.__renderTarget=T,!At.__hasExternalTextures){let k=Math.max(1,T.width>>Tt),ft=Math.max(1,T.height>>Tt);ot===s.TEXTURE_3D||ot===s.TEXTURE_2D_ARRAY?e.texImage3D(ot,Tt,ct,k,ft,T.depth,0,tt,Q,null):e.texImage2D(ot,Tt,ct,k,ft,0,tt,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),Et(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,ot,kt.__webglTexture,0,me(T)):(ot===s.TEXTURE_2D||ot>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,mt,ot,kt.__webglTexture,Tt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Gt(A,T,G){if(s.bindRenderbuffer(s.RENDERBUFFER,A),T.depthBuffer){let mt=T.depthTexture,ot=mt&&mt.isDepthTexture?mt.type:null,Tt=v(T.stencilBuffer,ot),tt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Et(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me(T),Tt,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,me(T),Tt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,A)}else{let mt=T.textures;for(let ot=0;ot<mt.length;ot++){let Tt=mt[ot],tt=r.convert(Tt.format,Tt.colorSpace),Q=r.convert(Tt.type),ct=b(Tt.internalFormat,tt,Q,Tt.normalized,Tt.colorSpace);Et(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me(T),ct,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,me(T),ct,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ct,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ft(A,T,G){let mt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(T.depthTexture);ot.__renderTarget=T;let Tt=mt?T.depthTexture.image[0]:T.depthTexture.image;(!ot.__webglTexture||Tt.width!==T.width||Tt.height!==T.height)&&(Tt.width=T.width,Tt.height=T.height,T.depthTexture.needsUpdate=!0),mt?j(T.depthTexture,0):W(T.depthTexture,0);let tt=ot.__webglTexture,Q=me(T),ct=mt?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,At=T.depthTexture.format===Si?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===_i)Et(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,At,ct,tt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,At,ct,tt,0);else if(T.depthTexture.format===Si)Et(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,At,ct,tt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,At,ct,tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Lt(A){let T=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){let mt=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),mt){let ot=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,mt.removeEventListener("dispose",ot)};mt.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=mt}if(A.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let mt=0;mt<6;mt++)Ft(T.__webglFramebuffer[mt],A,mt);else A.texture.mipmaps.length>0?Ft(T.__webglFramebuffer[0],A,0):Ft(T.__webglFramebuffer,A,0);else if(G){T.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[mt]),T.__webglDepthbuffer[mt]===void 0)T.__webglDepthbuffer[mt]=s.createRenderbuffer(),Gt(T.__webglDepthbuffer[mt],A,!1);else{let ot=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=T.__webglDepthbuffer[mt];s.bindRenderbuffer(s.RENDERBUFFER,Tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,Tt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Gt(T.__webglDepthbuffer,A,!1);else{let ot=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,Tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bt(A,T,G){let mt=n.get(A);T!==void 0&&St(mt.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Lt(A)}function qt(A){let T=A.texture,G=n.get(A),mt=n.get(T);A.addEventListener("dispose",L),I(A);let ot=A.textures,Tt=A.isWebGLCubeRenderTarget===!0,tt=ot.length>1;if(tt||(mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture()),mt.__version=T.version,a.memory.textures++),Tt){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let ct=0;ct<T.mipmaps.length;ct++)G.__webglFramebuffer[Q][ct]=s.createFramebuffer()}else G.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)G.__webglFramebuffer[Q]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(tt)for(let Q=0,ct=ot.length;Q<ct;Q++){let At=n.get(ot[Q]);At.__webglTexture===void 0&&(At.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&Et(A)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<ot.length;Q++){let ct=ot[Q];G.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let At=r.convert(ct.format,ct.colorSpace),kt=r.convert(ct.type),k=b(ct.internalFormat,At,kt,ct.normalized,ct.colorSpace,A.isXRRenderTarget===!0),ft=me(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,k,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Gt(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(s.TEXTURE_CUBE_MAP,mt.__webglTexture),yt(s.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)St(G.__webglFramebuffer[Q][ct],A,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ct);else St(G.__webglFramebuffer[Q],A,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(T)?S(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(tt){for(let Q=0,ct=ot.length;Q<ct;Q++){let At=ot[Q],kt=n.get(At),k=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(k=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(k,kt.__webglTexture),yt(k,At),St(G.__webglFramebuffer,A,At,s.COLOR_ATTACHMENT0+Q,k,0),w(At)&&S(k)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,mt.__webglTexture),yt(Q,T),T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)St(G.__webglFramebuffer[ct],A,T,s.COLOR_ATTACHMENT0,Q,ct);else St(G.__webglFramebuffer,A,T,s.COLOR_ATTACHMENT0,Q,0);w(T)?S(Q):T.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Lt(A)}function V(A){let T=A.textures;for(let G=0,mt=T.length;G<mt;G++){let ot=T[G];if(w(ot)&&ot.mipmapsAutoUpdate===!0){let Tt=E(A),tt=n.get(ot).__webglTexture;e.bindTexture(Tt,tt),S(Tt),e.unbindTexture()}}}let Ee=[];function se(A){if(A.samples>0){if(Et(A)===!1){let T=A.textures,G=A.width,mt=A.height,ot=s.COLOR_BUFFER_BIT,Tt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=n.get(A),Q=T.length>1;if(Q)for(let At=0;At<T.length;At++)e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,tt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let At=0;At<T.length;At++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ot|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ot|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,tt.__webglColorRenderbuffer[At]);let kt=n.get(T[At]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,kt,0)}s.blitFramebuffer(0,0,G,mt,0,0,G,mt,ot,s.NEAREST),l===!0&&(Ee.length=0,Ee.push(s.COLOR_ATTACHMENT0+At),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ee.push(Tt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let At=0;At<T.length;At++){e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,tt.__webglColorRenderbuffer[At]);let kt=n.get(T[At]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let T=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function me(A){return Math.min(i.maxSamples,A.samples)}function Et(A){let T=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Wt(A){let T=a.render.frame;u.get(A)!==T&&(u.set(A,T),A.update())}function at(A,T){let G=A.colorSpace,mt=A.format,ot=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Ts&&G!==Hi&&(_e.getTransfer(G)===Re?(mt!==ci||ot!==Wn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",G)),T}function rt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=O,this.getTextureUnits=$,this.setTextureUnits=Y,this.setTexture2D=W,this.setTexture2DArray=J,this.setTexture3D=lt,this.setTextureCube=j,this.rebindTextures=Bt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Et,this.dispose=D}function a1(s,t){function e(n,i=Hi){let r,a=_e.getTransfer(i);if(n===Wn)return s.UNSIGNED_BYTE;if(n===Sl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===wl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return s.BYTE;if(n===qh)return s.SHORT;if(n===Er)return s.UNSIGNED_SHORT;if(n===bl)return s.INT;if(n===oi)return s.UNSIGNED_INT;if(n===Xn)return s.FLOAT;if(n===li)return s.HALF_FLOAT;if(n===$h)return s.ALPHA;if(n===Kh)return s.RGB;if(n===ci)return s.RGBA;if(n===_i)return s.DEPTH_COMPONENT;if(n===Si)return s.DEPTH_STENCIL;if(n===El)return s.RED;if(n===Tl)return s.RED_INTEGER;if(n===os)return s.RG;if(n===Al)return s.RG_INTEGER;if(n===Rl)return s.RGBA_INTEGER;if(n===Ta||n===Aa||n===Ra||n===Ca)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Pl||n===Il||n===Ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===Pa||n===Bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===Dl)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ul)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fl)return r.COMPRESSED_R11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return r.COMPRESSED_RG11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zl||n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l||n===Kl||n===Jl||n===jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ql||n===tc||n===ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ql)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nc||n===ic||n===Ia||n===sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var o1=`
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

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:o1,fragmentShader:l1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new Ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends yi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new bu,g={},y=e.getContextAttributes(),w=null,S=null,E=[],b=[],v=new Pt,M=null,I=null,_=new qe;_.viewport=new Le;let R=new qe;R.viewport=new Le;let L=[_,R],C=new _l,N=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let W=E[B];return W===void 0&&(W=new pr,E[B]=W),W.getTargetRaySpace()},this.getControllerGrip=function(B){let W=E[B];return W===void 0&&(W=new pr,E[B]=W),W.getGripSpace()},this.getHand=function(B){let W=E[B];return W===void 0&&(W=new pr,E[B]=W),W.getHandSpace()};function z(B){let W=b.indexOf(B.inputSource);if(W===-1)return;let J=E[W];J!==void 0&&(J.update(B.inputSource,B.frame,c||a),J.dispatchEvent({type:B.type,data:B.inputSource}))}function F(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",X);for(let B=0;B<E.length;B++){let W=b[B];W!==null&&(b[B]=null,E[B].disconnect(W))}N=null,D=null,m.reset();for(let B in g)delete g[B];if(t.setRenderTarget(w),f=null,d=null,h=null,i=null,S=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),I!==null){let B=I.camera;B.fov=I.fov,B.zoom=I.zoom,B.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",F),i.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,lt=null,j=null;y.depth&&(j=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=y.stencil?Si:_i,lt=y.stencil?Ds:oi);let ut={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ut),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new on(d.textureWidth,d.textureHeight,{format:ci,type:Wn,depthTexture:new Oi(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,J),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new on(f.framebufferWidth,f.framebufferHeight,{format:ci,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Z.setContext(i),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(B){for(let W=0;W<B.removed.length;W++){let J=B.removed[W],lt=b.indexOf(J);lt>=0&&(b[lt]=null,E[lt].disconnect(J))}for(let W=0;W<B.added.length;W++){let J=B.added[W],lt=b.indexOf(J);if(lt===-1){for(let ut=0;ut<E.length;ut++)if(ut>=b.length){b.push(J),lt=ut;break}else if(b[ut]===null){b[ut]=J,lt=ut;break}if(lt===-1)break}let j=E[lt];j&&j.connect(J)}}function U(B,W){W===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(W.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let W=B.near,J=B.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(J=m.depthFar)),C.near=R.near=_.near=W,C.far=R.far=_.far=J,(N!==C.near||D!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,D=C.far),C.layers.mask=B.layers.mask|6,_.layers.mask=C.layers.mask&-5,R.layers.mask=C.layers.mask&-3;let lt=B.parent,j=C.cameras;U(C,lt);for(let ut=0;ut<j.length;ut++)U(j[ut],lt);C.projectionMatrix.copy(_.projectionMatrix),C.projectionMatrixInverse.copy(_.projectionMatrixInverse),I===null&&B.isPerspectiveCamera&&(I={camera:B,fov:B.fov,zoom:B.zoom}),O(B,C,lt)};function O(B,W,J){J===null?B.matrix.copy(W.matrixWorld):(B.matrix.copy(J.matrixWorld),B.matrix.invert(),B.matrix.multiply(W.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(W.projectionMatrix),B.projectionMatrixInverse.copy(W.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Vo*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(B){return g[B]};let $=null;function Y(B,W){if(u=W.getViewerPose(c||a),p=W,u!==null){let J=u.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let lt=!1;J.length!==C.cameras.length&&(C.cameras.length=0,lt=!0);for(let xt=0;xt<J.length;xt++){let yt=J[xt],_t=null;if(f!==null)_t=f.getViewport(yt);else{let gt=h.getViewSubImage(d,yt);_t=gt.viewport,xt===0&&(t.setRenderTargetTextures(S,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(S))}let nt=L[xt];nt===void 0&&(nt=new qe,nt.layers.enable(xt),nt.viewport=new Le,L[xt]=nt),nt.matrix.fromArray(yt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(yt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(_t.x,_t.y,_t.width,_t.height),xt===0&&(C.matrix.copy(nt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),lt===!0&&C.cameras.push(nt)}let j=i.enabledFeatures;if(j&&j.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let xt=h.getDepthInformation(J[0]);xt&&xt.isValid&&xt.texture&&m.init(xt,i.renderState)}if(j&&j.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let xt=0;xt<J.length;xt++){let yt=J[xt].camera;if(yt){let _t=g[yt];_t||(_t=new ha,g[yt]=_t);let nt=h.getCameraImage(yt);_t.sourceTexture=nt}}}}for(let J=0;J<E.length;J++){let lt=b[J],j=E[J];lt!==null&&j!==void 0&&j.update(lt,W,c||a)}$&&$(B,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),p=null}let Z=new hp;Z.setAnimationLoop(Y),this.setAnimationLoop=function(B){$=B},this.dispose=function(){}}},c1=new Vt,yp=new oe;yp.set(-1,0,0,0,1,0,0,0,1);function h1(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,su(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,w,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===cn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===cn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),w=y.envMap,S=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(c1.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function u1(s,t,e,n){let i={},r={};function a(y,w){let S=w.program;n.uniformBlockBinding(y,S,i[y.id])}function o(y,w){let S=i[y.id];S===void 0&&(p(y),S=l(y),i[y.id]=S,y.addEventListener("dispose",m));let E=w.program;n.updateUBOMapping(y,E);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let w=s.createBuffer(),S=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,S,E),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(y){let w=i[y.id],S=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let b=0,v=S.length;b<v;b++){let M=S[b];if(Array.isArray(M))for(let I=0,_=M.length;I<_;I++)u(M[I],b,I,E);else u(M,b,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,w,S,E){if(d(y,w,S,E)===!0){let b=y.__offset,v=y.value;if(Array.isArray(v)){let M=0;for(let I=0;I<v.length;I++){let _=v[I],R=x(_,!0);h(_,y.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,y.__data)}}function h(y,w,S){typeof y=="number"||typeof y=="boolean"?w[S]=y:y.isMatrix3?(w[S]=y.elements[0],w[S+1]=y.elements[1],w[S+2]=y.elements[2],w[S+3]=0,w[S+4]=y.elements[3],w[S+5]=y.elements[4],w[S+6]=y.elements[5],w[S+7]=0,w[S+8]=y.elements[6],w[S+9]=y.elements[7],w[S+10]=y.elements[8],w[S+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-S),S):y.toArray(w,S)}function d(y,w,S,E){let b=y.value,v=w+"_"+S;if(Array.isArray(b)){E[v]===void 0&&(E[v]=[]);let M=E[v],I=!1;for(let _=0;_<b.length;_++)f(b[_],M,_)===!0&&(I=!0);return I}return f(b,E,v)}function f(y,w,S){if(w[S]===void 0)return typeof y=="number"||typeof y=="boolean"?w[S]=y:ArrayBuffer.isView(y)?w[S]=y.slice():w[S]=y.clone(),!0;{let E=w[S];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return w[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let w=y.uniforms,S=0,E=16;for(let v=0,M=w.length;v<M;v++){let I=Array.isArray(w[v])?w[v]:[w[v]];for(let _=0,R=I.length;_<R;_++){let L=I[_],C=Array.isArray(L.value)?L.value:[L.value],N=Array.isArray(w[v])||Array.isArray(L.value),D=S;for(let F=0,X=C.length;F<X;F++){let U=C[F],O=x(U,N),$=S%E,Y=$%O.boundary,Z=$+Y;S+=Y,Z!==0&&E-Z<O.storage&&(S+=E-Z),F===0&&(D=S),S+=O.storage}let z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((S-D)/Float32Array.BYTES_PER_ELEMENT),L.__offset=D}}let b=S%E;return b>0&&(S+=E-b),y.__size=S,y.__cache={},this}function x(y,w){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let w=y.target;w.removeEventListener("dispose",m),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:g}}var f1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function d1(){return wi===null&&(wi=new As(f1,16,16,os,li),wi.name="DFG_LUT",wi.minFilter=Je,wi.magFilter=Je,wi.wrapS=xi,wi.wrapT=xi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var fc=class{constructor(t={}){let{canvas:e=Cd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Wn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Rl,Al,Tl]),g=new Set([Wn,oi,Er,Ds,Sl,wl]),y=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,v=[],M=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,R=!1,L=null,C=null,N=null,D=null;this._outputColorSpace=kn;let z=0,F=0,X=null,U=-1,O=null,$=new Le,Y=new Le,Z=null,B=new Jt(0),W=0,J=e.width,lt=e.height,j=1,ut=null,Ct=null,xt=new Le(0,0,J,lt),yt=new Le(0,0,J,lt),_t=!1,nt=new Rs,gt=new Yo,vt=!1,Rt=!1,St=new Vt,Gt=new H,Ft=new Le,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function qt(){return X===null?j:1}let V=n;function Ee(P,q){return e.getContext(P,q)}let se,me,Et,Wt,at,rt,A,T,G,mt,ot,Tt,tt,Q,ct,At,kt,k,ft,bt,wt,it,Mt;try{let P={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",It,!1),V===null){let q="webgl2";if(V=Ee(q,P),V===null)throw Ee(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(P){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),re("WebGLRenderer: "+P.message),P}function zt(){se=new wv(V),se.init(),wt=new a1(V,se),me=new dv(V,se,t,wt),Et=new s1(V,se),me.reversedDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),C=V.createFramebuffer(),N=V.createFramebuffer(),D=V.createFramebuffer(),Wt=new Av(V),at=new W_,rt=new r1(V,se,Et,at,me,wt,Wt),A=new Sv(_),T=new T0(V),it=new uv(V,T),G=new Ev(V,T,Wt,it),mt=new Cv(V,G,T,it,Wt),k=new Rv(V,me,rt),ct=new pv(at),ot=new V_(_,A,se,me,it,ct),Tt=new h1(_,at),tt=new q_,Q=new j_(se),kt=new hv(_,A,Et,mt,p,l),At=new i1(_,mt,me),Mt=new u1(V,Wt,me,Et),ft=new fv(V,se,Wt),bt=new Tv(V,se,Wt),Wt.programs=ot.programs,_.capabilities=me,_.extensions=se,_.properties=at,_.renderLists=tt,_.shadowMap=At,_.state=Et,_.info=Wt}x!==Wn&&(I=new Iv(x,e.width,e.height,o,i,r));let dt=new Su(_,V);this.xr=dt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let P=se.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=se.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(P){P===void 0||P===j||(j=P,this.setSize(J,lt,!1))},this.getSize=function(P){return P.set(J,lt)},this.setSize=function(P,q,ht=!0){if(dt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}J=P,lt=q,e.width=Math.floor(P*j),e.height=Math.floor(q*j),ht===!0&&(e.style.width=P+"px",e.style.height=q+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(J*j,lt*j).floor()},this.setDrawingBufferSize=function(P,q,ht){J=P,lt=q,j=ht,e.width=Math.floor(P*ht),e.height=Math.floor(q*ht),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,P,q)},this.setEffects=function(P){if(x===Wn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let q=0;q<P.length;q++)if(P[q].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy($)},this.getViewport=function(P){return P.copy(xt)},this.setViewport=function(P,q,ht,et){P.isVector4?xt.set(P.x,P.y,P.z,P.w):xt.set(P,q,ht,et),Et.viewport($.copy(xt).multiplyScalar(qt()).round())},this.getScissor=function(P){return P.copy(yt)},this.setScissor=function(P,q,ht,et){P.isVector4?yt.set(P.x,P.y,P.z,P.w):yt.set(P,q,ht,et),Et.scissor(Y.copy(yt).multiplyScalar(qt()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(P){Et.setScissorTest(_t=P)},this.setOpaqueSort=function(P){ut=P},this.setTransparentSort=function(P){Ct=P},this.getClearColor=function(P){return P.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,ht=!0){let et=0;if(P){let st=!1;if(X!==null){let Dt=X.texture.format;st=m.has(Dt)}if(st){let Dt=X.texture.type,Yt=g.has(Dt),Ut=kt.getClearColor(),Ht=kt.getClearAlpha(),jt=Ut.r,ae=Ut.g,Me=Ut.b;Yt?(y[0]=jt,y[1]=ae,y[2]=Me,y[3]=Ht,V.clearBufferuiv(V.COLOR,0,y)):(w[0]=jt,w[1]=ae,w[2]=Me,w[3]=Ht,V.clearBufferiv(V.COLOR,0,w))}else et|=V.COLOR_BUFFER_BIT}q&&(et|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(et|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&V.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),L=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),I!==null&&I.dispose(),kt.dispose(),tt.dispose(),Q.dispose(),rt.dispose(),at.dispose(),A.dispose(),mt.dispose(),G.dispose(),it.dispose(),Mt.dispose(),ot.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",an),dt.removeEventListener("sessionend",Pe),On.stop()};function Xt(P){P.preventDefault(),Qr("WebGLRenderer: Context Lost."),R=!0}function Nt(){Qr("WebGLRenderer: Context Restored."),R=!1;let P=Wt.autoReset,q=At.enabled,ht=At.autoUpdate,et=At.needsUpdate,st=At.type;zt(),Wt.autoReset=P,At.enabled=q,At.autoUpdate=ht,At.needsUpdate=et,At.type=st}function It(P){re("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function te(P){let q=P.target;q.removeEventListener("dispose",te),Te(q)}function Te(P){je(P),at.remove(P)}function je(P){let q=at.get(P).programs;q!==void 0&&(q.forEach(function(ht){ot.releaseProgram(ht)}),(P.isShaderMaterial||P.isNodeMaterial)&&ot.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,ht,et,st,Dt){q===null&&(q=Lt);let Yt=st.isMesh&&st.matrixWorld.determinantAffine()<0,Ut=um(P,q,ht,et,st);Et.setMaterial(et,Yt);let Ht=ht.index,jt=1;if(et.wireframe===!0){if(Ht=G.getWireframeAttribute(ht),Ht===void 0)return;jt=2}let ae=ht.drawRange,Me=ht.attributes.position,Kt=ae.start*jt,ve=(ae.start+ae.count)*jt;Dt!==null&&(Kt=Math.max(Kt,Dt.start*jt),ve=Math.min(ve,(Dt.start+Dt.count)*jt)),Ht!==null?(Kt=Math.max(Kt,0),ve=Math.min(ve,Ht.count)):Me!=null&&(Kt=Math.max(Kt,0),ve=Math.min(ve,Me.count));let We=ve-Kt;if(We<0||We===1/0)return;it.setup(st,et,Ut,ht,Ht);let Ne,Ie=ft;if(Ht!==null&&(Ne=T.get(Ht),Ie=bt,Ie.setIndex(Ne)),st.isMesh)et.wireframe===!0?(Et.setLineWidth(et.wireframeLinewidth*qt()),Ie.setMode(V.LINES)):Ie.setMode(V.TRIANGLES);else if(st.isLine){let fn=et.linewidth;fn===void 0&&(fn=1),Et.setLineWidth(fn*qt()),st.isLineSegments?Ie.setMode(V.LINES):st.isLineLoop?Ie.setMode(V.LINE_LOOP):Ie.setMode(V.LINE_STRIP)}else st.isPoints?Ie.setMode(V.POINTS):st.isSprite&&Ie.setMode(V.TRIANGLES);if(st.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Ie.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let fn=st._multiDrawStarts,Zt=st._multiDrawCounts,Sn=st._multiDrawCount,Ae=Ht?T.get(Ht).bytesPerElement:1,_s=at.get(et).currentProgram.getUniforms();for(let dn=0;dn<Sn;dn++)_s.setValue(V,"_gl_DrawID",dn),Ie.render(fn[dn]/Ae,Zt[dn])}else if(st.isInstancedMesh)Ie.renderInstances(Kt,We,st.count);else if(ht.isInstancedBufferGeometry){let fn=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Zt=Math.min(ht.instanceCount,fn);Ie.renderInstances(Kt,We,Zt)}else Ie.render(Kt,We)};function Un(P,q,ht,et){L!==null&&P.isNodeMaterial&&L.setObject(et,P),vt===!0&&ct.setState(P,ht,!1),P.transparent===!0&&P.side===xe&&P.forceSinglePass===!1?(P.side=cn,P.needsUpdate=!0,Br(P,q,et),P.side=rs,P.needsUpdate=!0,Br(P,q,et),P.side=xe):Br(P,q,et)}this.compile=function(P,q,ht=null){ht===null&&(ht=P),L!==null&&L.renderStart(P,q,ht),b=Q.get(ht),b.init(q),M.push(b),ht.traverseVisible(function(st){st.isLight&&st.layers.test(q.layers)&&(b.pushLight(st),st.castShadow&&b.pushShadow(st))}),P!==ht&&P.traverseVisible(function(st){st.isLight&&st.layers.test(q.layers)&&(b.pushLight(st),st.castShadow&&b.pushShadow(st))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),Rt=this.localClippingEnabled,vt=ct.init(this.clippingPlanes,Rt),vt===!0&&ct.setGlobalState(this.clippingPlanes,q),L!==null&&At.render(b.state.shadowsArray,ht,q);let et=new Set;return P.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Dt=st.material;if(Dt)if(Array.isArray(Dt))for(let Yt=0;Yt<Dt.length;Yt++){let Ut=Dt[Yt];Un(Ut,ht,q,st),et.add(Ut)}else Un(Dt,ht,q,st),et.add(Dt)}),b=M.pop(),L!==null&&L.renderEnd(),et},this.compileAsync=function(P,q,ht=null){let et=this.compile(P,q,ht);return new Promise(st=>{function Dt(){if(et.forEach(function(Yt){let Ht=at.get(Yt).currentProgram;(Ht===void 0||Ht.isReady())&&et.delete(Yt)}),et.size===0){st(P);return}setTimeout(Dt,10)}se.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Cn=null;function Fn(P){Cn&&Cn(P)}function an(){On.stop()}function Pe(){On.start()}let On=new hp;On.setAnimationLoop(Fn),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(P){Cn=P,dt.setAnimationLoop(P),P===null?On.stop():On.start()},dt.addEventListener("sessionstart",an),dt.addEventListener("sessionend",Pe),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(P,q);let ht=dt.enabled===!0&&dt.isPresenting===!0,et=I!==null&&(X===null||ht)&&I.begin(_,X);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(q),q=dt.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,q,X),b=Q.get(P,M.length),b.init(q),b.state.textureUnits=rt.getTextureUnits(),M.push(b),St.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?gt.setFromArrayCamera(q):nt.setFromProjectionMatrix(St,$n,q.reversedDepth),Rt=this.localClippingEnabled,vt=ct.init(this.clippingPlanes,Rt),E=tt.get(P,v.length),E.init(),v.push(E),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Yt=_.xr.getDepthSensingMesh();Yt!==null&&Ri(Yt,q,-1/0,_.sortObjects)}Ri(P,q,0,_.sortObjects),E.finish(),L!==null&&L.updateLights(b.state.lightsArray),_.sortObjects===!0&&E.sort(ut,Ct),Bt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Bt&&kt.addToRenderList(E,P),this.info.autoReset===!0&&this.info.reset(),vt===!0&&ct.beginShadows();let st=b.state.shadowsArray;if(At.render(st,P,q),vt===!0&&ct.endShadows(),(et&&I.hasRenderPass())===!1){let Yt=E.opaque,Ut=E.transmissive;if(b.setupLights(),q.isArrayCamera){let Ht=q.cameras;if(Ut.length>0)for(let jt=0,ae=Ht.length;jt<ae;jt++){let Me=Ht[jt];Zs(Yt,Ut,P,Me)}Bt&&kt.render(P);for(let jt=0,ae=Ht.length;jt<ae;jt++){let Me=Ht[jt];vs(E,P,Me,Me.viewport)}}else Ut.length>0&&Zs(Yt,Ut,P,q),Bt&&kt.render(P),vs(E,P,q)}X!==null&&F===0&&(rt.updateMultisampleRenderTarget(X),rt.updateRenderTargetMipmap(X)),et&&I.end(_),P.isScene===!0&&P.onAfterRender(_,P,q),it.resetDefaultState(),U=-1,O=null,M.pop(),M.length>0?(b=M[M.length-1],rt.setTextureUnits(b.state.textureUnits),vt===!0&&ct.setGlobalState(_.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,L!==null&&L.renderEnd()};function Ri(P,q,ht,et){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)ht=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)b.pushLight(P),P.castShadow&&b.pushShadow(P);else if(P.isSprite){let Yt=q.isArrayCamera?gt:nt;if(!P.frustumCulled||P.intersectsFrustum(Yt)){et&&Ft.setFromMatrixPosition(P.matrixWorld).applyMatrix4(St);let Ut=mt.update(P),Ht=P.material;Ht.visible&&E.push(P,Ut,Ht,ht,Ft.z,null,q)}}else if(P.isMesh||P.isLine||P.isPoints){let Yt=q.isArrayCamera?gt:nt;if(!P.frustumCulled||P.intersectsFrustum(Yt)){let Ut=mt.update(P),Ht=P.material;if(et&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ft.copy(P.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Ft.copy(Ut.boundingSphere.center)),Ft.applyMatrix4(P.matrixWorld).applyMatrix4(St)),Array.isArray(Ht)){let jt=Ut.groups;for(let ae=0,Me=jt.length;ae<Me;ae++){let Kt=jt[ae],ve=Ht[Kt.materialIndex];ve&&ve.visible&&E.push(P,Ut,ve,ht,Ft.z,Kt,q)}}else Ht.visible&&E.push(P,Ut,Ht,ht,Ft.z,null,q)}}}let Dt=P.children;for(let Yt=0,Ut=Dt.length;Yt<Ut;Yt++)Ri(Dt[Yt],q,ht,et)}function vs(P,q,ht,et){let{opaque:st,transmissive:Dt,transparent:Yt}=P;b.setupLightsView(ht),vt===!0&&ct.setGlobalState(_.clippingPlanes,ht),et&&Et.viewport($.copy(et)),st.length>0&&di(st,q,ht),Dt.length>0&&di(Dt,q,ht),Yt.length>0&&di(Yt,q,ht),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Zs(P,q,ht,et){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[et.id]===void 0){let Kt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[et.id]=new on(1,1,{generateMipmaps:!0,type:Kt?li:Wn,minFilter:ki,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Dt=b.state.transmissionRenderTarget[et.id],Yt=et.viewport||$;Dt.setSize(Yt.z*_.transmissionResolutionScale,Yt.w*_.transmissionResolutionScale);let Ut=_.getRenderTarget(),Ht=_.getActiveCubeFace(),jt=_.getActiveMipmapLevel();_.setRenderTarget(Dt),_.getClearColor(B),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),Bt&&kt.render(ht);let ae=_.toneMapping;_.toneMapping=bi;let Me=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),b.setupLightsView(et),vt===!0&&ct.setGlobalState(_.clippingPlanes,et),di(P,ht,et),rt.updateMultisampleRenderTarget(Dt),rt.updateRenderTargetMipmap(Dt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ve=0,We=q.length;ve<We;ve++){let Ne=q[ve],{object:Ie,geometry:fn,material:Zt,group:Sn}=Ne;if(Zt.side===xe&&Ie.layers.test(et.layers)){let Ae=Zt.side;Zt.side=cn,Zt.needsUpdate=!0,Or(Ie,ht,et,fn,Zt,Sn),Zt.side=Ae,Zt.needsUpdate=!0,Kt=!0}}Kt===!0&&(rt.updateMultisampleRenderTarget(Dt),rt.updateRenderTargetMipmap(Dt))}_.setRenderTarget(Ut,Ht,jt),_.setClearColor(B,W),Me!==void 0&&(et.viewport=Me),_.toneMapping=ae}function di(P,q,ht){let et=q.isScene===!0?q.overrideMaterial:null;for(let st=0,Dt=P.length;st<Dt;st++){let Yt=P[st],{object:Ut,geometry:Ht,group:jt}=Yt,ae=Yt.material;ae.allowOverride===!0&&et!==null&&(ae=et),Ut.layers.test(ht.layers)&&Or(Ut,q,ht,Ht,ae,jt)}}function Or(P,q,ht,et,st,Dt){L!==null&&st.isNodeMaterial&&L.setObject(P,st),P.onBeforeRender(_,q,ht,et,st,Dt),P.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),st.onBeforeRender(_,q,ht,et,P,Dt),st.transparent===!0&&st.side===xe&&st.forceSinglePass===!1?(st.side=cn,st.needsUpdate=!0,_.renderBufferDirect(ht,q,et,st,P,Dt),st.side=rs,st.needsUpdate=!0,_.renderBufferDirect(ht,q,et,st,P,Dt),st.side=xe):_.renderBufferDirect(ht,q,et,st,P,Dt),P.onAfterRender(_,q,ht,et,st,Dt)}function of(P){let q=0;for(let ht of P)ht.texture!==null&&q++;return q}function Br(P,q,ht){q.isScene!==!0&&(q=Lt);let et=at.get(P),st=b.state.lights,Dt=b.state.shadowsArray,Yt=st.state.version,Ut=ot.getParameters(P,st.state,Dt,q,ht,b.state.lightProbeGridArray),Ht=ot.getProgramCacheKey(Ut),jt=et.programs;et.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?q.environment:null,et.fog=q.fog;let ae=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;et.envMap=A.get(P.envMap||et.environment,ae),et.envMapRotation=et.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,jt===void 0&&(P.addEventListener("dispose",te),jt=new Map,et.programs=jt,et.programVariants=new Map);let Me=jt.get(Ht);if(Me!==void 0){if(et.currentProgram===Me&&et.lightsStateVersion===Yt)return cf(P,Ut),Me}else Ut.uniforms=ot.getUniforms(P),L!==null&&P.isNodeMaterial&&L.build(P,ht,Ut),P.onBeforeCompile(Ut,_),Me=ot.acquireProgram(Ut,Ht),jt.set(Ht,Me),et.uniforms=Ut.uniforms;let Kt=et.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Kt.clippingPlanes=ct.uniform),cf(P,Ut),et.needsLights=dm(P),et.lightsStateVersion=Yt,et.needsLights&&(Kt.ambientLightColor.value=st.state.ambient,Kt.sunLights.value=st.state.sun,Kt.sunLightShadows.value=st.state.sunShadow,Kt.directionalLights.value=st.state.directional,Kt.directionalLightShadows.value=st.state.directionalShadow,Kt.spotLights.value=st.state.spot,Kt.spotLightShadows.value=st.state.spotShadow,Kt.rectAreaLights.value=st.state.rectArea,Kt.ltc_1.value=st.state.rectAreaLTC1,Kt.ltc_2.value=st.state.rectAreaLTC2,Kt.pointLights.value=st.state.point,Kt.pointLightShadows.value=st.state.pointShadow,Kt.hemisphereLights.value=st.state.hemi,Kt.sunShadowMatrix.value=st.state.sunShadowMatrix,Kt.sunShadowCascade.value=st.state.sunShadowCascade,Kt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Kt.spotLightMatrix.value=st.state.spotLightMatrix,Kt.spotLightMap.value=st.state.spotLightMap,Kt.pointShadowMatrix.value=st.state.pointShadowMatrix),et.numLightProbeGrids=of(b.state.lightProbeGridArray),et.currentProgram=Me,et.uniformsList=null,Me}function hm(P,q,ht,et,st){let Dt=at.get(P),Yt=Dt.currentProgram.id+","+et+","+st,Ut=Dt.programVariants.get(Yt);return Ut===void 0?(Ut=Br(P,q,ht),Dt.programVariants.set(Yt,Ut)):(Dt.currentProgram=Ut,Dt.uniformsList=null,Dt.outputColorSpace=et,Dt.toneMapping=st),Ut}function lf(P){if(P.uniformsList===null){let q=P.currentProgram.getUniforms();P.uniformsList=Tr.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function cf(P,q){let ht=at.get(P);ht.outputColorSpace=q.outputColorSpace,ht.batching=q.batching,ht.batchingColor=q.batchingColor,ht.instancing=q.instancing,ht.instancingColor=q.instancingColor,ht.instancingMorph=q.instancingMorph,ht.skinning=q.skinning,ht.morphTargets=q.morphTargets,ht.morphNormals=q.morphNormals,ht.morphColors=q.morphColors,ht.morphTargetsCount=q.morphTargetsCount,ht.numClippingPlanes=q.numClippingPlanes,ht.numIntersection=q.numClipIntersection,ht.vertexAlphas=q.vertexAlphas,ht.vertexTangents=q.vertexTangents,ht.toneMapping=q.toneMapping}function um(P,q,ht,et,st){q.isScene!==!0&&(q=Lt),rt.resetTextureUnits();let Dt=q.fog,Yt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?q.environment:null,Ut=X===null?_.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:_e.workingColorSpace,Ht=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,jt=A.get(et.envMap||Yt,Ht),ae=et.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,Me=!!ht.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Kt=!!ht.morphAttributes.position,ve=!!ht.morphAttributes.normal,We=!!ht.morphAttributes.color,Ne=bi;et.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ne=_.toneMapping);let Ie=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,fn=Ie!==void 0?Ie.length:0,Zt=at.get(et),Sn=b.state.lights;if(vt===!0&&(Rt===!0||P!==O)){let Fe=P===O&&et.id===U;ct.setState(et,P,Fe)}let Ae=!1,_s=!1;et.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==Sn.state.version||st.isBatchedMesh&&Zt.batching===!1||!st.isBatchedMesh&&Zt.batching===!0||st.isBatchedMesh&&Zt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Zt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Zt.instancing===!1||!st.isInstancedMesh&&Zt.instancing===!0||st.isSkinnedMesh&&Zt.skinning===!1||!st.isSkinnedMesh&&Zt.skinning===!0||st.isInstancedMesh&&Zt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Zt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Zt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Zt.instancingMorph===!1&&st.morphTexture!==null||Zt.envMap!==jt||et.fog===!0&&Zt.fog!==Dt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==ct.numPlanes||Zt.numIntersection!==ct.numIntersection)||Zt.vertexAlphas!==ae||Zt.vertexTangents!==Me||Zt.morphTargets!==Kt||Zt.morphNormals!==ve||Zt.morphColors!==We||Zt.morphTargetsCount!==fn||Zt.numLightProbeGrids!==of(b.state.lightProbeGridArray)?Ae=!0:(Zt.outputColorSpace!==Ut||Zt.toneMapping!==Ne)&&(_s=!0):(Ae=!0,Zt.__version=et.version);let dn=Zt.currentProgram;(Ae===!0||_s===!0)&&(dn=_s===!0?hm(et,q,st,Ut,Ne):Br(et,q,st),L&&et.isNodeMaterial&&L.onUpdateProgram(et,dn,Zt));let ja=!1,$i=!1,ys=!1,we=dn.getUniforms(),rn=Zt.uniforms;if(Et.useProgram(dn.program)&&(ja=!0,$i=!0,ys=!0),et.id!==U&&(U=et.id,$i=!0),ja||O!==P){Et.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),we.setValue(V,"projectionMatrix",P.projectionMatrix),we.setValue(V,"viewMatrix",P.matrixWorldInverse);let Qe=we.map.cameraPosition;Qe!==void 0&&Qe.setValue(V,Gt.setFromMatrixPosition(P.matrixWorld)),me.logarithmicDepthBuffer&&we.setValue(V,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&we.setValue(V,"isOrthographic",P.isOrthographicCamera===!0),O!==P&&(O=P,$i=!0,ys=!0)}if(Zt.needsLights&&(Sn.state.sunShadowMap.length>0&&we.setValue(V,"sunShadowMap",Sn.state.sunShadowMap,rt),Sn.state.directionalShadowMap.length>0&&we.setValue(V,"directionalShadowMap",Sn.state.directionalShadowMap,rt),Sn.state.spotShadowMap.length>0&&we.setValue(V,"spotShadowMap",Sn.state.spotShadowMap,rt),Sn.state.pointShadowMap.length>0&&we.setValue(V,"pointShadowMap",Sn.state.pointShadowMap,rt)),st.isSkinnedMesh){we.setOptional(V,st,"bindMatrix"),we.setOptional(V,st,"bindMatrixInverse");let Fe=st.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),we.setValue(V,"boneTexture",Fe.boneTexture,rt))}st.isBatchedMesh&&(we.setOptional(V,st,"batchingTexture"),we.setValue(V,"batchingTexture",st._matricesTexture,rt),we.setOptional(V,st,"batchingIdTexture"),we.setValue(V,"batchingIdTexture",st._indirectTexture,rt),we.setOptional(V,st,"batchingColorTexture"),st._colorsTexture!==null&&we.setValue(V,"batchingColorTexture",st._colorsTexture,rt));let ei=ht.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&k.update(st,ht,dn),($i||Zt.receiveShadow!==st.receiveShadow)&&(Zt.receiveShadow=st.receiveShadow,we.setValue(V,"receiveShadow",st.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&q.environment!==null&&(rn.envMapIntensity.value=q.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=d1()),$i){if(we.setValue(V,"toneMappingExposure",_.toneMappingExposure),Zt.needsLights&&fm(rn,ys),Dt&&et.fog===!0&&Tt.refreshFogUniforms(rn,Dt),Tt.refreshMaterialUniforms(rn,et,j,lt,b.state.transmissionRenderTarget[P.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let Fe=S,Qe=0;for(let pi of b.state.lightProbeGridArray)pi.texture!==null&&(Fe.textures[Qe]=pi.texture,Fe.min[Qe]=pi.boundingBox.min,Fe.max[Qe]=pi.boundingBox.max,Fe.resolution[Qe]=pi.resolution,Fe.intensity[Qe]=pi.intensity,Qe++);for(let pi in Fe)Fe[pi].length=Qe;rn.probesSH.value=Fe.textures,rn.probesMin.value=Fe.min,rn.probesMax.value=Fe.max,rn.probesResolution.value=Fe.resolution,rn.probesIntensity.value=Fe.intensity}Tr.upload(V,lf(Zt),rn,rt)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Tr.upload(V,lf(Zt),rn,rt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&we.setValue(V,"center",st.center),we.setValue(V,"modelViewMatrix",st.modelViewMatrix),we.setValue(V,"normalMatrix",st.normalMatrix),we.setValue(V,"modelMatrix",st.matrixWorld),et.uniformsGroups!==void 0){let Fe=et.uniformsGroups;for(let Qe=0,pi=Fe.length;Qe<pi;Qe++){let uf=Fe[Qe];Mt.update(uf,dn),Mt.bind(uf,dn)}}return dn}function fm(P,q){P.ambientLightColor.needsUpdate=q,P.sunLights.needsUpdate=q,P.sunLightShadows.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function dm(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(P,q,ht){let et=at.get(P);et.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),at.get(P.texture).__webglTexture=q,at.get(P.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:ht,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){let ht=at.get(P);ht.__webglFramebuffer=q,ht.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(P,q=0,ht=0){X=P,z=q,F=ht;let et=null,st=!1,Dt=!1;if(P){let Ut=at.get(P);if(Ut.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(V.FRAMEBUFFER,Ut.__webglFramebuffer),$.copy(P.viewport),Y.copy(P.scissor),Z=P.scissorTest,Et.viewport($),Et.scissor(Y),Et.setScissorTest(Z),U=-1;return}else if(Ut.__webglFramebuffer===void 0)rt.setupRenderTarget(P);else if(Ut.__hasExternalTextures)rt.rebindTextures(P,at.get(P.texture).__webglTexture,at.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ae=P.depthTexture;if(Ut.__boundDepthTexture!==ae){if(ae!==null&&at.has(ae)&&(P.width!==ae.image.width||P.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(P)}}let Ht=P.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Dt=!0);let jt=at.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(jt[q])?et=jt[q][ht]:et=jt[q],st=!0):P.samples>0&&rt.useMultisampledRTT(P)===!1?et=at.get(P).__webglMultisampledFramebuffer:Array.isArray(jt)?et=jt[ht]:et=jt,$.copy(P.viewport),Y.copy(P.scissor),Z=P.scissorTest}else $.copy(xt).multiplyScalar(j).round(),Y.copy(yt).multiplyScalar(j).round(),Z=_t;if(ht!==0&&(et=C),Et.bindFramebuffer(V.FRAMEBUFFER,et)&&Et.drawBuffers(P,et),Et.viewport($),Et.scissor(Y),Et.setScissorTest(Z),st){let Ut=at.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ut.__webglTexture,ht)}else if(Dt){let Ut=q;for(let Ht=0;Ht<P.textures.length;Ht++){let jt=at.get(P.textures[Ht]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ht,jt.__webglTexture,ht,Ut)}}else if(P!==null&&ht!==0){let Ut=at.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ut.__webglTexture,ht)}U=-1};function hf(P){let q=at.get(P);return(q.__readFormat!==P.format||q.__readType!==P.type)&&(q.__readFormat=P.format,q.__readType=P.type,q.__formatReadable=me.textureFormatReadable(P.format),q.__typeReadable=me.textureTypeReadable(P.type)),q}this.readRenderTargetPixels=function(P,q,ht,et,st,Dt,Yt,Ut=0){if(!(P&&P.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=at.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Yt!==void 0&&(Ht=Ht[Yt]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht){let jt=Et.getBoundFramebuffer(V.READ_FRAMEBUFFER);Et.bindFramebuffer(V.READ_FRAMEBUFFER,Ht);try{let ae=P.textures[Ut],Me=ae.format,Kt=ae.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ut);let ve=hf(ae);if(ve.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-et&&ht>=0&&ht<=P.height-st&&V.readPixels(q,ht,et,st,wt.convert(Me),wt.convert(Kt),Dt)}finally{Et.bindFramebuffer(V.READ_FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(P,q,ht,et,st,Dt,Yt,Ut=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=at.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Yt!==void 0&&(Ht=Ht[Yt]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht)if(q>=0&&q<=P.width-et&&ht>=0&&ht<=P.height-st){let jt=Et.getBoundFramebuffer(V.READ_FRAMEBUFFER);Et.bindFramebuffer(V.READ_FRAMEBUFFER,Ht);let ae=P.textures[Ut],Me=ae.format,Kt=ae.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ut);let ve=hf(ae);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,We),V.bufferData(V.PIXEL_PACK_BUFFER,Dt.byteLength,V.STREAM_READ),V.readPixels(q,ht,et,st,wt.convert(Me),wt.convert(Kt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(V.READ_FRAMEBUFFER,jt);let Ne=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Id(V,Ne,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,We),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Dt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(We),V.deleteSync(Ne),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,ht=0){let et=Math.pow(2,-ht),st=Math.floor(P.image.width*et),Dt=Math.floor(P.image.height*et),Yt=q!==null?q.x:0,Ut=q!==null?q.y:0;rt.setTexture2D(P,0),Et.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,ht,0,0,Yt,Ut,st,Dt),Et.unbindTexture()},this.copyTextureToTexture=function(P,q,ht=null,et=null,st=0,Dt=0){let Yt,Ut,Ht,jt,ae,Me,Kt,ve,We,Ne=P.isCompressedTexture?P.mipmaps[Dt]:P.image;if(ht!==null)Yt=ht.max.x-ht.min.x,Ut=ht.max.y-ht.min.y,Ht=ht.isBox3?ht.max.z-ht.min.z:1,jt=ht.min.x,ae=ht.min.y,Me=ht.isBox3?ht.min.z:0;else{let we=Math.pow(2,-st);Yt=Math.floor(P.width*we),Ut=Math.floor(P.height*we),P.isDataArrayTexture?Ht=Ne.depth:P.isData3DTexture?Ht=Math.floor(Ne.depth*we):Ht=1,jt=0,ae=0,Me=0}et!==null?(Kt=et.x,ve=et.y,We=et.z):(Kt=0,ve=0,We=0);let Ie=wt.convert(q.format),fn=wt.convert(q.type),Zt;q.isData3DTexture?(rt.setTexture3D(q,0),Zt=V.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(rt.setTexture2DArray(q,0),Zt=V.TEXTURE_2D_ARRAY):(rt.setTexture2D(q,0),Zt=V.TEXTURE_2D),Et.activeTexture(V.TEXTURE0),Et.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,q.flipY),Et.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Et.pixelStorei(V.UNPACK_ALIGNMENT,q.unpackAlignment);let Sn=Et.getParameter(V.UNPACK_ROW_LENGTH),Ae=Et.getParameter(V.UNPACK_IMAGE_HEIGHT),_s=Et.getParameter(V.UNPACK_SKIP_PIXELS),dn=Et.getParameter(V.UNPACK_SKIP_ROWS),ja=Et.getParameter(V.UNPACK_SKIP_IMAGES);Et.pixelStorei(V.UNPACK_ROW_LENGTH,Ne.width),Et.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ne.height),Et.pixelStorei(V.UNPACK_SKIP_PIXELS,jt),Et.pixelStorei(V.UNPACK_SKIP_ROWS,ae),Et.pixelStorei(V.UNPACK_SKIP_IMAGES,Me);let $i=P.isDataArrayTexture||P.isData3DTexture,ys=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){let we=at.get(P),rn=at.get(q),ei=at.get(we.__renderTarget),Fe=at.get(rn.__renderTarget);Et.bindFramebuffer(V.READ_FRAMEBUFFER,ei.__webglFramebuffer),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Qe=0;Qe<Ht;Qe++)$i&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,at.get(P).__webglTexture,st,Me+Qe),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,at.get(q).__webglTexture,Dt,We+Qe)),V.blitFramebuffer(jt,ae,jt+Yt,ae+Ut,Kt,ve,Kt+Yt,ve+Ut,V.DEPTH_BUFFER_BIT,V.NEAREST);Et.bindFramebuffer(V.READ_FRAMEBUFFER,null),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(st!==0||P.isRenderTargetTexture||at.has(P)){let we=at.get(P),rn=at.get(q);Et.bindFramebuffer(V.READ_FRAMEBUFFER,N),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,D);for(let ei=0;ei<Ht;ei++)$i?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,we.__webglTexture,st,Me+ei):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,we.__webglTexture,st),ys?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,rn.__webglTexture,Dt,We+ei):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,rn.__webglTexture,Dt),st!==0?V.blitFramebuffer(jt,ae,jt+Yt,ae+Ut,Kt,ve,Kt+Yt,ve+Ut,V.COLOR_BUFFER_BIT,V.NEAREST):ys?V.copyTexSubImage3D(Zt,Dt,Kt,ve,We+ei,jt,ae,Yt,Ut):V.copyTexSubImage2D(Zt,Dt,Kt,ve,jt,ae,Yt,Ut);Et.bindFramebuffer(V.READ_FRAMEBUFFER,null),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ys?P.isDataTexture||P.isData3DTexture?V.texSubImage3D(Zt,Dt,Kt,ve,We,Yt,Ut,Ht,Ie,fn,Ne.data):q.isCompressedArrayTexture?V.compressedTexSubImage3D(Zt,Dt,Kt,ve,We,Ne.width,Ne.height,Ht,Ie,Ne.data):V.texSubImage3D(Zt,Dt,Kt,ve,We,Yt,Ut,Ht,Ie,fn,Ne):P.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Dt,Kt,ve,Yt,Ut,Ie,fn,Ne.data):P.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Dt,Kt,ve,Ne.width,Ne.height,Ie,Ne.data):V.texSubImage2D(V.TEXTURE_2D,Dt,Kt,ve,Yt,Ut,Ie,fn,Ne);Et.pixelStorei(V.UNPACK_ROW_LENGTH,Sn),Et.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ae),Et.pixelStorei(V.UNPACK_SKIP_PIXELS,_s),Et.pixelStorei(V.UNPACK_SKIP_ROWS,dn),Et.pixelStorei(V.UNPACK_SKIP_IMAGES,ja),Dt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&V.generateMipmap(Zt),Et.unbindTexture()},this.initRenderTarget=function(P){at.get(P).__webglFramebuffer===void 0&&rt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?rt.setTextureCube(P,0):P.isData3DTexture?rt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?rt.setTexture2DArray(P,0):rt.setTexture2D(P,0),Et.unbindTexture()},this.resetState=function(){z=0,F=0,X=null,Et.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};_e.enabled=!1;var p1={u2:Uint16Array,i2:Int16Array,u1:Uint8Array,f4:Float32Array,u4:Uint32Array,i4:Int32Array};async function gc(s,t){let e=await fetch(s);if(!e.ok)throw new Error("\uB9F5 \uD30C\uC77C\uC744 \uBC1B\uC9C0 \uBABB\uD588\uC5B4\uC694 ("+e.status+")");let n=+e.headers.get("content-length")||3e6,i=[],r=0,a=e.body.getReader();for(;;){let{done:p,value:x}=await a.read();if(p)break;i.push(x),r+=x.length,t?.(Math.min(1,r/n))}let o=new Blob(i),l=new Uint8Array(await o.slice(0,2).arrayBuffer()),c;l[0]===31&&l[1]===139?c=await new Response(o.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():c=await o.arrayBuffer();let u=new DataView(c).getUint32(0,!0),h=JSON.parse(new TextDecoder().decode(new Uint8Array(c,4,u))),d=4+u;d+=(4-d%4)%4;let f={meta:h.meta};for(let p in h)if(p!=="meta"){let[x,m,g]=h[p];f[p]=new p1[g](c,d+x,m)}return f}function Mp(s){let t=s.ex.length,e=s.ep=new Float32Array(t*3),n=0,i=0;for(let o=0;o<t;o++)n+=s.ex[o],i+=s.ez[o],e[o*3]=n/50,e[o*3+1]=s.ey[o]/100,e[o*3+2]=i/50;let r=s.eh,a=r.length/11;for(let o=0;o<2;o++)for(let l=1;l<a;l++)r[o*a+l]+=r[o*a+l-1];return s.ex=s.ez=s.ey=null,s}function wu(s,t){let e=new Path2D,n=s["m_"+t],i=0;for(let r of s["m_"+t+"_n"]){for(let a=0;a<r;a++,i+=2)e[a?"lineTo":"moveTo"](n[i]*3,n[i+1]*3);e.closePath()}return e}var mc=class{constructor(t){var f,p;this.D=t;let e=t.eh,n=t.ep;this.p=n,this.edges=[];let i=t.meta.nodes,r=this.out=Array.from({length:i},()=>[]),a=this.deg=new Uint8Array(i),o=this.none=[],l=e.length/11,c=n.length/3,u=this.cum=new Float32Array(c),h=this.tg=new Float32Array(c*2),d=this.sl=new Float32Array(c);this.blk=new Map,[this.ox,this.oz,this.bt]=t.meta.grid,this.byTile=new Map,this.tiles=new Map;for(let x=0,m=0;x<l;x++){let g=z=>e[z*l+x],y=g(2),w={i:x,a:g(0),b:g(1),o:m,n:y,dir:g(3),lanes:g(4),w:g(5)/100,lw:g(6)/100,name:t.meta.names[g(7)],spd:g(8),cls:g(9),link:g(10),sig:o,len:0,hi:0,low:!1,sl:!1,bay:void 0,wide:!1},S=1e9,E=-1e9,b=1e9,v=-1e9,M=0,I=0,_=0,R=0;u[m]=0;for(let z=0;z<y;z++){let F=(m+z)*3,X=n[F],U=n[F+1],O=n[F+2];Math.abs(U)>M&&(M=Math.abs(U)),U<-.06&&(w.low=!0),X<S&&(S=X),X>E&&(E=X),O<b&&(b=O),O>v&&(v=O);let $=0,Y=0,Z=0;z<y-1&&($=n[F+3]-X,Y=n[F+5]-O,Z=Math.hypot($,Y),u[m+z+1]=I+=Z,$/=Z||1,Y/=Z||1);let B=$+_,W=Y+R,J=Math.hypot(B,W)||1;h[(m+z)*2]=B/J,h[(m+z)*2+1]=W/J,_=$,R=Y}if(w.len=I,w.hi=M,M>0){w.sl=!0;for(let z=0;z<y;z++){let F=m+Math.max(0,z-1),X=m+Math.min(y-1,z+1),U=m+z,O=($,Y)=>(n[Y*3+1]-n[$*3+1])/(u[Y]-u[$]||1);if(z&&z<y-1){let $=u[U]-u[F],Y=u[X]-u[U];d[U]=(O(F,U)*Y+O(U,X)*$)/($+Y||1)}else d[U]=O(F,X)}}this.edges.push(w),r[w.a].push([w,1]),w.dir||r[w.b].push([w,-1]),a[w.a]++,a[w.b]++;let L=w.w/2+2;for(let z=Math.floor((S-L)/512);z<=Math.floor((E+L)/512);z++)for(let F=Math.floor((b-L)/512);F<=Math.floor((v+L)/512);F++){let X=z*4096+F,U=this.blk.get(X);U||this.blk.set(X,U={a:z,b:F,e:[],g:null}),U.e.push(w)}let C=(m+(y>>1))*3,N=this.tkey(n[C],n[C+2]),D=this.byTile.get(N);D||this.byTile.set(N,D={e:[],s:[]}),D.e.push(w),m+=y}for(let x=0;x<t.by.length;x+=5)((f=this.edges[t.by[x]]).bay||(f.bay=[])).push({b:t.by[x+1],off:t.by[x+2],lb:t.by[x+3],lt:t.by[x+4]});for(let x=0;x<(t.tp?.length||0);x+=4)((p=this.edges[t.tp[x]]).tp||(p.tp=[])).push({b:t.tp[x+1],w:t.tp[x+2],l:t.tp[x+3]});for(let x of this.edges)x.bay?.length>1&&(x.wide=x.len-x.bay.reduce((m,g)=>m+g.off+g.lb,0)<110);this.signals=[];for(let x=0;x<t.sg.length;x+=4){let m={id:x/4,x:t.sg[x],z:t.sg[x+1],ap:[],xw:[]};for(let g=0;g<t.sg[x+3];g++){let y=(t.sg[x+2]+g)*8,w=this.edges[t.sa[y]],S=w.lanes+t.sa[y+6],E=[];for(let v=0;v<S;v++)E.push(t.sa[y+5]>>3*v&7);let b={e:w,dir:t.sa[y+1]?1:-1,ph:t.sa[y+2],off:t.sa[y+3],mv:t.sa[y+4],lanes:E,bay:t.sa[y+6],k:t.sa[y+7]%100/100,sp:t.sa[y+7]>=100,s:m};m.ap.push(b),w.sig===o?w.sig=[b]:w.sig.push(b)}this.signals.push(m);{let g=this.tkey(m.x,m.z),y=this.byTile.get(g);y||this.byTile.set(g,y={e:[],s:[]}),y.s.push(m)}}for(let x=0;x<t.xw.length;x+=4)this.signals[t.xw[x]].xw.push({e:this.edges[t.xw[x+1]],b:t.xw[x+2],off:t.xw[x+3]});for(let x of this.signals)this.plan(x)}legAng(t,e){let n={},i=Math.min(25,t.len*.8);this.at(t,e?t.len:0,n);let r=n.x,a=n.z;return this.at(t,e?t.len-i:i,n),Math.atan2(n.z-a,n.x-r)}turn(t,e){let n=e-this.legAng(t.e,t.dir>0)-Math.PI;return n=Math.atan2(Math.sin(n),Math.cos(n)),Math.abs(n)<.7?2:n>=.7&&n<2.6?4:n<=-.7&&n>-2.6?1:0}routes(t){let e={},n={};for(let i of t.s.xw){if(i.e===t.e||i.b&&i.e.dir)continue;let r=this.turn(t,i.ang);if(!r||!(t.mv&r))continue;let a=Math.abs(Math.cos(i.ang-this.legAng(t.e,t.dir>0))),o=(r===2?1-a:a)+(i.e.link?1:0);o>=n[r]||(n[r]=o,e[r]={e:i.e,dir:i.b?-1:1,s0:Math.min(Math.max(2,i.off-3),i.e.len*.7)})}return e}plan(t){for(let r of t.xw)r.ang=this.legAng(r.e,r.b);for(let r of t.ap)r.rt=this.routes(r);let e=t.phases=[],n=(r,a,o)=>{(r.length||a.length)&&e.push({S:new Set(r),L:new Set(a),d:o})};for(let r of[0,1]){let a=t.ap.filter(f=>f.ph===r),o=a.filter(f=>!(f.mv&2)),l=a.filter(f=>f.mv&2),c=l.filter(f=>f.mv&1),h=(l.some(f=>f.e.cls===1)?24:18)+t.id%4*2,d=c.some(f=>f.sp);if(l.length)if(!c.length)n(l,[],h);else if(!d&&c.every(f=>f.lanes[0]===1)){let f=c.length===1&&l.length>1?c:[];l.length===1?n(l,c,h):t.id%3?(n(l,[],h),n(f,c,11)):(n(f,c,11),n(l,[],h))}else if(!d&&l.every(f=>f.lanes.length===1)&&l.length>1)n(l,[],h),c.forEach(f=>f.perm=!0);else for(let f of l)n([f],f.mv&1?[f]:[],17);for(let f of o)n([],[f],14)}e.length===1&&e.push({S:new Set,L:new Set,d:14});for(let r of e)r.R=new Set;let i=0;for(let r of e)r.t=i,i+=r.d+4;t.cy=i,t.of=t.id*17.3%i;for(let r of t.xw)r.on=e.map(a=>!t.ap.some(o=>{let l=a.S.has(o),c=a.L.has(o);if(!l&&!c)return!1;if(Math.cos(this.legAng(o.e,o.dir>0)-r.ang)>.8)return!0;let u=this.turn(o,r.ang);return u===2&&l||u===1&&c}));for(let r of t.ap){if(r.rs=!1,r.lanes[r.lanes.length-1]!==4||!(r.mv&2)||!r.rt[4])continue;let a=t.xw.find(o=>o.e===r.rt[4].e);a&&(e.forEach((o,l)=>{!a.on[l]&&!t.ap.some(c=>c!==r&&(this.turn(c,a.ang)===2&&o.S.has(c)||this.turn(c,a.ang)===1&&(o.L.has(c)||c.perm&&o.S.has(c))))&&o.R.add(r)}),r.rs=e.some(o=>o.R.has(r)),r.rs=!1)}}tapAt(t,e,n){if(!t.tp||t.dir&&n<0)return 0;let i=0;for(let r of t.tp)i=Math.max(i,r.w*Math.max(0,1-(r.b?t.len-e:e)/r.l));return t.dir?i:i/2}inBay(t,e){return!!t.bay?.some(n=>(n.b?t.len-e:e)<n.off+n.lb+n.lt*.4)}bayAt(t,e){if(!t.bay)return 0;if(t.wide)return 1;let n=0;for(let i of t.bay){let r=i.b?t.len-e:e,a=(i.off+i.lb+i.lt-r)/i.lt;n=Math.max(n,a<0?0:a>1?1:a)}return n*n*(3-2*n)}hAt(t,e,n,i){let r=this.p,a=(t.o+e)*3+1,o=r[a],l=r[a+3];if(!t.sl)return o+(l-o)*n;let c=n*n,u=c*n;return o*(2*u-3*c+1)+l*(3*c-2*u)+i*(this.sl[t.o+e]*(u-2*c+n)+this.sl[t.o+e+1]*(u-c))}tkey(t,e){return Math.floor((t-this.ox)/this.bt)*1e3+Math.floor((e-this.oz)/this.bt)}cell(t,e){var u;let n=Math.floor(t/32),i=Math.floor(e/32),r=this.blk.get((n>>4)*4096+(i>>4));if(!r)return null;if(r.g)return r.g[(n&15)*16+(i&15)];let a=r.g=new Array(256).fill(null),o=this.p,l=r.a*16,c=r.b*16;for(let h of r.e)for(let d=0,f=h.o*3,p=h.w/2+2;d<h.n-1;d++,f+=3){let x=Math.max(0,Math.floor((Math.min(o[f],o[f+3])-p)/32)-l),m=Math.min(15,Math.floor((Math.max(o[f],o[f+3])+p)/32)-l),g=Math.max(0,Math.floor((Math.min(o[f+2],o[f+5])-p)/32)-c),y=Math.min(15,Math.floor((Math.max(o[f+2],o[f+5])+p)/32)-c);for(let w=x;w<=m;w++)for(let S=g;S<=y;S++)(a[u=w*16+S]||(a[u]=[])).push(h,d)}return a[(n&15)*16+(i&15)]}around(t,e,n){let i=new Set;for(let r=Math.floor((t-n)/512);r<=Math.floor((t+n)/512);r++)for(let a=Math.floor((e-n)/512);a<=Math.floor((e+n)/512);a++){let o=this.blk.get(r*4096+a);if(o)for(let l of o.e)i.add(l)}return i}each(t,e,n){let i=this.cell(t,e);if(!i)return;let r=this.p;for(let a=0;a<i.length;a+=2){let o=i[a],l=i[a+1],c=(o.o+l)*3,u=r[c+3]-r[c],h=r[c+5]-r[c+2],d=u*u+h*h||1,f=((t-r[c])*u+(e-r[c+2])*h)/d,p=f;f=f<0?0:f>1?1:f;let x=t-r[c]-u*f,m=e-r[c+2]-h*f,g=Math.sqrt(d),y=Math.hypot(x,m),w=-h*x+u*m>=0?1:-1;n(o,this.cum[o.o+l]+g*f,y*w,this.hAt(o,l,f,g),u/g,h/g,l===0&&p<0||l===o.n-2&&p>1?Math.abs(p-f)*g:0)}}nearest(t,e,n,i=1.2,r=0,a=0){let o=null,l=1e9;return this.each(t,e,(c,u,h,d,f,p)=>{if(Math.abs(d-n)>i)return;let x=Math.max(0,Math.abs(h)-c.w/2)*3+Math.abs(h)*.3+c.cls*.4;if(r||a){let m=f*r+p*a;x+=(1-(c.dir?m:Math.abs(m)))*4}x<l&&(l=x,o={e:c,s:u,lat:h,h:d,dx:f,dz:p})}),o}surface(t,e,n,i=0,r=0,a=null){let o=null,l=null,c=1e9,u=null,h=1e9,d=!1,f=0,p=0,x=null,m=null,g=0,y=0,w=0,S=0,E=0,b=0,v=()=>{if(!m)return;let M=m,I=w,_=Math.abs(g)-(M.w/2+(M.bay?1.5*this.bayAt(M,y):0)-this.tapAt(M,y,g)+(Math.abs(I)>.5?-.15:.3)),R=Math.abs(I-n),L={e:M,h:I,lat:g,over:_,dx:S,dz:E};if(M===a&&_<=.5&&b<=.25&&R<1&&(o=L),_<=0)if(R<.75)if(b>.25||M.dir&&I>.3&&S*i+E*r<-.6)(!x||R<Math.abs(x.h-n))&&(x=L);else{let C=Math.min(1.5,.02-_)**2;f+=I*C,p+=C,R<c&&(c=R,l=L)}else I>n&&I<n+2.4&&(d=!0);R<1.4&&_<h&&(h=_,u=L)};if(this.each(t,e,(M,I,_,R,L,C,N)=>{M!==m&&(v(),m=null),(!m||Math.abs(_)<Math.abs(g))&&(m=M,g=_,y=I,w=R,S=L,E=C,b=N)}),v(),o&&a.hi>.06&&(o.over<=0||l))return{ok:!0,h:o.h,road:o};if(l){if(l.e.hi>.06||n>.4)return{ok:!0,h:f/p,road:l};let M=l.over<-.3?0:this.raised(t,e);return{ok:!0,h:M*.14,road:l,raised:M>.02&&M<.98}}return x?{ok:!0,h:x.h,road:x}:n>.8||n<-.7?{ok:!1,rail:u,h:n}:d?{ok:!1,rail:null,h:n}:this.blocked(t,e)?{ok:!1,rail:null,h:0}:this.flat(t,e)}flat(t,e){let n=this.raised(t,e);return{ok:!0,h:n*.14,road:null,raised:n>.02&&n<.98,pave:n>.5}}raised(t,e){t-=this.ox+.5,e-=this.oz+.5;let n=Math.floor(t),i=Math.floor(e),r=t-n,a=e-i,o=this.bt,l=(u,h)=>{let d=Math.floor(u/o),f=Math.floor(h/o),p=this.tile(d*1e3+f)?.rz;return p?(u-=d*o,h-=f*o,p[h*188+(u>>3)]>>7-(u&7)&1):0},c=((l(n,i)*(1-r)+l(n+1,i)*r)*(1-a)+(l(n,i+1)*(1-r)+l(n+1,i+1)*r)*a-.5)/.4;return c<=0?0:c>=1?1:c}tile(t){return(t!==this.lk||!this.lt)&&(this.lk=t,this.lt=this.tiles.get(t)),this.lt}blocked(t,e){let n=this.tile(this.tkey(t,e));if(!n)return!this.D.meta.tiles[Math.floor((t-this.ox)/this.bt)+"_"+Math.floor((e-this.oz)/this.bt)];let i=Math.floor((t-this.ox)%this.bt/4),r=Math.floor((e-this.oz)%this.bt/4),a=r*375+i;return(n.mask[a>>3]>>7-(a&7)&1)===1}at(t,e,n){let i=this.p,r=this.cum,a=t.o;e=e<0?0:e>t.len?t.len:e;let o=0,l=t.n-1;for(;l-o>1;){let g=o+l>>1;r[a+g]<=e?o=g:l=g}let c=(t.o+o)*3,u=r[a+o+1]-r[a+o]||1,h=(e-r[a+o])/u;n.x=i[c]+(i[c+3]-i[c])*h,n.y=this.hAt(t,o,h,u),n.z=i[c+2]+(i[c+5]-i[c+2])*h;let d=this.tg,f=(a+o)*2,p=d[f]+(d[f+2]-d[f])*h,x=d[f+1]+(d[f+3]-d[f+1])*h,m=Math.sqrt(p*p+x*x)||1;return n.dx=p/m,n.dz=x/m,n}laneOff(t,e,n){let i=t.bay&&n!==void 0?1.5*this.bayAt(t,n):0;return e<0?this.inBay(t,n)?.1:.2+.5*t.lw+i:t.dir?-t.w/2+.4+(e+.5)*t.lw:t.lanes>1||t.cls<3?.2+(e+.5)*t.lw+i:t.w/4}},m1={s:0,l:0,left:0};function Os(s,t,e=m1){let n=s.s,i=n.phases,r=(t+n.of)%n.cy,a=i.length-1;for(;a&&r<i[a].t;)a--;let o=i[a],l=i[(a+1)%i.length],c=r-o.t-o.d,u=h=>o[h].has(s)?c<0||l[h].has(s)?2:c<3?1:0:0;return e.s=u("S"),e.l=u("L"),e.r=s.rs?u("R"):0,e.left=-c,e}function bp(s,t,e,n){let i=s.phases,r=(e+s.of)%s.cy,a=i.length-1;for(;a&&r<i[a].t;)a--;let o=i[a],l=o.d-(r-o.t);return n.s=!t.on[a]||l<1||r-o.t<1?0:l>o.d*.55?2:1,n.left=Math.ceil(l-1),n}var De=s=>new Jt(s),Au={day:{top:De("#3f86cf"),hor:De("#c9dfe9"),fog:De("#bcd3df"),sun:De("#fff4dc"),sunD:new H(.5,.75,.45).normalize(),sh:[.5/.75,.45/.75,.34],amb:.62,dif:.5,tint:De("#ffffff"),night:0,sea:De("#2f6f93")},dusk:{top:De("#2b3a78"),hor:De("#f59a62"),fog:De("#b0849a"),sun:De("#ffb27a"),sunD:new H(-.85,.16,.3).normalize(),sh:[-1.7,.6,.24],amb:.5,dif:.5,tint:De("#e6cfd8"),night:.55,sea:De("#3c4a7a")},night:{top:De("#060a1e"),hor:De("#232c5c"),fog:De("#151c40"),sun:De("#8fa4e0"),sunD:new H(.4,.7,-.5).normalize(),sh:[0,0,0],amb:.27,dif:.13,tint:De("#aab6ec"),night:1,sea:De("#0c1534")}},ue={uTop:{value:De("#000")},uHor:{value:De("#000")},uFog:{value:De("#000")},uSun:{value:De("#fff")},uSunD:{value:new H(0,1,0)},uAmb:{value:1},uDif:{value:1},uTint:{value:De("#fff")},uNight:{value:0},uSea:{value:De("#000")},uTime:{value:0},uFogD:{value:1500},uCar:{value:new Le},uCarY:{value:0},uBeam:{value:0},uNz:{value:null},uSg:{value:null},uNm:{value:null},uSh:{value:new H}};function Ap(s){let t=Au[s];ue.uTop.value.copy(t.top),ue.uHor.value.copy(t.hor),ue.uFog.value.copy(t.fog),ue.uSun.value.copy(t.sun),ue.uSunD.value.copy(t.sunD),ue.uAmb.value=t.amb,ue.uDif.value=t.dif,ue.uTint.value.copy(t.tint),ue.uNight.value=t.night,ue.uSea.value.copy(t.sea),ue.uSh.value.set(...t.sh)}var Sp=`
uniform vec3 uTop,uHor,uFog,uSun,uSunD,uTint,uSea,uSh; uniform float uAmb,uDif,uNight,uTime,uFogD,uCarY,uBeam; uniform vec4 uCar;
vec3 fogit(vec3 c,vec3 w){ float d=distance(w,cameraPosition); float f=1.-exp(-d/uFogD*sqrt(d/uFogD)); return mix(c,uFog,min(f,.9)); }
vec3 lit(vec3 c,vec3 n){ return c*(uTint*uAmb*(.8+.2*n.y)+uSun*uDif*max(dot(n,uSunD),0.))*1.25; }
float beam(vec3 w){ if(uBeam<.5) return 0.; vec2 d=w.xz-uCar.xy; float f=dot(d,uCar.zw); float s=abs(d.x*uCar.w-d.y*uCar.z);
  float b=smoothstep(1.5,7.,f)*(1.-smoothstep(22.*uBeam,60.*uBeam,f))*(1.-smoothstep(.35,1.,s/(2.2+f*.33))); return b*(1.-smoothstep(1.5,4.,abs(w.y-uCarY))); }`,Ue=(s,t,e={})=>new ln({uniforms:{...ue,...e.uniforms||{}},vertexShader:Sp+s,fragmentShader:Sp+t,...e,...e.uniforms?{uniforms:{...ue,...e.uniforms}}:{}}),Ba=`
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
 p=modelMatrix*p; vW=p.xyz; vN=mat3(modelMatrix)*n; gl_Position=projectionMatrix*viewMatrix*p; }`,In=(s={})=>Ue(Ba,"varying vec3 vC,vN,vW; void main(){ vec3 n=normalize(vN); vec3 c=lit(vC,n)+vC*beam(vW)*uNight*.8; gl_FragColor=vec4(fogit(c,vW),1.); }",s),yn=(s={})=>Ue(Ba,"varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(mix(vC,fogit(vC,vW),.45),1.); }",s),ce=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}add(t,e,n){let i=t,r=this.p.length/3,a=De(n),o=new H,l=new oe().getNormalMatrix(e),c=i.attributes.position,u=i.attributes.normal;for(let h=0;h<c.count;h++)o.fromBufferAttribute(c,h).applyMatrix4(e),this.p.push(o.x,o.y,o.z),o.fromBufferAttribute(u,h).applyMatrix3(l).normalize(),this.n.push(o.x,o.y,o.z),this.c.push(a.r,a.g,a.b);if(i.index)for(let h of i.index.array)this.i.push(r+h);else for(let h=0;h<c.count;h++)this.i.push(r+h);return this}box(t,e,n,i,r,a,o,l=0,c=0,u=0){return this.add(wp,new Vt().compose(new H(t,e,n),new gn().setFromEuler(new Kn(c,l,u,"YXZ")),new H(i,r,a)),o)}bar(t,e,n,i){let r=e.clone().sub(t),a=r.length(),o=new gn().setFromUnitVectors(new H(0,1,0),r.normalize());return this.add(wp,new Vt().compose(t.clone().add(e).multiplyScalar(.5),o,new H(n,a,n)),i)}geo(){let t=new he;return t.setAttribute("position",new Qt(this.p,3)),t.setAttribute("normal",new Qt(this.n,3)),t.setAttribute("color",new Qt(this.c,3)),t.setIndex(this.i),t}},wp=new jn(1,1,1);function Eu(s,t,e,n,i,r=0){let a=t.attributes.position,o=t.index.array,l=new Map;for(let c=0;c<o.length;c+=3){let u=Math.floor((a.getX(o[c])+a.getX(o[c+1])+a.getX(o[c+2]))/3/n)*1e3+Math.floor((a.getZ(o[c])+a.getZ(o[c+1])+a.getZ(o[c+2]))/3/n),h=l.get(u);h||l.set(u,h=[]),h.push(o[c],o[c+1],o[c+2])}return Rp(s,t,e,[...l.values()],i,r)}function Rp(s,t,e,n,i,r=0){let a=0;for(let f of n)a+=f.length;let o=t.attributes.position,l=new(o.count<65536?Uint16Array:Uint32Array)(a),c=new Ce(l,1),u=[],h=new H,d=0;for(let f of n){l.set(f,d);let p=new he;for(let g in t.attributes)p.setAttribute(g,t.attributes[g]);p.setIndex(c),p.setDrawRange(d,f.length),d+=f.length;let x=new Jn;for(let g=0;g<f.length;g++){let y=f[g];x.expandByPoint(h.set(o.getX(y),o.getY(y),o.getZ(y)))}p.boundingSphere=x.getBoundingSphere(new xn);let m=new ee(p,e);m.renderOrder=r,m.matrixAutoUpdate=!1,m.userData={c:p.boundingSphere.center,r:p.boundingSphere.radius,far:typeof i=="function"?i(x):i},s(m),u.push(m)}return u}var g1={transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:0,stencilFunc:Na,stencilZPass:La,side:xe,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-6},Pr=Ue(`varying vec3 vW; void main(){ vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
 p=instanceMatrix*p;
#endif
 p=modelMatrix*p; p.xz-=uSh.xy*max(p.y,0.); p.y=.02; vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,"varying vec3 vW; void main(){ float f=1.-smoothstep(250.,520.,distance(vW,cameraPosition)); if(f<=0.) discard; gl_FragColor=vec4(.04,.06,.14,uSh.z*f); }",g1);function Oa(s,t,e,n){let i=e;if(e.isInstancedMesh)i=new Ye(e.geometry,Pr,1),i.instanceMatrix=e.instanceMatrix,i.frustumCulled=!1,i.userData.of=e;else{let r=new he;r.setAttribute("position",e.geometry.attributes.position),r.setIndex(e.geometry.index),r.setDrawRange(e.geometry.drawRange.start,e.geometry.drawRange.count);let a=e.geometry.boundingSphere;r.boundingSphere=new xn(a.center,a.radius+130),i=new ee(r,Pr),i.matrixAutoUpdate=!1,i.userData={c:a.center,r:a.radius,far:n,sh:!0}}return i.renderOrder=-4,i.layers.set(1),s(i),e.isInstancedMesh&&t.shadows.push(i),i}var Tu=`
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
 gl_FragColor=vec4(fogit(o,vW),1.); }`,x1=["#a9a698","#7fa468","#e6d3a0","#b9b2a6","#aeaaa1","#3b3d42","#eef0ee","#f2b632","#eef0ee","#4a86a8","#eef0ee","#5f8a55","#c7ccd0","#a4a8ac","#6d7278","#d9d6ce","#6f9a58","#a9a69d","#a9a69d","#bdbab2","#d9637e","#1f9a63","#cfd6d2","#fff3d2"].map(De),Cr=2500,Ep=1150;function Cp(s,t,e,n){let i={shadows:[],near:[],far:[]},r=s.meta,[a,o,l]=r.grid,c=new ee(new _a(4e3,24,12),Ue("varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=vec4(p.xy,p.w*.99999,p.w); }",`varying vec3 vD; float hh(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1.,0.)),f.x),mix(hh(i+vec2(0.,1.)),hh(i+1.),f.x),f.y); } void main(){ vec3 d=normalize(vD); float h=max(d.y,0.); vec3 c=mix(uHor,uTop,pow(min(h*1.9,1.),.55)); float s=max(dot(d,uSunD),0.); c+=uSun*(pow(s,350.)*.9+pow(s,9.)*.16)*(1.-uNight*.35);
     if(d.y>.03){ vec2 q=d.xz/(d.y+.12)*1.15+uTime*.004; float n=vn(q)*.55+vn(q*2.3+3.)*.28+vn(q*5.1)*.17; float k=smoothstep(.52,.8,n)*smoothstep(.03,.2,d.y); vec3 cc=mix(uFog*1.08,uSun*uTint,.55)*(1.-uNight*.62); c=mix(c,cc,k*(.75-.35*uNight)); }
     c=mix(uFog,c,smoothstep(-.01,.09,d.y)); vec3 q=floor(d*170.); float r=fract(sin(dot(q,vec3(12.98,78.2,37.7)))*43758.5); c+=step(.9975,r)*step(.9,uNight)*smoothstep(.08,.4,d.y)*.7; gl_FragColor=vec4(c,1.); }`,{side:cn,depthWrite:!1}));c.frustumCulled=!1,c.renderOrder=6,e.add(c);let u=Ue("varying vec3 vW; void main(){ vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",`varying vec3 vW; void main(){ vec3 v=normalize(cameraPosition-vW); float d=distance(vW,cameraPosition); float a=1.-smoothstep(60.,900.,d); vec2 p=vW.xz;
     vec3 n=normalize(vec3((sin(p.x*.21+uTime*.9)+sin(p.y*.33+p.x*.1+uTime*1.3))*.05*a,1.,(sin(p.y*.27-uTime*1.1)+sin(p.x*.4-p.y*.17+uTime))*.05*a));
     float f=pow(1.-max(dot(n,v),0.),4.); vec3 c=mix(uSea,mix(uHor,uTop,.35),f*.75); float s=max(dot(reflect(-v,n),uSunD),0.); c+=uSun*pow(s,90.)*.5; gl_FragColor=vec4(fogit(c,vW),1.); }`),h=new ee(new he,u);h.frustumCulled=!1,h.matrixAutoUpdate=!1;let d=(U,O)=>{let $=[],Y=[];for(let W=U-5;W<=U+5;W++)for(let J=O-5;J<=O+5;J++){if(v.get(W*1e3+J)?.seaOk)continue;let lt=a+W*l,j=o+J*l,ut=$.length/3;$.push(lt,-3,j,lt+l,-3,j,lt,-3,j+l,lt+l,-3,j+l),Y.push(ut,ut+2,ut+1,ut+1,ut+2,ut+3)}h.geometry.dispose();let B=h.geometry=new he;B.setAttribute("position",new Qt($,3)),B.setIndex(Y)};h.renderOrder=5,e.add(h);let f=Ue("varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }","varying vec3 vW; void main(){ gl_FragColor=vec4(fogit(lit(vec3(.52,.52,.5),vec3(0.,.6,.3)),vW),1.); }",{side:xe}),p={uPal:{value:x1}},x="attribute vec4 a; varying vec2 vU; varying float vK; varying vec3 vW; void main(){ vec4 p=modelMatrix*vec4(a.x/80.,a.w>14.5&&a.w<19.5&&a.w!=17.?.14:0.,a.y/80.,1.); vW=p.xyz; vU=vec2(a.z/50.,0.); vK=a.w; gl_Position=projectionMatrix*viewMatrix*p; }",m=Ue(x,Tu,{uniforms:p,side:xe,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:16}),g=Ue(x,Tu,{uniforms:p,side:xe,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-16}),y=U=>Ue(`attribute vec2 b; varying vec2 vU; varying float vK; varying vec3 vW; void main(){ vW=position+vec3(0.,${U?".03":"0."},0.); vU=vec2(b.x,0.); vK=b.y; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,Tu,{uniforms:p,side:xe,...U?{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}:{}}),w=y(0),S=y(1),E=In(),b=Ue("varying vec3 vW,vN; void main(){ vW=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }","varying vec3 vW,vN; void main(){ vec3 n=normalize(vN); vec2 q=floor(vW.xz/9.); float r=fract(sin(dot(q,vec2(12.98,78.23)))*43758.5); vec3 c=mix(vec3(.30,.45,.27),vec3(.40,.53,.31),r*.6+.2*n.y); gl_FragColor=vec4(fogit(lit(c,normalize(n*vec3(2.2,1.,2.2))),vW),1.); }"),v=i.tiles=new Map,M=v1();function I(U,O,$,Y,Z,B,W,J,lt){let j=$.length/3,ut=new Float32Array(j*3),Ct=new Float32Array(j*2),xt=new Uint32Array(j/4*6);for(let _t=0;_t<j;_t++)ut[_t*3]=$[_t*3]/20+U.x,ut[_t*3+1]=$[_t*3+1]/100,ut[_t*3+2]=$[_t*3+2]/20+U.z,Ct[_t*2]=Z?Z[_t]/100:0,Ct[_t*2+1]=Y[_t>>2];for(let _t=0,nt=0;_t<j;_t+=4)xt[nt++]=_t,xt[nt++]=_t+1,xt[nt++]=_t+2,xt[nt++]=_t+2,xt[nt++]=_t+1,xt[nt++]=_t+3;let yt=new he;return yt.setAttribute("position",new Ce(ut,3)),yt.setAttribute("b",new Ce(Ct,2)),yt.setIndex(new Ce(xt,1)),Eu(O,yt,B,J,W,lt)}function*_(U){let O=U.D,$=B=>{e.add(B),U.far.push(B)},Y=U.x,Z=U.z;if(O.tv){let B=[],W=[];for(let[J,lt,j,,ut,Ct]of O.meta.tiles){let xt=new Map,yt=0;for(;yt<Ct;yt++){let _t=O.ti[ut+yt],nt=(j+_t)*4;if(O.tv[nt+3]!==0)break;let gt=xt.get(_t);gt===void 0&&(xt.set(_t,gt=B.length/4),B.push(O.tv[nt]+J*80,O.tv[nt+1]+lt*80,O.tv[nt+2],0)),W.push(gt)}}if(W.length){let J=new he;J.setAttribute("a",new Qt(B,4)),J.setIndex(W),J.boundingSphere=new xn(new H(Y+l/2,0,Z+l/2),l*.72);let lt=new ee(J,m);lt.renderOrder=-6,lt.matrixAutoUpdate=!1,$(lt)}}if(O.wv){let B=[],W=[];for(let[j,ut,Ct,xt,yt,_t]of O.meta.water){let nt=B.length/3;for(let gt=Ct;gt<Ct+xt;gt++)B.push(O.wv[gt*2]/80+j,-3,O.wv[gt*2+1]/80+ut);for(let gt=yt;gt<yt+_t;gt++)W.push(nt+O.wi[gt])}for(let j=0;j<W.length;j+=3){let ut=W[j]*3,Ct=W[j+1]*3,xt=W[j+2]*3;if((B[Ct]-B[ut])*(B[xt+2]-B[ut+2])-(B[Ct+2]-B[ut+2])*(B[xt]-B[ut])>0){let yt=W[j+1];W[j+1]=W[j+2],W[j+2]=yt}}let J=new he;J.setAttribute("position",new Qt(B,3)),J.setIndex(W),J.boundingSphere=new xn(new H(Y+l/2,-3,Z+l/2),l*.72);let lt=new ee(J,u);lt.renderOrder=5,lt.matrixAutoUpdate=!1,$(lt)}if(U.seaOk=!0,i.seaAt=null,yield,O.coast){let B=[],W=O.coast;for(let j=0;j<W.length;j+=4){let ut=W[j],Ct=W[j+1],xt=W[j+2],yt=W[j+3];B.push(ut,0,Ct,ut,-3.2,Ct,xt,0,yt,xt,0,yt,ut,-3.2,Ct,xt,-3.2,yt)}let J=new he;J.setAttribute("position",new Qt(B,3)),J.computeBoundingSphere();let lt=new ee(J,f);lt.renderOrder=4,lt.matrixAutoUpdate=!1,lt.userData={c:J.boundingSphere.center,r:J.boundingSphere.radius,far:2e3},$(lt)}if(O.hm){let J=(yt,_t)=>O.hm[_t*33+yt]/10,lt=[],j=[],ut=[],Ct=new Int32Array(1089).fill(-1),xt=(yt,_t)=>{let nt=_t*33+yt;if(Ct[nt]<0){Ct[nt]=lt.length/3;let gt=J(yt,_t);lt.push(Y+(yt-1)*50,gt>0?gt:-.6,Z+(_t-1)*50);let vt=J(yt-1,_t)-J(yt+1,_t),Rt=J(yt,_t-1)-J(yt,_t+1),St=Math.hypot(vt,100,Rt);j.push(vt/St,100/St,Rt/St)}return Ct[nt]};for(let yt=1;yt<31;yt++)for(let _t=1;_t<31;_t++)if(Math.max(J(_t,yt),J(_t+1,yt),J(_t,yt+1),J(_t+1,yt+1))>.4){let nt=xt(_t,yt),gt=xt(_t+1,yt),vt=xt(_t,yt+1),Rt=xt(_t+1,yt+1);ut.push(nt,vt,gt,gt,vt,Rt)}if(ut.length){let yt=new he;yt.setAttribute("position",new Qt(lt,3)),yt.setAttribute("normal",new Qt(j,3)),yt.setIndex(ut),yt.computeBoundingSphere();let _t=new ee(yt,b);_t.matrixAutoUpdate=!1,$(_t)}}yield,O.ev&&(I(U,$,O.ev,O.ek,null,w,W=>W.max.y>32?0:1800,500,0).forEach(W=>W.geometry.boundingSphere.center.y>1&&Oa($,i,W,420)),yield),yield*Tp(O,U,$,i,M,!1)}function*R(U){let O=U.D,$=W=>{e.add(W),U.near.push(W)},Y=new ce;if(O.tv)for(let[W,J,lt,j,ut,Ct]of O.meta.tiles){let xt=O.ti.subarray(ut,ut+Ct),yt=0;for(;yt<Ct&&O.tv[(lt+xt[yt])*4+3]===0;)yt+=3;if(yt>=Ct)continue;let _t=new he;_t.setAttribute("a",new Ce(O.tv.subarray(lt*4,(lt+j)*4),4)),_t.setIndex(new Ce(xt,1)),_t.setDrawRange(yt,Ct-yt),_t.boundingSphere=new xn(new H(330,0,330),440);let nt=new ee(_t,g);nt.position.set(W,0,J),nt.renderOrder=-5,nt.matrixAutoUpdate=!1,nt.updateMatrix(),nt.userData={c:new H(W+330,0,J+330),r:440,far:1300},$(nt)}if(yield,O.mv&&(I(U,$,O.mv,O.mk,O.mu,S,1100,500,1),yield),O.pill)for(let W=0;W<O.pill.length;W+=5){let[J,lt,j,ut,Ct]=O.pill.subarray(W,W+5);Y.box(J,(lt-4)/2,j,2,lt+4,2,"#9a9ea2",-ut),Y.box(J,lt-.5,j,2,1.1,Ct*.9,"#9a9ea2",-ut)}yield;let Z=t.byTile.get(U.k),B={};if(Z){for(let W of Z.e)if(W.hi>3&&W.len>25){for(let[J,lt]of[[W.a,1.5],[W.b,W.len-1.5]])if(t.deg[J]===1){if(t.at(W,lt,B),B.y<3)continue;let j=Math.atan2(B.dx,B.dz),ut=Math.round(W.w/1.2),Ct=Math.cos(j),xt=-Math.sin(j);for(let yt=0;yt<ut;yt++){let _t=(yt+.5-ut/2)*W.w/ut;Y.box(B.x+Ct*_t,B.y+.55,B.z+xt*_t,W.w/ut,1.1,.5,yt%2?"#f4f1ea":"#e2622b",j)}}}}Z?.s.length&&(yield*i.signalTile(U,Z.s,Y,$)),Y.i.length&&Eu($,Y.geo(),E,500,900).forEach(J=>Oa($,i,J,420)),yield,yield*Tp(O,U,$,i,M,!0),yield*i.propTile(U,$),yield*i.streetTile(U,Z,$)}let L=(U,O)=>{for(let $ of U[O])e.remove($),$.geometry.dispose(),$.dispose?.();U[O].length=0},C=(U,O,$)=>Math.hypot(Math.max(U.x-O,0,O-U.x-l),Math.max(U.z-$,0,$-U.z-l)),N=0,D=1e9,z=1e9,F=[];i.err=0,i.stream=(U,O)=>{if(i.px=U,i.pz=O,Math.hypot(U-D,O-z)>60){D=U,z=O,F=[];for(let Z=Math.floor((U-Cr-a)/l);Z<=Math.floor((U+Cr-a)/l);Z++)for(let B=Math.floor((O-Cr-o)/l);B<=Math.floor((O+Cr-o)/l);B++){let W=Z*1e3+B,J=Z+"_"+B;if(!r.tiles[J])continue;let lt=v.get(W);C(lt||{x:a+Z*l,z:o+B*l},U,O)>Cr||(lt||v.set(W,lt={k:W,n:J,x:a+Z*l,z:o+B*l,st:0,nst:0,far:[],near:[],lists:{}}),F.push(lt))}for(let Z of[...v.values()]){let B=C(Z,U,O);Z.nst&&B>Ep+450&&(L(Z,"near"),Z.nst=0,Z.lists={},Z.ng=null),B>Cr+700&&(L(Z,"far"),Z.dead=!0,v.delete(Z.k),t.tiles.delete(Z.k),t.lk=null,i.seaAt=null)}}let $=Math.floor((U-a)/l),Y=Math.floor((O-o)/l);i.seaAt!==$*1e3+Y&&(i.seaAt=$*1e3+Y,d($,Y));for(let Z of F)Z.d=C(Z,U,O);F.sort((Z,B)=>Z.d-B.d);for(let Z of F){if(N>4)break;Z.st||Z.wait>performance.now()||(Z.st=1,N++,gc(n+"t/"+Z.n+".bin?v="+r.tiles[Z.n]).then(B=>{N--,i.err=0,!Z.dead&&(Z.D=B,Z.st=2,t.tiles.set(Z.k,B),t.lk=null)},()=>{N--,Z.st=0,i.err++,Z.wait=performance.now()+2500}))}},i.work=U=>{let O=performance.now();do{let $=null;for(let Z of F)if(!Z.dead){if(Z.st===2&&(Z.fg=_(Z),Z.st=3),Z.st===3){$=[Z,"fg"];break}if(Z.st===4&&Z.d<Ep&&(Z.nst||(Z.ng=R(Z),Z.nst=1),Z.nst===1)){$=[Z,"ng"];break}}if(!$)return!1;let Y=$[0];Y[$[1]].next().done&&($[1]==="fg"?Y.st=4:(Y.nst=2,i.fresh=!0),Y[$[1]]=null)}while(performance.now()-O<U);return!0},i.ready=U=>{let O=0,$=0;for(let Y of F)Y.d<U&&(O+=2,$+=(Y.st===4)+(Y.nst===2));return O?$/O:1},i.hill=(U,O)=>{let $=v.get(t.tkey(U,O)),Y=$?.D?.hm;if(!Y)return 0;let Z=(U-$.x)/50+1,B=(O-$.z)/50+1,W=Math.floor(Z),J=Math.floor(B),lt=(j,ut)=>Y[ut*33+j]/10;return Z-=W,B-=J,(lt(W,J)*(1-Z)+lt(W+1,J)*Z)*(1-B)+(lt(W,J+1)*(1-Z)+lt(W+1,J+1)*Z)*B},i.each=(U,O,$,Y,Z)=>{for(let B of v.values()){let W=B.lists[U];W&&C(B,O,$)<Y+20&&W.each(O,$,Y,Z)}};let X=new ce;_1(t,e,X,i);{let U=O=>{e.add(O),i.far.push(O)};for(let O of Eu(U,X.geo(),E,500,$=>$.max.y>32?0:900))Oa(U,i,O,420)}return y1(t,i),M1(e,i),i.cull=(U,O,$=1)=>{let Y=ue.uSh.value.z>0&&i.shadowOn!==!1,Z=B=>{for(let W=0;W<B.length;W++){let J=B[W],lt=J.userData;lt.sh&&!Y?J.visible=!1:lt.far?J.visible=Math.hypot(lt.c.x-U,lt.c.z-O)-lt.r<lt.far*$:lt.sh&&(J.visible=!0)}};Z(i.far);for(let B of v.values())Z(B.far),Z(B.near);for(let B of i.shadows)B.visible=Y,Y&&(B.count=B.userData.of.count)},i}function*Tp(s,t,e,n,i,r){let a=s.bh,o=s.bp;if(!a)return;let l=a.length/4,c=t.prot=[],u=D=>a[D+2]===6===r,h=0;for(let D=0;D<a.length;D+=4)u(D)&&(h+=a[D+3]*(a[D+2]===4?6:5)+(a[D+2]===6||a[D+2]===0?40:0));if(!h)return;let d=t.x,f=t.z,p=t.k*977%6e4,x=r?375:750,m=new Map,g=new Float32Array(h*3),y=new Int8Array(h*4),w=new Uint8Array(h*4),S=new Uint16Array(h*4),E=0,b=0,v=[[.9,.88,.83],[.86,.87,.88],[.93,.91,.86],[.84,.8,.73],[.88,.83,.77],[.8,.82,.84]],M=[[.62,.36,.28],[.68,.45,.35],[.86,.83,.77],[.78,.77,.75],[.92,.9,.86],[.58,.57,.56],[.8,.72,.62],[.52,.34,.29],[.88,.86,.8],[.7,.72,.74]],I=[[.3,.52,.38],[.33,.56,.42],[.6,.6,.58],[.52,.52,.51],[.36,.5,.4]],_=0,R=(D,z,F,X,U,O,$,Y,Z,B,W)=>{let J=Math.min(255,Math.floor(_));return g[E*3]=D,g[E*3+1]=z,g[E*3+2]=F,y[E*4]=X*127,y[E*4+1]=U*127,y[E*4+2]=O*127,y[E*4+3]=Math.min(127,(_-J)*127),w[E*4]=$[0]*255,w[E*4+1]=$[1]*255,w[E*4+2]=$[2]*255,w[E*4+3]=J,S[E*4]=Math.min(65535,Y*32),S[E*4+1]=Math.min(65535,Z*32),S[E*4+2]=B,S[E*4+3]=W,E++},L=(D,z,F,X,U,O,$,Y,Z,B)=>{let W=Math.cos(Y),J=Math.sin(Y),lt=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([ut,Ct])=>[z+W*ut*U/2-J*Ct*O/2,F+J*ut*U/2+W*Ct*O/2]);_=0;for(let ut=0;ut<4;ut++){let Ct=lt[ut],xt=lt[(ut+1)%4],yt=Math.hypot(xt[0]-Ct[0],xt[1]-Ct[1]),_t=(xt[1]-Ct[1])/yt,nt=-(xt[0]-Ct[0])/yt,gt=R(Ct[0],X,Ct[1],_t,0,nt,Z,0,9,7,B);R(xt[0],X,xt[1],_t,0,nt,Z,0,9,7,B),R(Ct[0],X+$,Ct[1],_t,0,nt,Z,0,9,7,B),R(xt[0],X+$,xt[1],_t,0,nt,Z,0,9,7,B),D.push(gt,gt+2,gt+1,gt+1,gt+2,gt+3)}let j=R(lt[0][0],X+$,lt[0][1],0,1,0,Z,0,9,7,B);for(let ut=1;ut<4;ut++)R(lt[ut][0],X+$,lt[ut][1],0,1,0,Z,0,9,7,B);D.push(j,j+1,j+2,j,j+2,j+3)};for(let D=0;D<l;D++){D%60===59&&(yield);let z=D*4,F=(p+D)%65536;if(!u(z)){b+=a[z+3]*2;continue}let X=a[z],U=a[z+1],O=a[z+2],$=a[z+3],Y=[],Z=[];for(let Lt=0;Lt<$;Lt++)Y.push(new Pt(o[b+Lt*2]/8+d,o[b+Lt*2+1]/8+f)),Z.push(s.bf[b/2+Lt]);b+=$*2;let B=Math.abs(Math.sin(F*127.1)*43758.5%1),W=B*97%1,J=v[Math.floor(B*6)],lt=X,j=X+U,ut=J,Ct=Math.floor((Y[0].x-d)/x)*100+Math.floor((Y[0].y-f)/x),xt=m.get(Ct);xt||m.set(Ct,xt=[]),O===1&&(J=B<.5?[.36,.5,.62]:[.45,.56,.62]),O===2&&(J=[.8,.84,.88]),O===3&&(J=[.88,.87,.85]),O===5&&(J=[.75,.83,.84]),ut=J.map(Lt=>Lt*.8),O===4&&(lt=24,j=30,J=ut=[.92,.93,.95]),O===6&&(J=M[Math.floor(B*10)],ut=I[Math.floor(W*5)]),En.area(Y)<0&&(Y.reverse(),Z.reverse(),Z.push(Z.shift()));let yt=lt-(X>0?12:0),_t=32*Math.floor(Math.min(U,1e3)/2),nt=0,gt=0,vt=0,Rt=0,St=0;for(let Lt=0;Lt<$;Lt++){let Bt=Y[Lt],qt=Y[(Lt+1)%$],V=Bt.distanceTo(qt)||1,Ee=(qt.y-Bt.y)/V,se=-(qt.x-Bt.x)/V,me=O+16*Z[Lt]+_t;_=V;let Et=R(Bt.x,yt,Bt.y,Ee,0,se,J,V,0,me,F);if(R(qt.x,yt,qt.y,Ee,0,se,J,0,0,me,F),R(Bt.x,j,Bt.y,Ee,0,se,J,V,j-lt,me,F),R(qt.x,j,qt.y,Ee,0,se,J,0,j-lt,me,F),xt.push(Et,Et+2,Et+1,Et+1,Et+2,Et+3),nt+=V,V>gt&&(gt=V,vt=Math.atan2(qt.y-Bt.y,qt.x-Bt.x)),Rt+=Bt.x/$,St+=Bt.y/$,O===6&&Z[Lt]&&V>5&&W<.62&&X<1){let Wt=Math.min(4,Math.floor((U-3.4)/1.15));for(let at=0;at<Wt;at++){if(Math.abs(Math.sin(F*3.3+Lt*7.1+at*1.7)*999)%1<.2)continue;let A=(F*5+Lt*3+at*11)%24+8,T=.9;c.push({x:Bt.x+(qt.x-Bt.x)*.35/V+Ee*(.12+T/2),y:3.9+at*1.12,z:Bt.y+(qt.y-Bt.y)*.35/V+se*(.12+T/2),dx:(qt.x-Bt.x)/V,dz:(qt.y-Bt.y)/V,s:T,h:1.05,i:A})}}}_=0;let Gt=$===4?[[0,1,2],[0,2,3]]:En.triangulateShape(Y,[]),Ft=E;for(let Lt of Y)R(Lt.x,j,Lt.y,0,1,0,ut,0,0,O===4?14:10,F);for(let[Lt,Bt,qt]of Gt)xt.push(Ft+Lt,Ft+Bt,Ft+qt);if(O===4){Ft=E;for(let Lt of Y)R(Lt.x,lt,Lt.y,0,-1,0,J,Lt.x+500,Lt.y+2500,15,F);for(let[Lt,Bt,qt]of Gt)xt.push(Ft+Lt,Ft+Bt,Ft+qt)}if((O===6&&W<.72||O===0)&&gt>7){let Lt=!1;for(let Bt=0,qt=$-1;Bt<$;qt=Bt++)Y[Bt].y>St!=Y[qt].y>St&&Rt<(Y[qt].x-Y[Bt].x)*(St-Y[Bt].y)/(Y[qt].y-Y[Bt].y)+Y[Bt].x&&(Lt=!Lt);Lt&&(O===0?L(xt,Rt,St,j,7,5,4.2,vt,J,F):(L(xt,Rt,St,j,3.4,2.8,2.5,vt,J,F),B<.7&&L(xt,Rt+Math.cos(vt)*2.9,St+Math.sin(vt)*2.9,j,1.5,1.5,1.5,vt,B<.35?[.9,.74,.2]:[.25,.47,.7],F)))}}let C={position:new Ce(g,3),normal:new Ce(y,4,!0),color:new Ce(w,4,!0),a:new Ce(S,4)};{let D=new Uint8Array(h);for(let z=0;z<E;z++)D[z]=Math.max(0,y[z*4+3])*2;C.nw=new Ce(D,1,!0)}yield;let N=new he;for(let D in C)N.setAttribute(D,C[D]);for(let D of Rp(e,N,i,[...m.values()],r?750:0))Oa(e,n,D,r?300:450);yield}function v1(){return Ue("attribute vec4 a; attribute vec4 color; attribute float nw; varying vec4 vA; varying vec4 vC; varying vec3 vN,vW; void main(){ vA=vec4(a.xy/32.,a.zw); vC=color; vN=normal; vC.a=floor(color.a*255.+.5)+nw; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",`uniform sampler2D uNz,uSg,uNm; varying vec4 vA; varying vec4 vC; varying vec3 vN,vW; float h2(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); }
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
     gl_FragColor=vec4(fogit(o*(1.-uNight*.25*step(ty,5.5))+e,vW),1.); }`)}function _1(s,t,e,n){let[i,r]=[-3462.8,-2330],a=(_,R)=>[i+_*1.2195/.35,r+R*1.2195/.35],o=[[731,814],[695,861],[605,973],[569,1020]].map(_=>a(..._)),l={},c=o.map(([_,R])=>{let L=[];for(let C of s.edges)if(C.name==="\uAD11\uC548\uB300\uB85C"&&C.hi>15){let N=1e9,D=0;for(let z=0;z<C.len;z+=6){s.at(C,z,l);let F=Math.hypot(l.x-_,l.z-R);F<N&&(N=F,D=z)}N<60&&(s.at(C,D,l),L.push({...l,w:C.w}))}return L.sort((C,N)=>C.y-N.y),L});if(c.some(_=>_.length<2)){console.warn("bridge decks missing",c.map(_=>_.length));return}let u=(_,R,L)=>new H(_,R,L),h=c.map(_=>u((_[0].x+_[_.length-1].x)/2,0,(_[0].z+_[_.length-1].z)/2)),d=h[3].clone().sub(h[0]).normalize(),f=u(-d.z,0,d.x),p=-Math.atan2(d.z,d.x),x=Math.abs((c[1][0].x-c[1].at(-1).x)*f.x+(c[1][0].z-c[1].at(-1).z)*f.z),m=(x+11)/2+1.6,g="#dfe5ea",y=112,w=[];for(let _ of[1,2]){let R=h[_];for(let L of[-1,1]){let C=R.clone().addScaledVector(f,L*m);e.box(C.x,y/2-2,C.z,5,y+4,3.6,g,p);for(let N=8;N<y;N+=9)w.push(C.x,N,C.z,0)}for(let L of[33,62,88,108])e.box(R.x,L,R.z,3.6,4.5,m*2,g,p);e.box(R.x,1,R.z,26,6,m*2+18,"#a8adb0",p)}for(let _ of[0,3])e.box(h[_].x,7,h[_].z,34,17,m*2+4,"#b5b9bc",p);let S=(_,R,L,C,N,D)=>{for(let z of[-1,1]){let F=null;for(let X=0;X<=D;X++){let U=X/D,O=_.clone().lerp(R,U).addScaledVector(f,z*m);O.y=L+(C-L)*U-N*4*U*(1-U),F&&e.bar(F,O,.9,g),X&&X<D&&e.bar(O,u(O.x,25,O.z),.22,g),w.push(O.x,O.y+.8,O.z,1),F=O}}},E=(_,R)=>h[_].distanceTo(h[R]);S(h[1],h[2],y,y,y-32,Math.round(E(1,2)/14)),S(h[0],h[1],27,y,14,Math.round(E(0,1)/14)),S(h[2],h[3],y,27,14,Math.round(E(2,3)/14));let b=E(0,3),v=Math.round(b/13);for(let _ of[-1,1])for(let R=0;R<v;R++){let L=h[0].clone().addScaledVector(d,R*b/v).addScaledVector(f,_*(m-.8)),C=L.clone().addScaledVector(d,b/v),N=R%2;e.bar(u(L.x,N?24:17,L.z),u(C.x,N?17:24,C.z),.5,g),R%2&&w.push(L.x,26,L.z,2)}for(let _ of[-1,1])for(let R of[16.8,24]){let L=h[0].clone().addScaledVector(f,_*(m-.8)),C=h[3].clone().addScaledVector(f,_*(m-.8));e.bar(u(L.x,R,L.z),u(C.x,R,C.z),.8,g)}let M=new he;M.setAttribute("a",new Qt(w,4)),M.setAttribute("position",new Qt(w.filter((_,R)=>R%4<3),3));let I=new oa(M,Ue(`attribute vec4 a; varying vec3 vL; void main(){ vec4 p=viewMatrix*vec4(a.xyz,1.); gl_Position=projectionMatrix*p; gl_PointSize=clamp(900./-p.z,2.2,9.)*step(.3,uNight);
    float t=fract(uTime*.05+a.x*.0012+a.y*.002); vec3 r=.55+.45*cos(6.28*(t+vec3(0.,.33,.62))); vL=a.w<.5?mix(vec3(1.,.8,.5),r,.4):a.w<1.5?r:vec3(1.,.72,.35); }`,"varying vec3 vL; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vL*(1.2-d)*uNight,1.); }",{transparent:!0,blending:wr,depthWrite:!1}));I.frustumCulled=!1,t.add(I),n.bridge={c:h[1].clone().lerp(h[2],.5),ax:d,rt:f}}function y1(s,t){let e={},n="#8b9197",i="#15181b",r,a,o,l,c,u,h=(C,N)=>{let D=!1;return s.each(C,N,(z,F,X,U,O,$,Y)=>{U<1&&Y<.5&&Math.abs(X)<z.w/2+1.5*s.bayAt(z,F)+.5&&(D=!0)}),!D};t.clear=h;let d=(C,N,D,z,F,X,U,O)=>{let $=-X,Y=F,Z=Math.atan2(-F,-X),B=C.four&&!O,W=B?4:3,J=O?["r","y","R"]:B?["r","y","l","g"]:["r","y","g"],lt=U?.36:.46,j=U?.13:.17,ut=W*lt+.1,Ct={};U?u.box(N,D,z,.42,ut,.2,i,Z):(u.box(N,D,z,ut,.5,.22,i,Z),u.box(N+F*.13,D,z+X*.13,ut+.24,.74,.03,"#0c0e10",Z)),J.forEach((xt,yt)=>{let _t=(yt-(W-1)/2)*lt,nt=N+(U?0:$*_t)-F*.125,gt=z+(U?0:Y*_t)-X*.125,vt=D-(U?_t:0);u.box(nt-F*.13,vt+j+.015,gt-X*.13,j*1.9,.02,.26,i,Z);let Rt=xt==="l"||xt==="R"?l:o;Ct[xt]=Rt.length,Rt.push([nt,vt,gt,Z,j,xt==="R"])}),r.push({a:C,ids:Ct,st:"",rs:O})},f=C=>{for(let N of C.ap){let D=N.e,z=N.dir>0?D.len-N.off:N.off;s.at(D,z,e);let F=e.dx*N.dir,X=e.dz*N.dir,U=e.x,O=e.z,$=N.bay?1.5:0;N.four=!!(N.mv&1)&&!N.perm;let Y=N.lanes.length,Z=s.laneOff(D,N.bay?-1:0,z),B=s.laneOff(D,D.lanes-1,z),W=D.w/2+$+1.1,J,lt,j,ut=N.rt[2];if(ut){s.at(ut.e,ut.dir>0?ut.s0:ut.e.len-ut.s0,e),J=(e.x-U)*F+(e.z-O)*X+1.5;let Gt=-(e.x-U)*X+(e.z-O)*F;W=Math.max(B+2,Gt+ut.e.w/2+1.5*s.bayAt(ut.e,ut.dir>0?ut.s0:ut.e.len-ut.s0)+1.1)}else J=N.off*2+3;for(let Gt=0;Gt<14&&(lt=U+F*J-X*W,j=O+X*J+F*W,!h(lt,j));Gt++)Gt%3===2?J+=2.5:W+=1.2;let Ct=Math.atan2(-F,-X),xt=5.7,yt=Math.min(W-1.2,Y>2?Z+1:Z-.2),_t=W-yt;u.box(lt,3.3,j,.24,6.6,.24,n),u.box(lt+X*_t/2,xt+.42,j-F*_t/2,_t,.13,.13,n,Ct),u.box(lt+X*1.2,xt+.75,j-F*1.2,2.5,.06,.06,n,Ct,0,-.28);let nt=Gt=>[lt+X*(W-Gt),xt,j-F*(W-Gt)],gt=Y>2&&B-Z>5?[Z+1.1,B-.3]:[(Z+B)/2];for(let Gt of gt){let[Ft,Lt,Bt]=nt(Math.min(Gt,W-1.4));d(N,Ft,Lt,Bt,F,X,!1)}if(N.perm){let[Gt,Ft,Lt]=nt(Math.min(gt[0]+1.35,W-.8));a.push([Gt-F*.1,Ft,Lt-X*.1,Ct,0]),u.box(Gt,Ft,Lt,.74,.74,.05,"#dfe3e6",Ct)}if(!N.rs)continue;let vt=D.w/2+$+.8,Rt,St;for(let Gt=0;Gt<8&&(Rt=U-F*.4-X*vt,St=O-X*.4+F*vt,!h(Rt,St));Gt++)vt+=.9;u.box(Rt,1.9,St,.13,3.8,.13,n),d(N,Rt-F*.18,3.1,St-X*.18,F,X,!0,!0),a.push([Rt-F*.24,3.95,St-X*.24,Ct,1]),u.box(Rt-F*.1,3.95,St-X*.1,1.04,.4,.05,"#dfe3e6",Ct)}for(let N of C.xw){if(N.e.link)continue;let D=N.e,z=N.b?D.len-N.off+4.2:N.off-4.2;if(z<0||z>D.len)continue;s.at(D,z,e);let F=D.w/2+1.5*s.bayAt(D,z)+.9,X=-e.dz,U=e.dx,O=e.x,$=e.z;for(let Y of[-1,1]){let Z=O+X*F*Y,B=$+U*F*Y;if(!h(Z,B))continue;let W=X*Y,J=U*Y,lt=Math.atan2(-W,-J);u.box(Z,1.5,B,.1,3,.1,n),u.box(Z,2.75,B,.34,.7,.18,i,lt);let j=[o.length,o.length+1];for(let ut of[0,1])o.push([Z-W*.1,2.91-ut*.32,B-J*.1,lt,.11]);c.push({s:C,x:N,ids:j,st:-1})}}},p=C=>(C.setAttribute("color",new Qt(new Array(C.attributes.position.count*3).fill(1),3)),C),x=new Vt,m=new Jt,g=new H,y=yn(),w=(C,N)=>{let D=new Ye(C.clone(),y,Math.max(1,N.length));return D.count=N.length,N.forEach(([z,F,X,U,O,$],Y)=>{x.makeRotationY(U),$&&x.multiply(new Vt().makeRotationZ(Math.PI)),x.scale(g.set(O,O,O)).setPosition(z,F,X),D.setMatrixAt(Y,x),D.setColorAt(Y,m.set("#1a1a1a"))}),D},S=p(new Cs(1,8)),E=p(new va(new Mi([[-1,0],[-.15,.8],[-.15,.32],[.95,.32],[.95,-.32],[-.15,-.32],[-.15,-.8]].map(([C,N])=>new Pt(C,N))))),b,v;{let C=document.createElement("canvas");C.width=C.height=128;let N=C.getContext("2d");N.fillStyle="#1c58b8",N.fillRect(0,0,128,128),N.strokeStyle="#fff",N.lineWidth=5,N.strokeRect(6,6,116,116),N.lineWidth=11,N.beginPath(),N.moveTo(86,74),N.lineTo(86,40),N.lineTo(48,40),N.stroke(),N.fillStyle="#fff",N.beginPath(),N.moveTo(26,40),N.lineTo(52,20),N.lineTo(52,60),N.fill(),N.font="bold 34px PlexKR, sans-serif",N.textAlign="center",N.fillText("\uBE44\uBCF4\uD638",64,110),b=new An({map:new vn(C)});let D=document.createElement("canvas");D.width=256,D.height=96;let z=D.getContext("2d");z.fillStyle="#fff",z.fillRect(0,0,256,96),z.strokeStyle="#111",z.lineWidth=5,z.strokeRect(5,5,246,86),z.fillStyle="#111",z.font="bold 42px PlexKR, sans-serif",z.textAlign="center",z.fillText("\uC6B0\uD68C\uC804 \uC2E0\uD638",128,63),v=new An({map:new vn(D)})}let M={r:"#ff3020",y:"#ffb31c",g:"#1fff8a",l:"#1fff8a"},I={r:"#34100e",y:"#33260d",g:"#0c2a1c",l:"#0c2a1c"},_={},R=0;t.updateSignals=C=>{if(t.t=C,!(R++%5))for(let N of t.tiles.values())N.sig&&N.near.length&&L(N.sig,C)};let L=({heads:C,walk:N,li:D,ai:z},F)=>{let X=!1;for(let U of C){if(Os(U.a,F,_),U.rs){let W="R"+_.r;W!==U.st&&(U.st=W,X=!0,D.setColorAt(U.ids.r,m.set(_.r?I.r:M.r)),D.setColorAt(U.ids.y,m.set(_.r===1?M.y:I.y)),z.setColorAt(U.ids.R,m.set(_.r===2?M.l:I.l)));continue}let O=U.a.mv&2?_.s===2:_.l===2,$=_.s===1||_.l===1&&_.s!==2,Y=U.a.four&&_.l===2,Z={g:O&&!(Y&&!(U.a.mv&2)),l:Y,y:$,r:!O&&!$||Y&&_.s!==2&&!$},B=(Z.r?"r":"")+(Z.y?"y":"")+(Z.l?"l":"")+(Z.g?"g":"");if(B!==U.st){U.st=B,X=!0;for(let W in U.ids)(W==="l"?z:D).setColorAt(U.ids[W],m.set(Z[W]?M[W]:I[W]))}}for(let U of N){bp(U.s,U.x,F,_);let O=_.s===1?F*2%2<1?1:3:_.s;O!==U.st&&(U.st=O,X=!0,D.setColorAt(U.ids[0],m.set(O?"#34100e":"#ff3020")),D.setColorAt(U.ids[1],m.set(O===1||O===2?"#1fff8a":"#0c2a1c")))}X&&(D.instanceColor.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0))};t.signalTile=function*(C,N,D,z){let F={heads:[],walk:[],li:null,ai:null},X=[],U=[],O=[],$=0;for(let B of N)r=F.heads,c=F.walk,a=X,o=U,l=O,u=D,f(B),++$%3===0&&(yield);let Y=B=>(B.count&&(B.computeBoundingSphere(),B.matrixAutoUpdate=!1,B.userData={c:B.boundingSphere.center,r:B.boundingSphere.radius,far:520},z(B)),B);F.li=Y(w(S,U)),F.ai=Y(w(E,O));let Z=(B,W,J,lt)=>{let j=X.filter(Ct=>Ct[4]===B),ut=new Ye(new Ze(W,J),lt,Math.max(1,j.length));ut.count=j.length,j.forEach(([Ct,xt,yt,_t],nt)=>ut.setMatrixAt(nt,x.makeRotationY(_t).setPosition(Ct,xt,yt))),Y(ut)};Z(0,.7,.7,b),Z(1,1,.37,v),C.sig=F,L(F,t.t||0)}}function M1(s,t){let e=(M,I,_,R)=>new Hn(M,I,_,R),n=(M,I,_)=>new Vt().makeTranslation(M,I,_),i=(M,I)=>{let _=new Is(M,I),R=_.attributes.position;for(let L=0;L<R.count;L++){let C=R.getX(L),N=R.getY(L),D=R.getZ(L),z=1+.16*Math.sin(C*4.1+N*2.3)*Math.cos(D*3.7-N*3.1);R.setXYZ(L,C*z,N*z*.9,D*z)}return _.computeVertexNormals(),_},r=new ce().add(e(.12,.17,2.6,5),n(0,1.3,0),"#6b543f").add(i(1.75,1),n(0,3.9,0),"#527f40").add(i(1.15,1),n(.55,5,.3),"#648f4b").add(i(1,0),n(-.8,4.7,-.5),"#5a8845").geo(),a=new ce().add(e(.13,.2,6.4,5),n(0,3.2,0),"#8a7356");for(let M=0;M<7;M++)a.add(new Bi(.42,2.6,3),new Vt().makeRotationY(M*.9).multiply(new Vt().makeTranslation(1.15,6.15,0)).multiply(new Vt().makeRotationZ(-1.95)),"#4f8a45");let o=new ce().add(e(.15,.2,2,5),n(0,1,0),"#5d4736").add(new Bi(2.1,4.4,6),n(0,4,0),"#3f6d3f").add(new Bi(1.5,3,6),n(0,6.2,0),"#4a7a45"),l=new ce().box(0,3.7,0,.14,7.4,.14,"#7f868d").box(0,7.4,-1,.1,.1,2.1,"#7f868d").geo(),c=new ce().box(0,7.32,-1.8,.3,.1,.75,"#ffffff").geo(),u=(M,I,_)=>{let R=new Ye(M,I,_);return R.count=0,R.frustumCulled=!1,s.add(R),R},h=In(),d=560,f=[u(r,h,d),u(a.geo(),h,d),u(o.geo(),h,d)],p=u(l,h,260),x=u(c,Ue(Ba,"varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(fogit(mix(lit(vec3(.8),vec3(0.,1.,0.)),vec3(1.,.86,.6),uNight),vW),1.); }"),260),m=u(new Ze(19,19).rotateX(-Math.PI/2).translate(0,.06,-2.6),Ue("varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vec4 p=instanceMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }","varying vec2 vU; varying vec3 vW; void main(){ float d=length(vU-.5)*2.; float a=max(1.-d,0.); a*=a; float f=1.-smoothstep(120.,260.,distance(vW,cameraPosition)); gl_FragColor=vec4(vec3(1.,.72,.38)*a*.42*uNight*f,1.); }",{transparent:!0,blending:wr,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-12}),260);t.pool=m;let g=new Vt,y=new gn,w=new H,S=new H,E=new H(0,1,0);for(let M of[...f,p])Oa(I=>s.add(I),t,M);let b=1e9,v=1e9;t.propTile=function*(M){let I=M.D.trees,_=M.D.lamps,R=t.Near;if(I){let L=[];for(let C=0;C<I.length;C+=3){let N=I[C]/16+M.x,D=I[C+1]/16+M.z;L.push({x:N,z:D,y:I[C+2]===2?t.hill(N,D):0,k:I[C+2],r:Math.abs(Math.sin(C*7.7))})}M.lists.tree=new R(L),yield}if(_){let L=[];for(let C=0;C<_.length;C+=4)L.push({x:_[C],y:_[C+1],z:_[C+2],a:Math.atan2(-Math.cos(_[C+3]),-Math.sin(_[C+3]))});M.lists.lamp=new R(L),yield}},t.updateProps=(M,I,_)=>{if(Math.hypot(M-b,I-v)<25&&!t.fresh)return;b=M,v=I;let R=[0,0,0];t.each("tree",M,I,_,C=>{let N=C.k;if(R[N]>=d)return;let D=.8+C.r*.5;g.compose(S.set(C.x,C.y,C.z),y.setFromAxisAngle(E,C.r*40),w.set(D,D,D)),f[N].setMatrixAt(R[N]++,g)}),f.forEach((C,N)=>{C.count=R[N],C.instanceMatrix.needsUpdate=!0});let L=0;t.each("lamp",M,I,_,C=>{L>=260||(g.makeRotationY(C.a).setPosition(C.x,C.y,C.z),p.setMatrixAt(L,g),x.setMatrixAt(L,g),m.setMatrixAt(L,g),L++)});for(let C of[p,x,m])C.count=L,C.instanceMatrix.needsUpdate=!0}}var yc=1.4800000000000002,Pp=.52,b1=.16,Ir=[1.38,1.38,-1.32,-1.32],Lr=[-.79,.79,-.79,.79],S1=[24e3,24e3,21500,21500],w1=[2150,2150,2e3,2e3],E1=[16e3,9500],Ru=1470*9.81*yc/2.7/2,Cu=1470*9.81*1.22/2.7/2,xc=.32,Qn=[4.212,2.637,1.8,1.386,1,.772],T1=3.385,Pu=3.195,Ip=.17,vc=[[0,90],[800,122],[1500,158],[2500,180],[3500,191],[4500,195],[5500,184],[6200,168],[6450,0],[9e3,0]],A1=.6,cs=(s,t,e)=>s<t?t:s>e?e:s,Iu=(s,t,e)=>s+(t-s)*e,Lp=(s,t,e)=>(e=cs((e-s)/(t-s),0,1),e*e*(3-2*e)),R1=s=>{for(let t=1;t<vc.length;t++)if(s<=vc[t][0]){let[e,n]=vc[t-1],[i,r]=vc[t];return n+(r-n)*(s-e)/(i-e)}return 0},_c=(s,t,e,n)=>{let i=n*t*(1.04-22e-6*t);return i>1?-i*Math.sin(1.35*Math.atan(e*t/(1.35*i)*s)):0},za=class{constructor(t){this.roads=t,this.reset(0,0,0,0),this.engine=!1,this.gear="P",this.cond=100,this.odo=0}get v(){return this.u}set v(t){if(this.u){let e=t/this.u;Math.abs(e)<3&&(this.w*=Math.min(1,Math.abs(e)),this.r*=Math.min(1,Math.abs(e)))}this.u=t}reset(t,e,n,i){Object.assign(this,{x:t,y:e,z:n,th:i,u:0,w:0,r:0,vy:0,pitch:0,pr:0,roll:0,rr:0,steer:0,wa:0,rpm:this.rpm>0&&this.engine?700:0,we:this.engine?74:0,g:0,ax:0,lat:0,hit:0,slip:0,thr:0,brk:0,te:0,pb:0,lock:0,sh:1,r0:Qn[0],hold:0,af:0,ar:0,spin:0,surf:null,tcs:!1,abs:!1,pf:null}),this.gh=[e,e,e,e],this.gf=[e,e,e,e],this.wy=[0,0,0,0],this.fz=[Ru,Ru,Cu,Cu],this.fresh=!0}start(){return this.engine?(this.engine=!1,"\uC2DC\uB3D9\uC744 \uAED0\uC5B4\uC694"):this.cond<=0?"\uCC28\uAC00 \uACE0\uC7A5 \uB0AC\uC5B4\uC694. \uBA54\uB274\uC5D0\uC11C \uC218\uB9AC\uD558\uC138\uC694":(this.engine=!0,this.eng=0,this.gear==="D"&&(this.g=this.pick(),this.r0=Qn[this.g],this.sh=1),this.we=135,this.rpm=1290,"")}setGear(t,e){return t===this.gear?"":this.gear==="P"&&e<.2?"\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uC740 \uCC44\uB85C \uAE30\uC5B4\uB97C \uBC14\uAFB8\uC138\uC694":t==="P"&&Math.abs(this.u)>1||t==="R"&&this.u>2||t==="D"&&this.u<-2?"\uCC28\uB97C \uBA48\uCD98 \uB4A4\uC5D0 \uBC14\uAFB8\uC138\uC694":(this.gear=t,this.g=t==="D"?this.pick():0,this.sh=1,this.r0=Qn[this.g],this.hold=.75,this.since=9,this.lock=0,this.eng=0,"")}pick(){let t=Math.max(0,this.u)/xc*Pu*9.549,e=0;for(;e<5&&t*Qn[e]>2100;)e++;return e}shift(t){this.r0=this.ratio(),this.down=t<this.g,this.g=t,this.sh=0,this.hold=.75,this.since=0}ratio(){return this.gear==="R"?T1:Iu(this.r0,Qn[this.g],Lp(0,1,this.sh))}drive(t,e){let n=this.engine,i=this.gear==="D"||this.gear==="R",r=this.we;this.te+=((n?e.thr:0)-this.te)*Math.min(1,t/.1);let a=r*9.549,o=1-Math.pow(1-this.te,1.5),l=-(14+r*.055)*(1-o);if(n?(l+=o*R1(a)*(this.cond>30?1:.55),a<760&&(l+=Math.min(90,(760-a)*.9))):l-=25,e.eb&&n&&i&&this.te<.05&&a>1200&&(l-=32),!i)return l-=r*.01,this.we=Math.max(0,r+l/Ip*t),a>4200&&o>.1&&(this.we=Math.min(this.we,440)),this.rpm=this.we*9.549,0;this.eng=Math.min(1,(this.eng||0)+t/.45);let c=this.gear==="R"?-1:1,u=this.ratio(),h=Math.max(0,this.u*c)/xc*u*Pu;this.sh<1&&(this.sh=Math.min(1,this.sh+t/.34),l*=1-.45*Math.sin(Math.PI*this.sh)*(Qn[this.g]<this.r0?1:.5));let d=r>5?h/r:1,f,p=1;d<=1?(f=.00305*r*r*(d<.86?1-.22*d:.811*(1-d)/.14),p=1.95-.95*Math.min(1,d/.86)):f=-.0022*r*r*Math.min(1,(d-1)*3.5),n||(f*=.3);let x=e.eb&&this.gear==="D"&&this.u>4&&this.sh>=1||this.gear==="D"&&this.g>=2&&this.u>11&&this.te<.85&&this.sh>=1?1:0;this.lock+=cs(x-this.lock,-t/.12,t/.5);let m=cs((r-h)*7,-260,260)*this.lock;if(this.we=cs(r+(l-f*this.eng-m)/Ip*t,n?45:0,690),this.rpm=this.we*9.549,this.gear==="D"&&e.eb){this.hold-=t;let g=h*9.549;this.sh>=1&&this.hold<=0&&(this.g>0&&g*Qn[this.g-1]/Qn[this.g]<3700?this.shift(this.g-1):g>5600&&this.g<5&&this.shift(this.g+1))}else if(this.gear==="D"){this.hold-=t,this.since=(this.since??9)+t;let g=h*9.549,y=this.te<.06;this.floor=this.te>.88?(this.floor||0)+t:0,this.lift=y?(this.lift||0)+t:0,this.press=y?0:(this.press||0)+t;let w=this.floor>1;(!y||this.lift>4)&&(this.qf=(this.qf||0)+(this.te-(this.qf||0))*Math.min(1,t/(this.te>(this.qf||0)?.45:1.8)));let S=w?this.te:this.qf;if(this.sh>=1&&this.hold<=0){let E=1600+S*1150+S*S*S*3100,b=1e3+S*450+S*S*450,v=Qn[this.g-1]/Qn[this.g];this.g<5&&!(e.brk>.1)&&(y?this.lift>.8&&g>4e3:g>E&&(this.press>2.5&&(!this.down||this.since>2.2)||this.since>6||g>Math.max(E+900,4200)))?this.shift(this.g+1):this.g>0&&(w&&g<3e3&&g*v<4700?this.shift(this.g>1&&g*Qn[this.g-2]/Qn[this.g]<3900?this.g-2:this.g-1):g<b&&g*v<E*.85&&(g<1e3||this.since>1.5)&&this.shift(this.g-1))}}else if(this.u<-9)return 0;return c*(p*f*this.eng+m)*u*Pu*.93/xc}step(t,e,n){this.steer=e.steer;let i=this.wa=e.steer*A1,r=Math.sin(i),a=Math.cos(i),o=this.roads;this.thr=this.engine?e.thr:0,this.brk=e.brk,this.hit=0;let l=Math.sin(this.th),c=Math.cos(this.th),u=this.u,h=this.w,d=!this.surf?.road&&!this.surf?.pave,f=d?.72:1.02,p=Math.max(1,Math.ceil(t/.0034)),x=t/p,m=0,g=0;for(let E=0;E<p;E++){let b=0,v=0,M=0,I=this.wy,_=this.fz,R=this.cr||(this.cr=[0,0,0,0]);for(let Wt=0;Wt<4;Wt++){let at=this.gf[Wt];this.gf[Wt]+=(this.gh[Wt]-at)*Math.min(1,x*38);let rt=this.y+this.pitch*Ir[Wt]-this.roll*Lr[Wt],A=this.vy+this.pr*Ir[Wt]-this.rr*Lr[Wt];I[Wt]=this.gf[Wt]-rt,R[Wt]=(this.gf[Wt]-at)/x-A}for(let Wt=0;Wt<4;Wt++){let at=Wt^1,rt=Wt<2?Ru:Cu;_[Wt]=Math.max(0,rt+S1[Wt]*I[Wt]+w1[Wt]*R[Wt]+E1[Wt>>1]*(I[Wt]-I[at])+(Math.abs(I[Wt])>.085?9e4*(I[Wt]-Math.sign(I[Wt])*.085):0));let A=_[Wt]-rt;b+=A,v+=A*Ir[Wt],M-=A*Lr[Wt]}m=(this.gf[0]+this.gf[1]-(this.gf[2]+this.gf[3]))/2/2.7,g=(this.gf[1]+this.gf[3]-(this.gf[0]+this.gf[2]))/2/1.58;let L=_[0]+_[1],C=_[2]+_[3],N=this.u,D=this.w,z=this.r,F=Math.abs(N),X=D+1.22*z,U=D-yc*z,O=Math.atan2(X*a-N*r,Math.max(.6,Math.abs(N*a+X*r))),$=Math.atan2(U,Math.max(.6,F)),Y=Math.min(1,x*(F+1.5)/.45);this.af+=(O-this.af)*Y,this.ar+=($-this.ar)*Y;let Z=e.hand&&F>.5,B=_c(this.af,_[0],11.2,f)+_c(this.af,_[1],11.2,f),W=(_c(this.ar,_[2],15,f)+_c(this.ar,_[3],15,f))*(Z?.42:1),J=this.drive(x,e),lt=(Wt,at)=>f*at*Math.sqrt(Math.max(.05,1-(Wt/Math.max(1,f*1.06*at))**2)),j=lt(B,L),ut=lt(W,C);this.tcs=Math.abs(J)>j*.98&&F>.3,J=cs(J,-j,j),this.pb+=(e.brk-this.pb)*Math.min(1,x/.07);let Ct=Math.pow(this.pb,1.25)*1470*10.2,xt=Math.min(Ct*.66,j*.97),yt=Math.min(Ct*.34,ut*.95);this.abs=Ct*.66>j*.97&&F>2,e.hand&&(yt=Math.max(yt,C*.62*f)),this.gear==="P"&&(xt=Math.max(xt,L*.7));let _t=.39*N*F+Math.sign(N)*1470*9.81*(d?.06:.012)*Math.min(1,F*3),nt=J*a-B*r+0-_t-1470*9.81*m,gt=B*a+J*r+W-1470*9.81*g,vt=N+(nt/1470+z*D)*x,Rt=(xt+yt)/1470*x;vt=Math.abs(vt)<=Rt?0:vt-Math.sign(vt)*Rt;let St=-Math.sign(N)*xt,Gt=D+(gt/1470-z*N)*x,Ft=z+(1.22*(B*a+(J+St)*r)-yc*W)/2450*x,Lt=1-Lp(1.6,4.5,F);if(Lt>0){let Wt=vt*Math.tan(i)/2.7;Ft=Iu(Ft,Wt,Lt),Gt=Iu(Gt,Wt*yc,Lt)}vt===0&&(Ft=Gt=0);let Bt=(vt-N)/x-z*D,qt=(Gt-D)/x+z*N;this.u=vt,this.w=Gt,this.r=Ft;let V=1470*Pp*.78;this.vy+=b/1470*x,this.pr+=(v+V*Bt)/2300*x,this.rr+=(M-1470*Pp*qt)/560*x,this.y+=this.vy*x,this.pitch+=this.pr*x,this.roll+=this.rr*x;let Ee=this.r*x/2,se=Math.sin(this.th+Ee),me=Math.cos(this.th+Ee),Et=this.w-this.r*b1;this.x+=(se*this.u+me*Et)*x,this.z+=(-me*this.u+se*Et)*x,this.th+=this.r*x,this.spin+=this.u*x/xc}this.odo+=Math.abs(this.u)*t,this.ax+=((this.u-u)/t-this.ax)*Math.min(1,t*9),this.lat+=(this.r*this.u-this.lat)*Math.min(1,t*9),this.slip=Math.max(0,(Math.max(Math.abs(this.af),Math.abs(this.ar))-.09)*5)*(Math.abs(this.u)>3?1:0)+(this.tcs||this.abs?.25:0)+(e.hand&&Math.abs(this.u)>3?.4:0);{let E=this.surf?.road?.e;if(E&&(E.hi>.06||this.pf)){let b=o.nearest(this.x,this.z,this.y,1.2,Math.sin(this.th),-Math.cos(this.th)),v=!1;this.pf&&b&&b.e!==this.pf&&o.each(this.x,this.z,(M,I,_,R,L,C,N)=>{M===this.pf&&N<.05&&Math.abs(_)<M.w/2-.3&&(v=!0)}),v||(this.pf=b&&b.e.hi>.06?b.e:null)}}l=Math.sin(this.th),c=Math.cos(this.th);let y=null,w=0,S=null;for(let E=0;E<4;E++){let b=this.x+l*Ir[E]*1.18+c*Lr[E],v=this.z-c*Ir[E]*1.18+l*Lr[E],M=o.surface(b,v,this.gh[E],l,-c,this.pf);if(M.ok){let I=Math.abs(this.u),_=this.go||(this.go=[0,0,0,0]),R=this.hb||(this.hb=[0,0,0,0]);if(this.fresh)_[E]=0;else if(M.road?.e?.hi>.06&&!M.raised){let L=R[E]-M.h;Math.abs(L)>.012+I*t*.2&&Math.abs(L)<.4&&(_[E]+=L)}_[E]*=Math.exp(-I*t/4),R[E]=M.h,this.gh[E]=M.h+_[E]+(I>1&&!M.raised?.0012*Math.sin(b*1.7+v*.9)+8e-4*Math.sin(b*3.1-v*3.7):0),(!S||M.road&&!S.road)&&(S=M)}else(!y||M.rail&&!y.rail)&&(y=M,w=E)}if(S&&(this.surf=S),this.fresh){this.fresh=!1;for(let E=0;E<4;E++)this.gf[E]=this.gh[E];this.pitch=(this.gh[0]-this.gh[2])/2.7,this.y=(this.gh[0]+this.gh[2])/2-this.pitch*.03}y&&this.bump(y,w,l,c),n&&this.hit>2.5&&(this.cond=Math.max(0,this.cond-(this.hit-2)*1.6),this.cond<=0&&(this.engine=!1))}knock(t,e,n,i){let r=Math.sin(this.th),a=Math.cos(this.th),o=t*r-e*a,l=t*a+e*r,c=this.u*o+this.w*l-n;if(c>=0)return 0;let u=-c*.62;return this.u+=u*o,this.w+=u*l,this.r=cs(this.r+i*l*u*1470/2450*.6,-2.5,2.5),-c}bump(t,e,n,i){let r=Ir[e]*1.18,a=Lr[e],o=this.x+n*r+i*a,l=this.z-i*r+n*a,c=0,u=0,h=.06,d=t.rail;if(d&&d.over<3){let m=-Math.sign(d.lat);c=-d.dz*m,u=d.dx*m,h=cs(d.over+.02,.02,.35)}else{for(let y=0;y<12;y++){let w=y*Math.PI/6;this.roads.surface(o+Math.cos(w)*2.6,l+Math.sin(w)*2.6,this.gh[e],n,-i).ok&&(c+=Math.cos(w),u+=Math.sin(w))}Math.hypot(c,u)<.3&&(c=this.x-o,u=this.z-l);let g=Math.hypot(c,u)||1;c/=g,u/=g}this.x+=c*h,this.z+=u*h;let f=c*n-u*i,p=c*i+u*n,x=(this.u-this.r*a)*f+(this.w+this.r*r)*p;if(x<0){this.hit=-x;let m=r*p-a*f,g=-x*1.12/(1/1470+m*m/2450),y=1-Math.min(.5,-x*.035+.004);this.u+=g*f/1470,this.w+=g*p/1470,this.r=cs(this.r+m*g/2450,-2.5,2.5),this.u*=y,this.w*=y}}};var Bs=450;function zs(s,t=!0){let e=new ce,n=new ce,i=(h,d,f,p)=>{let x=h.length,m=[];for(let I of[-1,1])for(let[_,R]of h)m.push(new H(I*d(R,_),R,_));let g=[],y=(I,_,R)=>g.push(m[I],m[_],m[R]);for(let I=0;I<x;I++){let _=(I+1)%x;y(I,_,x+I),y(_,x+_,x+I)}for(let[I,_,R]of En.triangulateShape(h.map(([L,C])=>new Pt(L,C)),[]))y(I,_,R),y(x+I,x+R,x+_);let w=new he().setFromPoints(g);w.computeVertexNormals();let S=new H(0,.8,0),E=w.attributes.normal,b=w.attributes.position,v=new H,M=new H;for(let I=0;I<b.count;I+=3)if(v.fromBufferAttribute(b,I),M.fromBufferAttribute(E,I),v.sub(S),Math.abs(M.x)>.6?M.x*v.x<0:Math.abs(M.y)>.5?M.y*v.y<0&&v.y>.2:M.z*v.z<0)for(let _=0;_<3;_++)E.setXYZ(I+_,-M.x,-M.y,-M.z);p.add(w,new Vt,f)},r=h=>(d,f)=>h-Math.max(0,Math.abs(f)-1.75)**2*.42-Math.max(0,.5-d)*.16-Math.max(0,d-.72)*.1,a=(h=0)=>d=>.875-Math.max(0,d-.93)*.46+h,o=h=>{let d=[];for(let f=0;f<=6;f++){let p=Math.PI*f/6;d.push([h-Math.cos(p)*.4,.33+Math.sin(p)*.39])}return d};i([[-2.24,.3],...o(-1.38),...o(1.32),[2.22,.32],[2.3,.5],[2.29,.8],[2.2,.95],[1.6,1],[-.98,.97],[-1.6,.9],[-2.1,.77],[-2.27,.62],[-2.3,.45]],r(.91),s,e),i([[1.78,.97],[1.2,1.27],[.8,1.42],[.2,1.475],[-.25,1.45],[-.6,1.27],[-1.12,.95]],a(),s,e);let l="#18222d",c="#15181c",u="#24282e";i([[1.3,1],[.98,1.25],[.72,1.36],[.36,1.4],[.34,1]],a(.012),l,n),i([[.27,1],[.28,1.405],[-.2,1.39],[-.52,1.24],[-.86,1]],a(.012),l,n),i([[1.7,1.03],[1.2,1.29],[.86,1.415],[.84,1.38],[1.62,1]],h=>.8-Math.max(0,h-.93)*.5,l,n),i([[-1.05,1.005],[-.62,1.28],[-.32,1.435],[-.3,1.39],[-1,.98]],h=>.8-Math.max(0,h-.93)*.5,l,n),n.box(0,.36,0,1.5,.2,4.1,c).box(0,.4,-2.29,1.3,.17,.06,c).box(0,.62,-2.29,.84,.13,.05,u).box(0,.42,2.29,1.3,.16,.06,c).box(0,.67,2.31,.52,.12,.02,"#f1f3f2").box(0,.45,-2.325,.5,.11,.02,"#f1f3f2");for(let h of[-1,1])n.box(h*.905,.82,.62,.02,.03,.17,u).box(h*.905,.82,-.32,.02,.03,.17,u).box(h*.9,.62,.32,.012,.6,.014,"#50555c").box(h*.9,.36,-.03,.04,.1,1.95,c),e.box(h*.99,1,-.8,.2,.14,.13,s).box(h*.9,.96,-.8,.08,.04,.08,s);if(t)for(let h of[-.79,.79])for(let d of[-1.38,1.32])Nr(n,h,.32,d);return{body:e.geo(),glass:n.geo()}}function Nr(s,t,e,n,i=16){let r=(a=0)=>new Vt().makeTranslation(t+a,e,n);s.add(new Hn(.32,.32,.21,i).rotateZ(Math.PI/2),r(),"#17181b"),s.add(new Hn(.21,.21,.216,i).rotateZ(Math.PI/2),r(),"#7d848b");for(let a=0;a<5;a++)s.add(new jn(.222,.19,.055),r().multiply(new Vt().makeRotationX(a*Math.PI*.4)).multiply(new Vt().makeTranslation(0,.1,0)),"#c9ced3");return s}var hi=(s={})=>Ue(Ba,"varying vec3 vC,vN,vW; void main(){ vec3 n=normalize(vN),v=normalize(cameraPosition-vW); if(dot(n,v)<0.) n=-n; vec3 c=lit(vC,n)+vC*beam(vW)*uNight*.8; vec3 r=reflect(-v,n); float f=pow(1.-max(dot(n,v),0.),3.); vec3 sk=r.y>0.?mix(uHor,uTop,min(r.y*1.6,1.)):mix(uHor*.5,vec3(.16)*uAmb,min(-r.y*5.,1.)); c=mix(c,sk,.07+.42*f); c+=uSun*uDif*pow(max(dot(r,uSunD),0.),60.)*.8; gl_FragColor=vec4(fogit(c,vW),1.); }",s);function Sc(){let s=new ce,t=(e,n,i)=>{let r=[],a=e.length,o=(c,u)=>new H(c*(typeof n=="function"?n(e[u][1]):n),e[u][1],e[u][0]);for(let c=0;c<a;c++){let u=(c+1)%a;r.push(o(-1,c),o(-1,u),o(1,c),o(-1,u),o(1,u),o(1,c))}for(let c=1;c<a-1;c++)r.push(o(-1,0),o(-1,c+1),o(-1,c),o(1,0),o(1,c),o(1,c+1));let l=new he().setFromPoints(r);l.computeVertexNormals(),s.add(l,new Vt,i)};t([[-2.26,.3],[2.26,.3],[2.27,.92],[1.6,1],[-1,.97],[-2.2,.74]],.9,"#ffffff"),t([[-1.08,.96],[1.72,.98],[1.16,1.3],[.8,1.42],[-.3,1.42],[-.62,1.26]],e=>.87-Math.max(0,e-.93)*.46,"#18222d"),t([[-.4,1.4],[.86,1.4],[.72,1.475],[-.2,1.475]],.68,"#ffffff");for(let e of[-1.38,1.32])s.box(0,.32,e,1.78,.62,.62,"#17181b");return s.box(0,.82,2.24,1.6,.1,.1,"#a01c14").box(0,.68,-2.23,1.5,.1,.1,"#e9e6d8"),s.geo()}function Lu(){let s=new ce,t=new ce;for(let e of[-1,1])s.box(e*.62,.69,-2.21,.34,.1,.12,"#fff6dc"),t.box(e*.6,.82,2.25,.44,.1,.1,"#ff2a1c");return{head:s.geo(),tail:t.geo()}}var Mc=class{constructor(t,e){let n=this.group=new tn,{body:i,glass:r}=zs("#ffffff",!1),a=Lu();this.paint=hi({side:xe}),this.body=new Ye(i,this.paint,1),this.body.setMatrixAt(0,new Vt),this.setColor(e),this.head=new ee(a.head,yn()),this.tail=new Ye(a.tail,yn(),1),this.tail.setMatrixAt(0,new Vt),this.tail.setColorAt(0,new Jt("#555"));let o=u=>{let h=new ce;h.box(u*.86,.7,-2.14,.12,.13,.16,"#ffa21f").box(u*.88,.8,2.2,.08,.13,.1,"#ffa21f").box(u*1.05,1,-.82,.06,.05,.06,"#ffa21f");let d=new ee(h.geo(),yn());return d.visible=!1,d};this.bl=[o(-1),o(1)];let l=In();this.wheels=[[-.79,-1.38],[.79,-1.38],[-.79,1.32],[.79,1.32]].map(([u,h])=>{let d=new tn,f=new ee(Nr(new ce,0,0,0).geo(),l);return d.position.set(u,.32,h),d.add(f),n.add(d),[d,f]}),n.add(this.body,new ee(r,hi({side:xe})),this.head,this.tail,...this.bl),n.traverse(u=>{u.frustumCulled=!1});let c=this.shadow=new ee(new Ze(2.6,5.2).rotateX(-Math.PI/2).translate(0,.04,0),ka);n.add(c),n.rotation.order="YXZ",t.add(n)}setColor(t){this.body.setColorAt(0,new Jt(t)),this.body.instanceColor.needsUpdate=!0}update(t,e){let n=this.group;n.position.set(t.x,t.y,t.z),n.rotation.set(t.pitch,-t.th,-t.roll),this.wheels.forEach(([i,r],a)=>{a<2&&(i.rotation.y=-(t.wa||0)),i.position.y=.32+Math.max(-.08,Math.min(.08,t.wy[a])),r.rotation.x=-(t.spin||0)%(Math.PI*2)}),this.head.visible=e.lights,this.bl[0].visible=e.blinkL,this.bl[1].visible=e.blinkR,this.tail.setColorAt(0,C1.set(t.brk>.05?"#ffffff":e.lights?"#b0b0b0":"#5a5a5a")),this.tail.instanceColor.needsUpdate=!0}},C1=new Jt,ka=new ln({vertexShader:`varying vec2 v; void main(){ v=uv*2.-1.; vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
p=instanceMatrix*p;
#endif
gl_Position=projectionMatrix*modelViewMatrix*p; }`,fragmentShader:"varying vec2 v; void main(){ float d=max(abs(v.x),abs(v.y)); gl_FragColor=vec4(0.,0.,0.,.5*(1.-smoothstep(.62,1.,d))); }",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-10}),bc=class{constructor(t,e){this.scene=new Ui;let n=this.g=new tn;this.scene.add(n),this.cam=new qe(62,1,.05,12);let i=new ln({uniforms:ue,vertexShader:"attribute vec3 color; varying vec3 c; uniform float uAmb,uDif,uNight; uniform vec3 uTint,uSun; void main(){ vec3 n=normalize(mat3(modelMatrix)*normal); c=color*(uTint*uAmb*(.75+.25*n.y)+uSun*uDif*max(n.y*.8+n.z*.35,0.))*1.25+color*uNight*vec3(.25,.16,.1)*max(-n.z*-1.,0.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 c; void main(){ gl_FragColor=vec4(c,1.); }",side:xe}),r=new ce,a="#3b4154",o="#2a2e3d",l="#4a5063";this.paintB=null,r.box(0,.68,-.98,1.7,.46,.5,a).box(0,.9,-1.03,1.72,.05,.58,o,0,.05).box(.36,.845,-.725,.92,.014,.012,"#ff7a1a").box(-.74,.845,-.725,.18,.014,.012,"#ff7a1a"),r.box(-.37,1.022,-.7,.54,.018,.16,o,0,-.05).box(-.63,.925,-.69,.018,.2,.14,o).box(-.11,.925,-.69,.018,.2,.14,o),r.box(.12,.9,-.725,.33,.19,.03,"#0a0d18").box(.12,.755,-.728,.3,.05,.02,"#15181f").box(.04,.755,-.715,.02,.025,.02,"#ff7a1a").box(.12,.755,-.715,.06,.02,.02,"#7d8598").box(.2,.755,-.715,.02,.025,.02,"#7d8598").box(.55,.875,-.728,.26,.045,.02,"#15181f").box(.55,.865,-.72,.25,.006,.02,"#59617a").box(.55,.88,-.72,.25,.006,.02,"#59617a").box(-.75,.875,-.728,.12,.045,.02,"#15181f").box(.55,.7,-.728,.5,.16,.012,"#343a4c").box(.55,.765,-.72,.09,.015,.015,"#7d8598").box(.06,.56,-.5,.24,.3,.7,l).box(.06,.74,-.42,.03,.1,.03,o).box(.06,.8,-.42,.05,.05,.06,"#8a909c");for(let x of[-1,1])r.bar(new H(x*.82,.92,-1.2),new H(x*.64,1.47,-.38),.055,o),r.box(x*.87,.74,-.1,.08,.42,1.6,a).box(x*.85,.96,-.05,.1,.035,1.6,l),r.box(x*.68,1.45,.3,.06,.06,1.4,o),r.box(x*.9,.955,-.86,.16,.04,.08,o);r.box(0,1.49,-.3,1.36,.04,.2,o).box(0,1.52,.4,1.4,.03,1.4,"#4a4e59"),n.add(new ee(r.geo(),i));let c=new ce;c.box(0,.86,-1.75,1.66,.06,1.05,"#ffffff",0,-.075),this.hoodCol=new Jt,this.hood=new ee(c.geo(),i),n.add(this.hood);let u=new ce,h=new ya(.185,.017,7,28);u.add(h,new Vt,"#15171d").box(0,0,0,.13,.09,.035,o).box(.105,0,0,.12,.03,.02,"#5a606c").box(-.105,0,0,.12,.03,.02,"#5a606c").box(0,-.1,0,.03,.13,.02,"#5a606c").box(0,.185,0,.016,.036,.036,"#ff7a1a"),this.wheel=new tn;let d=new tn;d.position.set(-.37,.738,-.46),d.rotation.x=-.38,d.add(this.wheel),u.box(0,.01,.022,.075,.05,.02,"#3a4050").box(.075,.012,.014,.035,.03,.02,"#8a92a5").box(-.075,.012,.014,.035,.03,.02,"#8a92a5"),this.wheel.add(new ee(u.geo(),i)),n.add(d),this.gt=new vn(t),this.gt.minFilter=Je,this.gt.generateMipmaps=!1;let f=new ee(new Ze(.49,.18375),new An({map:this.gt}));if(f.position.set(-.37,.925,-.655),f.rotation.x=-.25,n.add(f),e){this.mt=new vn(e),this.mt.minFilter=Je,this.mt.generateMipmaps=!1,this.mt.repeat.set(1,.56),this.mt.offset.set(0,.16);let x=new ee(new Ze(.305,.168),new An({map:this.mt}));x.position.set(.12,.9,-.708),n.add(x)}this.mirrors=[{n:"\uC67C\uCABD",p:[-.98,1,-.86],s:[.25,.165],ry:.42,yaw:-.2,pitch:-.05,cp:[-1,1.02,-.8],fov:26,a:1.5},{n:"\uC624\uB978\uCABD",p:[.83,1.01,-1.42],s:[.31,.19],ry:-.58,yaw:.2,pitch:-.05,cp:[1,1.02,-.8],fov:27,a:1.5},{n:"\uB8F8",p:[0,1.38,-.6],s:[.3,.085],ry:-.42,yaw:0,pitch:-.03,cp:[0,1.3,.9],fov:15,a:3.4}];let p=new qe;for(let x of this.mirrors){x.cam=new qe(x.fov,x.a,.4,450),x.cam.rotation.order="YXZ",x.dy=0,x.dp=0,x.rt=null,x.mesh=new ee(new Ze(...x.s),new An({color:16777215})),x.mesh.position.set(...x.p),x.mesh.rotation.order="YXZ",x.mesh.rotation.y=x.ry;let m=x.mesh.geometry.attributes.uv;for(let w=0;w<4;w++)m.setX(w,1-m.getX(w));n.add(x.mesh);let g=new ce().box(0,0,-.035,x.s[0]+.028,x.s[1]+.026,.05,o).geo(),y=new ee(g,i);y.position.copy(x.mesh.position),y.rotation.copy(x.mesh.rotation),n.add(y),x.frame=new ee(new Ze(x.s[0]+.03,x.s[1]+.03),new An({color:"#ff7a1a"})),x.frame.position.z=-.003,x.frame.visible=!1,x.mesh.add(x.frame)}this.setRes(256),this.turn=0}setRes(t){for(let e of this.mirrors)e.rt?.dispose(),e.rt=t?new on(e.a>2?t*1.25|0:t,e.a>2?t*1.25/e.a|0:t/e.a|0,{depthBuffer:!0}):null,e.mesh.material.map=e.rt?.texture||null,e.mesh.material.color.set(t?"#ffffff":"#30384a"),e.mesh.material.needsUpdate=!0}setColor(t){let e=this.hood.geometry.attributes.color,n=new Jt(t);for(let i=0;i<e.count;i++)e.setXYZ(i,n.r,n.g,n.b);e.needsUpdate=!0}renderMirrors(t,e,n,i,r,a){let o=Math.cos(n.th),l=Math.sin(n.th);for(let c=0;c<i;c++){let u=this.mirrors[this.turn=(this.turn+1)%3];if(!u.rt)return;let[h,d,f]=u.cp;u.cam.position.set(n.x+o*h-l*f,n.y+d-n.pitch*f,n.z+l*h+o*f),u.cam.rotation.set(u.pitch+u.dp-n.pitch,-n.th+Math.PI+(u.yaw>0?-1:u.yaw<0?1:0)*-.1+u.dy,0),u.cam.updateMatrixWorld(),r.group.visible=u!==this.mirrors[2],t.setRenderTarget(u.rt),t.clear(),t.render(e,u.cam)}t.setRenderTarget(null)}};var P1=["#eef0f1","#e9ebec","#1b1d20","#7f858b","#b9bec3","#2b3c58","#e4e6e8","#3a3d42","#7d2a28","#53605a"],wc=90,Np=95,I1={side:xe},ks=(s,t,e)=>s<t?t:s>e?e:s,L1=[{n:"\uC2B9\uC6A9",wb:2.7,f:.9,len:4.6,rc:1.32,sc:[1,1,1],ax:[-1.38,1.32],tw:.79,wr:.32,a:1.7},{n:"SUV",wb:2.75,f:.92,len:4.7,rc:1.35,sc:[1.03,1.17,1.02],ax:[-1.38,1.32],tw:.79,wr:.37,a:1.6},{n:"\uACBD\uCC28",wb:2.4,f:.65,len:3.9,rc:1.15,sc:[.92,1.03,.86],ax:[-1.38,1.32],tw:.79,wr:.29,a:1.5},{n:"\uD2B8\uB7ED",wb:2.75,f:.85,len:5.2,rc:1.15,sc:[1,1,1],ax:[-1.6,1.15],tw:.74,wr:.33,a:1.2},{n:"\uBC84\uC2A4",wb:5.6,f:2.6,len:11,rc:2.6,sc:[1,1,1],ax:[-3,2.6],tw:1.02,wr:.48,a:.95},{n:"\uD654\uBB3C",wb:2.75,f:.85,len:5.1,rc:1.15,sc:[1,1,1],ax:[-1.6,1.15],tw:.74,wr:.33,a:1.25}];function N1(){let s=new ce;return s.box(0,1.15,-1.72,1.66,1.15,1.35,"#dfe3e6").box(0,1.75,-1.55,1.6,.3,1,"#dfe3e6").box(0,1.48,-2.36,1.45,.55,.12,"#17202a").box(0,1.5,-1.75,1.7,.45,.75,"#17202a").box(0,.55,-2.38,1.66,.3,.12,"#4a4f55").box(0,1.72,.75,1.74,1.86,3.4,"#f1f2f2").box(0,.7,.75,.9,.16,3.5,"#2b2e32").box(0,.52,2.42,1.6,.16,.08,"#3a3e43").box(0,1.7,2.46,.03,1.75,.02,"#b8bcbf").box(0,.72,2.46,.5,.12,.02,"#f0e9c0"),s.geo()}function D1(){let s=new ce,t="#2f6db5";s.box(0,.95,-1.72,1.66,.75,1.35,t).box(0,1.6,-1.58,1.58,.62,1.08,t).box(0,1.94,-1.55,1.5,.1,.95,t).box(0,1.6,-2.14,1.42,.5,.06,"#17202a").box(0,1.6,-1.68,1.62,.42,.62,"#17202a").box(0,.55,-2.4,1.66,.28,.12,"#3a3f45").box(0,.95,-2.41,1.3,.16,.03,"#22262b").box(0,.78,.82,1.74,.1,3.3,"#8b8f92").box(0,.62,.8,.9,.16,3.4,"#2b2e32").box(0,1.02,2.46,1.74,.4,.05,t).box(0,1.35,-.82,1.74,1.1,.06,t).box(0,.52,2.4,1.6,.12,.08,"#3a3e43").box(0,.7,2.49,.5,.12,.02,"#f0e9c0");for(let e of[-1,1])s.box(e*.86,1.02,.82,.05,.4,3.3,t);return s.box(-.3,1.15,.3,.9,.6,1.2,"#b98f5e").box(.35,1.05,1.4,.8,.42,.9,"#8f9a78").box(-.45,1,1.7,.5,.35,.6,"#c9c4b6"),s.geo()}function U1(){let s=new ce,t="#2c6fb7";s.box(0,1.72,0,2.46,2.5,10.9,t).box(0,3.05,.4,2.2,.3,8.4,"#e8ebee").box(0,.55,0,2.48,.35,10.92,"#2a2d33").box(0,1.95,-5.46,2.2,1.45,.06,"#141b24").box(0,2.82,-5.47,1.7,.22,.05,"#1c1510").box(0,2.82,-5.5,1.3,.13,.03,"#ffb24a").box(0,2.05,5.46,1.9,.9,.06,"#141b24").box(0,1,5.47,.55,.16,.03,"#f2c230");for(let e of[-1,1]){s.box(e*1.235,2.02,.1,.03,.95,9.9,"#141b24"),s.box(e*1.24,.95,0,.03,.14,10.8,"#e8ebee");for(let n=0;n<6;n++)s.box(e*1.245,2.02,-4+n*1.7,.03,.95,.09,t)}for(let e of[-4.35,.4])s.box(1.25,1.55,e,.03,1.95,1.15,"#1a222c");return s.geo()}var Ec=class{constructor(t,e){this.r=t,this.near=[],this.nt=0,this.cars=[],this.n=0,this.tick=0;let{body:n,glass:i}=zs("#ffffff",!1),r=Lu(),a=(c,u,h=wc)=>{let d=new Ye(c,u,h);return d.frustumCulled=!1,d.count=0,e.add(d),d},o=hi(I1);this.body=a(n,o),this.glass=a(i,o),this.low=a(Sc(),hi()),this.head=a(r.head,yn()),this.tail=a(r.tail,yn()),this.sh=a(new Ze(2.6,5.2).rotateX(-Math.PI/2).translate(0,.04,0),ka),this.wh=a(Nr(new ce,0,0,0,10).geo(),In(),wc*4),this.trk=a(N1(),hi(),14),this.bus=a(U1(),hi(),12),this.crg=a(D1(),hi(),14),this.cap=a(new ce().box(0,1.55,.25,.3,.16,.62,"#ffd76a").geo(),yn(),20);let l=new ce;l.box(0,0,0,.2,.15,.12,"#ffa21f"),this.bl=a(l.geo(),yn(),wc*2),this.o={},this.c=new Jt,this.e=new Kn(0,0,0,"YXZ"),this.pt=Array.from({length:15},()=>({})),this.sg={},this.zero=new Vt().makeScale(0,0,0),this.m=new Vt,this.m2=new Vt,this.m3=new Vt,this.v=new H}setCount(t){for(this.n=Math.min(t,wc);this.cars.length>this.n;)this.cars.pop();for(;this.cars.length<this.n;){let e=this.cars.length,n=e%12===7?4:e%11===4?3:e%9===2?5:e%4===1?1:e%7===5?2:0;this.cars.push({dead:!0,i:e,t:n,K:L1[n],k:0,tx:!n&&e%5===0,col:new Jt(!n&&e%5===0?["#d9dcdf","#f0871f","#f3f4f4"][e%3]:P1[e*7%10])})}for(let e of this.cars)e.b=!1;this.all=null,this.draw(0,0)}laneAt(t,e){let n=t.e;return this.r.laneOff(n,Math.min(t.lane,n.lanes-1),t.dir>0?e:n.len-e)}pose(t,e,n,i){if(t.cv){let a=t.cv,o=1;for(;o<a.length-1&&a[o][4]<e;)o++;let l=a[o-1],c=a[o],u=ks((e-l[4])/(c[4]-l[4]||1),0,1),h=l[2]+(c[2]-l[2])*u,d=l[3]+(c[3]-l[3])*u,f=Math.hypot(h,d)||1;i.dx=h/f,i.dz=d/f,i.x=l[0]+(c[0]-l[0])*u-i.dz*n,i.z=l[1]+(c[1]-l[1])*u+i.dx*n;let p=e/t.len;return i.y=t.y0+(t.y1-t.y0)*p*p*(3-2*p),i}let r=t.e;return this.r.at(r,t.dir>0?e:r.len-e,i),i.dx*=t.dir,i.dz*=t.dir,i.x-=i.dz*n,i.z+=i.dx*n,i}curve(t,e){let n=this.pose(t,t.s1,this.laneAt(t,t.s1),{}),i=this.pose(e,e.s0,this.laneAt(e,e.s0),{}),r=[],a=0,o=n.dx*i.dz-n.dz*i.dx,l=i.x-n.x,c=i.z-n.z,u=(l*i.dz-c*i.dx)/(o||1),h=-(l*n.dz-c*n.dx)/(o||1),d=Math.abs(o)>.3&&u>1.5&&h>1.5,f=Math.atan2(Math.abs(o),n.dx*i.dx+n.dz*i.dz),p=d?Math.min(u,h,30*Math.tan(f/2)):0,x=d&&t.m===1&&t.a?.k||0;d&&!x&&(u-p>.02&&(r.push([n.x,n.z,n.dx,n.dz,0]),a=u-p,n.x+=n.dx*a,n.z+=n.dz*a),h-=p,i.x-=i.dx*h,i.z-=i.dz*h);let m=Math.hypot(i.x-n.x,i.z-n.z),g=d?p*.57:m*.39,y=r.length,w=x?u*x:g,S=x?h*x:g;x&&(h=0);for(let E=0;E<=12;E++){let b=E/12,v=1-b,M=v*v*v,I=3*v*v*b,_=3*v*b*b,R=b*b*b,L=M*n.x+I*(n.x+n.dx*w)+_*(i.x-i.dx*S)+R*i.x,C=M*n.z+I*(n.z+n.dz*w)+_*(i.z-i.dz*S)+R*i.z,N=v*v*n.dx*w+2*v*b*(i.x-i.dx*S-n.x-n.dx*w)+b*b*i.dx*S,D=v*v*n.dz*w+2*v*b*(i.z-i.dz*S-n.z-n.dz*w)+b*b*i.dz*S,z=Math.hypot(N,D)||1;E&&(a+=Math.hypot(L-r[E+y-1][0],C-r[E+y-1][1])),r.push([L,C,N/z,D/z,a])}return d&&h>.02&&(a+=h,r.push([i.x+i.dx*h,i.z+i.dz*h,i.dx,i.dz,a])),{cv:r,len:a,s0:0,s1:a,y0:n.y,y1:i.y,v:Math.min(t.e.spd,e.e.spd)/3.6,m:t.m,join:t.join,fork:t.fork}}choose(t,e,n){let i=t.e,r=i.sig.find(_=>_.dir===t.dir&&Object.keys(_.rt).length);if(t.s1=i.len,r){let _={1:1,2:e?6:3,4:e?.4:1},R=[1,2,4].filter(D=>r.rt[D]&&(!n||r.lanes[t.lane+r.bay]&D));if(!R.length)return!1;let L=0;for(let D of R)L+=_[D];L*=Math.random();let C=R[0];for(let D of R)if(L-=_[D],L<=0){C=D;break}let N=null;return r.lanes.forEach((D,z)=>{if(D&C){let F=z-r.bay,X=Math.abs(F-t.lane);(!N||X<N[1])&&(N=[F,X])}}),t.want=N?N[0]:t.lane,t.m=C,t.a=r,t.s1=Math.min(i.len,Math.max(t.s0+1,i.len-r.off)),t.nx=r.rt[C],!0}let a=t.dir>0?i.b:i.a,o=this.o;this.r.at(i,t.dir>0?i.len:0,o);let l=o.dx*t.dir,c=o.dz*t.dir,u=o.x,h=o.z,d=null,f=-1e9;for(let[_,R]of this.r.out[a]){if(_===i||(this.r.at(_,R>0?0:_.len,o),Math.hypot(o.x-u,o.z-h)>30))continue;let L=o.dx*R,C=o.dz*R,N=L*l+C*c;if(N<-.55||n&&(N<.75||_.link&&!i.link))continue;let D=(o.z-h)*l-(o.x-u)*c,z=N*1.4+(_.cls<3?2:_.cls*-.6)+(_.name===i.name?.7:0)+Math.random()*1.7-(e&&_.cls>2?6:0);z>f&&(f=z,d=[_,R,N,l*C-c*L,D])}if(!d&&n)return!1;if(!d){t.nx=null,t.want=t.lane;return}let[p,x,m,g,y]=d,w=m>.75?2:g>0?4:1,S=Math.min(i.len*.42,w===2?5:w===4?p.w/2+3:p.w/2+1.5),E=Math.min(p.len*.42,w===2?5:w===4?i.w/2+3:i.w/2+4);t.m=w,t.s1=Math.min(i.len,Math.max(t.s0+.5,i.len-S)),t.nx={e:p,dir:x,s0:E},t.want=w===1?0:w===4?i.lanes-1:Math.min(t.lane,i.lanes-1,i.dir&&p.dir?p.lanes-1:9);let b=w===2?y>.5:g>.05,v=w===2?y<-.5:g<-.05;p.link&&!i.link&&(b?t.want=i.lanes-1:v&&(t.want=0)),t.join=!!i.link&&!p.link&&v,t.fork=p.link&&!i.link&&b,t.jl=w===2&&!!i.link&&!p.link&&b;let M=9,I=-1;for(let[_]of this.r.out[a])_!==i&&_!==p&&(I=Math.max(I,9-_.cls)),M=Math.min(M,_.cls);t.yield=w!==2&&p.cls<=i.cls&&i.cls>0||i.cls>M,t.join&&!i.sig.length&&(t.yield=!0),i.hi>1&&(t.yield=!1)}extend(t){for(;t.q.length<5;){let e=t.q[t.q.length-1];if(!e.nx)return;let n=e.nx,i=Math.max(0,e.want),r={e:n.e,dir:n.dir,s0:n.s0,lane:e.jl?0:e.m===1?Math.min(Math.max(0,e.want+(e.a?.bay||0)),n.e.lanes-1):e.m===4||e.join?n.e.lanes-1:Math.min(i,n.e.lanes-1)};this.choose(r,t.t===4);let a={...e,lane:e.want};t.q.push(this.curve(a,r),r)}}ahead(t,e,n){let i=0,r=t.s+e,a=t.q;for(;i<a.length-1&&r>a[i].s1;)r-=a[i].s1,i++,r+=a[i].s0;let o=a[i];return this.pose(o,Math.min(r,o.s1),i?o.cv?0:this.laneAt(o,r):t.lat,n)}pick(t,e){let n=this.near;if(!n.length||Math.hypot(t-this.nx,e-this.nz)>60){n.length=0,this.nx=t,this.nz=e;let o=0,l=this.o;for(let c of this.r.around(t,e,430)){if(c.cls>2||c.link||c.len<=40)continue;let u=!1;for(let h of[.05,.5,.95])this.r.at(c,c.len*h,l),Math.hypot(l.x-t,l.z-e)<430&&(u=!0);u&&(o+=c.len*(c.lanes+(c.dir?0:c.lanes))*(c.cls===2?.8:1),n.push([c,o]))}this.nl=o}if(!n.length)return null;let i=Math.random()*this.nl,r=0,a=n.length-1;for(;r<a;){let o=r+a>>1;n[o][1]<i?r=o+1:a=o}return n[r][0]}spawn(t,e,n,i,r,a){let o=this.o;for(let l=0;l<12;l++){let c=this.pick(e,n);if(!c)break;let u=5+Math.random()*(c.len-10),h=c.dir||(Math.random()<.5?1:-1);this.r.at(c,u,o);let d=Math.hypot(o.x-e,o.z-n);if(d>400||d<(i?150:26)||i&&d<290&&((o.x-e)*r+(o.z-n)*a)/d>.4||t.t===4&&c.cls>1)continue;let f={e:c,dir:h,s0:0,lane:t.t===4?c.lanes-1:Math.random()*c.lanes|0},p=h>0?u:c.len-u;if(this.choose(f,t.t===4),!(p>f.s1-8)&&(Object.assign(t,{q:[f],s:p,v:c.spd/3.6*.75,a:0,stuck:0,go:0,wait:0,k:.86+Math.random()*.2,T:1.05+Math.random()*.6,sg:0,sgT:0,sw:2.2+Math.random()*1.2,spin:0,st:0,p:0,pp:0,ro:0,gp:0,gap:99,gv:0,vc:99,bk:0}),t.lat=this.laneAt(f,p),this.extend(t),this.pose(f,p,t.lat,o),!this.cars.some(x=>x!==t&&!x.dead&&Math.hypot(x.x-o.x,x.z-o.z)<9+(x.K.len+t.K.len)/2))){t.dead=!1,t.hx=o.dx,t.hz=o.dz,t.fx=o.x,t.fz=o.z,t.y=o.y,this.body3(t);return}}t.dead=!0}body3(t){let e=t.K.wb-t.K.rc;t.x=t.fx-t.hx*e,t.z=t.fz-t.hz*e}look(t,e){let i=t.v>11?4:3,r=this.pt;for(let l=0;l<14;l++)this.ahead(t,1.5+l*i,r[l]);let a=99,o=Math.atan2(t.hx,-t.hz);for(let l=1;l<14;l++){let c=Math.atan2(r[l].dx*r[l-1].dz-r[l].dz*r[l-1].dx,r[l].dx*r[l-1].dx+r[l].dz*r[l-1].dz),u=Math.abs(c)/Math.hypot(r[l].x-r[l-1].x,r[l].z-r[l-1].z);if(u>.004){let h=Math.sqrt(2.1/u);a=Math.min(a,Math.sqrt(h*h+2*1.4*Math.max(0,(l-1)*i)))}}t.vc=Math.max(a,2.4),t.gap=99,t.gv=0,t.by=null;for(let l of e){if(l===t||l.dead)continue;let c=l.x-t.fx,u=l.z-t.fz;if(Math.abs(c)>64||Math.abs(u)>64||Math.abs(l.y-t.y)>2.6||c*t.hx+u*t.hz<-2&&Math.hypot(c,u)>9)continue;let h=(l.K?l.K.len:4.6)/2;{let d=l.x-t.x,f=l.z-t.z,p=d*t.hx+f*t.hz,x=Math.abs(-d*t.hz+f*t.hx);if(!l.me&&x<1.8&&Math.abs(p)<(h+t.K.len/2)*.9&&l.hx*t.hx+l.hz*t.hz>.3&&(p>.8||Math.abs(p)<=.8&&t.i>l.i)){t.gap=.3,t.gv=0,t.by=l;continue}}for(let d=0;d<14;d++){let f=r[d],p=l.x-f.x,x=l.z-f.z,m=p*f.dx+x*f.dz,g=Math.abs(-p*f.dz+x*f.dx),y=l.hx*f.dx+l.hz*f.dz,w=Math.abs(y),S=w*h+(1-w)*.95,E=w*.92+Math.sqrt(1-w*w)*h;if(m>S+i||m<-S-1||g>E+.95||y<-.6&&!l.me)continue;let b=1.5+d*i+m-S-t.K.f;b>-2&&b<t.gap&&(t.gap=Math.max(.1,b),t.gv=Math.max(0,l.v*y),t.by=l);break}}}coming(t,e,n,i,r,a){for(let o of i){if(o===t||o.dead||Math.abs(o.y-t.y)>3||o.v<1)continue;let l=e-o.x,c=n-o.z,u=Math.hypot(l,c);if(u>r+o.v*2.2||u<3||(l*o.hx+c*o.hz)/u<.8)continue;let h=o.hx*t.hx+o.hz*t.hz;if(!(a?h>.8:h>-.6)&&!(h>.8))return!0}return!1}update(t,e,n){let i=this.m,r=Math.sin(n.th),a=-Math.cos(n.th),o=this.me||(this.me={me:!0});o.x=n.x,o.y=n.y,o.z=n.z,o.hx=r,o.hz=a,o.v=n.v;let l=this.all||(this.all=[]);l.length=0,l.push(o,...this.cars),this.tick++;let c=this.o,u=this.sg;for(let h of this.cars){if(h.dead&&((Math.random()<t*3||e<1)&&this.spawn(h,n.x,n.z,e>1.5,r,a),h.dead))continue;let d=(h.x-n.x)**2+(h.z-n.z)**2;((this.tick+h.i)%(d>32400?6:3)===0||h.gap===99&&h.vc===99)&&this.look(h,l);let f=h.q[0],p=h.K,x=(f.cv?Math.min(f.v,f.m===2?99:9):f.e.spd/3.6)*h.k,m=Math.min(x*(h.t>2?.9:1),h.vc),g=h.gap,y=h.gv;h.gap-=Math.max(0,h.v-h.gv)*t;let w=!1;if(h.hold>0){h.hold-=t;let Y=f.s1-h.s;m=Math.min(m,Y<9?.8:2+Y*.12)}if(!f.cv&&f.a){let Y=f.s1-h.s-p.f-.6;if(Y>-1.2&&Y<90){Os(f.a,e,u);let Z,B=!1;if(f.m===1)Z=u.l===2||f.a.perm&&u.s===2,B=u.l===1,Z&&u.l!==2&&Y<6&&(this.r.at(f.a.e,f.dir>0?f.a.e.len:0,c),this.coming(h,c.x,c.z,l,26,!1)&&(Z=!1));else if(f.m===2)Z=u.s===2,B=u.s===1;else if(f.a.rs)Z=u.r===2,B=u.r===1;else if(Z=u.s===2||u.s===1,!Z&&h.v<.3&&Y<2.5&&(h.wait+=t),!Z&&h.wait>1.2){let W=f.nx;this.r.at(W.e,W.dir>0?W.s0:W.e.len-W.s0,c),Z=!this.coming(h,c.x,c.z,l,14,!0)}B&&h.v*h.v/5.6>Y-.3&&(Z=!0),!Z&&Y>-.8&&Y<g&&(g=Math.max(.1,Y+1.7),y=0,w=!0)}}else if(!f.cv&&f.yield){let Y=f.s1-h.s-p.f;if(Y<24&&(m=Math.min(m,3+Math.max(0,Y)*.32),Y<5&&h.wait<9)){let Z=f.dir>0?f.e.len:0;this.r.at(f.e,Z,c),this.coming(h,c.x,c.z,l,12,!0)&&(h.wait+=t,Y>-.5&&Y<g&&(g=Math.max(.1,Y+1.7),y=0,w=!0))}}if(h.stuck>6&&Math.hypot(h.x-n.x,h.z-n.z)>70){h.dead=!0;continue}h.stuck>14&&h.by&&!h.by.me&&!w&&(g=99,h.stuck>16&&(h.stuck=0));let S=2.1,E=2+Math.max(0,h.v*h.T+h.v*(h.v-y)/(2*Math.sqrt(p.a*S))),b=p.a*(1-Math.pow(h.v/Math.max(m,.5),h.v>m?2:4)-(g<90?(E/Math.max(g,.3))**2:0));b=ks(b,g<3?-8:-5.5,p.a),h.a+=ks(b-h.a,-14*t,3.2*t),h.v<.4&&b<0&&(h.a=Math.min(h.a,b));let v=Math.max(0,h.v+h.a*t);v===0&&h.a<0&&(h.a=0);let M=v-h.v;if(h.v=v,h.ok=w||!!h.by&&g<6&&(h.by.me||h.by.ok),v<.3&&g<6&&!h.ok?h.stuck+=t:v>2&&(h.stuck=0),v>5&&(h.wait=0),h.s+=v*t,!f.cv){let Y=Math.min(f.want??f.lane,f.e.lanes-1),Z=f.lane!==Y&&(f.lane>0||Y>=0||this.r.inBay(f.e,f.dir>0?Math.min(f.e.len,h.s+h.v*3.2+5):Math.max(0,f.e.len-h.s-h.v*3.2-5)))&&h.s>f.s0+6&&(f.m===2&&!f.fork||f.s1-h.s<200),B=f.s1-h.s;if(Z){let W=Math.sign(Y-f.lane);h.sg!==W&&(h.sg=W,h.sgT=0),h.sgT+=t}else Math.abs(h.lat-this.laneAt(f,h.s))<.5&&(h.sg=0,h.sgT=0);if(Z&&f.lane>=0&&B<16&&!f.kept&&(f.kept=!0,this.choose(f,h.t===4,!0)&&(f.want=f.lane,h.q.length=1,this.extend(h),h.sg=h.sgT=h.hold=0,Z=!1)),Z&&h.sgT>h.sw&&(this.tick+h.i)%9===0){let W=f.lane+Math.sign(Y-f.lane),J=Math.sign(W-f.lane)*f.e.lw,lt=!0;if(f.lane>=0&&W>=0)for(let j of l){if(j===h||j.dead)continue;let ut=j.x-h.x,Ct=j.z-h.z,xt=ut*h.hx+Ct*h.hz,yt=-ut*h.hz+Ct*h.hx;if(Math.abs(yt-J)<1.7&&xt>-9-j.v*.6&&xt<8){lt=!1;break}}W<0&&lt&&(lt=this.r.inBay(f.e,f.dir>0?h.s:f.e.len-h.s)),lt||W>=0&&f.s1-h.s<9&&(h.hw=(h.hw||0)+1)>24?(f.lane=W,h.hw=0,h.hold=0,h.sgT=h.sw-1.8):W>=0&&B<45&&(h.hold=.7)}else Z&&Y>=0&&B<22&&(h.hold=.3)}let I=f.cv?0:this.laneAt(f,h.s),_=I-h.lat,R=ks(_*1.1,-.16*v,.16*v);for(h.lv=(h.lv||0)+(R-(h.lv||0))*Math.min(1,t*3),h.lat+=h.lv*t,Math.abs(_)<.02&&Math.abs(h.lv)<.05&&(h.lat=I);h.s>f.s1;){if(h.q.length<2){h.dead=!0;break}let Y=h.lat-(f.cv?0:this.laneAt({...f,lane:f.want??f.lane},f.s1));h.s-=f.s1,h.q.shift(),f=h.q[0],h.s+=f.s0,h.lat=Y+(f.cv?0:this.laneAt(f,h.s)),this.extend(h)}if(h.dead)continue;if(this.pose(f,h.s,h.lat,c),f.cv&&Math.abs(h.lat)>.4){let Y=Math.hypot(c.x-h.fx,c.z-h.fz),Z=v*t*1.15;Y>Z&&Y<3&&(h.s=Math.max(f.s0,h.s-v*t*(1-Z/Y)),this.pose(f,h.s,h.lat,c))}h.fx=c.x,h.fz=c.z,h.y+=(c.y-h.y)*Math.min(1,t*12);let L=h.fx-(h.x+h.hx*(p.wb-p.rc)-h.hx*p.wb),C=h.fz-(h.z+h.hz*(p.wb-p.rc)-h.hz*p.wb),N=Math.hypot(L,C)||1,D=L/N,z=C/N,F=h.hx*z-h.hz*D;h.hx=D,h.hz=z,this.body3(h);let X=Math.atan2(h.hx*c.dz-h.hz*c.dx,h.hx*c.dx+h.hz*c.dz);if(h.st+=(ks(X,-.6,.6)-h.st)*Math.min(1,t*8),Math.hypot(h.x-n.x,h.z-n.z)>460){h.dead=!0;continue}let U=0;if(c.y>.05||Math.abs(h.gp)>.001){let Y=c.y;this.pose(f,Math.max(f.s0,h.s-p.wb),h.lat,c),U=Math.atan2(Y-c.y,Math.min(p.wb,Math.max(.5,h.s-f.s0))),h.s-f.s0<p.wb&&(U=h.gp)}h.gp+=(U-h.gp)*Math.min(1,t*6);let O=8.2,$=ks(t>0?M/t:0,-6,3)*.0062;h.pp+=(($-h.p)*O*O-2*.45*O*h.pp)*t,h.p+=h.pp*t,h.ro+=(-ks(t>0?F/t*v:0,-4,4)*(h.t===4?.013:.0085)-h.ro)*Math.min(1,t*5),h.spin+=v*t/p.wr,i.makeRotationFromEuler(this.e.set(h.gp+h.p,Math.atan2(-h.hx,-h.hz),-h.ro)).setPosition(h.x,h.y,h.z),(h.m||(h.m=new Vt)).copy(i),h.D2=d,h.b=h.a<-.5||v<.15}this.draw(n.x,n.z,e)}draw(t,e,n){let i={f:0,l:0,s:0,w:0,b:0,t3:0,t4:0,t5:0,c:0},r=this.m2,a=this.m3,o=this.v,l=this.c;for(let c of this.cars){if(c.dead||!c.m)continue;let u=c.K,h=c.m,[d,f,p]=u.sc,x=c.t>2,m=c.D2<Np*Np;if(r.copy(h).scale(o.set(d,f,p)),x){let E=c.t===3?this.trk:c.t===4?this.bus:this.crg,b="t"+c.t;if(i[b]>=(c.t===4?12:14))continue;E.setMatrixAt(i[b]++,h)}else m?(this.body.setMatrixAt(i.f,r),this.body.setColorAt(i.f,c.col),this.glass.setMatrixAt(i.f++,r)):(this.low.setMatrixAt(i.l,r),this.low.setColorAt(i.l++,c.col));if(c.tx&&m&&i.c<20&&this.cap.setMatrixAt(i.c++,r),x&&r.copy(h).scale(o.set(c.t===4?1.45:.98,c.t===4?1.12:1,u.len/4.55)),this.head.setMatrixAt(i.s,r),this.tail.setMatrixAt(i.s,r),this.tail.setColorAt(i.s,l.set(c.b?"#ffffff":"#6a6a6a")),this.sh.setMatrixAt(i.s++,r),m||x&&c.D2<26e3){let E=u.wr/.32,b=0;for(let v of u.ax)for(let M of[-1,1])a.makeRotationFromEuler(this.e.set(-c.spin%6.2832,b++<2?-c.st:0,0)).scale(o.set(1,E,E)).setPosition(M*u.tw*d,u.wr,v*(x?1:p)),r.multiplyMatrices(h,a),this.wh.setMatrixAt(i.w++,r)}let g=c.q[0],y=g.cv||c.s>g.s1-Math.max(45,c.v*4.5),w=!y||c.sg&&!g.cv?c.sg:g.m===1||g.join?-1:g.m===4||g.fork?1:0,S=(n*1.45+c.i*.37)%1<.5;if(w&&S&&c.D2<4e4)for(let E of[0,1])a.makeTranslation(w*(u.len>9?1.1:.76)*d,.78*f,(E?1:-1)*(u.len/2-.06)),r.multiplyMatrices(h,a),this.bl.setMatrixAt(i.b++,r)}for(let[c,u]of[[this.body,i.f],[this.glass,i.f],[this.low,i.l],[this.head,i.s],[this.tail,i.s],[this.sh,i.s],[this.wh,i.w],[this.bl,i.b],[this.trk,i.t3],[this.bus,i.t4],[this.crg,i.t5],[this.cap,i.c]])c.count=u,c.visible=u>0,u&&(c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0))}collide(t,e=[]){let n=Math.sin(t.th),i=-Math.cos(t.th);for(let r of[this.cars,e])for(let a of r){if(a.dead||Math.abs(a.x-t.x)>10||Math.abs(a.z-t.z)>10||Math.abs(a.y-t.y)>2)continue;let o=a.K.len/2-.95,l=Math.max(1,Math.round(o/1.2));for(let c of[-1.35,0,1.35])for(let u=-l;u<=l;u++){let h=o*u/l,d=t.x+n*c-a.x-a.hx*h,f=t.z+i*c-a.z-a.hz*h,p=Math.hypot(d,f),x=a.t===4?2.1:a.thin?1.02:1.82;if(p<x&&p>0)return{nx:d/p,nz:f/p,pen:x-p,ov:a.v*(a.hx*d+a.hz*f)/p,arm:c,c:a}}}return null}};var F1=["#eef0f1","#e9ebec","#1b1d20","#7f858b","#b9bec3","#2b3c58","#e4e6e8","#3a3d42","#7d2a28","#53605a"],Hs=s=>{let t=Math.sin(s*127.1+3.7)*43758.5453;return t-Math.floor(t)},Tc=class{constructor(t,e=80){this.s=e,this.g=new Map,this.items=t,t.forEach(n=>{let i=this.k(n.x,n.z),r=this.g.get(i);r||this.g.set(i,r=[]),r.push(n)})}k(t,e){return Math.floor(t/this.s)*4096+Math.floor(e/this.s)}each(t,e,n,i){let r=Math.ceil(n/this.s),a=Math.floor(t/this.s),o=Math.floor(e/this.s);for(let l=-r;l<=r;l++)for(let c=-r;c<=r;c++){let u=this.g.get((a+l)*4096+o+c);if(u)for(let h of u){let d=(h.x-t)**2+(h.z-e)**2;d<n*n&&i(h,d)}}}},Nu=["30","40","50","60","70","80","bus","nopark","\uC57D\uAD6D","\uCE58\uACFC","\uCE74\uD398","PC\uBC29","\uB178\uB798\uBC29","\uB2F9\uAD6C","\uD5E4\uC5B4","\uAD6D\uBC25","\uBC00\uBA74","\uD638\uD504","\uB0B4\uACFC","\uD559\uC6D0","\uD69F\uC9D1","\uB124\uC77C","\uBD84\uC2DD","\uBAA8\uD154","\uC548\uACBD","\uD3B8\uC758\uC810","\uBD80\uB3D9\uC0B0","\uCE58\uD0A8","\uD55C\uC758\uC6D0","\uD0DC\uAD8C\uB3C4","\uB5A1\uC9D1","\uC138\uD0C1"];function Dp(){let s=document.createElement("canvas");s.width=1024,s.height=512;let t=s.getContext("2d");t.textAlign="center",t.textBaseline="middle";let e=["#c8202c","#1a7d45","#1e55a8","#f2c516","#ffffff","#e8641b","#2a2d33","#6b2f86"];Nu.forEach((i,r)=>{let a=r%8*128,o=(r>>3)*128,l=a+64,c=o+64;if(t.save(),r<6)t.fillStyle="#d21f26",t.beginPath(),t.arc(l,c,62,0,7),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(l,c,47,0,7),t.fill(),t.fillStyle="#111",t.font="bold 62px PlexKR, sans-serif",t.fillText(i,l,c+4);else if(i==="bus")t.fillStyle="#1e5fb4",t.fillRect(a,o,128,128),t.fillStyle="#fff",t.font="44px DoHyeonS, sans-serif",t.fillText("\uBC84\uC2A4",l,c-22),t.fillText("\uC815\uB958\uC7A5",l,c+26);else if(i==="nopark")t.fillStyle="#d21f26",t.beginPath(),t.arc(l,c,62,0,7),t.fill(),t.fillStyle="#1e5fb4",t.beginPath(),t.arc(l,c,48,0,7),t.fill(),t.strokeStyle="#d21f26",t.lineWidth=13,t.beginPath(),t.moveTo(l-34,c-34),t.lineTo(l+34,c+34),t.stroke();else{let u=e[r*5%8];t.fillStyle=u,t.fillRect(a,o,128,128),t.strokeStyle="rgba(0,0,0,.25)",t.lineWidth=6,t.strokeRect(a+3,o+3,122,122),t.fillStyle=u==="#ffffff"?"#c8202c":u==="#f2c516"?"#1b1b1b":"#fff";let h=i.length;t.font=(h<3?58:44)+"px DoHyeonS, sans-serif",h<3?t.fillText(i,l,c+3):(t.fillText(i.slice(0,h-1>>0>2?2:h-1),l,c-24),t.fillText(i.slice(h-1),l,c+28))}t.restore()});let n=new vn(s);return n.anisotropy=4,n}var Up=["\uD574\uC6B4\uB300 \uB3FC\uC9C0\uAD6D\uBC25","\uAD11\uC548\uB9AC \uBC00\uBA74","\uBC14\uB2E4\uC57D\uAD6D","\uD30C\uB3C4\uCE58\uACFC\uC758\uC6D0","\uCEE4\uD53C \uBCF6\uB294 \uC9D1","\uC6B0\uB9AC\uB3D9\uB124 \uB9C8\uD2B8","\uB3D9\uBC31 \uBD80\uB3D9\uC0B0","\uAC08\uB9E4\uAE30 \uD69F\uC9D1","\uC218\uC601 \uC548\uACBD","\uD574\uBCC0 \uD5E4\uC5B4","\uB0A8\uCC9C \uBD84\uC2DD","24\uC2DC \uD3B8\uC758\uC810","\uBBFC\uB77D \uD68C\uC13C\uD130","\uB2EC\uB9DE\uC774 \uBCA0\uC774\uCEE4\uB9AC","\uD589\uC6B4 \uBCF5\uAD8C","\uC624\uB959\uB3C4 \uB099\uC9C0","\uC13C\uD140 \uB0B4\uACFC","\uD2BC\uD2BC \uC815\uD615\uC678\uACFC","\uBC14\uB978 \uD55C\uC758\uC6D0","\uC601\uC7AC \uC218\uD559\uD559\uC6D0","\uD478\uB978 \uC601\uC5B4\uD559\uC6D0","\uD53C\uC544\uB178 \uAD50\uC2B5\uC18C","\uC2A4\uD0C0 PC\uBC29","\uAE08\uC601 \uB178\uB798\uC5F0\uC2B5\uC7A5","\uCD08\uB7C9 \uAC08\uBE44","\uAD6C\uD3EC \uAD6D\uC218","\uBD80\uC0B0 \uC5B4\uBB35","\uB3D9\uB798 \uD30C\uC804","\uC655 \uC871\uBC1C \uBCF4\uC308","\uBC14\uC0AD \uCE58\uD0A8","\uD654\uB355 \uD53C\uC790","\uACE8\uBAA9 \uD3EC\uCC28","\uC0C8\uB9C8\uC744 \uC2DD\uB2F9","\uD589\uBCF5 \uC138\uD0C1\uC18C","\uC5F4\uC1E0 \uB3C4\uC7A5","\uAF43\uC9D1 \uBD04\uB0A0","\uBB38\uAD6C \uC644\uAD6C","\uD734\uB300\uD3F0 \uD560\uC778\uB9E4\uC7A5","\uC790\uC804\uAC70 \uC218\uB9AC","\uD0C0\uC774\uC5B4 \uD720","\uC2A4\uD06C\uB9B0 \uACE8\uD504","\uD5EC\uC2A4 PT","\uD544\uB77C\uD14C\uC2A4","\uBC18\uB824\uB3D9\uBB3C\uBCD1\uC6D0","\uC2A4\uD130\uB514\uCE74\uD398","\uBB34\uC778 \uC544\uC774\uC2A4\uD06C\uB9BC","\uCEE4\uD2BC \uCE68\uAD6C","\uC778\uD14C\uB9AC\uC5B4 \uACF5\uC0AC"];function Du(){let s=document.createElement("canvas");s.width=s.height=1024;let t=s.getContext("2d");t.textAlign="center",t.textBaseline="middle";let e=[["#c8202c","#fff"],["#ffffff","#c8202c"],["#1a7d45","#fff"],["#1e55a8","#fff"],["#f2c516","#222"],["#26292e","#ffd24a"],["#ffffff","#1c3f7a"],["#e8641b","#fff"],["#efe7d6","#5a3a22"],["#143d2c","#f3e9c8"],["#5c2a7a","#fff"]],n=1024/3;Up.forEach((r,a)=>{let o=a%3*n,l=Math.floor(a/3)*64,[c,u]=e[a*7%11];t.fillStyle=c,t.fillRect(o,l,n,64),t.fillStyle="rgba(0,0,0,.18)",t.fillRect(o,l+60,n,4),t.fillStyle=u;let h=46;do t.font=h+"px DoHyeonS, sans-serif";while(t.measureText(r).width>n-26&&(h-=2));t.fillText(r,o+n/2,l+34)});let i=new vn(s);return i.flipY=!1,i.anisotropy=4,i}function Uu(){let s=document.createElement("canvas");s.width=1024,s.height=128;let t=s.getContext("2d");t.fillStyle="#fff",t.font="118px DoHyeonS, sans-serif",t.textAlign="center",t.textBaseline="middle";for(let n=0;n<10;n++)t.fillText(n,n*93+46,70);t.fillText("\uB3D9",976,70);let e=new vn(s);return e.flipY=!1,e}function Fp(){let t=new Uint8Array(262144),e=(c,u)=>{let h=new Float32Array(c*c);for(let d=0;d<h.length;d++)h[d]=Hs(d*1.37+u);return(d,f)=>{let p=d/256*c,x=f/256*c,m=Math.floor(p),g=Math.floor(x),y=(p-m)**2*(3-2*(p-m)),w=(x-g)**2*(3-2*(x-g)),S=(E,b)=>h[b%c*c+E%c];return(S(m,g)*(1-y)+S(m+1,g)*y)*(1-w)+(S(m,g+1)*(1-y)+S(m+1,g+1)*y)*w}},n=e(4,1),i=e(9,2),r=e(23,3),a=e(64,4),o=e(128,5);for(let c=0;c<256;c++)for(let u=0;u<256;u++){let h=(c*256+u)*4;t[h]=255*(n(u,c)*.4+i(u,c)*.35+r(u,c)*.25),t[h+1]=255*(a(u,c)*.4+o(u,c)*.35+Hs(h)*.25),t[h+2]=255*(Math.abs(i(u,c)-.5)<.012+r(u,c)*.01?0:1),t[h+3]=255}let l=new As(t,256,256);return l.wrapS=l.wrapT=ur,l.magFilter=Je,l.minFilter=ki,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}function O1(){let s=new ce,t=[],e=(r,...a)=>{let o=s.p.length;s.box(...a);for(let l=o;l<s.p.length;l+=3)t.push(r)},n="#ffffff";e(0,0,1.17,0,.4,.56,.22,n),e(0,0,1.58,0,.19,.24,.2,"#d9a987"),e(0,0,1.68,.02,.22,.14,.24,"#1d1a19"),e(1,-.1,.46,0,.15,.9,.17,"#2c3140"),e(2,.1,.46,0,.15,.9,.17,"#2c3140"),e(3,-.25,1.14,0,.1,.56,.13,n),e(4,.25,1.14,0,.1,.56,.13,n);let i=s.geo();return i.setAttribute("limb",new Qt(t,1)),i}function Op(s,t,e,n){e.Near=Tc;let i=(at,rt)=>({each:(A,T,G,mt)=>e.each(at,A,T,G,mt)}),r=new Vt,a=new gn,o=new H(1,1,1),l=new H,c=new H(0,1,0),u=new Jt,h={},d={side:xe},f=(at,rt,A,T=1)=>{let G=new Ye(at,rt,A);return G.frustumCulled=!1,G.count=0,G.layers.set(T),t.add(G),G},p=(at,rt,A,T)=>r.compose(l.set(at,rt,A),a.setFromAxisAngle(c,T),o),x=(...at)=>{for(let rt of at)rt.instanceMatrix.needsUpdate=!0,rt.instanceColor&&(rt.instanceColor.needsUpdate=!0)},m=In(),g=i("park"),y=zs("#ffffff",!1),w=new ce;for(let at of[-.79,.79])for(let rt of[-1.38,1.32])Nr(w,at,.32,rt,10);let S=hi(d),E=f(y.body,S,26,0),b=f(y.glass,S,26,0),v=f(w.geo(),m,26,0),M=f(Sc(),hi(),420,0),I=f(new Ze(2.6,5.2).rotateX(-Math.PI/2).translate(0,.04,0),ka,160),_=[[1,1,1],[1.03,1.17,1.02],[.92,1.03,.86],[1,1.02,1]],R=Ue("varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }","varying vec3 vW; void main(){ gl_FragColor=vec4(fogit(vec3(.09,.1,.12)+uHor*.12,vW),1.-smoothstep(70.,170.,distance(vW,cameraPosition))); }",{transparent:!0,depthWrite:!1}),L=i("po"),C=at=>{let rt=new ce().add(new Hn(.13,.2,9.4,7),new Vt().makeTranslation(0,4.7,0),"#a7a59f").box(0,8.5,0,.1,.1,1.7,"#6d7276").box(0,7,0,.1,.1,.5,"#6d7276").box(0,1.1,0,.43,1.4,.43,"#8f8d86");return at&&rt.add(new Hn(.3,.3,.85,8),new Vt().makeTranslation(.5,7.3,.35),"#8b9298").add(new Hn(.3,.3,.85,8),new Vt().makeTranslation(.5,7.3,-.35),"#8b9298"),rt.geo()},N=f(C(0),m,150),D=f(C(1),m,80),z=i("bs"),F=new ce,X="#5d666f";for(let at of[-1.9,1.9])F.box(.62,1.25,at,.09,2.5,.09,X).box(-.35,1.25,at,.09,2.5,.09,X);F.box(.1,2.55,0,1.75,.12,4.5,"#dfe5ea").box(.1,2.68,0,1.5,.12,4.2,"#4a86b8").box(.64,1.3,0,.03,1.7,3.7,"#9fc0cf").box(.4,.48,0,.4,.08,2.8,"#a9744a").box(.4,.24,-1,.3,.44,.08,X).box(.4,.24,1,.3,.44,.08,X).box(.3,1.35,2,1,1.9,.1,"#2c3a55").box(.3,1.4,2.06,.84,1.6,.02,"#f2b25a").box(-.5,1.5,-2.7,.07,3,.07,X);let U=f(F.geo(),m,24),O=i("fence"),$=i("posts"),Y=i("plates"),Z=i("pole"),B=i("gantry");e.streetTile=function*(at,rt,A){let T=at.D,G=[],mt=[],ot=[],Tt=[],tt=[],Q=[],ct=[],At=[],kt=[],k=rt?.s||[],ft=rt?.e||[],bt=at.k%997;if(T.park)for(let it=0;it<T.park.length;it+=3){let Mt=T.park[it+2],zt=Hs(it+bt);G.push({x:T.park[it],z:T.park[it+1],y:e.hill(T.park[it],T.park[it+1]),hx:Math.cos(Mt),hz:Math.sin(Mt),c:F1[Math.floor(zt*10)],k:zt*77%1,v:0,a:0,t:0,K:{len:4.5}})}if(T.poles){let it=T.poles,Mt=[];for(let dt=0;dt<it.length;dt+=6){let Xt=it[dt],Nt=it[dt+1],It=Math.max(0,e.hill(Xt,Nt)),te={x:Xt,z:Nt,y:It,a:it[dt+2],t:Hs(dt+bt)<.3};if(mt.push(te),it[dt+5]<8){let Te={x:it[dt+3],z:it[dt+4],y:Math.max(0,e.hill(it[dt+3],it[dt+4])),a:it[dt+5]};for(let[je,Un]of[[8.6,-.7],[8.6,.7],[7.1,0]]){let Cn=(an,Pe)=>[an.x-Math.sin(an.a)*Un,an.y+je,an.z+Math.cos(an.a)*Un][Pe],Fn=null;for(let an=0;an<=4;an++){let Pe=an/4,On=[0,1,2].map(Ri=>Cn(Te,Ri)*(1-Pe)+Cn(te,Ri)*Pe);On[1]-=4*Pe*(1-Pe)*(je>8?.55:.8),Fn&&Mt.push(...Fn,...On),Fn=On}}}}let zt=new Map;for(let dt=0;dt<Mt.length;dt+=6){let Xt=Math.floor(Mt[dt]/300)+"_"+Math.floor(Mt[dt+2]/300),Nt=zt.get(Xt);Nt||zt.set(Xt,Nt=[]);for(let It=0;It<6;It++)Nt.push(Mt[dt+It])}for(let dt of zt.values()){let Xt=new he;Xt.setAttribute("position",new Qt(dt,3)),Xt.computeBoundingSphere();let Nt=new aa(Xt,R);Nt.matrixAutoUpdate=!1,Nt.layers.set(1),Nt.renderOrder=7,Nt.userData={c:Xt.boundingSphere.center,r:Xt.boundingSphere.radius,far:175},A(Nt)}}if(T.stops)for(let it=0;it<T.stops.length;it+=3)ot.push({x:T.stops[it],z:T.stops[it+1],a:T.stops[it+2]});yield;for(let it of k)for(let Mt of it.ap){let zt=Mt.e;if(zt.hi>.06)continue;let dt=Pe=>Mt.dir>0?zt.len-Pe:Pe;if(!zt.dir&&!Mt.bay&&Hs(it.id*7+Mt.ph)<.6)for(let Pe=Mt.off+2;Pe<Math.min(Mt.off+24,zt.len-12);Pe+=2)s.bayAt(zt,dt(Pe))>.01||(s.at(zt,dt(Pe),h),Tt.push({x:h.x,z:h.z}));let Xt=Pe=>Mt.rt[Pe]?.e.name||"",Nt=Xt(1),It=Xt(2),te=Xt(4)||it.xw.find(Pe=>Pe.e!==Mt.e&&!(Pe.b&&Pe.e.dir)&&!Pe.e.link&&s.turn(Mt,Pe.ang)===4)?.e.name||"",Te=Math.min(Mt.off+75,zt.len-14);if(zt.cls>2||Te<Mt.off+38||!(Nt||te))continue;s.at(zt,dt(Te),h);let je=h.dx*Mt.dir,Un=h.dz*Mt.dir,Cn=zt.w/2+1.5*s.bayAt(zt,dt(Te))+.9,Fn=h.x-Un*Cn,an=h.z+je*Cn;n(Fn,an)&&ct.push({x:Fn,z:an,dx:je,dz:Un,L:Nt,M:It||"",R:te,w:Cn,in:Math.min(Cn-.6,Cn-s.laneOff(zt,0,dt(Te)))})}for(let it of ft)if(!(it.link||it.hi>.06||it.len<40)){if(!it.dir&&it.lanes>1&&it.cls===1&&it.len>80&&Hs(it.name.length*3+it.name.charCodeAt(0))<.6)for(let Mt=26;Mt<it.len-28;Mt+=2)s.bayAt(it,Mt)>.01||(s.at(it,Mt,h),tt.push({x:h.x,z:h.z,y:0,hx:h.dx,hz:h.dz,K:{len:2.2},thin:!0,v:0,a:0,ya:Math.atan2(-h.dx,-h.dz)}));if(it.cls<5&&it.len>110)for(let Mt of it.dir?[1]:[1,-1]){s.at(it,Mt>0?30:it.len-30,h);let dt=h.dx*Mt,Xt=h.dz*Mt,Nt=it.w/2+1.5*s.bayAt(it,Mt>0?30:it.len-30)+.7,It=h.x-Xt*Nt,te=h.z+dt*Nt;if(!n(It,te))continue;let Te=Nu.indexOf(String(it.spd));Te<0||(At.push({x:It,z:te}),Q.push({x:It-dt*.06,y:2.6,z:te-Xt*.06,dx:dt,dz:Xt,s:.72,i:Te,one:1}),Hs(it.i)<.4&&Q.push({x:It-dt*.06,y:1.85,z:te-Xt*.06,dx:dt,dz:Xt,s:.62,i:7,one:1}))}}for(let[it,Mt,zt,dt,Xt,Nt,It,te,Te,je,Un,Cn,Fn,an]of T.meta.gs||[]){let Pe=Math.cos(dt),On=Math.sin(dt),Ri=(Nt-.8)/It,vs=Fn?Xt-Nt/2+.4+Ri/2:Xt+Nt/2-.4-Ri/2,Zs={x:it,y:Mt,z:zt,dx:Pe,dz:On,hi:an,T:Te,ref:je,rt:Fn};if(te==="exit")ct.push({...Zs,hw:1,km:Un,f:Math.max(2.7,vs),L:Math.max(2.7,vs)+2.6});else{let di=Math.max(Fn?2.7:8,vs),Or=Un?Fn?di+6.3:di-6.3:di;ct.push({...Zs,hw:2,f:di,L:Math.max(di,Or)+2.6}),Un&&ct.push({...Zs,hw:3,T:[Un],ref:Cn,f:Or,np:1})}}for(let it of ot)Q.push({x:it.x+.4*Math.sin(it.a)-2.7*Math.cos(it.a),y:2.6,z:it.z-.4*Math.cos(it.a)-2.7*Math.sin(it.a),dx:Math.cos(it.a),dz:Math.sin(it.a),s:.7,i:6});for(let it of at.prot||[])Q.push(it);yield;for(let it of ft)(it.cls===1||it.cls===2)&&!it.link&&it.hi<.06&&it.len>30&&(s.at(it,it.len/2,h),kt.push({x:h.x,z:h.z,e:it}));let wt=(it,Mt,zt)=>{Mt.length&&(at.lists[it]=new Tc(Mt,zt))};wt("park",G),wt("po",mt),wt("bs",ot),wt("posts",Tt),wt("fence",tt),wt("plates",Q),wt("pole",At),wt("gantry",ct,200),wt("walk",kt,150)};let W=f(new ce().box(0,.5,.95,.07,1,.07,"#e9ecec").box(0,.92,0,.05,.06,2,"#e9ecec").box(0,.55,0,.05,.05,2,"#e9ecec").box(0,.2,0,.05,.05,2,"#e9ecec").box(0,.56,0,.03,.7,.05,"#d5dada").box(0,.56,.5,.03,.7,.05,"#d5dada").box(0,.56,-.5,.03,.7,.05,"#d5dada").geo(),m,200),J=f(new ce().box(0,.4,0,.09,.8,.09,"#f0591c").box(0,.56,0,.1,.1,.1,"#f4f1ea").box(0,.72,0,.1,.08,.1,"#f4f1ea").box(0,.03,0,.26,.06,.26,"#2b2d30").geo(),m,160),lt=f(new ce().box(0,1.5,0,.07,3,.07,"#8b9197").geo(),m,60),j=Ue("attribute vec3 ic; varying vec2 vU; varying float vR; varying vec3 vW,vN; void main(){ vec4 p=instanceMatrix*vec4(position,1.); vW=p.xyz; vN=mat3(instanceMatrix)*normal; vU=(vec2(ic.x,3.-ic.y)+uv)/vec2(8.,4.); vR=ic.z; gl_Position=projectionMatrix*viewMatrix*p; }","uniform sampler2D uPl; varying vec2 vU; varying float vR; varying vec3 vW,vN; void main(){ if(vR>.5&&!gl_FrontFacing) discard; vec2 u=vU; vec4 c=texture2D(uPl,u); if(c.a<.5) discard; vec3 n=normalize(vN); vec3 o=lit(c.rgb,gl_FrontFacing?n:-n); o+=c.rgb*(beam(vW)*uNight+(vR<.5?.62*uNight:0.)); gl_FragColor=vec4(fogit(o,vW),1.); }",{uniforms:{uPl:{value:Dp()}},side:xe}),ut=new Ze(1,1),Ct=new ts(new Float32Array(260*3),3);ut.setAttribute("ic",Ct);let xt=f(ut,j,260),yt=new ce;yt.box(0,3.6,0,.26,7.2,.26,"#8b9197");let _t=f(yt.geo(),m,8),nt=f(new ce().box(-.5,0,0,1,.14,.14,"#8b9197").geo(),m,8),gt=[];for(let at=0;at<8;at++){let rt=document.createElement("canvas");rt.width=512,rt.height=288;let A=new vn(rt);A.anisotropy=4;let T=new ee(new jn(4.6,2.6,.08),[0,1,2,3,4,5].map(G=>G===4?Ue("varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }","uniform sampler2D uT; varying vec2 vU; varying vec3 vW; void main(){ vec3 c=texture2D(uT,vU).rgb; gl_FragColor=vec4(fogit(c*(uTint*(.55+.5*uAmb)+uSun*uDif*.35)+c*uNight*(.3+beam(vW)),vW),1.); }",{uniforms:{uT:{value:A}}}):m));T.geometry.setAttribute("color",new Qt(new Array(72).fill(.6),3)),T.visible=!1,T.layers.set(1),t.add(T),gt.push({me:T,cv:rt,tx:A,g:null})}let vt=(at,rt)=>{at.g=rt;let A=at.cv.getContext("2d"),T=(Q,ct,At,kt,k,ft=46)=>{A.textAlign=k;do A.font=ft+"px DoHyeonS, sans-serif";while(A.measureText(Q).width>kt&&(ft-=2)>18);A.fillText(Q,ct,At)},G=(Q,ct,At)=>{A.save(),A.translate(Q,ct),A.rotate(At),A.beginPath(),A.moveTo(0,-30),A.lineTo(24,6),A.lineTo(-24,6),A.fill(),A.restore()};if(rt.hw){A.fillStyle=rt.hi?"#0d6b41":"#1b4f9c",A.fillRect(0,0,512,288),A.strokeStyle=A.fillStyle="#fff",A.lineWidth=5,A.strokeRect(9,9,494,270),A.textBaseline="middle";let Q=rt.T.length>1,ct=!!rt.ref,At=(bt,wt,it,Mt=1)=>{A.save(),A.translate(bt,wt),A.rotate(it),A.scale(Mt,Mt),A.beginPath(),A.moveTo(0,-48),A.lineTo(36,-4),A.lineTo(12,-4),A.lineTo(12,46),A.lineTo(-12,46),A.lineTo(-12,-4),A.lineTo(-36,-4),A.fill(),A.restore()};ct&&(A.save(),A.fillStyle="#1d4fa8",A.beginPath(),A.ellipse(76,66,50,34,0,0,7),A.fill(),A.stroke(),A.fillStyle="#fff",T(rt.ref,76,69,74,"center",46),A.restore());let kt=ct?138:30,k=482-kt;T(rt.T[0],kt,Q?62:82,k,"left",Q?66:84),Q&&T(rt.T[1],kt,130,k,"left",56),rt.hw===1?(T("\uCD9C\uAD6C",30,222,120,"left",58),T(rt.km>=1e3?"1km":rt.km+"m",160,222,210,"left",70),At(440,216,rt.rt?.75:-.75,1)):rt.hw===2?At(rt.rt?420:92,212,rt.rt?.75:-.75,1.15):At(256,212,0,1.15),at.tx.needsUpdate=!0,at.me.scale.setScalar(1.3);let ft=Math.atan2(-rt.dx,-rt.dz);at.me.position.set(rt.x+rt.dz*rt.f-rt.dx*.2,rt.y+6.9,rt.z-rt.dx*rt.f-rt.dz*.2),at.me.rotation.y=ft;return}A.fillStyle="#1b4f9c",A.fillRect(0,0,512,288),A.strokeStyle=A.fillStyle="#fff",A.lineWidth=5,A.strokeRect(9,9,494,270),A.lineWidth=20,A.textBaseline="middle";let mt=256,ot=190;A.beginPath(),A.moveTo(mt,272),A.lineTo(mt,rt.M?112:ot),rt.L&&(A.moveTo(mt,ot),A.lineTo(mt-48,ot)),rt.R&&(A.moveTo(mt,ot),A.lineTo(mt+48,ot)),A.stroke(),rt.M&&(G(mt,108,0),T(rt.M,mt,46,440,"center",52)),rt.L&&(G(mt-46,ot,-Math.PI/2),T(rt.L,24,ot-46,200,"left")),rt.R&&(G(mt+46,ot,Math.PI/2),T(rt.R,488,ot-46,200,"right")),at.tx.needsUpdate=!0,at.me.scale.setScalar(1);let Tt=Math.atan2(-rt.dx,-rt.dz),tt=Math.min(rt.in,rt.w*.62);at.me.position.set(rt.x+rt.dz*tt-rt.dx*.12,6.4,rt.z-rt.dx*tt-rt.dz*.12),at.me.rotation.y=Tt},Rt=46,St=i("walk"),Gt=Array.from({length:Rt},(at,rt)=>({i:rt,on:!1})),Ft=["#e9e6df","#23262d","#3f5f8f","#a33b3b","#6f7f5f","#d8b56a","#8892a6","#f3f3f3","#4a3f5e","#c97b9b"],Lt=O1(),Bt=new ts(new Float32Array(Rt*2),2);Lt.setAttribute("ph",Bt);let qt=f(Lt,Ue(`attribute vec3 color; attribute float limb; attribute vec2 ph; varying vec3 vC,vN,vW; void main(){ vC=color; if(color.r>.98) vC*=instanceColor; vec3 q=position; float a=0.; float s=sin(ph.x)*ph.y; if(limb>.5&&limb<1.5) a=s; if(limb>1.5&&limb<2.5) a=-s; if(limb>2.5&&limb<3.5) a=-s*.8; if(limb>3.5) a=s*.8; float h=limb>2.5?1.4:.92; if(limb>.5){ float y=q.y-h,z=q.z; q.y=h+y*cos(a)-z*sin(a); q.z=y*sin(a)+z*cos(a); } q.y+=abs(cos(ph.x))*.03*ph.y;
    vec4 p=instanceMatrix*vec4(q,1.); vW=p.xyz; vN=mat3(instanceMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*p; }`,"varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(fogit(lit(vC,normalize(vN))+vC*beam(vW)*uNight,vW),1.); }"),Rt);for(let at=0;at<Rt;at++)qt.setColorAt(at,u.set(Ft[at*7%10]));qt.count=Rt;let V=(at,rt,A,T)=>{let G=at.e;at.s+=at.v*at.d*rt,(at.s<6||at.s>G.len-6)&&(at.d*=-1,at.s=Math.max(6,Math.min(G.len-6,at.s))),s.at(G,at.s,h);let mt=at.sd*(G.w/2+1.5*s.bayAt(G,at.s)+at.w);at.x=h.x-h.dz*mt,at.z=h.z+h.dx*mt,at.th=Math.atan2(-h.dx*at.d,-h.dz*at.d)};e.updatePeople=(at,rt,A)=>{let T=e._wk||(e._wk=[]);e._wt>0||(e._wt=1.2,T.length=0,St.each(rt,A,230,G=>T.push(G.e))),e._wt-=at;for(let G of Gt){if(G.on&&(Math.abs(G.x-rt)>170||Math.abs(G.z-A)>170)&&(G.on=!1),!G.on&&T.length){let Tt=T[Math.random()*T.length|0];Object.assign(G,{e:Tt,s:6+Math.random()*(Tt.len-12),d:Math.random()<.5?1:-1,sd:Math.random()<.5?1:-1,w:1.35+Math.random()*1.1,v:1+Math.random()*.5,on:!0,f:Math.random()*6,sc:.92+Math.random()*.14}),V(G,0);let tt=Math.hypot(G.x-rt,G.z-A);(tt>165||tt<25&&e._pi||!n(G.x,G.z))&&(G.on=!1)}if(!G.on){r.makeScale(0,0,0),qt.setMatrixAt(G.i,r);continue}let mt=Math.hypot(G.x-rt,G.z-A),ot=mt<3.2;ot||(V(G,at),G.f+=at*G.v*4.6,(G.ck=(G.ck||0)+at)>.5&&(G.ck=0,n(G.x,G.z)||(G.s-=G.v*G.d*.7,G.d*=-1,(G.tn=(G.tn||0)+1)>3&&(G.on=mt<60,G.tn=0)))),Bt.setXY(G.i,G.f,ot?0:.55),r.compose(l.set(G.x,.14,G.z),a.setFromAxisAngle(c,G.th),o.set(G.sc,G.sc,G.sc)),qt.setMatrixAt(G.i,r)}o.set(1,1,1),e._pi=!0,qt.instanceMatrix.needsUpdate=!0,Bt.needsUpdate=!0};let Ee=1e9,se=1e9,me=[],Et=(at,rt,A,T,G,mt)=>{let ot=0;return at.each(rt,A,T,(Tt,tt)=>{ot<G&&mt(Tt,ot++,tt)}),ot};e.updateStreet=(at,rt)=>{if(Math.hypot(at-Ee,rt-se)<9&&!e.fresh)return;e.fresh=!1,Ee=at,se=rt,me.length=0,g.each(at,rt,260,(tt,Q)=>{tt.d=Q,me.push(tt)}),me.sort((tt,Q)=>tt.d-Q.d);let A=0,T=0;for(let tt of me){let Q=tt.k<.55?0:tt.k<.8?1:tt.k<.95?2:3,ct=_[Q];r.compose(l.set(tt.x,tt.y,tt.z),a.setFromAxisAngle(c,Math.atan2(-tt.hx,-tt.hz)),o.set(...ct)),T+A<160&&I.setMatrixAt(T+A,r),A<26&&tt.d<2500?(E.setMatrixAt(A,r),E.setColorAt(A,u.set(tt.c)),b.setMatrixAt(A,r),v.setMatrixAt(A++,r)):T<420&&(M.setMatrixAt(T,r),M.setColorAt(T++,u.set(tt.c)))}o.set(1,1,1),E.count=b.count=v.count=A,M.count=T,I.count=Math.min(160,T+A),x(E,b,v,M,I);let G=0,mt=0;L.each(at,rt,190,tt=>{(tt.t?mt<80:G<150)&&(tt.t?D:N).setMatrixAt(tt.t?mt++:G++,p(tt.x,tt.y,tt.z,-tt.a))}),N.count=G,D.count=mt,x(N,D),U.count=Et(z,at,rt,260,24,(tt,Q)=>U.setMatrixAt(Q,p(tt.x,.12,tt.z,Math.atan2(-Math.cos(tt.a),-Math.sin(tt.a))))),W.count=Et(O,at,rt,170,200,(tt,Q)=>W.setMatrixAt(Q,p(tt.x,0,tt.z,tt.ya))),J.count=Et($,at,rt,150,160,(tt,Q)=>J.setMatrixAt(Q,p(tt.x,0,tt.z,0))),lt.count=Et(Z,at,rt,170,60,(tt,Q)=>lt.setMatrixAt(Q,p(tt.x,0,tt.z,0))),xt.count=Et(Y,at,rt,150,260,(tt,Q)=>{r.compose(l.set(tt.x,tt.y,tt.z),a.setFromAxisAngle(c,Math.atan2(-tt.dx,-tt.dz)),o.set(tt.s,tt.h||tt.s,1)),xt.setMatrixAt(Q,r),Ct.setXYZ(Q,tt.i%8,tt.i>>3,tt.one?1:0)}),o.set(1,1,1),Ct.needsUpdate=!0,x(U,W,J,lt,xt);let ot=[];B.each(at,rt,260,(tt,Q)=>{tt.d=Q,ot.push(tt)}),ot.sort((tt,Q)=>tt.d-Q.d),ot.length=Math.min(8,ot.length);for(let tt of gt)ot.includes(tt.g)||(tt.g=null,tt.me.visible=!1);for(let tt of ot)if(!gt.some(Q=>Q.g===tt)){let Q=gt.find(ct=>!ct.g);vt(Q,tt),Q.me.visible=!0}let Tt=0;ot.forEach(tt=>{if(tt.np)return;let Q=Tt++,ct=tt.y||0,At=Math.atan2(-tt.dx,-tt.dz);_t.setMatrixAt(Q,p(tt.x,ct,tt.z,At)),r.compose(l.set(tt.x,ct+6.9,tt.z),a.setFromAxisAngle(c,At),o.set(tt.L||Math.min(tt.in,tt.w*.62)+1.6,1,1)),o.set(1,1,1),nt.setMatrixAt(Q,r)}),_t.count=nt.count=Tt,x(_t,nt)};let Wt=[];e.solid=(at,rt)=>(Wt.length=0,g.each(at,rt,8,A=>Wt.push(A)),O.each(at,rt,5,A=>Wt.push(A)),Wt),e.refont=()=>{let at=(rt,A)=>{let T=rt.value;rt.value=A(),T?.dispose()};at(ue.uSg,Du),at(ue.uNm,Uu),at(j.uniforms.uPl,Dp);for(let rt of gt)rt.g&&vt(rt,rt.g)}}var NS=Up.join("")+Nu.join("")+"\uBC84\uC2A4\uC815\uB958\uC7A5\uB3D90123456789";function Bp(s,t){let e=s.getContext("2d"),n=768,i=288;e.clearRect(0,0,n,i);let r=e.createLinearGradient(0,0,0,i);r.addColorStop(0,"#0b1130"),r.addColorStop(1,"#141c48"),e.fillStyle=r,e.fillRect(0,0,n,i);let a=(h,d,f,p,x,m,g,y,w)=>{let S=Math.PI*.78,E=Math.PI*2.22,b=M=>S+(E-S)*M/p;e.lineCap="butt",e.lineWidth=5,e.strokeStyle="#2f3c78",e.beginPath(),e.arc(h,d,f,S,E),e.stroke(),w&&(e.strokeStyle="#e03a26",e.beginPath(),e.arc(h,d,f,b(w),E),e.stroke()),t.on&&(e.strokeStyle="#ff7a1a",e.beginPath(),e.arc(h,d,f,S,b(Math.min(g,p))),e.stroke()),e.fillStyle="#dfe6ff",e.strokeStyle="#dfe6ff",e.textAlign="center",e.textBaseline="middle",e.font="500 21px PlexKR";for(let M=0;M<=p+1e-6;M+=x){let I=Math.abs(M/m-Math.round(M/m))<1e-6,_=b(M),R=I?15:8;e.lineWidth=I?3:1.5,e.beginPath(),e.moveTo(h+Math.cos(_)*(f-5),d+Math.sin(_)*(f-5)),e.lineTo(h+Math.cos(_)*(f-5-R),d+Math.sin(_)*(f-5-R)),e.stroke(),I&&e.fillText(Math.round(M),h+Math.cos(_)*(f-37),d+Math.sin(_)*(f-37))}e.fillStyle="#8f9cd4",e.font="500 16px PlexKR",e.fillText(y,h,d+48);let v=b(Math.min(Math.max(g,0),p));e.strokeStyle="#ff7a1a",e.lineWidth=6,e.lineCap="round",e.beginPath(),e.moveTo(h-Math.cos(v)*14,d-Math.sin(v)*14),e.lineTo(h+Math.cos(v)*(f-24),d+Math.sin(v)*(f-24)),e.stroke(),e.fillStyle="#28356f",e.beginPath(),e.arc(h,d,13,0,7),e.fill()};a(138,156,122,8,.5,1,t.rpm/1e3,"x1000 rpm",6.3),a(630,156,122,200,10,40,t.kmh,"km/h"),e.textAlign="center",e.textBaseline="alphabetic",e.font="64px DSEG",e.fillStyle="#1b2554",e.fillText("888",384,134),e.textAlign="right",e.fillStyle=t.on?"#ffc46b":"#46528c",e.fillText(String(Math.round(t.kmh)),384+e.measureText("888").width/2,134),e.textAlign="center","PRND".split("").forEach((h,d)=>{let f=318+d*44,p=h===t.gear;p&&(e.fillStyle="#ff7a1a",e.fillRect(f-18,148,36,38)),e.font="30px DoHyeonS",e.fillStyle=p?"#160a02":"#7f8cc6",e.fillText(h==="D"&&p?"D"+(t.g+1):h,f,177)});let o=(h,d,f)=>{e.fillStyle=f?"#3dff9a":"#222d60",e.beginPath(),e.moveTo(h+d*24,42),e.lineTo(h,24),e.lineTo(h,60),e.fill()};o(296,-1,t.L),o(472,1,t.R),e.font="500 17px PlexKR";let l=(h,d,f,p)=>{e.fillStyle=f?p:"#2b3770",e.fillText(d,h,48)};l(352,t.high?"\uC0C1\uD5A5\uB4F1":"\uC804\uC870\uB4F1",t.lights,t.high?"#4f8dff":"#7fd0ff"),l(422,"\uC0AC\uC774\uB4DC",t.hand,"#ff5a45"),e.fillStyle="#8f9cd4",e.font="500 17px PlexKR",t.cruise&&(e.fillStyle="#ffb45c");let c=Math.floor((t.tt||0)/60),u=t.tt>1?t.odo/t.tt*3.6:0;e.fillText((t.cruise?`\uD06C\uB8E8\uC988 ${t.cruise} km/h`:t.disp===1?`\uC8FC\uD589 ${c}\uBD84 ${Math.floor((t.tt||0)%60)}\uCD08`:t.disp===2?`\uD3C9\uADE0 ${u.toFixed(0)} km/h`:(t.odo/1e3).toFixed(1)+" km")+(t.dmg?"   \uCC28 \uC0C1\uD0DC "+Math.ceil(t.cond)+"%":""),384,214)}var Ac=class{constructor(t,e,n){this.c=e,this.r=t,this.land=n,this.k=.35,this.R=1250,this.x=this.z=1e9;let i=this.m=document.createElement("canvas");i.width=i.height=this.R*2*this.k}paint(t,e){this.x=t,this.z=e;let n=this.m.getContext("2d"),i=this.k,r=this.R,a=this.r.p;n.setTransform(1,0,0,1,0,0),n.fillStyle="#0a0f2a",n.fillRect(0,0,this.m.width,this.m.height),n.setTransform(i,0,0,i,(r-t)*i,(r-e)*i),n.fillStyle="#17204d",n.fill(this.land,"evenodd"),n.lineCap=n.lineJoin="round";let o=[new Path2D,new Path2D,new Path2D,new Path2D];for(let l of this.r.around(t,e,r)){let c=o[l.low?3:l.cls>=3?0:l.cls?1:2];for(let u=0;u<l.n;u++){let h=(l.o+u)*3;c[u?"lineTo":"moveTo"](a[h],a[h+2])}}for(let l of[3,0,1,2])n.strokeStyle=["#46528f","#c3cdf5","#ffb45c","#8a6a3c"][l],n.lineWidth=[1.6,4,4.4,4][l]/i,n.stroke(o[l])}draw(t,e,n,i){Math.hypot(t-this.x,e-this.z)>380&&this.paint(t,e);let r=this.c.getContext("2d"),a=340,o=Math.max(1.1,2.3-Math.abs(i)*.045);r.setTransform(1,0,0,1,0,0),r.fillStyle="#0a0f2a",r.fillRect(0,0,a,a),r.translate(a/2,a*.62),r.rotate(-n),r.scale(o,o),r.drawImage(this.m,-(t-this.x+this.R)*this.k,-(e-this.z+this.R)*this.k),r.setTransform(1,0,0,1,a/2,a*.62),r.fillStyle="#ff7a1a",r.strokeStyle="#0a0f2a",r.lineWidth=3,r.beginPath(),r.moveTo(0,-17),r.lineTo(12,13),r.lineTo(0,6),r.lineTo(-12,13),r.closePath(),r.stroke(),r.fill()}},Rc=class{init(){if(this.a){this.a.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.a=new t;this.m=e.createGain(),this.m.gain.value=.5,this.m.connect(e.destination);let n=this.f=e.createBiquadFilter();n.type="lowpass",n.frequency.value=300,this.eg=e.createGain(),this.eg.gain.value=0,n.connect(this.eg).connect(this.m),this.o=[["sawtooth",1,.3],["square",.5,.28],["sine",2,.18]].map(([l,c,u])=>{let h=e.createOscillator(),d=e.createGain();return h.type=l,d.gain.value=u,h.connect(d).connect(n),h.start(),[h,c]});let i=e.createBuffer(1,e.sampleRate,e.sampleRate),r=i.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=Math.random()*2-1;let a=e.createBufferSource();a.buffer=i,a.loop=!0;let o=this.nf=e.createBiquadFilter();o.type="bandpass",o.frequency.value=500,this.ng=e.createGain(),this.ng.gain.value=0,a.connect(o).connect(this.ng).connect(this.m),a.start(),this.hg=e.createGain(),this.hg.gain.value=0,this.hg.connect(this.m);for(let l of[415,523]){let c=e.createOscillator();c.type="square",c.frequency.value=l,c.connect(this.hg),c.start()}}up(t,e,n){if(!this.a)return;let i=this.a.currentTime,r=t.rpm;this.m.gain.setTargetAtTime(e?0:.5,i,.05);for(let[c,u]of this.o)c.frequency.setTargetAtTime(Math.max(12,r/30*u),i,.03);this.f.frequency.setTargetAtTime(150+r*.11+(t.te||0)*620,i,.05);let a=t.sh<1?.55:1;this.eg.gain.setTargetAtTime(r>200?(.055+(t.te||0)*.15+r*4e-6)*a:0,i,.05);let o=Math.min(1,Math.abs(t.vy||0)*3),l=Math.abs(t.v);this.ng.gain.setTargetAtTime(Math.min(.16,l*.0045)+o*Math.min(.2,l*.05)+Math.min(.25,(t.slip||0)*.6),i,.08),this.nf.frequency.setTargetAtTime(t.slip>.1?1300:350+l*14,i,.08),this.hg.gain.setTargetAtTime(n?.11:0,i,.01)}blink(t){this.tick(t?1250:900,.5,.045),this.tick(t?2600:1900,.22,.02)}tick(t,e=.1,n=.03){if(!this.a)return;let i=this.a.createOscillator(),r=this.a.createGain(),a=this.a.currentTime;i.frequency.value=t,r.gain.setValueAtTime(e,a),r.gain.exponentialRampToValueAtTime(.001,a+n),i.connect(r).connect(this.m),i.start(a),i.stop(a+n)}};var us=[-75,0,75],fs=[-32,0,32],ze=3.85,Be=1.75,Vi=6,qn=.35,ds=Vi+qn+Be,Gs=-58,hs=50,Ti=12.6,ui=[-62,-22],hn=-38,Ai={x0:hn-1.75,x1:hn+1.75,gx:hn+6.75,g0:-11.65,g1:-8.65,top:-16.45,line:hn+5.75},Mn={x0:104,x1:166,z0:-14,z1:23},fi=(s,t,e)=>s+(t-s)*e,zp=s=>new Jt(s),ne=(()=>{let t=[[1.7,0,.115],[7,.115,.115],[1.7,.115,0],[4,0,0],[1.2,0,-.08],[11.3,-.08,-.08],[1.2,-.08,0]],e=[[-46,0]],n=-46,i=0,r=[];for(let[a,o,l]of t){r.push(n);for(let c=1;c<=8;c++){let u=(c-1)/8,h=c/8;i+=a/8*fi(o,l,(u+h)/2),e.push([n+a*h,Math.abs(i)<.004?0:i])}n+=a}return{x0:-46,x1:n,P:e,crest:r[2],top:r[3],down:r[4],z0:32-ze,z1:32+ze}})();function B1(s){let t=ne.P;if(s<=ne.x0||s>=ne.x1)return 0;for(let e=1;e<t.length;e++)if(s<=t[e][0]){let[n,i]=t[e-1],[r,a]=t[e];return i+(a-i)*(s-n)/(r-n)}return 0}var Hu=(s,t)=>t>ne.z0-.5&&t<ne.z1+.5?B1(s):0;function Dc(s){let t=[],e=s.length;for(let n=0;n<e;n++){let[i,r,a]=s[n],[o,l]=s[(n+e-1)%e],[c,u]=s[(n+1)%e];if(!a){t.push([i,r]);continue}let h=Math.hypot(o-i,l-r),d=Math.hypot(c-i,u-r),f=(o-i)/h,p=(l-r)/h,x=(c-i)/d,m=(u-r)/d,g=i+(f+x)*a,y=r+(p+m)*a,w=Math.max(4,Math.round(a*1.6)),S=Math.atan2(-m,-x),E=Math.atan2(-p,-f),b=Math.atan2(Math.sin(E-S),Math.cos(E-S));for(let v=0;v<=w;v++){let M=S+b*v/w;t.push([g+Math.cos(M)*a,y+Math.sin(M)*a])}}return t}var Gu=(s,t,e,n,i)=>Dc([[s,t,i],[e,t,i],[e,n,i],[s,n,i]]);function Vs(s,t,e){let n=1e9,i=!1;for(let r=0,a=s.length-1;r<s.length;a=r++){let[o,l]=s[r],[c,u]=s[a],h=c-o,d=u-l,f=t-o,p=e-l,x=Math.max(0,Math.min(1,(f*h+p*d)/(h*h+d*d||1))),m=f-h*x,g=p-d*x;n=Math.min(n,m*m+g*g),l>e!=u>e&&t<(c-o)*(e-l)/(u-l)+o&&(i=!i)}return(i?-1:1)*Math.sqrt(n)}var ps=[];for(let s=0;s<2;s++)for(let t=0;t<2;t++){let e=us[s]+ze,n=us[s+1]-ze,i=fs[t]+ze,r=fs[t+1]-ze,a=Gu(e,i,n,r,Vi),o=Ai,l=.55,c=s||t?a:Dc([[e,i,Vi],[n,i,Vi],[n,r,Vi],[o.x1+1.2,r,.6],[o.x1+1.2,o.g1+l,.3],[o.gx+l,o.g1+l,.3],[o.gx+l,o.g0-l,.3],[o.x1+l,o.g0-l,.3],[o.x1+l,o.top-l,.3],[o.x0-l,o.top-l,.3],[o.x0-l,r-2,.5],[o.x0-1.2,r,.6],[e,r,Vi]]);ps.push({full:a,poly:c})}var Wi=Gu(us[0]-ze,fs[0]-ze,us[2]+ze,fs[2]+ze,Vi+2*ze),Ga=Gu(Mn.x0,Mn.z0,Mn.x1,Mn.z1,1),Vu=(()=>{let s=Ai,t=-ze+qn;return Dc([[s.x0,s.top,0],[s.x1,s.top,0],[s.x1,s.g0,1],[s.gx,s.g0,0],[s.gx,s.g1,0],[s.x1,s.g1,1],[s.x1,t,0],[s.x1,0,0],[s.x0,0,0],[s.x0,t,0]])})(),Wu=(()=>{let s=[],t=Vi+ze+.2;for(let n of fs)for(let i=0;i<2;i++){let r=n===0;s.push([us[i]+(i&&r?Ti:t),n,us[i+1]-(!i&&r?Ti:t),n])}for(let n of us)for(let i=0;i<2;i++){let r=n===0;s.push([n,fs[i]+(i&&r?Ti:t),n,fs[i+1]-(!i&&r?Ti:t)])}let e=Vi+ze;for(let[n,i]of[[0,0],[2,0],[0,2],[2,2]]){let r=n?-1:1,a=i?-1:1,o=us[n]+r*e,l=fs[i]+a*e,c=null;for(let u=0;u<=8;u++){let h=Math.PI/2*u/8,d=[o-r*Math.cos(h)*e,l-a*Math.sin(h)*e];c&&s.push([...c,...d]),c=d}}return s})(),Yn=(()=>{let s=Be,t=[[-62,32+s],[s,32+s],[s,-s],[-75+s,-s],[-75+s,-32+s],[-s,-32+s],[-s,32+s],[66,32+s]],e=[[...t[0],0]],n=[];for(let o=1;o<t.length-1;o++){let[l,c]=t[o],[u,h]=t[o-1],[d,f]=t[o+1],p=Math.hypot(u-l,h-c),x=Math.hypot(d-l,f-c),m=(u-l)/p,g=(h-c)/p,y=(d-l)/x,w=(f-c)/x,S=l+(m+y)*ds,E=c+(g+w)*ds,b=Math.atan2(-w,-y),v=Math.atan2(Math.sin(Math.atan2(-g,-m)-b),Math.cos(Math.atan2(-g,-m)-b));for(let M=0;M<=26;M++){let I=b+v*M/26;e.push([S+Math.cos(I)*ds,E+Math.sin(I)*ds,M?o-.5:o])}}e.push([...t.at(-1),t.length-1]);let i=[],r=0,a=0;for(let o=1;o<e.length;o++){let[l,c]=e[o-1],[u,h,d]=e[o],f=Math.hypot(u-l,h-c);for(;a<=r+f;){let p=(a-r)/f;i.push([fi(l,u,p),fi(c,h,p),d%1?d:d-1]),a+=.5}r+=f}return{P:i,len:r,leg:o=>i.findIndex(l=>l[2]===o),turn:o=>i.findIndex(l=>l[2]===o-.5)}})(),Cc={cy:45,on:12,ye:3};function Ic(s,t){let e=(s%Cc.cy+Cc.cy)%Cc.cy,n=Math.floor(e/15),i=e%15;return n!==t?0:i<Cc.on?2:1}var zu=class{constructor(){this.obs=[]}curb(t,e){if(t>Mn.x0-12)return-Vs(Ga,t,e);let n=-Vs(Wi,t,e);for(let i of ps)n=Math.min(n,Vs(i.poly,t,e));return n}surface(t,e){if(t<-110||t>200||e<-75||e>75)return{ok:!1,rail:null,h:0};if(t>ne.x0&&t<ne.x1&&(Math.abs(e-ne.z0+.1)<.22||Math.abs(e-ne.z1-.1)<.22))return{ok:!1,rail:null,h:0};let n=this.curb(t,e);if(n>.1)return{ok:!0,h:Hu(t,e),road:{e:{hi:0}}};let i=Math.min(1,(.1-n)/.1);return{ok:!0,h:i*.1,road:null,raised:i<1,pave:!1}}nearest(){return null}each(){}},Pc=["#0a0f2a","#46528f","#17204d"],Lc=class{constructor(t){this.c=t;let e=this.m=document.createElement("canvas"),n=this.k=4;this.o=[-100,-50],e.width=275*n,e.height=100*n;let i=e.getContext("2d");i.fillStyle=Pc[0],i.fillRect(0,0,e.width,e.height);let r=a=>{i.beginPath(),a.forEach(([o,l],c)=>i[c?"lineTo":"moveTo"]((o+100)*n,(l+50)*n)),i.closePath()};i.fillStyle=Pc[1],r(Wi),i.fill(),r(Ga),i.fill(),i.fillStyle=Pc[2];for(let a of ps)r(a.poly),i.fill();i.strokeStyle="#ffb45c",i.lineWidth=5,i.lineJoin="round",i.setLineDash([9,7]),i.beginPath(),Yn.P.forEach(([a,o],l)=>i[l?"lineTo":"moveTo"]((a+100)*n,(o+50)*n)),i.stroke()}draw(t,e,n){let i=this.c.getContext("2d"),r=340;i.setTransform(1,0,0,1,0,0),i.fillStyle=Pc[0],i.fillRect(0,0,r,r),i.translate(r/2,r*.62),i.rotate(-n),i.scale(1.35,1.35),i.drawImage(this.m,-(t-this.o[0])*this.k,-(e-this.o[1])*this.k),i.setTransform(1,0,0,1,r/2,r*.62),i.fillStyle="#ff7a1a",i.strokeStyle="#0a0f2a",i.lineWidth=3,i.beginPath(),i.moveTo(0,-17),i.lineTo(12,13),i.lineTo(0,6),i.lineTo(-12,13),i.closePath(),i.stroke(),i.fill()}},Fu="attribute vec3 color; varying vec3 vC,vW; void main(){ vC=color; vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",Ou=`varying vec3 vC,vW; void main(){ float d=distance(vW,cameraPosition), g=fract(sin(dot(floor(vW.xz*3.),vec2(12.98,78.23)))*43758.5), g2=fract(sin(dot(floor(vW.xz*.6),vec2(12.98,78.23)))*43758.5);
 vec3 c=vC*(1.-.08*g*(1.-smoothstep(12.,50.,d))-.05*g2*(1.-smoothstep(60.,160.,d))); vec3 o=lit(c,vec3(0.,1.,0.))+c*uNight*vec3(.42,.36,.26)+c*vec3(1.35,1.25,1.05)*beam(vW)*(.12+uNight*.75); gl_FragColor=vec4(fogit(o,vW),1.); }`,Bu="#f2b632",Gi="#eef0ee",Ha="#4a4c50",Va=class{constructor(){this.p=[],this.c=[]}tri(t,e,n,i){for(let[r,a]of[t,e,n])this.p.push(r,Hu(r,a),a),this.c.push(i.r,i.g,i.b)}quad(t,e,n,i,r){this.tri(t,e,n,r),this.tri(t,n,i,r)}rect(t,e,n,i,r){r=zp(r);let a=n>ne.x0&&t<ne.x1&&i>ne.z0&&e<ne.z1,o=a?Math.max(1,Math.ceil((n-t)/.4)):1;for(let l=0;l<o;l++){let c=fi(t,n,l/o),u=fi(t,n,(l+1)/o);this.quad([c,e],[u,e],[u,i],[c,i],r)}return this}line(t,e,n,i,r=!1){i=zp(i);let a=t.length,o=t.map((l,c)=>{let u=t[r?(c+a-1)%a:Math.max(0,c-1)],h=t[r?(c+1)%a:Math.min(a-1,c+1)],d=h[0]-u[0],f=h[1]-u[1],p=Math.hypot(d,f)||1;return[-f/p,d/p]});for(let l=0;l<(r?a:a-1);l++){let c=(l+1)%a,u=t[l],h=t[c],d=Math.hypot(h[0]-u[0],h[1]-u[1]),f=Math.max(1,u[1]>ne.z0&&u[1]<ne.z1+1?Math.ceil(d/.4):1);for(let p=0;p<f;p++){let x=(m,g)=>[fi(u[0]+o[l][0]*g,h[0]+o[c][0]*g,m),fi(u[1]+o[l][1]*g,h[1]+o[c][1]*g,m)];this.quad(x(p/f,e),x((p+1)/f,e),x((p+1)/f,n),x(p/f,n),i)}}return this}mesh(t,e){let n=new he;n.setAttribute("position",new Qt(this.p,3)),n.setAttribute("color",new Qt(this.c,3));let i=new ee(n,t);return i.renderOrder=e,i.frustumCulled=!1,i}},ku=class{constructor(){this.c=document.createElement("canvas"),this.c.width=this.c.height=1024,this.g=this.c.getContext("2d"),this.x=this.y=this.h=0,this.p={g:[],v:[]}}cell(t,e,n){this.x+t>1024&&(this.x=0,this.y+=this.h+2,this.h=0);let i=this.g;i.save(),i.translate(this.x,this.y),i.beginPath(),i.rect(0,0,t,e),i.clip(),i.textAlign="center",i.textBaseline="middle",n(i,t,e),i.restore();let r=[this.x/1024,1-(this.y+e)/1024,(this.x+t)/1024,1-this.y/1024];return this.x+=t+2,this.h=Math.max(this.h,e),r}put(t,e,n){let i=new H;for(let[r,a]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])i.set(r-.5,a-.5,0).applyMatrix4(n),this.p[t].push(i.x,i.y,i.z,fi(e[0],e[2],r),fi(e[1],e[3],a))}floor(t,e,n,i,r,a){this.put("g",t,new Vt().makeTranslation(e,Hu(e,n)+.012,n).multiply(new Vt().makeRotationY(-a)).multiply(new Vt().makeRotationX(-Math.PI/2)).scale(new H(i,r,1)))}sign(t,e,n,i,r,a,o){this.put("v",t,new Vt().makeTranslation(e,n,i).multiply(new Vt().makeRotationY(-o)).scale(new H(r,a,1)))}build(t){let e=new vn(this.c);e.anisotropy=4;for(let n of["g","v"]){let i=new ra(new Float32Array(this.p[n]),5),r=new he;r.setAttribute("position",new mr(i,3,0)),r.setAttribute("uv",new mr(i,2,3));let a=new ee(r,Ue("varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",`uniform sampler2D uT; varying vec2 vU; varying vec3 vW; void main(){ vec4 t=texture2D(uT,vU); if(t.a<.02||!gl_FrontFacing) discard; vec3 c=t.rgb/max(t.a,.001); vec3 o=lit(c,vec3(0.,1.,0.))*${n==="v"?".95":"1."}+c*uNight*.35+c*beam(vW)*uNight*.6; gl_FragColor=vec4(fogit(o,vW),t.a); }`,{uniforms:{uT:{value:e}},transparent:!0,depthWrite:!1,side:xe,...n==="g"?{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}:{}}));a.frustumCulled=!1,a.renderOrder=n==="g"?-6:3,t.add(a)}}},kp=(s,t,e)=>{let n=new _r(s,{depth:t,bevelEnabled:!1,curveSegments:1});return n.rotateX(Math.PI/2),n.translate(0,t,0),n},Hp=s=>new Mi(s.map(([t,e])=>new Pt(t,e))),Nc=class{constructor(t){let e=this.scene=new Ui;e.matrixWorldAutoUpdate=!0,this.roads=new zu;let n=7,i=this.rnd=()=>(n=n*16807%2147483647)/2147483647;t.traverse(x=>{!this.sky&&x.isMesh&&x.renderOrder===6&&x.geometry.type==="SphereGeometry"&&(this.sky=new ee(x.geometry,x.material),this.sky.renderOrder=6,this.sky.frustumCulled=!1,e.add(this.sky))});let r=Ue(Fu,Ou,{side:xe,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:16}),a=Ue(Fu,Ou,{side:xe,depthWrite:!1}),o=new Va;o.rect(-100,-60,ne.x0,60,Ha).rect(ne.x0,-60,ne.x1,ne.z0,Ha).rect(ne.x0,ne.z0,ne.x1,ne.z1,Ha).rect(ne.x0,ne.z1,ne.x1,60,Ha).rect(ne.x1,-60,180,60,Ha),e.add(o.mesh(r,-8));let l=new ce,c=new Vt,u=Hp([[-900,-900],[900,-900],[900,900],[-900,900]]);u.holes.push(new es(Wi.map(([x,m])=>new Pt(x,m))),new es(Ga.map(([x,m])=>new Pt(x,m)))),l.add(kp(u,.1),c,"#7f9f63");for(let x of ps)l.add(kp(Hp(x.poly),.1),c,"#7ba561");let h=new ee(l.geo(),Ue(Fu,Ou,{side:xe}));h.frustumCulled=!1,h.renderOrder=-7,e.add(h);let d=new ce,f=(x,m)=>{for(let g=0;g<x.length;g++){let[y,w]=x[g],[S,E]=x[(g+1)%x.length],b=Math.hypot(S-y,E-w);if(b<.01)continue;let v=-(E-w)/b*m,M=(S-y)/b*m;d.box((y+S)/2+v*.075,.06,(w+E)/2+M*.075,b+.04,.13,.15,"#c9c7c0",-Math.atan2(E-w,S-y))}},p=x=>{let m=0;return x.forEach(([g,y],w)=>{let[S,E]=x[(w+1)%x.length];m+=g*E-S*y}),m>0?1:-1};for(let x of ps)f(x.poly,p(x.poly));f(Wi,-p(Wi)),f(Ga,-p(Ga)),this.lines(e,a),this.props(e,d,i),this.signals(e),this.lotG=new tn,e.add(this.lotG),this.pm=a,this.carG=zs("#ffffff"),this.cars=[],this.tcar={x:20,z:-32+Be,th:Math.PI/2,s:0,v:0},this.tpath=this.loop(),e.updateMatrixWorld(!0)}lines(t,e){let n=new Va,i=qn-.06,r=qn+.06,a=Ai,o=(f,p)=>{let x=(()=>{let m=0;return f.forEach(([g,y],w)=>{let[S,E]=f[(w+1)%f.length];m+=g*E-S*y}),m>0?-1:1})();return[x*p-.06,x*p+.06]};ps.forEach((f,p)=>{let[x,m]=o(f.full,qn);if(p)n.line(f.full,x,m,Gi,!0);else{let g=f.full,y=g.findIndex(([v,M],I)=>M>-5&&g[(I+1)%g.length][1]>-5&&Math.abs(v-g[(I+1)%g.length][0])>20),w=g[y],S=g[(y+1)%g.length],E=[...g.slice(y+1),...g.slice(0,y+1)],b=Math.sign(S[0]-w[0]);n.line([[hn+b*2.75,w[1]],...E,[hn-b*2.75,w[1]]],x,m,Gi)}});{let[f,p]=o(Wi,-qn);n.line(Wi,f,p,Gi,!0)}for(let[f,p,x,m]of Wu)n.line([[f,p],[x,m]],-.065,.065,Bu);let l=Vu.slice(0,-4),c=l.length;n.line([[a.x0,-ze+qn],...l.slice(0),[a.x1,-ze+qn]],-.07,.07,Bu),n.rect(a.line-.075,a.g0+.15,a.line+.075,a.g1-.15,Gi);let h=32+.07,d=32+ze-qn-.06;n.rect(Gs-.25,h,Gs+.25,d,Gi).rect(hs-.25,h,hs+.25,d,Gi).rect(ne.x0+.85,h,ne.x0+1.15,d,Gi).rect(ne.crest-1.15,h,ne.crest-.85,d,Gi);for(let f of ui)n.rect(f-.15,-32+.07,f+.15,-32+ze-qn-.06,Bu);for(let f=0;f<4;f++){let p=f*Math.PI/2,x=Math.round(Math.cos(p)),m=Math.round(Math.sin(p)),g=(y,w,S,E)=>{let b=(I,_)=>[I*x-_*m,I*m+_*x],v=b(y,w),M=b(S,E);n.rect(Math.min(v[0],M[0]),Math.min(v[1],M[1]),Math.max(v[0],M[0]),Math.max(v[1],M[1]),Gi)};g(Ti,-ze+qn+.06,Ti+.3,-.07);for(let y=-3.4;y<3.2;y+=.95)g(8.6,y+.1,10.6,y+.55)}n.rect(Mn.x0+4,-.05,Mn.x1-4,.05,"#8a8d92"),t.add(n.mesh(e,-5))}props(t,e,n){let i=this.at=new ku,r=new ce,a=e,o="DoHyeonS, sans-serif",l=Math.PI/2,c=0,u=-l,h=Math.PI,d=(_,R=256,L=128,C="#fff",N=null,D=100)=>i.cell(R,L,z=>{N&&(z.fillStyle=N,z.fillRect(0,0,R,L)),z.fillStyle=C,z.font=`400 ${D}px ${o}`,z.fillText(_,R/2,L/2+D*.05)}),f=_=>i.cell(124,124,R=>{R.translate(62,62),_(R)}),p=(_,R,L)=>{_.fillStyle=L,_.beginPath(),_.arc(0,0,R,0,7),_.fill()},x=(_,R,L,C=62)=>{_.fillStyle=L,_.font=`700 ${C}px PlexKR, sans-serif`,_.fillText(R,0,4)},m={start:d("\uCD9C\uBC1C"),end:d("\uC885\uB8CC"),stop:d("\uC815\uC9C0"),accT:d("\uAC00\uC18D"),s20:f(_=>{p(_,60,"#d92b20"),p(_,47,"#fff"),x(_,"20","#15181c")}),m20:f(_=>{p(_,60,"#fff"),p(_,57,"#1c57b5"),x(_,"20","#fff",58),_.fillRect(-32,32,64,6)}),slow:f(_=>{_.fillStyle="#d92b20",_.beginPath(),_.moveTo(-60,-50),_.lineTo(60,-50),_.lineTo(0,56),_.fill(),_.fillStyle="#fff",_.beginPath(),_.moveTo(-42,-40),_.lineTo(42,-40),_.lineTo(0,34),_.fill(),_.fillStyle="#15181c",_.font="700 25px PlexKR, sans-serif",_.fillText("\uCC9C\uCC9C\uD788",0,-22)}),up:f(_=>{_.fillStyle="#d92b20",_.beginPath(),_.moveTo(-60,52),_.lineTo(60,52),_.lineTo(0,-56),_.fill(),_.fillStyle="#f7d038",_.beginPath(),_.moveTo(-43,42),_.lineTo(43,42),_.lineTo(0,-34),_.fill(),_.fillStyle="#15181c",_.beginPath(),_.moveTo(-28,36),_.lineTo(28,36),_.lineTo(28,12),_.fill()}),park:f(_=>{_.fillStyle="#1c57b5",_.fillRect(-58,-58,116,116),x(_,"P","#fff",92)}),arr:["l","r","s"].reduce((_,R)=>(_[R]=i.cell(100,200,L=>{L.translate(50,100),R==="r"&&L.scale(-1,1),L.fillStyle=L.strokeStyle="#fff",L.lineWidth=15,L.beginPath(),R==="s"?(L.moveTo(0,95),L.lineTo(0,-40),L.stroke(),L.beginPath(),L.moveTo(-27,-30),L.lineTo(27,-30),L.lineTo(0,-96),L.fill()):(L.moveTo(14,95),L.lineTo(14,-25),L.lineTo(-14,-25),L.stroke(),L.beginPath(),L.moveTo(-10,-62),L.lineTo(-10,12),L.lineTo(-48,-25),L.fill())}),_),{})};i.floor(m.start,Gs+2.2,32+Be,2.2,1.9,l),i.floor(m.end,hs-2.6,32+Be,2.2,1.9,l),i.floor(m.stop,ne.x0+3.6,32+Be,2,1.8,l),i.floor(m.accT,ui[0]+5,-32+Be,2.2,2.2,l),i.floor(m.s20,hs-24,32+Be,1.5,2.6,l),i.floor(m.arr.l,Be,16.8,1.1,3.4,c),i.floor(m.arr.s,-Be,-16.8,1.1,3.4,h),i.floor(m.arr.s,17,Be*-1,1.1,3.4,u),i.floor(m.arr.r,22,Be*-1,1.1,3.4,u),i.floor(m.arr.s,-17,Be,1.1,3.4,l),i.floor(m.arr.r,hn+7,-Be,1.1,3.4,u);let g=(_,R,L)=>a.box(_,L/2+.05,R,.07,L,.07,"#8d9297"),y=(_,R,L,C,N=2.1,D=.62)=>{g(R,L,N+.25),i.sign(_,R-Math.sin(C)*.06,N,L+Math.cos(C)*.06,D,D,C)},w=ze+.7;y(m.s20,Gs-5,32+w,l),y(m.up,ne.x0-3,32+w,l),y(m.park,hn+4.4,-w,u),y(m.m20,ui[0]-1.5,-32+w,l),y(m.s20,ui[1]-8,-32+w,l),y(m.slow,hs-7,32+w,l);let S=(_,R,L,C)=>{let N=d(_,360,74,"#15181c","#f7c62f",52),D=Math.round(Math.abs(Math.cos(C))),z=Math.round(Math.abs(Math.sin(C))),F=ze+.5;for(let $ of[-1,1])a.box(R+D*$*F,2.25,L+z*$*F,.14,4.5,.14,"#8d9297");a.box(R,4.42,L,D?2*F:.12,.12,z?2*F:.12,"#8d9297");let X=1.7,U=R+Math.cos(C)*X,O=L+Math.sin(C)*X;a.box(U,3.98,O,D?3.4:.07,.7,z?3.4:.07,"#5c6167"),i.sign(N,U-Math.sin(C)*.06,3.98,O+Math.cos(C)*.06,3.4,.7,C)};S("\uCD9C\uBC1C \uCF54\uC2A4",Gs+.2,32,l),S("\uACBD\uC0AC\uB85C \uCF54\uC2A4",ne.x0-4.4,32,l),S("\uC2E0\uD638\uAD50\uCC28\uB85C",0,19.6,c),S("\uC9C1\uAC01\uC8FC\uCC28 \uCF54\uC2A4",hn+9,0,u),S("\uAC00\uC18D \uCF54\uC2A4",ui[0]-.6,-32,l),S("\uC2E0\uD638\uAD50\uCC28\uB85C",0,-19.6,h),S("\uC885\uB8CC \uCF54\uC2A4",hs,32,l);{let _=[[ne.x0,0],...ne.P.map(([L,C])=>[L,C+.5]),[ne.x1,0]],R=()=>new _r(new Mi(_.map(([L,C])=>new Pt(L,C))),{depth:.2,bevelEnabled:!1});for(let L of[ne.z0-.2,ne.z1]){a.add(R(),new Vt().makeTranslation(0,0,L),"#c5c2ba");for(let C=0;C<ne.P.length-1;C+=2){let[N,D]=ne.P[C],[z,F]=ne.P[Math.min(C+2,ne.P.length-1)];z-N>.01&&a.bar(new H(N,D+.53,L+.1),new H(z,F+.53,L+.1),.1,C%4?"#24282e":"#f2b632")}}}this.heads=[],[[0,-1,c],[0,1,h],[-1,0,u],[1,0,l]].forEach(([_,R,L],C)=>{let N=Math.round(Math.cos(L)),D=Math.round(Math.sin(L)),z=11.4,F=_*z+N*4.3,X=R*z+D*4.3;a.box(F,2.1,X,.16,4.2,.16,"#6f757b"),a.box(F-N*1.4,3.95,X-D*1.4,Math.abs(N)*2.8+.1,.1,Math.abs(D)*2.8+.1,"#6f757b");let U=F-N*2.1,O=X-D*2.1;a.box(U,3.62,O,Math.abs(N)*1.62+.16,.46,Math.abs(D)*1.62+.16,"#22262b"),this.heads.push({x:U-_*.13,z:O-R*.13,rx:N,rz:D,th:L,ap:C<2?C:2})});let E="#d9d8d2",b="#4d6474";a.box(-42,5.4,54,46,10.8,12,E).box(-42,11,54,47,.5,13,"#8c9197").box(-42,.9,47.7,46.2,1.8,.4,"#8b7a6a");for(let _=0;_<3;_++)for(let R=0;R<14;R++)(_||Math.abs(R-6.5)>1.5)&&(a.box(-62.8+R*3.2,2.9+_*3.2,47.96,2.2,1.5,.1,b),n()<.55&&r.box(-62.8+R*3.2,2.9+_*3.2,47.9,2.1,1.4,.02,"#ffdf9a"));a.box(-42,3.2,46.6,9,.3,3,"#7b8086").box(-45.8,1.6,45.4,.25,3.2,.25,"#8c9197").box(-38.2,1.6,45.4,.25,3.2,.25,"#8c9197").box(-42,1.4,47.8,6,2.7,.1,"#2d3a46"),i.sign(d("\uAD11\uC548 \uC6B4\uC804\uBA74\uD5C8\uC2DC\uD5D8\uC7A5",620,90,"#13204d","#eef0ee",66),-42,11.9,47.6,13,1.9,h),a.box(12,3.2,44,3.4,6.4,3.4,E).box(12,7.4,44,5.6,2.2,5.6,"#3f5361").box(12,8.7,44,6.2,.35,6.2,"#8c9197").box(12,6.25,44,6,.25,6,"#8c9197"),r.box(12,7.3,41.16,5,1.3,.02,"#ffdf9a"),a.box(44,3,47,34,.25,6,"#5d7f9c");for(let _=0;_<6;_++)a.box(28+_*6.4,1.5,49.6,.16,3,.16,"#8c9197").box(28+_*6.4,1.5,44.4,.16,3,.16,"#8c9197");a.box(135,4.2,-26,58,8.4,18,"#e4e1da").box(135,7.4,-16.9,58.2,1.6,.3,"#2a6d4b").box(135,1.7,-16.9,26,3.2,.1,"#3a4d5a"),r.box(135,1.9,-16.82,25.6,2.6,.02,"#ffe7b0"),i.sign(d("\uAD11\uC548\uB9C8\uD2B8",300,90,"#fff","#2a6d4b",74),135,7.45,-16.68,5.2,1.5,c);for(let _ of[108,135,162])a.box(_,3,13,.14,6,.14,"#6f757b").box(_,6,13,1.6,.1,.3,"#8d9297"),r.box(_,5.93,13,1.4,.04,.24,"#fff1c8");for(let[_,R]of[[-60,-38.5],[-30,-38.5],[20,-38.5],[55,-38.5],[-81.5,-12],[-81.5,16],[81.5,-12],[81.5,16],[-6,14],[6,-14],[30,5],[-55,5]])a.box(_,3.6,R,.13,7.2,.13,"#6f757b").box(_,7.2,R,1.4,.1,.24,"#8d9297"),r.box(_,7.13,R,1.2,.04,.2,"#fff1c8");let v=(_,R,L)=>{a.box(_,L*.7,R,.22*L,1.5*L,.22*L,"#6b5642");let C=new Is(1.15*L,0),N=["#4f8447","#5c9150","#46793f","#6a9a52"][n()*4|0];a.add(C,new Vt().makeRotationY(n()*6).setPosition(_,2.3*L,R),N),a.add(C,new Vt().makeRotationY(n()*6).scale(new H(.7,.7,.7)).setPosition(_+.4*L,3.2*L,R),N)};for(let _=0;_<46;_++){let R=-110+_*6.8+n()*3;v(R,-42-n()*6,.9+n()*.5),(R<-70||R>66&&R<98)&&v(R,44+n()*8,.9+n()*.5)}for(let _=0;_<16;_++)v(-84-n()*7,-38+_*5,.9+n()*.5),v(87+n()*9,-38+_*5,.9+n()*.5);for(let[_,R]of[[-60,-22],[-52,-14],[-22,-22],[-16,-12],[-50,14],[-28,12],[-14,20],[18,-20],[38,-14],[58,-22],[22,12],[44,18],[60,12]])v(_,R,.6+n()*.25);for(let _=0;_<70;_++){let R=_/70*Math.PI*2;a.box(40+Math.cos(R)*178,1,Math.sin(R)*76,.1,2,.1,"#aab0b5")}for(let _=0;_<44;_++){let R=_/44*Math.PI*2+n()*.08,L=230+n()*330,C=36+n()*62,N=20+Math.cos(R)*L,D=Math.sin(R)*L,z=24+n()*22,F=-R+l+(n()-.5)*.5;a.box(N,C/2,D,z,C,12,["#d8d6cf","#cfd3d6","#e0dbd0","#c9ccd2"][_%4],F);for(let X=4;X<C-3;X+=3.2)if(a.box(N,X,D,z*.92,1.3,12.2,"#74889a",F),n()<.8)for(let U=0;U<3;U++){let O=(n()-.5)*z*.8;r.box(N+Math.cos(F)*O,X,D-Math.sin(F)*O,2,1.1,12.5,"#ffd98c",F)}a.box(N,C+1.4,D,z*.3,2.8,6,"#aeb1b4",F)}for(let _=0;_<16;_++){let R=_/16*Math.PI*2+n()*.2,L=900+n()*500,C=260+n()*240;a.add(new Bi(C,110+n()*150,9,1),new Vt().makeRotationY(n()*3).setPosition(Math.cos(R)*L,50,Math.sin(R)*L),["#55784f","#4d7049","#5d8056"][_%3])}let M=new ee(a.geo(),In({side:xe}));M.frustumCulled=!1,t.add(M),this.shm=new ln({uniforms:Pr.uniforms,vertexShader:Pr.vertexShader.replace("p.y=.02","p.y=.115"),fragmentShader:Pr.fragmentShader,transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:0,stencilFunc:Na,stencilZPass:La,side:xe,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-6});let I=this.sh=new ee(M.geometry,this.shm);I.frustumCulled=!1,I.renderOrder=-4,I.layers.set(1),t.add(I),this.glow=new ee(r.geo(),yn()),this.glow.frustumCulled=!1,t.add(this.glow),i.build(t)}signals(t){let e=new Cs(.155,14),n=new Float32Array([-.13,0,0,0,-.12,0,0,.12,0,0,-.045,0,.13,-.045,0,.13,.045,0,0,-.045,0,.13,.045,0,0,.045,0]),i=new he;i.setAttribute("position",new Ce(n,3)),i.setAttribute("normal",new Ce(new Float32Array(27),3));for(let a of[e,i])a.setAttribute("color",new Ce(new Float32Array(a.attributes.position.count*3).fill(1),3));this.lamp=new Ye(e,yn({side:xe}),12),this.arrow=new Ye(i,yn({side:xe}),4);let r=new Vt;this.heads.forEach((a,o)=>{let l=c=>r.makeRotationY(-a.th).setPosition(a.x+a.rx*(c-1.5)*.4,3.62,a.z+a.rz*(c-1.5)*.4);this.lamp.setMatrixAt(o*3,l(0)),this.lamp.setMatrixAt(o*3+1,l(1)),this.arrow.setMatrixAt(o,l(2)),this.lamp.setMatrixAt(o*3+2,l(3))}),this.sk="";for(let a of[this.lamp,this.arrow])a.frustumCulled=!1,t.add(a);this.setSignals(0)}setSignals(t){let e=[0,1,2].map(r=>Ic(t,r)),n=e.join();if(n===this.sk)return;this.sk=n;let i=new Jt;this.heads.forEach((r,a)=>{let o=e[r.ap];this.lamp.setColorAt(a*3,i.set(o?"#3a1512":"#ff3524")),this.lamp.setColorAt(a*3+1,i.set(o===1?"#ffc21f":"#3a2f10")),this.arrow.setColorAt(a,i.set(o===2?"#35ff9a":"#0f2a1e")),this.lamp.setColorAt(a*3+2,i.set(o===2?"#35ff9a":"#0f2a1e"))}),this.lamp.instanceColor.needsUpdate=this.arrow.instanceColor.needsUpdate=!0}loop(){let t=Dc([[Be,-32+Be,ds],[75-Be,-32+Be,ds],[75-Be,-Be,ds],[Be,-Be,ds]]).reverse(),e=0,n=t.map((i,r)=>{let a=t[(r+1)%t.length],o=e;return e+=Math.hypot(a[0]-i[0],a[1]-i[1]),o});return{P:t,cum:n,len:e}}setLot(t,e,n){for(let d of[...this.lotG.children])this.lotG.remove(d),d.userData.keep||d.geometry.dispose();let i=new Va;for(let d of e)i.rect(...d);if(n){let[d,f,p,x]=n;i.line([[d,f],[p,f],[p,x],[d,x]],.1,.18,"#ff7a1a",!0)}i.p.length&&this.lotG.add(i.mesh(this.pm,-5));let r=[[33,47],[39,47],[52,47],[58,47]].map(([d,f])=>({x:d,z:f,th:0,c:"#f4c430"}));t=[...t,...r],this.roads.obs=t.map(d=>({x:d.x,z:d.z,th:d.th,hl:2.3,hw:.91})),this.mb||(this.mb=[In({side:xe}),In({side:xe})]);let a=t.length+1,o=new Ye(this.carG.body,this.mb[0],a),l=new Ye(this.carG.glass,this.mb[1],a),c=new Ye(this.carG.body,this.shm,a),u=new Vt,h=new Jt;t.forEach((d,f)=>{u.makeRotationY(-d.th).setPosition(d.x,0,d.z);for(let p of[o,l,c])p.setMatrixAt(f,u);o.setColorAt(f,h.set(d.c))}),o.setColorAt(a-1,h.set("#f4c430")),this.inst=[o,l,c],this.ti=a-1;for(let d of this.inst)d.frustumCulled=!1,d.userData.keep=!0,this.lotG.add(d);c.layers.set(1),c.renderOrder=-4,this.moveCar(0,null),this.lotG.updateMatrixWorld(!0)}moveCar(t,e){let n=this.tcar,{P:i,cum:r,len:a}=this.tpath,o=f=>{f=(f%a+a)%a;let p=r.length-1;for(;p&&r[p]>f;)p--;let x=i[p],m=i[(p+1)%i.length],g=Math.hypot(m[0]-x[0],m[1]-x[1])||1;return[fi(x[0],m[0],(f-r[p])/g),fi(x[1],m[1],(f-r[p])/g)]},l=4.6,c=!Ic(this.time||0,2);if(n.x>14&&n.x<24&&Math.abs(n.z+Be)<1&&c&&(l=Math.min(l,Math.max(0,(n.x-Ti-3)*.6))),e){let f=e.x-n.x,p=e.z-n.z,x=f*Math.sin(n.th)-p*Math.cos(n.th),m=Math.abs(f*Math.cos(n.th)+p*Math.sin(n.th));x>0&&x<14&&m<2.4&&(l=Math.min(l,Math.max(0,(x-6.5)*.6)))}n.v+=Math.max(-4*t,Math.min(1.2*t,l-n.v)),n.s+=n.v*t;let u=o(n.s-1.3),h=o(n.s+1.3);n.x=(u[0]+h[0])/2,n.z=(u[1]+h[1])/2,n.th=Math.atan2(h[0]-u[0],-(h[1]-u[1]));let d=new Vt().makeRotationY(-n.th).setPosition(n.x,0,n.z);for(let f of this.inst)f.setMatrixAt(this.ti,d),f.instanceMatrix.needsUpdate=!0}update(t,e,n){this.time=e,this.setSignals(e),this.moveCar(t,n),this.glow.visible=ue.uNight.value>.2,this.sh.visible=this.inst[2].visible=ue.uSh.value.z>0}collide(t){let e=this.tcar,n=a=>{let o=Math.sin(a.th),l=Math.cos(a.th);return{x:a.x,z:a.z,f:[o,-l],r:[l,o],hl:2.3,hw:.91}},i=n(t),r=null;for(let a of[...this.roads.obs,e]){if(Math.hypot(a.x-t.x,a.z-t.z)>5.2)continue;let o=n(a),l=t.x-a.x,c=t.z-a.z,u=1e9,h=0,d=0;for(let[f,p]of[i.f,i.r,o.f,o.r]){let x=y=>y.hl*Math.abs(y.f[0]*f+y.f[1]*p)+y.hw*Math.abs(y.r[0]*f+y.r[1]*p),m=l*f+c*p,g=x(i)+x(o)-Math.abs(m);if(g<u){u=g;let y=Math.sign(m)||1;h=f*y,d=p*y}}if(u>0&&(!r||u>r.pen)){let f=-(h*i.f[0]+d*i.f[1]);r={nx:h,nz:d,pen:u,arm:Math.abs(f)>.7?Math.sign(f)*2.2:Math.max(-2,Math.min(2,(a.x-t.x)*i.f[0]+(a.z-t.z)*i.f[1])),ov:0}}}return r}};var Xi=Math.PI/2,Xu=2.29,z1=[1.38,1.38,-1.32,-1.32],Gp=[-.84,.84,-.84,.84],Vp=s=>Math.atan2(Math.sin(s),Math.cos(s)),kS=Yn.P.map((s,t)=>t/2),Uc=[0,1,2,3,4,5,6,7].map(s=>Yn.leg(s)/2),k1=[0,1,2,3,4,5,6].map(s=>s?Yn.turn(s)/2:0),Fc={1:-1,2:-1,3:1,5:1,6:-1},H1={1:"\uB2E4\uC74C \uC0BC\uAC70\uB9AC\uC5D0\uC11C \uC88C\uD68C\uC804",2:"\uC2E0\uD638\uB97C \uBCF4\uACE0 \uC88C\uD68C\uC804",3:"\uAE38 \uB05D\uC5D0\uC11C \uC6B0\uD68C\uC804",5:"\uB2E4\uC74C \uC0BC\uAC70\uB9AC\uC5D0\uC11C \uC6B0\uD68C\uC804",6:"\uAE38 \uB05D\uC5D0\uC11C \uC88C\uD68C\uC804"},Wa=[{n:"\uC9C1\uAC01\uC8FC\uCC28",d:"\uC2DC\uD5D8\uACFC \uB611\uAC19\uC740 T\uC790 \uCF54\uC2A4",h:"\uD655\uC778\uC120\uC5D0 \uB4B7\uBC14\uD034 \uB2FF\uAE30"},{n:"\uD6C4\uBA74\uC8FC\uCC28",d:"\uB9C8\uD2B8\uC5D0\uC11C \uB4A4\uB85C \uB123\uAE30"},{n:"\uC804\uBA74\uC8FC\uCC28",d:"\uB9C8\uD2B8\uC5D0\uC11C \uC55E\uC73C\uB85C \uB123\uAE30"},{n:"\uD3C9\uD589\uC8FC\uCC28",d:"\uAE38\uAC00\uC5D0 \uC120 \uCC28 \uC0AC\uC774\uC5D0 \uB123\uAE30"}],qu=["\uC26C\uC6C0","\uBCF4\uD1B5","\uC5B4\uB824\uC6C0"],Yu=Math.round(Yn.len/(15/3.6)+40+120+300),G1=(s,t,[e,n,i,r])=>{let a=i-e,o=r-n,l=Math.max(0,Math.min(1,((s-e)*a+(t-n)*o)/(a*a+o*o)));return Math.hypot(s-e-a*l,t-n-o*l)},Ws=s=>`${Math.floor(Math.max(0,s)/60)}:${String(Math.floor(Math.max(0,s)%60)).padStart(2,"0")}`,Oc=class{constructor(t,e){this.c=t,this.k=e,this.guide=this.title="",this.limit=20}get test(){return this.kind==="exam"}get route(){return this.kind!=="park"}begin(t,e,n,i={}){Object.assign(this,{kind:t,type:i.type||0,level:i.level??1,car:e,st:n,ph:"ready",t:0,wait:0,score:100,log:[],s:0,over:null,belt:!1,lampOn:!1,arm:{},cd:{},turned:{},sigT:{"-1":-9,1:-9},ops:null,op:null,hill:{t:0,ok:!1,max:-1e9,back:0},acc:0,sig:{},bay:{n:0},sd:{on:!1,done:!1},off:0,hits:0,moves:0,lastG:"",parkT:0,overT:0,tip:0}),n.sig=0,n.haz=n.wip=n.hb=n.pb=!1,n.lights=!!i.dark,e.engine=!1,e.rpm=0,e.gear="P",e.cond=100,e.odo=0,this.route?(this.c.setLot(this.scenery(),this.stalls(2.5).lines),this.put(Yn.P[0][0],Yn.P[0][1],Xi),this.sdAt=[Uc[2]+52,Uc[5]+40,Uc[6]+18][Math.random()*3|0]):this.setPark(),this.title=t==="exam"?"\uAE30\uB2A5\uC2DC\uD5D8":t==="course"?"\uCF54\uC2A4 \uC5F0\uC2B5":Wa[this.type].n}put(t,e,n){let i=this.c.roads.surface(t,e);this.car.reset(t,i.h,e,n)}say(t){this.k.say(t)}stalls(t){let e=[],n=[],i="#eef0ee",a=Math.floor(54/t);for(let o=0;o<=a;o++){let l=108+o*t;e.push([l-.06,3.25,l+.06,8.25,i],[l-.06,-8.25,l+.06,-3.25,i]),o<a&&n.push(l+t/2)}return e.push([108,8.19,108+a*t,8.31,i],[108,-8.31,108+a*t,-8.19,i]),{lines:e,xs:n}}scenery(t=-1,e=2.5){let{xs:n}=this.stalls(e),i=["#e8ebee","#23262b","#8a9098","#c9ccd0","#2456a6","#b3202a","#dcd7ca"],r=o=>{let l=Math.sin(o*12.98+this.type*3+this.level)*43758.5;return l-Math.floor(l)},a=[];return n.forEach((o,l)=>{for(let c of[0,1]){let u=c&&Math.abs(l-t)===1;c&&l===t||!u&&r(l*2+c)>.72||a.push({x:o+(r(l+c*50)-.5)*.16,z:(c?5.75:-5.75)+(r(l+9+c)-.5)*.3,th:(r(l+c*31)>.35?c?0:Math.PI:c?Math.PI:0)+(r(l+77)-.5)*.03,c:i[r(l*3+c)*i.length|0]})}}),a}setPark(){let t=this.type,e=this.level,n=[2.8,2.5,2.35][e],i,r,a=null;if(t===0)i=this.scenery(),r=this.stalls(2.5).lines,this.put(-22,-Be,-Xi),this.goal=null;else if(t<3){let o=this.stalls(n),l=Math.floor(o.xs.length*.5),c=o.xs[l];i=this.scenery(l,n),r=o.lines,a=[c-n/2,3.25,c+n/2,8.25],this.put(c-15,t===1?.3:-1,Xi)}else{let o=[8,7,6.2][e],l=136,c=Mn.z1-1.12;i=[...this.scenery(),{x:l+o/2+2.5,z:c,th:Xi,c:"#c9ccd0"},{x:l-o/2-2.5,z:c,th:Xi+.02,c:"#2456a6"},{x:l+o/2+8.4,z:c,th:Xi,c:"#23262b"}],r=[...this.stalls(2.5).lines];for(let u of[l-o/2,l+o/2])r.push([u-.06,Mn.z1-2.2,u+.06,Mn.z1-.1,"#eef0ee"]);r.push([l-o/2-6,Mn.z1-2.26,l+o/2+12,Mn.z1-2.14,"#eef0ee"]),a=[l-o/2,Mn.z1-2.2,l+o/2,Mn.z1],this.put(l-15,Mn.z1-3.6,Xi)}this.goal=a,this.c.setLot(i,r,a)}minus(t,e){this.score=Math.max(0,this.score-t),this.log.push({n:t,m:e,t:this.t}),this.k.toast(`${e}  -${t}\uC810`,!0),this.k.tone("bad")}fail(t){this.over||(this.test?(this.over="fail",this.log.push({n:0,m:t,t:this.t,dq:!0}),this.k.tone("fail"),this.say(`${t}. \uC2E4\uACA9\uC785\uB2C8\uB2E4.`),this.end(t)):this.t-(this.cd["f"+t]??-99)>6&&(this.cd["f"+t]=this.t,this.log.push({n:0,m:t,t:this.t,dq:!0}),this.k.toast(`\uC2DC\uD5D8\uC774\uB77C\uBA74 \uC2E4\uACA9: ${t}`,!0),this.k.tone("bad")))}end(t){let e=!t&&this.score>=80;this.over=e?"pass":"fail",t||(this.k.tone(e?"pass":"fail"),this.say(this.test?e?`${this.score}\uC810, \uD569\uACA9\uC785\uB2C8\uB2E4.`:`${this.score}\uC810, \uBD88\uD569\uACA9\uC785\uB2C8\uB2E4.`:"\uCF54\uC2A4 \uC5F0\uC2B5\uC744 \uB9C8\uCCE4\uC2B5\uB2C8\uB2E4.")),this.k.done({kind:this.kind,ok:e,why:t,score:this.score,log:this.log,t:this.t})}once(t,e){let n=this.arm;if(e){let i=!n[t];return n[t]=1,n[t+"t"]=this.t,i}return n[t]&&this.t-n[t+"t"]>1&&(n[t]=0),!1}hit(t){if(!this.over){if(this.route){this.fail("\uCDA9\uB3CC");return}this.t-(this.cd.hit??-9)>1&&(this.cd.hit=this.t,this.hits++,this.k.toast("\uBD80\uB52A\uD614\uC5B4\uC694",!0),this.k.tone("bad"))}}n(t){return this.k.key(t)}key(t,e){return this.touch?`${{\uC548\uC804\uB760:"\uC0AC\uB78C \uBAA8\uC591",\uC2DC\uB3D9:"\uC804\uC6D0 \uBAA8\uC591",\uBE44\uC0C1\uB4F1:"\uC0BC\uAC01\uD615"}[e]||""} ${e} \uBC84\uD2BC\uC73C\uB85C`:`${this.n(t)} \uD0A4\uB85C`}setBelt(){this.belt=!this.belt,this.k.toast(this.belt?"\uC548\uC804\uB760\uB97C \uB9F8\uC5B4\uC694":"\uC548\uC804\uB760\uB97C \uD480\uC5C8\uC5B4\uC694")}update(t,e,n){if(this.over)return;this.touch=n,this.t+=t;let{car:i,st:r}=this,a=Math.sin(i.th),o=Math.cos(i.th);this.v=Math.abs(i.v)*3.6,this.bx=i.x+a*Xu,this.bz=i.z-o*Xu,this.inp=e,this.wh=z1.map((l,c)=>[i.x+a*l+o*Gp[c],i.z-o*l+a*Gp[c]]),this.rearX=i.x-a*1.32,this.rearZ=i.z+o*1.32,r.sig&&(this.sigT[r.sig]=this.t),e.hand&&this.v<.3?this.handT=(this.handT||0)+t:e.hand||(this.handT=0),this.route?this.runExam(t):this.runPark(t)}sign(t,e=2){return this.t-this.sigT[t]<e}runExam(t){let{car:e,st:n}=this;if(this.ph==="ready"){if(this.guide=this.belt?e.engine?"":`${this.key("engine","\uC2DC\uB3D9")} \uC2DC\uB3D9\uC744 \uAC70\uC138\uC694`:`${this.key("belt","\uC548\uC804\uB760")} \uC548\uC804\uB760\uB97C \uB9E4\uC138\uC694`,this.t=0,!this.guide){this.ph="ops",this.wait=2.6,this.say("\uC2DC\uD5D8\uC744 \uC2DC\uC791\uD569\uB2C8\uB2E4. \uC548\uB0B4\uC5D0 \uB530\uB77C \uC870\uC791\uD558\uC138\uC694."),this.guide="\uC548\uB0B4\uC5D0 \uB530\uB77C \uC870\uC791\uD558\uC138\uC694";let r=["light","sig","wiper","gear"];for(let a=3;a;a--){let o=Math.random()*(a+1)|0;[r[a],r[o]]=[r[o],r[a]]}this.ops=r.slice(0,3)}return}if(this.test&&!this.belt)return this.fail("\uC548\uC804\uB760 \uBBF8\uCC29\uC6A9");if(this.ph!=="end"&&this.once("stall",!e.engine)&&this.ph!=="ready"&&this.minus(5,"\uC2DC\uB3D9 \uAEBC\uC9D0"),this.once("rpm",e.rpm>4e3)&&this.minus(5,"\uC5D4\uC9C4 \uD68C\uC804\uC218 4,000 \uCD08\uACFC"),this.ph==="ops"){this.runOps(t);return}if(this.t>Yu+this.overT+5&&(this.overT+=5,this.minus(3,"\uC9C0\uC815 \uC2DC\uAC04 \uCD08\uACFC")),this.lines(),this.over)return;if(this.ph==="go"){this.wait-=t,this.guide=this.v<1?`\uC67C\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uACE0 \uCD9C\uBC1C\uD558\uC138\uC694  ${Math.ceil(Math.max(0,this.wait))}`:"\uCD9C\uBC1C\uC120\uC744 \uC9C0\uB098\uC138\uC694",this.wait<0&&(this.wait=1e9,this.fail("30\uCD08 \uC548\uC5D0 \uCD9C\uBC1C\uD558\uC9C0 \uBABB\uD568")),this.bx>Gs&&(this.ph="run",this.sign(-1,5)||this.minus(5,"\uCD9C\uBC1C\uD560 \uB54C \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C"));return}if(this.progress(t),this.over)return;let i=this.s;this.guide="",this.hillStep(t),this.turns(),this.signal(t),this.bayStep(t),this.accel(),this.sudden(t),!this.over&&(this.once("spd",this.v>20.6&&!this.inAcc)&&this.minus(3,"\uC2DC\uC18D 20 km \uCD08\uACFC"),i>Uc[6]+4&&(this.title="\uC885\uB8CC \uCF54\uC2A4",this.guide||(this.guide=this.sign(1,1)?"\uC885\uB8CC\uC120\uC744 \uC9C0\uB098\uC138\uC694":"\uC624\uB978\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uACE0 \uC885\uB8CC\uC120\uC744 \uC9C0\uB098\uC138\uC694"),this.once("fin",!0)&&this.say("\uC885\uB8CC \uC9C0\uC810\uC785\uB2C8\uB2E4. \uC6B0\uCE21 \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uC138\uC694."),this.bx>hs&&(this.sign(1,3)||this.minus(5,"\uC885\uB8CC\uD560 \uB54C \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C"),this.sd.on&&!this.sd.done&&!this.sd.failed&&this.minus(10,"\uB3CC\uBC1C\uC0C1\uD669 \uB300\uCC98"),this.ph="end",this.end())))}runOps(t){let{car:e,st:n}=this;if(Math.abs(e.v)>.6&&this.once("roll",!0)&&this.k.toast("\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uACE0 \uC788\uC73C\uC138\uC694"),!this.op){if((this.wait-=t)>0)return;let a=this.ops.shift();if(!a){this.ph="go",this.wait=30,n.sig=0,this.say("\uCD9C\uBC1C\uD558\uC138\uC694.");return}let o=Math.random()<.5?-1:1,l={light:["\uC804\uC870\uB4F1\uC744 \uCF1C\uACE0 \uC0C1\uD5A5\uB4F1\uC744 \uCF30\uB2E4\uAC00 \uB044\uC138\uC694",`${this.n("light")} \uC804\uC870\uB4F1, ${this.n("high")} \uC0C1\uD5A5\uB4F1`],sig:[`${o<0?"\uC67C\uCABD":"\uC624\uB978\uCABD"} \uBC29\uD5A5\uC9C0\uC2DC\uB4F1\uC744 \uCF1C\uC138\uC694`,this.n(o<0?"left":"right")],wiper:["\uC640\uC774\uD37C\uB97C \uCF1C\uC138\uC694",this.n("wiper")],gear:["\uAE30\uC5B4\uB97C D\uB85C \uBC14\uAFE8\uB2E4\uAC00 \uB2E4\uC2DC P\uB85C \uBC14\uAFB8\uC138\uC694",`\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uACE0 ${this.n("gD")}, \uADF8\uB2E4\uC74C ${this.n("gP")}`]}[a];this.op={id:a,d:o,t:12,a:0,m:l[0],key:l[1]},n.sig=0,this.st.wip=!1,this.st.hb=!1,this.say(l[0]+".")}let i=this.op;i.t-=t,this.guide=`${i.m}${this.touch?"":` (${i.key})`}  ${Math.ceil(Math.max(0,i.t))}`;let r=!1;i.id==="light"?(n.lights&&this.st.hb&&(i.a=1),r=i.a&&!this.st.hb):i.id==="sig"?r=n.sig===i.d:i.id==="wiper"?r=this.st.wip:(e.gear==="D"&&(i.a=1),r=i.a&&e.gear==="P"),(r||i.t<0)&&(r?this.k.tone("ok"):this.minus(5,{light:"\uC804\uC870\uB4F1 \uC870\uC791",sig:"\uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC870\uC791",wiper:"\uC640\uC774\uD37C \uC870\uC791",gear:"\uAE30\uC5B4 \uC870\uC791"}[i.id]+" \uBABB \uD568"),this.op=null,this.wait=1.6,this.guide=r?"\uC88B\uC544\uC694":"",this.opEnd=!0),this.opEnd&&!this.op&&(this.opEnd=!1,i.id==="wiper"&&setTimeout(()=>this.st.wip=!1,1500))}progress(t){if(this.bay.in)return;let{car:e}=this,n=Yn.P,i=Math.round(this.s*2),r=i,a=1e9;for(let l=Math.max(0,i-16);l<Math.min(n.length,i+24);l++){let c=Math.hypot(n[l][0]-e.x,n[l][1]-e.z)+Math.abs(l-i)*.002;c<a&&(a=c,r=l)}this.s=r/2,this.k0=n[r][2];let o=Math.abs(e.x-hn)<9&&e.z<2&&e.z>-20&&this.k0===2;a>4.5&&!o?(this.off+=t,this.off>.5&&(this.off=-4,this.test?this.fail("\uCF54\uC2A4 \uC774\uD0C8"):this.k.toast(this.touch?"\uCF54\uC2A4\uB97C \uBC97\uC5B4\uB0AC\uC5B4\uC694":`\uCF54\uC2A4\uB97C \uBC97\uC5B4\uB0AC\uC5B4\uC694. ${this.n("road")} \uD0A4\uB97C \uB204\uB974\uBA74 \uB3CC\uC544\uAC00\uC694`,!0))):this.off>0&&(this.off=0)}back(){let{car:t}=this;if(!this.route){this.setPark();return}if(this.test||this.ph!=="run")return;let e=Math.max(4,Math.round(this.s*2)-6),n=Yn.P[e],i=Yn.P[Math.min(e+1,Yn.P.length-1)];this.put(n[0],n[1],Math.atan2(i[0]-n[0],-(i[1]-n[1]))),this.bay.in=!1,this.s=e/2,this.hill.max=-1e9}lines(){let t=!1,e=!1,n=!1,i=(r,a)=>Math.abs(r-hn)<3.4&&a<-2.4&&a>-8.25||r>Ai.x0-1.4&&r<Ai.gx+1.4&&a<=-5&&a>Ai.top-1.4;for(let[r,a]of this.wh){if(this.c.roads.curb(r,a)<.03&&(n=!0),i(r,a)){a<-ze+.1&&Vs(Vu,r,a)>-.1&&(e=!0);continue}let o=-Vs(Wi,r,a);for(let l of ps)o=Math.min(o,Vs(l.full,r,a));if(o<qn+.13)t=!0;else for(let l of Wu)if(G1(r,a,l)<.14){t=!0;break}}n&&!this.onHill()?this.once("curb",!0)&&this.fail("\uBC14\uD034\uAC00 \uC5F0\uC11D\uC5D0 \uB2FF\uC74C"):this.once("curb",!1),!this.over&&(this.once("lane",t)&&this.minus(15,"\uCC28\uB85C \uC774\uD0C8(\uC120 \uBC1F\uC74C)"),this.once("bayl",e)&&(this.kind==="park"?(this.hits++,this.k.toast("\uAC80\uC9C0\uC120\uC744 \uBC1F\uC558\uC5B4\uC694",!0),this.k.tone("bad")):this.minus(10,"\uC9C1\uAC01\uC8FC\uCC28 \uAC80\uC9C0\uC120 \uC811\uCD09")))}onHill(){return this.car.x>ne.x0&&this.car.x<ne.x1&&this.car.z>28}hillStep(t){if(this.k0!==0)return;let e=this.hill,n=this.bx,i=ne.x0+1,r=ne.crest-1;if(!(n<ne.x0-9)&&!(n>ne.x1+Xu)){if(this.title="\uACBD\uC0AC\uB85C \uCF54\uC2A4",this.once("hs",!0)&&this.say("\uACBD\uC0AC\uB85C \uAD6C\uAC04\uC785\uB2C8\uB2E4. \uC815\uC9C0 \uAD6C\uAC04\uC5D0 \uBA48\uCD94\uC138\uC694."),!e.ok){let a=n>i&&n<r;a&&this.v<.25?(e.t+=t,e.max=Math.max(e.max,n),this.guide=`\uBA48\uCD98 \uCC44\uB85C \uAE30\uB2E4\uB9AC\uC138\uC694  ${Math.max(1,Math.ceil(3-e.t))}`,e.t>=3&&(e.ok=!0,e.go=30,e.max=n,this.k.tone("ok"),this.say("\uCD9C\uBC1C\uD558\uC138\uC694."))):(this.guide=n<i?"\uC624\uB974\uB9C9 \uD770 \uC120 \uB450 \uC904 \uC0AC\uC774\uC5D0 \uBA48\uCD94\uC138\uC694":"\uC9C0\uAE08 \uBA48\uCD94\uC138\uC694",(!a||e.max<-1e8)&&(e.t=0)),n>r+.4&&(e.ok=!0,e.go=1e9,e.miss=!0,this.fail("\uACBD\uC0AC\uB85C\uC5D0\uC11C \uBA48\uCD94\uC9C0 \uC54A\uC74C"))}if(e.max>-1e8&&!e.miss){e.max=Math.max(e.max,n);let a=e.max-n;a>1&&!e.dq?(e.dq=!0,this.fail("\uACBD\uC0AC\uB85C\uC5D0\uC11C 1 m \uB118\uAC8C \uBC00\uB9BC")):a>.5&&!e.back&&(e.back=1,this.minus(10,"\uACBD\uC0AC\uB85C\uC5D0\uC11C 50 cm \uB118\uAC8C \uBC00\uB9BC"))}e.ok&&!e.miss&&n<ne.down&&(e.go-=t,this.guide=`\uB4A4\uB85C \uBC00\uB9AC\uC9C0 \uC54A\uAC8C \uCD9C\uBC1C\uD558\uC138\uC694  ${Math.max(0,Math.ceil(e.go))}`,e.go<0&&(e.go=1e9,this.fail("\uACBD\uC0AC\uB85C\uC5D0\uC11C 30\uCD08 \uC548\uC5D0 \uCD9C\uBC1C\uD558\uC9C0 \uBABB\uD568")))}}turns(){let t=this.s;for(let e in Fc){let n=k1[e]-(e==2?5:1);if(!(this.turned[e]||t<n-24)){if(t<n){if(e==3&&!this.bay.done&&this.bay.n<1||this.k0===0&&this.bx<ne.down)break;let i=Fc[e];this.title=e==2?"\uC2E0\uD638\uAD50\uCC28\uB85C":"\uCF54\uC2A4 \uC8FC\uD589",this.guide=`${i<0?"\u25C0 ":""}${H1[e]}${this.sign(i,1)?"":", \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uCF1C\uAE30"}${i>0?" \u25B6":""}`,this.arm["say"+e]||(this.arm["say"+e]=1,this.say(i<0?"\uC88C\uD68C\uC804\uD558\uC138\uC694.":"\uC6B0\uD68C\uC804\uD558\uC138\uC694."))}else this.turned[e]=1,this.sign(Fc[e],3)||this.minus(5,Fc[e]<0?"\uC88C\uD68C\uC804 \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C":"\uC6B0\uD68C\uC804 \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uC548 \uCF2C");break}}}signal(t){var n;let e=this.st.time;for(let[i,r,a,o]of[[0,1,Ti,-1],[1,5,-Ti,1]]){let l=(n=this.sig)[i]||(n[i]={t:0});if(l.done||this.k0!==r)continue;let c=(a-this.bz)*o,u=Ic(e,i);c>24||(this.title="\uC2E0\uD638\uAD50\uCC28\uB85C",c>-.05?(u!==2?(this.guide="\uC815\uC9C0\uC120 \uC55E\uC5D0\uC11C \uC2E0\uD638\uB97C \uAE30\uB2E4\uB9AC\uC138\uC694",this.v<.5&&c<10&&(this.overT+=t),l.t=0):(this.guide=i?"\uCD08\uB85D\uBD88\uC774\uC5D0\uC694. \uC9C1\uC9C4\uD558\uC138\uC694":"\uCD08\uB85D\uBD88\uC774\uC5D0\uC694. \uC88C\uD68C\uC804\uD558\uC138\uC694"+(this.sign(-1,1)?"":", \uBC29\uD5A5\uC9C0\uC2DC\uB4F1 \uCF1C\uAE30"),this.v<.5&&(l.t+=t,l.t>20&&(l.t=-1e9,this.minus(5,"\uC2E0\uD638\uAD50\uCC28\uB85C\uC5D0\uC11C 20\uCD08 \uB118\uAC8C \uC815\uCC28")))),l.c=u,l.y=u===1?(l.y||0)+t:0):(l.done=!0,(u===0||u===1&&l.y>1.2)&&this.fail("\uC2E0\uD638 \uC704\uBC18(\uC815\uC9C0\uC120 \uB118\uC74C)")))}}bayStep(t){let e=this.bay,{car:n}=this;if(!(this.kind!=="park"&&this.k0!==2&&!e.in))if(!e.in&&!e.done&&n.x<hn+26&&n.x>hn-4&&n.z>-5&&(this.title="\uC9C1\uAC01\uC8FC\uCC28 \uCF54\uC2A4",this.guide="\uC624\uB978\uCABD \uB178\uB780 \uC120 \uC548\uC73C\uB85C \uB4E4\uC5B4\uAC00\uC138\uC694",this.once("bs",!0)&&this.say("\uC9C1\uAC01\uC8FC\uCC28 \uAD6C\uAC04\uC785\uB2C8\uB2E4.")),!e.in&&!e.done&&!e.n&&n.z<-4.85&&Math.abs(n.x-hn)<4&&(e.in=!0,e.n=1,e.t=0,e.over=0),e.in){this.title="\uC9C1\uAC01\uC8FC\uCC28 \uCF54\uC2A4",e.t+=t;let i=this.rearZ>Ai.g0&&this.rearZ<Ai.g1&&Math.abs(Vp(n.th+Xi))<.5;if(!e.touch&&i&&this.rearX>Ai.line-.16&&(e.touch=!0,this.k.tone("ok"),this.say("\uD655\uC778\uB418\uC5C8\uC2B5\uB2C8\uB2E4.")),e.touch&&!e.hand&&this.handT>.4&&(e.hand=!0,this.k.tone("ok")),this.guide=(e.touch?e.hand?this.inp.hand?this.touch?"\uB3D9\uADF8\uB77C\uBBF8 P \uBAA8\uC591 \uC0AC\uC774\uB4DC \uBC84\uD2BC\uC744 \uB2E4\uC2DC \uB20C\uB7EC \uD478\uC138\uC694":`${this.n("hand")} \uD0A4\uB97C \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uCC28\uBE0C\uB808\uC774\uD06C\uB97C \uD478\uC138\uC694`:"\uC67C\uCABD\uC73C\uB85C \uB098\uAC00 \uB3C4\uB85C\uC5D0\uC11C \uC6B0\uD68C\uC804\uD558\uC138\uC694":this.touch?"\uBA48\uCD94\uACE0 \uB3D9\uADF8\uB77C\uBBF8 P \uBAA8\uC591 \uC0AC\uC774\uB4DC \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694":`\uBA48\uCD94\uACE0 ${this.n("hand")} \uD0A4\uB85C \uC8FC\uCC28\uBE0C\uB808\uC774\uD06C\uB97C \uAC70\uC138\uC694`:i||n.x>hn+1.2?"\uD770 \uD655\uC778\uC120\uC5D0 \uB4B7\uBC14\uD034\uAC00 \uB2FF\uC744 \uB54C\uAE4C\uC9C0 \uD6C4\uC9C4\uD558\uC138\uC694":n.z<-8.75?"\uD578\uB4E4\uC744 \uB3CC\uB824 \uC624\uB978\uCABD \uCC28\uACE0\uB85C \uD6C4\uC9C4\uD558\uC138\uC694":"\uCC28\uACE0\uB97C \uC9C0\uB098 \uC55E\uC73C\uB85C \uAC00\uC138\uC694")+`  ${Ws(e.t)}`,e.t>120+e.over&&(e.over+=120,this.kind==="park"?this.k.toast("\uC2DC\uD5D8\uC774\uB77C\uBA74 \uC2DC\uAC04 \uCD08\uACFC -10\uC810",!0):this.minus(10,"\uC9C1\uAC01\uC8FC\uCC28 120\uCD08 \uCD08\uACFC")),n.z>-ze&&(e.in=!1,e.done=!0,e.touch?e.hand||(this.kind==="park"?this.hits++:this.minus(10,"\uC8FC\uCC28\uBE0C\uB808\uC774\uD06C \uC548 \uAC78\uC74C")):this.fail("\uD655\uC778\uC120\uC5D0 \uB2FF\uC9C0 \uC54A\uACE0 \uB098\uC634"),!this.over&&this.kind!=="park")){this.k.toast(`\uC9C1\uAC01\uC8FC\uCC28 ${Ws(e.t)}`);let r=0;Yn.P.forEach((a,o)=>{a[2]===2&&Math.abs(a[0]-n.x)<.3&&(r=o)}),r&&(this.s=r/2)}}else!e.done&&this.kind!=="park"&&n.x<hn-8&&(e.done=!0,this.fail("\uC9C1\uAC01\uC8FC\uCC28\uB97C \uD558\uC9C0 \uC54A\uC74C"))}accel(){let t=this.bx;if(this.inAcc=this.k0===4&&t>ui[0]&&this.car.x<ui[1]+6,!(this.k0!==4||t>ui[1]+4)){if(t<ui[0]){this.title="\uAC00\uC18D \uCF54\uC2A4",this.guide="\uB178\uB780 \uC120\uBD80\uD130 \uC2DC\uC18D 20 km\uB97C \uB118\uAE30\uC138\uC694",this.once("as",!0)&&this.say("\uAC00\uC18D \uAD6C\uAC04\uC785\uB2C8\uB2E4. \uC18D\uB3C4\uB97C \uB192\uC774\uC138\uC694.");return}this.title="\uAC00\uC18D \uCF54\uC2A4",this.acc=Math.max(this.acc,this.v),t<ui[1]?this.guide=this.acc>20?"\uC88B\uC544\uC694. \uAD6C\uAC04 \uB05D\uC5D0\uC11C \uB2E4\uC2DC 20 km \uC544\uB798\uB85C \uC904\uC774\uC138\uC694":`\uB354 \uBC1F\uC73C\uC138\uC694  ${Math.round(this.v)} km/h`:this.arm.accd||(this.arm.accd=1,this.acc<=20&&this.minus(10,"\uAC00\uC18D \uAD6C\uAC04\uC5D0\uC11C \uC2DC\uC18D 20 km\uB97C \uB118\uC9C0 \uBABB\uD568"))}}sudden(t){let e=this.sd,{st:n,car:i}=this;if(e.done)return;if(!e.on){if(this.s>=this.sdAt&&this.s<this.sdAt+8&&this.v>5&&!this.bay.in)Object.assign(e,{on:!0,t:0,st:0,step:0});else return;this.k.tone("siren")}e.t+=t,this.lampOn=e.step<2,this.title="\uB3CC\uBC1C";let r=a=>{e.failed||(e.failed=!0,this.minus(10,a))};e.step===0?(this.guide="\uB3CC\uBC1C! \uBC14\uB85C \uBA48\uCD94\uC138\uC694",(e.b=(e.b||0)-t)<0&&(e.b=.5,this.k.tone("siren")),this.v<.4?e.step=1:e.t>2&&r("\uB3CC\uBC1C\uC0C1\uD669\uC5D0 2\uCD08 \uC548\uC5D0 \uBA48\uCD94\uC9C0 \uBABB\uD568"),e.t>8&&(e.done=!(this.lampOn=!1))):e.step===1?(e.st+=t,this.guide=`${this.key("haz","\uBE44\uC0C1\uB4F1")} \uBE44\uC0C1\uB4F1\uC744 \uCF1C\uC138\uC694`,n.haz?(e.step=2,e.st=0,e.odo=i.odo,this.k.tone("ok")):e.st>3&&(r("3\uCD08 \uC548\uC5D0 \uBE44\uC0C1\uB4F1\uC744 \uCF1C\uC9C0 \uC54A\uC74C"),(e.st>8||this.v>3)&&(e.done=!(this.lampOn=!1)))):(this.guide=n.haz?"\uBE44\uC0C1\uB4F1\uC744 \uB044\uACE0 \uCD9C\uBC1C\uD558\uC138\uC694":"\uCD9C\uBC1C\uD558\uC138\uC694",n.haz&&i.odo-e.odo>1&&r("\uBE44\uC0C1\uB4F1\uC744 \uB044\uC9C0 \uC54A\uACE0 \uCD9C\uBC1C"),i.odo-e.odo>1.5&&(e.done=!0))}runPark(t){let{car:e,st:n}=this,i=this.type;if(this.ph==="ready"){if(this.guide=e.engine?"":`${this.key("engine","\uC2DC\uB3D9")} \uC2DC\uB3D9\uC744 \uAC70\uC138\uC694`,this.t=0,this.guide)return;this.ph="run"}let r=e.v>.15?1:e.v<-.15?-1:0;if(r&&r!==this.lastG&&(this.lastG&&this.moves++,this.lastG=r),i===0){this.lines(),this.k0=2,this.guide="",this.bayStep(t),this.bay.done&&this.parkEnd();return}let{x0:a,z0:o,x1:l,z1:c}={x0:this.goal[0],z0:this.goal[1],x1:this.goal[2],z1:this.goal[3]},u=(a+l)/2,h=Math.sin(e.th),d=Math.cos(e.th),f=[[2.29,-.9],[2.29,.9],[-2.29,-.9],[-2.29,.9]].map(([S,E])=>[e.x+h*S+d*E,e.z-d*S+h*E]),p=0;for(let[S,E]of f)p=Math.max(p,a-S,S-l,o-E,i===3?0:E-c);let x=i===1?0:i===2?Math.PI:Xi,m=Vp(e.th-x),g=i===3?c-Math.max(...f.map(S=>S[1])):e.x-u;this.m={out:p,da:m,lat:g},i===3&&this.once("cb",this.wh.some(([S,E])=>this.c.roads.curb(S,E)<.02))&&this.hit(1);let y=Math.abs(m)*180/Math.PI,w=e.x-u;this.guide=p<.04&&y<12?this.v<.3?this.touch?"P\uB97C \uB20C\uB7EC \uC8FC\uCC28\uB97C \uB05D\uB0B4\uC138\uC694":`${this.n("gP")} \uD0A4\uB97C \uB20C\uB7EC \uAE30\uC5B4\uB97C P\uB85C \uBC14\uAFB8\uC138\uC694`:"\uC88B\uC544\uC694. \uCC9C\uCC9C\uD788 \uBA48\uCD94\uC138\uC694":i===1?y>50?w<3.2&&e.v>=0&&e.gear!=="R"?"\uC8FC\uD669 \uCE78\uC744 \uC9C0\uB098 \uC55E\uC73C\uB85C \uAC00\uC138\uC694":"R\uB85C \uBC14\uAFB8\uACE0 \uD578\uB4E4\uC744 \uC624\uB978\uCABD\uC73C\uB85C \uB3CC\uB824 \uD6C4\uC9C4\uD558\uC138\uC694":"\uAC70\uC6B8\uB85C \uC606 \uCC28 \uAC04\uACA9\uC744 \uBCF4\uBA70 \uB611\uBC14\uB85C \uD6C4\uC9C4\uD558\uC138\uC694":i===2?y>50?"\uBA40\uB9AC \uBD99\uC5B4\uC11C \uC624\uB978\uCABD\uC73C\uB85C \uD06C\uAC8C \uB3C4\uC138\uC694":"\uCC28\uB97C \uB611\uBC14\uB85C \uC138\uC6B0\uACE0 \uB4E4\uC5B4\uAC00\uC138\uC694":e.gear!=="R"&&y<8&&w<this.goal[2]-u+1.6?"\uC55E\uCC28 \uC606\uAE4C\uC9C0 \uB098\uB780\uD788 \uAC00\uC138\uC694":y<12&&g>1.2?"\uC624\uB978\uCABD\uC73C\uB85C \uB3CC\uB9AC\uBA70 \uD6C4\uC9C4\uD558\uC138\uC694":"\uB4A4\uAC00 \uB4E4\uC5B4\uAC00\uBA74 \uD578\uB4E4\uC744 \uC67C\uCABD\uC73C\uB85C \uB3CC\uB9AC\uC138\uC694",e.gear==="P"&&this.v<.2&&e.odo>3?(this.parkT+=t,this.parkT>.6&&(p<.04&&y<12?this.parkEnd():this.arm.po||(this.arm.po=1,this.k.toast(y>=12&&y<90&&p<.3?`\uCC28\uAC00 ${Math.round(y)}\xB0 \uAE30\uC6B8\uC5C8\uC5B4\uC694`:y>=90&&p<.04?i===1?"\uD6C4\uBA74\uC8FC\uCC28\uB294 \uB4A4\uB85C \uB123\uC5B4\uC57C \uD574\uC694":"\uC804\uBA74\uC8FC\uCC28\uB294 \uC55E\uC73C\uB85C \uB123\uC5B4\uC57C \uD574\uC694":p>2?"\uC8FC\uD669 \uCE78 \uC548\uC5D0 \uC138\uC6B0\uC138\uC694":`\uCE78 \uBC16\uC73C\uB85C ${Math.max(1,Math.round(p*100))} cm \uB098\uAC14\uC5B4\uC694`,!0)))):(this.parkT=0,this.arm.po=0)}parkEnd(){let t=this.type,e={kind:"park",type:t,level:this.level,hits:this.hits,moves:this.moves,t:this.t};t?(e.ang=Math.abs(this.m.da)*180/Math.PI,e.lat=t===3?Math.max(0,this.m.lat):Math.abs(this.m.lat)):(e.ok=!!this.bay.touch,e.bt=this.bay.t),e.stars=t?this.hits===0&&e.ang<3&&e.lat<(t===3?.35:.2)?3:this.hits<=1&&e.ang<7?2:1:e.ok?this.hits===0&&e.bt<=120?3:this.hits<=1?2:1:0,this.over="done",this.k.tone(e.stars?"pass":"fail"),this.say(e.stars?"\uC8FC\uCC28\uB97C \uB9C8\uCCE4\uC2B5\uB2C8\uB2E4.":"\uD655\uC778\uC120\uC5D0 \uB2FF\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4."),this.k.done(e)}};var ke=s=>document.querySelector(s),Wp=s=>[...document.querySelectorAll(s)],V1=[{n:"\uAE30\uB2A5\uC2DC\uD5D8 \uBCF4\uAE30",d:"2\uC885 \uBCF4\uD1B5 \uC790\uB3D9, 80\uC810 \uC774\uC0C1\uC774\uBA74 \uD569\uACA9"},{n:"\uCF54\uC2A4 \uC5F0\uC2B5",d:"\uC2E4\uACA9 \uC5C6\uC774 \uAC10\uC810 \uC774\uC720\uB97C \uBCF4\uBA70 \uB3CC\uAE30"}],Bc=class{constructor(t){this.g=t,this.on=!1,this.top=!0;try{this.rec=JSON.parse(localStorage.getItem("busan-drive-exam")||"{}")}catch{this.rec={}}let{S:e}=t;this.buildDash();for(let n of Wp("#tabs button"))n.onclick=()=>{e.tab=n.dataset.t,t.save(),t.syncMenu()}}sync(){ke("#result").hidden=!0;let{S:t,save:e,syncMenu:n}=this.g,i=t.tab,r=ke("#spots2");if(Wp("#tabs button").forEach(l=>l.setAttribute("aria-pressed",l.dataset.t===i)),ke("#spots").hidden=ke("#pickmap").hidden=i!=="free",r.hidden=i==="free",ke("#startt").textContent=i==="free"?ke("#resume").hidden?"\uCD9C\uBC1C\uD558\uAE30":"\uC0C8\uB85C \uCD9C\uBC1C":i==="exam"&&!t.exam?"\uC2DC\uD5D8 \uC2DC\uC791":"\uC5F0\uC2B5 \uC2DC\uC791",i==="free")return;let a=i==="exam"?V1:Wa,o=i==="exam"?"exam":"park";if(r.replaceChildren(),a.forEach((l,c)=>{let u=document.createElement("li"),h=document.createElement("button"),d=document.createElement("small"),f=l.d;if(i==="exam"&&!c&&this.rec.best!==void 0&&(f+=` \xB7 \uCD5C\uACE0 ${this.rec.best}\uC810${this.rec.pass?" \uD569\uACA9":""}`),i==="park"){let p=this.rec["p"+c+(c?"-"+t.plevel:"")];p&&(f+=" \xB7 "+"\u2605".repeat(p))}h.textContent=l.n,d.textContent=f,h.append(d),h.setAttribute("aria-pressed",t[o]===c),h.onclick=()=>{t[o]=c,e(),n()},u.append(h),r.append(u)}),i==="park"&&t.park){let l=document.createElement("li");l.className="lvl",qu.forEach((c,u)=>{let h=document.createElement("button");h.textContent=c,h.setAttribute("aria-pressed",t.plevel===u),h.onclick=()=>{t.plevel=u,e(),n()},l.append(h)}),r.append(l)}}buildDash(){let{cock:t}=this.g,e=In({side:xe}),n=this.dash=new tn;this.arms=[[-.58,.6],[.12,.56]].map(([a,o])=>{let l=new tn,c=new tn;return l.position.set(a,.93,-1.19),l.rotation.x=.98,c.add(new ee(new ce().box(0,o/2,0,.012,o,.012,"#0b0d12").box(0,o*.62,-.006,.02,o*.72,.01,"#14171d").geo(),e)),l.add(c),n.add(l),c}),this.lampM=new ee(new ce().box(0,.975,-.8,.16,.07,.06,"#ff2a1c").geo(),yn()),n.add(this.lampM,new ee(new ce().box(0,.935,-.8,.19,.02,.08,"#14171d").geo(),e)),this.rrt=new on(320,176,{depthBuffer:!0,stencilBuffer:!0});let i=this.rearQ=new ee(new Ze(.305,.168),new An({map:this.rrt.texture}));i.position.set(.12,.9,-.7065);let r=i.geometry.attributes.uv;for(let a=0;a<4;a++)r.setX(a,1-r.getX(a));n.add(i),this.rcam=new qe(82,320/176,.1,200),this.rcam.rotation.order="YXZ",this.rcam.layers.enable(1),t.g.add(n),this.lampM.visible=this.rearQ.visible=!1,this.wt=0}wipe(t){let e=this.wt%1;this.wt=this.g.st.wip||e>.02&&e+t*.85<1?e+t*.85:0;let n=(1-Math.cos(this.wt%1*Math.PI*2))/2;for(let i of this.arms)i.rotation.z=-1.5+n*1.75}build(){let{scene:t}=this.g;this.course=new Nc(t),this.map=new Lc(ke("#map")),this.x=new Oc(this.course,{toast:this.g.toast,say:a=>this.say(a),key:this.g.key,tone:a=>this.tone(a),done:a=>{clearTimeout(this.rt),this.rt=setTimeout(()=>this.on&&this.result(a),a.kind==="park"?900:1800)}});let e=14,n=e*2+3,i=this.guideL=new ee(new he,new An({vertexColors:!0,depthTest:!1,side:xe})),r=[];for(let a=0;a<n;a++)r.push(a*4,a*4+1,a*4+2,a*4,a*4+2,a*4+3);for(let a of["position","color"])i.geometry.setAttribute(a,new Ce(new Float32Array(n*12),3));i.geometry.setIndex(r),i.frustumCulled=!1,i.renderOrder=20,i.visible=!1,this.course.scene.add(i),this.gn=e,this.ocam=new yr(-9,9,9,-9,1,60),this.ocam.layers.enable(1)}enter(){let{S:t,st:e,car:n,cock:i,model:r}=this.g;this.course||this.build(),this.on=!0,this.g.clear(),this.hist=[],n.roads=this.course.roads,this.home||(this.home=r.group.parent),this.course.scene.add(r.group),document.body.classList.add("examing"),ke("#result").hidden=!0,this.top=t.tab==="park",e.time=this.g.time(),this.x.begin(t.tab==="park"?"park":t.exam?"course":"exam",n,e,{type:t.park,level:t.park?t.plevel:1,dark:t.time!=="day"}),this.course.update(0,e.time,null),ke("#guide").textContent=""}leave(){if(clearTimeout(this.rt),ke("#result").hidden=!0,!this.on)return;let{car:t,model:e,roads:n,st:i}=this.g;this.on=!1,ke("#limit").style.display="",i.haz=i.high=!1,i.sig=0,t.roads=n,t.pf=null,t.surf=null,this.home.add(e.group),document.body.classList.remove("examing"),this.lampM.visible=this.rearQ.visible=!1,ke("#topv").style.display="none",ke("#guide").textContent="";try{speechSynthesis.cancel()}catch{}}get frozen(){return this.on&&!!this.x.over}back(){this.x.back(),this.g.clear()}say(t){let{S:e}=this.g;if(!(!e.sound||!e.voice||!window.speechSynthesis))try{let n=new SpeechSynthesisUtterance(t);n.lang="ko-KR",n.rate=1.05;let i=speechSynthesis.getVoices().find(r=>r.lang.replace("_","-").startsWith("ko"));i&&(n.voice=i),speechSynthesis.pending&&speechSynthesis.cancel(),speechSynthesis.speak(n)}catch{}}tone(t){if(!this.g.S.sound)return;let e={ok:[[880,.12,.12],[1320,.12,.18,120]],bad:[[330,.2,.16],[247,.2,.3,150]],siren:[[960,.2,.22],[720,.2,.24,230]],pass:[[660,.16,.15],[880,.16,.15,150],[1320,.16,.4,300]],fail:[[392,.2,.25],[262,.2,.5,240]]}[t]||[];for(let[n,i,r,a]of e)a?setTimeout(()=>this.g.snd.tick(n,i,r),a):this.g.snd.tick(n,i,r)}update(t){let{car:e,st:n,inp:i}=this.g;n.time=this.g.time(),this.x.update(t,i,!ke("#touch").hidden),this.course.update(t,n.time,e),this.lampM.visible=this.x.lampOn&&n.time*4%1<.6}ui(){let{x:t}=this,{car:e,S:n}=this.g;this.map.draw(e.x,e.z,e.th),ke("#rname").textContent=t.title;let i=ke("#limit");i.textContent=20,i.style.display=t.kind==="park"?"none":"",i.classList.toggle("over",Math.abs(e.v)*3.6>20.6&&!t.inAcc),ke("#score").textContent=t.kind==="park"?`${Ws(t.t)} \xB7 ${t.type?"\uBD80\uB52A\uD798":"\uC2E4\uC218"} ${t.hits}`:t.ph==="ready"?"100\uC810\uC5D0\uC11C \uC2DC\uC791\uD574\uC694":`${t.score}\uC810 \xB7 \uB0A8\uC740 \uC2DC\uAC04 ${Ws(Yu+t.overT-t.t)}`;let r=ke("#guide");r.textContent!==t.guide&&(r.textContent=t.guide)}render(){let{r:t,cam:e,cock:n,car:i,st:r,S:a,model:o,inp:l}=this.g,c=this.course.scene,u=a.view==="cockpit",h=t.getContext();if(this.f=(this.f||0)+1,o.update(i,r),o.group.visible=!0,u){n.renderMirrors(t,c,i,a.quality==="low"?this.f&1:a.quality==="high"?2:1,o);let p=i.gear==="R";this.rearQ.visible=p,p&&(a.quality==="high"||this.f&1)&&this.rear(t,c,i,l,o)}o.group.visible=a.view==="chase",t.clear(),u&&(h.depthRange(0,.02),t.render(n.scene,n.cam),h.depthRange(.02,1)),t.render(c,e),u&&h.depthRange(0,1);let d=ke("#topv"),f=this.top&&!this.x.over;if(d.style.display=f?"block":"none",f){let p=innerWidth,x=innerHeight,m=Math.round(Math.min(236,p*.27,x*.36)),g=p-16-m,y;this.tz!==m&&(this.tz=m,d.style.width=d.style.height=m+"px");let w=u&&x>520,S=w?ke("#touch").hidden?14:122:66,E=w?16:g;d.style.left=E+"px",d.style.top=S+"px",y=x-S-m;let b=this.ocam,v=Math.sin(i.th),M=-Math.cos(i.th);b.position.set(i.x,40,i.z),b.up.set(v,0,M),b.lookAt(i.x,0,i.z),b.updateMatrixWorld(),o.group.visible=!0;let I=this.course.sky;I&&(I.visible=!1);let _=ue.uFogD.value;ue.uFogD.value=1e6,t.setViewport(E,y,m,m),t.setScissor(E,y,m,m),t.setScissorTest(!0),t.clear(!0,!0,!0),t.render(c,b),t.setScissorTest(!1),t.setViewport(0,0,p,x),I&&(I.visible=!0),ue.uFogD.value=_,o.group.visible=a.view==="chase"}}rear(t,e,n,i,r){let a=this.rcam,o=Math.sin(n.th),l=Math.cos(n.th),c=(b,v)=>[n.x+o*v+l*b,n.z-l*v+o*b],[u,h]=c(0,-2.34);a.position.set(u,n.y+.98,h),a.rotation.set(-.62,-n.th+Math.PI,0),a.updateMatrixWorld();let d=this.guideL.geometry.attributes.position,f=this.guideL.geometry.attributes.color,p=i.steer*.6,x=Math.tan(p)/2.7,m=0,g=(b,v,M,I)=>{let _=Math.hypot(v[0]-b[0],v[1]-b[1])||1,R=-(v[1]-b[1])/_*I,L=(v[0]-b[0])/_*I;for(let[C,N]of[[b,1],[b,-1],[v,-1],[v,1]])d.setXYZ(m,C[0]+R*N,n.y+.03,C[1]+L*N),f.setXYZ(m++,...M)},y=(b,v)=>{let M=-x*v,I=Math.abs(x)<.001?[0,-v]:[(1-Math.cos(M))/x,Math.sin(M)/x];return c(I[0]+b*Math.cos(M)-1.02*Math.sin(M),-1.32+I[1]-b*Math.sin(M)-1.02*Math.cos(M))},w=[1,.2,.15],S=[1,.8,.2],E=[.3,1,.5];for(let b of[-.95,.95])for(let v=0;v<this.gn;v++){let M=.1+v*.28,I=M+.28;g(y(b,M),y(b,I),M<.6?w:M<1.7?S:E,.035)}for(let[b,v]of[[.5,w],[1.5,S],[3,E]])g(y(-.95,b),y(.95,b),v,.03);d.needsUpdate=f.needsUpdate=!0,r.group.visible=!1,this.guideL.visible=!0,t.setRenderTarget(this.rrt),t.clear(),t.render(e,a),t.setRenderTarget(null),this.guideL.visible=!1}result(t){let{S:e,start:n,menu:i}=this.g,r=ke("#result .sheet"),a=(h,d,f)=>{let p=document.createElement(h);return d&&(p.className=d),f!==void 0&&(p.textContent=f),p};r.replaceChildren();let o=a("div","top"),l=a("div"),c=a("div","bt"),u=(h,d)=>{let f=a("button","",h);return f.onclick=d,c.append(f),f};if(t.kind==="park"){let h="p"+t.type+(t.type?"-"+t.level:""),d=t.type<3?t.type+1:0;this.rec[h]=Math.max(this.rec[h]||0,t.stars),r.className="sheet"+(t.stars?"":" bad"),l.append(a("h3","",t.stars===3?"\uC644\uBCBD\uD574\uC694":t.stars===2?"\uC798\uD588\uC5B4\uC694":t.stars?"\uC8FC\uCC28 \uC644\uB8CC":"\uB2E4\uC2DC \uD574 \uBD10\uC694"),a("p","",Wa[t.type].n+(t.type?" \xB7 "+qu[t.level]:"")));let f=a("div","stars","\u2605".repeat(t.stars));f.append(a("i","","\u2605".repeat(3-t.stars))),f.setAttribute("aria-label",`\uBCC4 ${t.stars}\uAC1C`),o.append(l,f);let p=a("ol"),x=(m,g)=>{let y=a("li");y.style.gridTemplateColumns="1fr auto",y.append(a("span","",m),a("span","",g)),p.append(y)};x("\uAC78\uB9B0 \uC2DC\uAC04",Ws(t.t)),t.type?(x("\uAE30\uC6B8\uAE30",t.ang.toFixed(1)+"\xB0"),x(t.type===3?"\uC5F0\uC11D\uACFC \uAC70\uB9AC":"\uAC00\uC6B4\uB370\uC5D0\uC11C \uBC97\uC5B4\uB0A8",Math.round(t.lat*100)+" cm"),x("\uBD80\uB52A\uD798",t.hits+"\uBC88")):(x("\uD655\uC778\uC120",t.ok?"\uB2FF\uC74C":"\uC548 \uB2FF\uC74C"),x("\uAC80\uC9C0\uC120 \uC811\uCD09 \uB4F1 \uC2E4\uC218",t.hits+"\uBC88")),x("\uC55E\uB4A4\uB85C \uBC14\uAFBC \uD69F\uC218",t.moves+"\uBC88"),r.append(o,p,c),u("\uB2E4\uC2DC \uD558\uAE30",()=>n(!0)),u("\uB2E4\uC74C: "+Wa[d].n,()=>{e.park=d,this.g.save(),this.g.syncMenu(),n(!0)})}else{let h=t.kind==="exam";h&&(t.why||(this.rec.best=Math.max(this.rec.best||0,t.score)),t.ok&&(this.rec.pass=1)),r.className="sheet"+(t.ok?"":" bad"),l.append(a("h3","",h?t.ok?"\uD569\uACA9":t.why?"\uC2E4\uACA9":"\uBD88\uD569\uACA9":"\uC5F0\uC2B5 \uB05D"),a("p","",t.why||(h?"2\uC885 \uBCF4\uD1B5 \uC7A5\uB0B4 \uAE30\uB2A5\uC2DC\uD5D8":t.log.some(p=>p.dq)?"\uC2DC\uD5D8\uC774\uB77C\uBA74 \uC2E4\uACA9\uC774\uC5D0\uC694":t.ok?"\uC2DC\uD5D8\uC774\uB77C\uBA74 \uD569\uACA9\uC774\uC5D0\uC694":"\uC2DC\uD5D8\uC774\uB77C\uBA74 \uBD88\uD569\uACA9\uC774\uC5D0\uC694")));let d=a("div","big",String(t.score));d.append(a("small","","\uC810")),o.append(l,d);let f=a("ol");for(let p of t.log){let x=a("li");x.append(a("time","",Ws(p.t)),a("span","",p.m),a("b","",p.dq?"\uC2E4\uACA9":`-${p.n}`)),f.append(x)}r.append(o),t.log.length?r.append(f):r.append(a("p","","\uAC10\uC810\uC774 \uD558\uB098\uB3C4 \uC5C6\uC5B4\uC694.")),r.append(c),u(h?"\uB2E4\uC2DC \uC2DC\uD5D8 \uBCF4\uAE30":"\uB2E4\uC2DC \uC5F0\uC2B5\uD558\uAE30",()=>n(!0)),h&&u(t.ok?"\uC8FC\uCC28 \uC5F0\uC2B5 \uD558\uAE30":"\uCF54\uC2A4 \uC5F0\uC2B5 \uD558\uAE30",()=>{t.ok?e.tab="park":e.exam=1,this.g.save(),this.g.syncMenu(),n(!0)})}u("\uBA54\uB274",()=>{ke("#result").hidden=!0,i()});try{localStorage.setItem("busan-drive-exam",JSON.stringify(this.rec))}catch{}ke("#result").hidden=!1,ke("#guide").textContent="",c.firstChild.focus()}};var Xp=[["\uC6B4\uC804",[["up","\uAC00\uC18D","ArrowUp","KeyW"],["dn","\uBE0C\uB808\uC774\uD06C","ArrowDown","KeyS"],["lt","\uD578\uB4E4 \uC67C\uCABD","ArrowLeft","KeyA"],["rt","\uD578\uB4E4 \uC624\uB978\uCABD","ArrowRight","KeyD"],["engine","\uC2DC\uB3D9","KeyE"],["gup","\uAE30\uC5B4 \uC5C5","ShiftLeft","ShiftRight"],["gdn","\uAE30\uC5B4 \uB2E4\uC6B4","KeyQ"],["gP","\uAE30\uC5B4 P","Digit1"],["gR","\uAE30\uC5B4 R","Digit2"],["gN","\uAE30\uC5B4 N","Digit3"],["gD","\uAE30\uC5B4 D","Digit4"],["hand","\uC8FC\uCC28 \uBE0C\uB808\uC774\uD06C","Space"],["eb","\uC5D4\uC9C4 \uBE0C\uB808\uC774\uD06C","KeyB"],["cruise","\uD06C\uB8E8\uC988 \uCEE8\uD2B8\uB864","KeyT"],["belt","\uC548\uC804\uB760 (\uC2DC\uD5D8)","KeyV"]]],["\uB4F1\uD654\uC640 \uC18C\uB9AC",[["left","\uC67C\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1","BracketLeft"],["right","\uC624\uB978\uCABD \uBC29\uD5A5\uC9C0\uC2DC\uB4F1","BracketRight"],["haz","\uBE44\uC0C1\uB4F1","KeyF"],["light","\uC804\uC870\uB4F1","KeyL"],["high","\uC0C1\uD5A5\uB4F1","KeyK"],["flash","\uD558\uC774\uBE54 (\uB204\uB974\uB294 \uB3D9\uC548)","KeyJ"],["horn","\uACBD\uC801","KeyH"],["wiper","\uC640\uC774\uD37C","KeyP"]]],["\uD654\uBA74",[["cam","\uC2DC\uC810 \uBC14\uAFB8\uAE30","KeyC"],["ll","\uC67C\uCABD \uBCF4\uAE30","KeyZ"],["lr","\uC624\uB978\uCABD \uBCF4\uAE30","KeyX"],["disp","\uACC4\uAE30\uD310 \uC815\uBCF4","KeyI"],["topv","\uC704\uC5D0\uC11C \uBCF4\uAE30 (\uC2DC\uD5D8\xB7\uC8FC\uCC28)","KeyY"],["road","\uB3C4\uB85C\uB85C \uB3CC\uC544\uAC00\uAE30","KeyR"],["mirror","\uAC70\uC6B8 \uACE0\uB974\uAE30","KeyG"],["atlas","\uC804\uCCB4 \uC9C0\uB3C4","KeyM"]]],["\uAC70\uC6B8\uC744 \uACE0\uB978 \uB3D9\uC548",[["mi","\uAC70\uC6B8 \uC704\uB85C","KeyI"],["mk","\uAC70\uC6B8 \uC544\uB798\uB85C","KeyK"],["mj","\uAC70\uC6B8 \uC67C\uCABD","KeyJ"],["ml","\uAC70\uC6B8 \uC624\uB978\uCABD","KeyL"]]]],Zu=Xp.flatMap(([,s])=>s),$u=new Set(["mi","mk","mj","ml"]),W1={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Space:"Space",ShiftLeft:"Shift",ShiftRight:"\uC624\uB978\uCABD Shift",ControlLeft:"Ctrl",ControlRight:"\uC624\uB978\uCABD Ctrl",BracketLeft:"[",BracketRight:"]",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backslash:"\\",Minus:"-",Equal:"=",Backquote:"`",Enter:"Enter",Tab:"Tab",CapsLock:"Caps",Backspace:"Backspace"},zc=s=>s?W1[s]||s.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"\uC22B\uC790\uD310 "):"\uC5C6\uC74C",X1=new Set(["Escape","MetaLeft","MetaRight","OSLeft","OSRight","AltLeft","AltRight","ContextMenu","F5","F11","F12"]),kc=class{constructor(t,e,n){this.S=t,this.save=e,this.box=n,this.down=new Set,this.wait=null,this.bad="",(!t.keys||typeof t.keys!="object")&&(t.keys={}),this.index(),this.draw()}of(t){let e=Zu.find(n=>n[0]===t);return this.S.keys[t]||[e[2]||null,e[3]||null]}index(){this.map=new Map,this.mmap=new Map;for(let[t]of Zu)for(let e of this.of(t))e&&($u.has(t)?this.mmap:this.map).set(e,t);this.ctrl=[...this.map.keys()].some(t=>t.startsWith("Control"))}act(t,e){return e&&this.mmap.get(t)||this.map.get(t)}has(t,e){for(let n of this.down)if(this.act(n,e)===t)return!0;return!1}name(t){let[e,n]=this.of(t);return zc(e||n)}set(t,e,n){if(this.bad="",X1.has(n)){this.bad="\uC774 \uD0A4\uB294 \uBE0C\uB77C\uC6B0\uC800\uB098 \uBA54\uB274\uAC00 \uC4F0\uACE0 \uC788\uC5B4\uC11C \uACE0\uB97C \uC218 \uC5C6\uC5B4\uC694.";return}if(n)for(let[r,a]of Zu){if($u.has(r)!==$u.has(t))continue;let o=[...this.of(r)],l=!1;o.forEach((c,u)=>{c===n&&!(r===t&&u===e)&&(o[u]=null,l=!0,r!==t&&(this.bad=`\u2018${a}\u2019\uC5D0 \uC788\uB358 ${zc(n)} \uD0A4\uB97C \uC62E\uACBC\uC5B4\uC694.`))}),l&&(this.S.keys[r]=o)}let i=[...this.of(t)];i[e]=n,this.S.keys[t]=i,n?.startsWith("Control")&&(this.bad+=" Ctrl\uC744 \uB204\uB978 \uCC44 W\uB97C \uB204\uB974\uBA74 \uBE0C\uB77C\uC6B0\uC800\uAC00 \uD0ED\uC744 \uB2EB\uC73C\uB824\uACE0 \uD574\uC694. \uAC00\uC18D\uC740 \u2191 \uD0A4\uB85C \uD558\uB294 \uAC8C \uC548\uC804\uD574\uC694."),this.index(),this.save()}listen(t){if(!this.wait)return!1;if(t.preventDefault(),t.repeat)return!0;let[e,n]=this.wait;return this.wait=null,t.code!=="Escape"&&this.set(e,n,t.code==="Backspace"||t.code==="Delete"?null:t.code),this.draw([e,n]),!0}stop(){this.wait&&(this.wait=null,this.draw())}draw(t){let e=this.box,n=(a,o,l)=>{let c=document.createElement(a);return o&&(c.className=o),l!==void 0&&(c.textContent=l),c};e.replaceChildren(),e.append(n("p","kh","\uCE78\uC744 \uB204\uB974\uACE0 \uC4F0\uACE0 \uC2F6\uC740 \uD0A4\uB97C \uB204\uB974\uC138\uC694. Backspace\uB294 \uBE44\uC6B0\uAE30, Esc\uB294 \uCDE8\uC18C\uC608\uC694."));let i=n("p","km",this.bad);i.setAttribute("role","status"),i.hidden=!this.bad;for(let[a,o]of Xp){let l=n("div","kt");l.append(n("b","",a),n("i","","\uAE30\uBCF8"),n("i","","\uBCF4\uC870"));for(let[c,u]of o)l.append(n("span","",u)),this.of(c).slice(0,2).forEach((h,d)=>{let f=this.wait&&this.wait[0]===c&&this.wait[1]===d,p=n("button",f?"w":h?"":"no",f?"\uD0A4 \uB204\uB974\uAE30":h?zc(h):"\uC5C6\uC74C");p.setAttribute("aria-label",`${u} ${d?"\uBCF4\uC870":"\uAE30\uBCF8"} \uD0A4: ${zc(h)}`),p.onclick=()=>{this.bad="",this.wait=[c,d],this.draw([c,d])},t&&t[0]===c&&t[1]===d&&(this.fb=p),l.append(p)});e.append(l)}let r=n("button","kr","\uCC98\uC74C \uD0A4 \uBC30\uCE58\uB85C \uB418\uB3CC\uB9AC\uAE30");if(r.onclick=()=>{this.S.keys={},this.wait=null,this.bad="\uCC98\uC74C \uD0A4 \uBC30\uCE58\uB85C \uB418\uB3CC\uB838\uC5B4\uC694.",this.index(),this.save(),this.draw()},e.append(r),this.fb){this.fb.focus({preventScroll:!0});let a=this.fb;if(this.fb=null,this.bad){i.style.gridColumn="1/-1";let o=a;for(;o.previousElementSibling&&o.tagName!=="SPAN";)o=o.previousElementSibling;o.before(i)}}else e.children[0].after(i)}};var Ku=[129.1415,35.1535],q1=111320*Math.cos(Ku[1]*Math.PI/180)*1.0012,Y1=110950,Ju=(s,t)=>[(s-Ku[0])*q1,-(t-Ku[1])*Y1],Z1=[["\uD574\uC6B4\uB300",129.16,35.163,1],["\uAD11\uC548\uB9AC",129.118,35.153,1],["\uC13C\uD140\uC2DC\uD2F0",129.131,35.169,1],["\uB9C8\uB9B0\uC2DC\uD2F0",129.1435,35.157],["\uC218\uC601",129.1145,35.1665],["\uAD11\uC548\uB300\uAD50",129.1275,35.1455],["\uC11C\uBA74",129.0593,35.1577,1],["\uBD80\uC0B0\uC5ED",129.0403,35.115,1],["\uB0A8\uD3EC\uB3D9",129.03,35.098,1],["\uC601\uB3C4",129.065,35.09,1],["\uD0DC\uC885\uB300",129.0845,35.053],["\uC624\uB959\uB3C4",129.124,35.101],["\uC5F0\uC0B0\uB3D9",129.0815,35.186],["\uB3D9\uB798",129.0785,35.205,1],["\uBD80\uC0B0\uB300",129.0845,35.23],["\uB178\uD3EC",129.095,35.2838,1],["\uB355\uCC9C",129.005,35.2105],["\uAD6C\uD3EC",128.997,35.205,1],["\uC0AC\uC0C1",128.985,35.1625,1],["\uAE40\uD574\uACF5\uD56D",128.9485,35.173,1],["\uD558\uB2E8",128.9667,35.1063,1],["\uB2E4\uB300\uD3EC",128.966,35.047,1],["\uBA85\uC9C0",128.925,35.093,1],["\uC1A1\uC815",129.2,35.1785,1],["\uAE30\uC7A5",129.2135,35.244,1],["\uC815\uAD00",129.18,35.325,1]],ti=1500,$1=[["#ffb45c",5,15],["#d5dcfa",4,13],["#a3afe0",2.6,8],["#56639f",1.2,6]],Xa=(s,t,e)=>s<t?t:s>e?e:s,Hc=class{constructor(t,e){this.src=t,this.on=e,this.open=!1,this.car=null,this.pin=null,this.pt=new Map;let n=this.el=document.createElement("div");n.id="atlas",n.hidden=!0,n.setAttribute("role","dialog"),n.setAttribute("aria-label","\uC804\uCCB4 \uC9C0\uB3C4"),n.innerHTML='<canvas tabindex="0" aria-label="\uBD80\uC0B0 \uC9C0\uB3C4"></canvas><div class="at"><button data-m="close">\uB2EB\uAE30</button></div><div class="az"><button data-m="in" aria-label="\uD06C\uAC8C">+</button><button data-m="out" aria-label="\uC791\uAC8C">\u2212</button><button data-m="all">\uC804\uCCB4</button><button data-m="me">\uB0B4 \uCC28</button></div><div class="ag" hidden><span></span><button data-m="go">\uC5EC\uAE30\uC11C \uB2EC\uB9AC\uAE30</button></div>',document.body.append(n),this.c=n.querySelector("canvas"),this.box=n.querySelector(".ag");for(let a of n.querySelectorAll("button"))a.onclick=()=>this.act(a.dataset.m);let i=this.c;i.addEventListener("wheel",a=>{a.preventDefault(),this.zoom(Math.exp(-a.deltaY*.0015),a.offsetX,a.offsetY)},{passive:!1}),i.addEventListener("pointerdown",a=>{i.setPointerCapture(a.pointerId),this.pt.set(a.pointerId,[a.offsetX,a.offsetY]),this.pt.size===1?this.tap=[a.offsetX,a.offsetY]:this.tap=null}),i.addEventListener("pointermove",a=>{let o=this.pt.get(a.pointerId);if(!o)return;let l=a.offsetX,c=a.offsetY;if(this.pt.size===2){let u=[...this.pt].find(([f])=>f!==a.pointerId)[1],h=Math.hypot(o[0]-u[0],o[1]-u[1])||1,d=Math.hypot(l-u[0],c-u[1])||1;this.zoom(d/h,(l+u[0])/2,(c+u[1])/2),this.x-=(l-o[0])/2/this.k,this.z-=(c-o[1])/2/this.k}else this.tap&&Math.hypot(l-this.tap[0],c-this.tap[1])>7&&(this.tap=null),this.tap||(this.x-=(l-o[0])/this.k,this.z-=(c-o[1])/this.k);o[0]=l,o[1]=c,this.ask()});let r=a=>{this.pt.delete(a.pointerId)&&a.type==="pointerup"&&this.tap&&!this.pt.size&&this.pick(a.offsetX,a.offsetY)};i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r),addEventListener("resize",()=>this.open&&this.size())}build(){var h;let{roads:t}=this.src,e=t.p;this.cells=new Map;let n=(d,f)=>{let p=Math.floor(d/ti)+"_"+Math.floor(f/ti),x=this.cells.get(p);return x||this.cells.set(p,x={i:Math.floor(d/ti),j:Math.floor(f/ti),p:[null,null,null,null],n:[]}),x};for(let d of t.edges){let f=Math.min(3,d.cls),p=(d.o+(d.n>>1))*3,x=n(e[p],e[p+2]),m=(h=x.p)[f]||(h[f]=new Path2D);for(let g=0;g<d.n;g++){let y=(d.o+g)*3;m[g?"lineTo":"moveTo"](e[y],e[y+2])}d.name&&!d.link&&d.len>60&&x.n.push(d)}for(let d of this.cells.values())d.n.sort((f,p)=>f.cls-p.cls||p.len-f.len);let[i,r,a,o]=this.src.dom,l=this.lk=Math.min(.25,3e3/Math.max(a-i,o-r)),c=this.land=document.createElement("canvas");c.width=(a-i)*l,c.height=(o-r)*l;let u=c.getContext("2d");u.setTransform(l,0,0,l,-i*l,-r*l),this.src.land(u)}show(t){this.cells||this.build(),this.car=t,this.open=!0,this.el.querySelector("[data-m=me]").hidden=!t,this.el.hidden=!1,this.setPin(null),this.size(),(this.k===void 0||!t)&&this.fit(),t&&(this.x=t.x,this.z=t.z,this.k=Math.max(this.k,this.k0*2)),this.keep(),this.ask(),this.c.focus()}hide(){this.open=!1,this.el.hidden=!0,this.pt.clear()}size(){let t=Math.min(devicePixelRatio||1,2);this.w=innerWidth,this.h=innerHeight,this.r=t,this.c.width=this.w*t,this.c.height=this.h*t;let[e,n,i,r]=this.src.dom;this.k0=Math.min(this.w/(i-e),this.h/(r-n))*.94,this.ask()}fit(){let[t,e,n,i]=this.src.dom;this.x=(t+n)/2,this.z=(e+i)/2,this.k=this.k0}keep(){let[t,e,n,i]=this.src.dom;this.k=Xa(this.k,this.k0*.8,2.5),this.x=Xa(this.x,t,n),this.z=Xa(this.z,e,i)}zoom(t,e,n){let i=this.x+(e-this.w/2)/this.k,r=this.z+(n-this.h/2)/this.k;this.k*=t,this.keep(),this.x=i-(e-this.w/2)/this.k,this.z=r-(n-this.h/2)/this.k,this.ask()}act(t){if(t==="close")return this.on.close();if(t==="go")return this.pin&&this.on.go(this.pin);t==="in"||t==="out"?this.zoom(t==="in"?1.6:1/1.6,this.w/2,this.h/2):t==="all"?this.fit():this.car&&(this.x=this.car.x,this.z=this.car.z,this.k=Math.max(this.k,.22)),this.ask()}key(t){let e=90/this.k,n={ArrowLeft:[-e,0],ArrowRight:[e,0],ArrowUp:[0,-e],ArrowDown:[0,e]}[t.code];if(n)this.x+=n[0],this.z+=n[1],this.keep(),this.ask();else if(t.key==="+"||t.key==="=")this.act("in");else if(t.key==="-")this.act("out");else if(t.code==="Enter"&&this.pin&&t.target.tagName!=="BUTTON")this.act("go");else return!1;return t.preventDefault(),!0}pick(t,e){let n=this.x+(t-this.w/2)/this.k,i=this.z+(e-this.h/2)/this.k,{roads:r}=this.src,a=r.p,o=null,l=Math.max(60,26/this.k),c=Math.floor(n/ti),u=Math.floor(i/ti);for(let h of r.edges){let d=Math.min(3,h.cls),f=(h.o+(h.n>>1))*3;if(!(Math.abs(Math.floor(a[f]/ti)-c)>1||Math.abs(Math.floor(a[f+2]/ti)-u)>1||h.link||h.len<25||!this.seen(d)))for(let p=1;p<h.n;p++){let x=(h.o+p)*3,m=a[x-3],g=a[x-1],y=a[x]-m,w=a[x+2]-g,S=Xa(((n-m)*y+(i-g)*w)/(y*y+w*w||1),0,1),E=Math.hypot(n-m-y*S,i-g-w*S);E<l&&(l=E,o={x:m+y*S,z:g+w*S,e:h,s:r.cum[h.o+p-1]+Math.hypot(y,w)*S})}}this.setPin(o)}setPin(t){this.pin=t,this.box.hidden=!t,t&&(this.box.firstChild.textContent=t.e.name||"\uC774\uB984 \uC5C6\uB294 \uAE38"),this.ask()}seen(t){return t<2||t===2&&this.k>.035||this.k>.11}ask(){!this.rq&&this.open&&(this.rq=requestAnimationFrame(()=>{this.rq=0,this.open&&this.draw()}))}draw(){let t=this.c.getContext("2d"),{w:e,h:n,k:i,r}=this,a=E=>(E-this.x)*i+e/2,o=E=>(E-this.z)*i+n/2,[l,c,u,h]=this.src.dom;t.setTransform(r,0,0,r,0,0),t.fillStyle="#0a1233",t.fillRect(0,0,e,n),t.drawImage(this.land,a(l),o(c),(u-l)*i,(h-c)*i);let d=Math.floor((this.x-e/2/i)/ti)-1,f=Math.floor((this.x+e/2/i)/ti)+1,p=Math.floor((this.z-n/2/i)/ti)-1,x=Math.floor((this.z+n/2/i)/ti)+1,m=[...this.cells.values()].filter(E=>E.i>=d&&E.i<=f&&E.j>=p&&E.j<=x);t.setTransform(r*i,0,0,r*i,r*(e/2-this.x*i),r*(n/2-this.z*i)),t.lineCap=t.lineJoin="round";for(let E=3;E>=0;E--){if(!this.seen(E))continue;let[b,v,M]=$1[E],I=Math.max(M*.8,v*Xa(i/.25,.3,1)/i);for(let _ of i>.12&&E<3?[0,1]:[1]){t.strokeStyle=_?b:"#101842",t.lineWidth=_?I:I+2.4/i;for(let R of m)R.p[E]&&t.stroke(R.p[E])}}t.setTransform(r,0,0,r,0,0),t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";let g=[],y=(E,b,v,M,I,_)=>{t.font=M;let R=t.measureText(E).width/2+5,L=I/2+4;return b+R<0||b-R>e||v<-L||v>n+L||g.some(C=>Math.abs(C[0]-b)<C[2]+R&&Math.abs(C[1]-v)<C[3]+L)?!1:(g.push([b,v,R,L]),t.lineWidth=4,t.strokeStyle="rgba(10,15,42,.88)",t.strokeText(E,b,v),t.fillStyle=_,t.fillText(E,b,v),!0)};this.car&&g.push([a(this.car.x),o(this.car.z),14,14]);for(let[E,b,v,M]of[...Z1].sort((I,_)=>(_[3]||0)-(I[3]||0))){let[I,_]=Ju(b,v);if(I<l||I>u||_<c||_>h||!M&&i<.06)continue;let R=M?21:16;y(E,a(I),o(_),`400 ${R}px DoHyeonS,sans-serif`,R,"#eaeeff")}if(i>.1){let E={},b=new Map;for(let v=0;v<=(i>.5?3:i>.22?2:1);v++)for(let M of m)for(let I of M.n){if(Math.min(3,I.cls)!==v||I.len*i<(v?34:50))continue;this.src.roads.at(I,I.len/2,E);let _=a(E.x),R=o(E.z),L=b.get(I.name)||[];L.some(C=>Math.hypot(C[0]-_,C[1]-R)<260)||y(I.name,_,R,"500 13px PlexKR,sans-serif",13,"#ffd9a0")&&(L.push([_,R]),b.set(I.name,L))}}if(this.pin){let E=a(this.pin.x),b=o(this.pin.z);t.fillStyle="#fff",t.strokeStyle="#ff7a1a",t.lineWidth=4,t.beginPath(),t.arc(E,b,8,0,7),t.fill(),t.stroke()}this.car&&(t.save(),t.translate(a(this.car.x),o(this.car.z)),t.rotate(this.car.th),t.fillStyle="#ff7a1a",t.strokeStyle="#fff",t.lineWidth=2.5,t.beginPath(),t.moveTo(0,-14),t.lineTo(10,11),t.lineTo(0,5),t.lineTo(-10,11),t.closePath(),t.stroke(),t.fill(),t.restore());let w=[50,100,200,500,1e3,2e3,5e3,1e4].find(E=>E*i>60)||1e4,S=w*i;t.fillStyle="#eaeeff",t.fillRect(18,n-24,S,3),t.textAlign="left",t.font="500 13px PlexKR,sans-serif",t.fillText(w<1e3?w+" m":w/1e3+" km",18,n-36)}};function qp(s,t){return e=>{for(let[n,i]of[["land","#1d2856"],["green","#1c3d42"],["sand","#6d6650"],["out","#111a3d"]])e.fillStyle=i,e.fill(t(s,n),"evenodd")}}var le=s=>document.querySelector(s),Ur=s=>[...document.querySelectorAll(s)],tm=[{n:"\uAD11\uC548\uB9AC \uD574\uBCC0",d:"\uAD11\uC548\uB300\uAD50\uB97C \uBCF4\uBA70 \uD574\uBCC0\uB85C \uB2EC\uB9AC\uAE30",at:[129.1176,35.1518],road:"\uAD11\uC548\uD574\uBCC0\uB85C",h:30},{n:"\uAD11\uC548\uB300\uAD50",d:"\uBC14\uB2E4 \uC704 \uBCF5\uCE35 \uB2E4\uB9AC, \uD574\uC6B4\uB300 \uBC29\uD5A5",at:[129.1215,35.1405],road:"\uAD11\uC548\uB300\uB85C",h:40},{n:"\uD574\uC6B4\uB300 \uD574\uC218\uC695\uC7A5",d:"\uBC31\uC0AC\uC7A5 \uC606 \uD574\uC6B4\uB300\uD574\uBCC0\uB85C",at:[129.159,35.16],road:"\uD574\uC6B4\uB300\uD574\uBCC0\uB85C",h:80},{n:"\uB9C8\uB9B0\uC2DC\uD2F0",d:"\uCD08\uACE0\uCE35 \uBE4C\uB529 \uC0AC\uC774 \uBC14\uB451\uD310 \uAE38",at:[129.1435,35.158],road:"",h:120},{n:"\uC13C\uD140\uC2DC\uD2F0",d:"\uBCA1\uC2A4\uCF54\uC640 \uC601\uD654\uC758\uC804\uB2F9 \uC55E \uD070\uAE38",at:[129.13,35.17],road:"\uC13C\uD140\uB0A8\uB300\uB85C",h:60},{n:"\uC11C\uBA74",d:"\uBD80\uC0B0 \uD55C\uAC00\uC6B4\uB370, \uC911\uC559\uB300\uB85C",at:[129.059,35.156],road:"\uC911\uC559\uB300\uB85C",h:0},{n:"\uBD80\uC0B0\uC5ED",d:"\uC5ED \uC55E \uC911\uC559\uB300\uB85C\uC5D0\uC11C \uB0A8\uD3EC\uB3D9\uC73C\uB85C",at:[129.0405,35.115],road:"\uC911\uC559\uB300\uB85C",h:200},{n:"\uC601\uB3C4",d:"\uD0DC\uC885\uB300\uB85C \uAC00\uB294 \uD0DC\uC885\uB85C",at:[129.069,35.08],road:"\uD0DC\uC885\uB85C",h:150},{n:"\uB3D9\uB798",d:"\uCDA9\uB82C\uB300\uB85C\uC640 \uB3D9\uB798\uC5ED \uB458\uB808",at:[129.079,35.205],road:"\uCDA9\uB82C\uB300\uB85C",h:90},{n:"\uAE40\uD574\uACF5\uD56D",d:"\uACF5\uD56D \uC55E \uACF5\uD56D\uB85C",at:[128.953,35.172],road:"\uACF5\uD56D\uB85C",h:180},{n:"\uB2E4\uB300\uD3EC",d:"\uB099\uB3D9\uAC15 \uD558\uAD6C\uC640 \uB2E4\uB300\uB85C",at:[128.968,35.056],road:"\uB2E4\uB300\uB85C",h:180},{n:"\uAE30\uC7A5",d:"\uB3D9\uCABD \uBC14\uB2F7\uAC00\uB85C \uAC00\uB294 \uAE30\uC7A5\uB300\uB85C",at:[129.215,35.244],road:"\uAE30\uC7A5\uB300\uB85C",h:20}],em=["#e8ebee","#23262b","#ff7a1a","#2456a6","#b3202a","#8fa39a"],K1=[["time","\uC2DC\uAC04",[["day","\uB0AE"],["dusk","\uB178\uC744"],["night","\uBC24"]]],["traffic","\uB2E4\uB978 \uCC28",[[0,"\uC5C6\uC74C"],[30,"\uC801\uAC8C"],[56,"\uBCF4\uD1B5"],[90,"\uB9CE\uC774"]]],["view","\uC2DC\uC810",[["cockpit","\uC6B4\uC804\uC11D"],["chase","\uB4A4\uC5D0\uC11C"],["hood","\uC55E"]]],["color","\uCC28 \uC0C9\uC0C1",em.map(s=>[s,s])],["rules","\uC704\uBC18 \uAC10\uC810",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["damage","\uCDA9\uB3CC \uD30C\uC190",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["touch","\uD130\uCE58 \uC870\uC791",[["auto","\uC790\uB3D9"],["on","\uCF1C\uAE30"],["off","\uB044\uAE30"]]],["pedal","\uD130\uCE58 \uD398\uB2EC",[["slide","\uC2AC\uB77C\uC774\uB4DC"],["button","\uBC84\uD2BC"]]],["quality","\uD654\uC9C8",[["auto","\uC790\uB3D9"],["low","\uB0AE\uC74C"],["mid","\uBCF4\uD1B5"],["high","\uB192\uC74C"]]],["mirror","\uAC70\uC6B8 \uD654\uC9C8",[[128,"\uB0AE\uC74C"],[256,"\uBCF4\uD1B5"],[384,"\uB192\uC74C"]]],["sound","\uC18C\uB9AC",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["turnlook","\uD68C\uC804\uD560 \uB54C \uC2DC\uC810",[[1,"\uB530\uB77C \uB3CC\uAE30"],[0,"\uACE0\uC815"]]],["fps","\uD504\uB808\uC784 \uD45C\uC2DC",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]],["voice","\uC548\uB0B4 \uC74C\uC131",[[1,"\uCF1C\uAE30"],[0,"\uB044\uAE30"]]]],$t={time:"dusk",traffic:56,view:"cockpit",color:em[0],rules:1,damage:0,touch:"auto",pedal:"slide",quality:"auto",mirror:256,sound:1,turnlook:0,fps:0,spot:0,res:.95,tab:"free",exam:0,park:0,plevel:1,voice:1,keys:{}};try{let s=JSON.parse(localStorage.getItem("busan-drive")||"{}");for(let t in $t)t in s&&($t[t]=s[t]);$t.traffic={16:30,46:90}[$t.traffic]??($t.traffic===30&&!s.v?56:$t.traffic)}catch{}var Fr=()=>{try{localStorage.setItem("busan-drive",JSON.stringify({...$t,v:2}))}catch{}},Zi=le("#view"),bn;try{bn=new fc({canvas:Zi,antialias:$t.quality!=="low"&&!new URLSearchParams(location.search).has("noaa"),powerPreference:"high-performance",stencil:!0})}catch{throw le("#err").textContent="\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C 3D \uD654\uBA74(WebGL)\uC744 \uCF24 \uC218 \uC5C6\uC5B4\uC694. \uD06C\uB86C \uC124\uC815\uC5D0\uC11C \uADF8\uB798\uD53D \uAC00\uC18D\uC744 \uCF1C \uC8FC\uC138\uC694.",new Error("no webgl")}bn.outputColorSpace=Ts;bn.autoClear=!1;bn.info.autoReset=!1;var qi=new Ui,Ve=new qe(62,1,.4,9e3),qa=new Pn;qa.rotation.order="YXZ";Ve.rotation.order="YXZ";Ve.layers.enable(1);qi.matrixWorldAutoUpdate=!0;var nm=le("#gauge"),Dn=new Rc,de={thr:0,brk:0,steer:0,hand:!1},Xs,$e,Se,pt,gs,sn,Ys,im,be="load",Rn=0,ms=1,qs=0,Vc=!1,K={lights:!1,sig:0,blinkL:!1,blinkR:!1,horn:!1,look:0,lookT:0,pitch:0,mir:-1,score:100,spdT:0,spdCd:0,hitCd:0,blinkOn:!1,turned:0},Xe=new kc($t,()=>Fr(),le("#keys"));tm.forEach((s,t)=>{let e=document.createElement("li"),n=document.createElement("button");n.innerHTML=`${s.n}<small>${s.d}</small>`,n.onclick=()=>{$t.spot=t,Fr(),Ka()},e.append(n),le("#spots").append(e)});for(let[s,t,e]of K1){let n=document.createElement("div");n.className="opt",n.innerHTML=`<span>${t}</span><div class="seg" role="group" aria-label="${t}"></div>`,e.forEach(([i,r],a)=>{let o=document.createElement("button");s==="color"?(o.className="sw",o.style.background=i,o.setAttribute("aria-label","\uC0C9\uC0C1 "+["\uD770\uC0C9","\uAC80\uC815","\uC8FC\uD669","\uD30C\uB791","\uBE68\uAC15","\uC5F0\uB179\uC0C9"][a])):o.textContent=r,o.dataset.v=i,o.onclick=()=>{$t[s]=i,Fr(),Ka(),Wc(s)},n.lastChild.append(o)}),n.dataset.k=s,le("#opts").append(n)}function Ka(){Ur("#spots button").forEach((s,t)=>s.setAttribute("aria-pressed",t===$t.spot)),pe?.sync(),Ur(".opt").forEach(s=>s.querySelectorAll("button").forEach(t=>t.setAttribute("aria-pressed",t.dataset.v===String($t[s.dataset.k]))))}var pe=null;Ka();le("#menu").classList.add("in");function Wc(s){if(!Se)return;let t=!s;(t||s==="time")&&(Ap($t.time),(be==="drive"||t)&&(K.lights=$t.time!=="day")),(t||s==="traffic")&&Ys.setCount(pe?.on?0:$t.traffic),(t||s==="color")&&(gs.setColor($t.color),sn.setColor($t.color)),(t||s==="mirror"||s==="quality")&&sn.setRes($t.quality==="low"?Math.min($t.mirror,192):$t.mirror),(t||s==="quality")&&(ms=$t.quality==="auto"?$t.res:1,ue.uFogD.value={low:1100,mid:1700,high:2400,auto:1700}[$t.quality],sf()),(s==="view"||t)&&le("#hud").classList.toggle("cock",$t.view==="cockpit"),(t||s==="touch")&&sm($t.touch==="on"||$t.touch==="auto"&&Vc),le("#score").hidden=!$t.rules&&!pe?.on,le("#fps").hidden=!$t.fps}function sm(s){le("#touch").hidden=!s||be!=="drive",document.body.classList.toggle("touching",s)}function sf(){let s=innerWidth,t=innerHeight,e={low:.75,mid:1,high:Math.min(devicePixelRatio,1.5),auto:1}[$t.quality];bn.setPixelRatio(e*ms),bn.setSize(s,t,!1);let n=s/t,i=n>=1.7?62:Math.min(82,2*Math.atan(Math.tan(31*Math.PI/180)*1.7/n)*180/Math.PI);for(let r of[Ve,sn?.cam])r&&(r.aspect=n,r.fov=i,r.updateProjectionMatrix())}addEventListener("resize",sf);var Yp=0;function Ln(s,t){if(!s)return;let e=le("#toast");e.textContent=s,e.className="on"+(t?" bad":""),clearTimeout(Yp),Yp=setTimeout(()=>e.className="",2600)}function ef(s,t,e,n,i){let r=null,a=1e9,o={};for(let h of $e.around(s,t,1500))if(!(h.cls>2||e&&h.name!==e)&&!(h.len<25||i!==void 0&&Math.abs(h.hi-i)>6||i===void 0&&h.low))for(let d=12;d<h.len-8;d+=8){$e.at(h,d,o);let f=Math.hypot(o.x-s,o.z-t);for(let p of h.dir?[1]:[1,-1]){let x=Math.atan2(o.dx*p,-o.dz*p),m=n===void 0?0:(1-Math.cos(x-n))*80;f+m<a&&(a=f+m,r={e:h,s:d,dir:p,th:x})}}if(!r)return!1;$e.at(r.e,r.s,o);let l=$e.laneOff(r.e,r.e.lanes-1),c=o.dx*r.dir,u=o.dz*r.dir;return pt.reset(o.x-u*l,o.y,o.z+c*l,r.th),!0}function rf(){let s=tm[$t.spot],[t,e]=Ju(...s.at);ef(t,e,s.road,s.h*Math.PI/180)||ef(t,e,"",s.h*Math.PI/180)}function rm(s){let t=s.e,e=Math.max(8,Math.min(t.len-8,s.s)),n={};$e.at(t,e,n);let i=$e.laneOff(t,t.lanes-1);pt.reset(n.x-n.dz*i,n.y,n.z+n.dx*i,Math.atan2(n.dx,-n.dz))}var Za=null,$a="menu";function am(){!Se||pe.on||($a=be,be="map",Xe.stop(),Xe.down.clear(),K.horn=!1,xs.thr=xs.brk=0,un.id=Nn=null,Dn.up({rpm:0,thr:0,v:0},!0,!1),Za||(Za=new Hc({dom:Xs.meta.dom,roads:$e,land:qp(Xs,wu)},{close:af,go:J1})),Za.show($a==="drive"?pt:null))}function af(){Za.hide(),be=$a,qs=0,be==="drive"?Zi.focus():le("#pickmap").focus()}function J1(s){let t=$a;if(af(),t!=="drive")return Ja(!0,s);rm(s),Object.assign(K,{cross:null,cruise:0,ci:0,sig:0,road:null}),Ya=null,Ys.cars.forEach(e=>e.dead=!0),Ln((s.e.name||"\uACE0\uB978 \uAE38")+"\uC5D0\uC11C \uB2EC\uB824\uC694"),om(pt.x,pt.z)}le("#pickmap").onclick=am;function j1(){if(pe.on)return pe.back();let s=pt.y,t=null,e=1e9,n={};for(let l of $e.around(pt.x,pt.z,600))if(!(l.cls>5))for(let c=4;c<l.len;c+=10){$e.at(l,c,n);let u=Math.hypot(n.x-pt.x,n.z-pt.z)+Math.abs(n.y-s)*6+l.cls;u<e&&(e=u,t={e:l,s:c,dir:l.dir||(n.dx*Math.sin(pt.th)-n.dz*Math.cos(pt.th)>=0?1:-1)})}if(!t)return rf();let i=t.e;$e.at(i,t.s,n);let r=n.dx*t.dir,a=n.dz*t.dir,o=$e.laneOff(i,i.lanes-1);pt.reset(n.x-a*o,n.y,n.z+r*o,Math.atan2(r,-a)),Ln("\uAC00\uAE4C\uC6B4 \uB3C4\uB85C\uB85C \uC62E\uACBC\uC5B4\uC694")}function Ja(s,t){Dn.init(),s&&(pe.leave(),Object.assign(K,{pb:!1,hh:!1,haz:!1,wip:!1,hb:!1,cruise:0,ci:0,tt:0,gq:null})),s&&$t.tab!=="free"?(K.guide=3,pe.enter()):s&&(t?rm(t):rf(),pt.engine=!1,pt.rpm=0,pt.gear="P",pt.cond=100,pt.odo=0,K.score=100,K.sig=0,Ys.cars.forEach(e=>e.dead=!0),Rn=0,K.guide=0),Xe.stop(),be="drive",le("#menu").hidden=!0,le("#hud").hidden=!1,Wc(),Zi.focus(),qs=0,pe.on||om(pt.x,pt.z)}function om(s,t){Se.stream(s,t),K.wait=Se.ready(260)<1,le("#wait").hidden=!K.wait}function Xc(){be="menu",le("#wait").hidden=!0,Xe.down.clear(),K.horn=!1,xs.thr=xs.brk=0,un.id=Nn=null,le("#menu").hidden=!1,le("#hud").hidden=!0,le("#touch").hidden=!0,le("#resume").hidden=pe.on&&!!pe.x.over,pe.sync()}le("#start").onclick=()=>Ja(!0);le("#resume").onclick=()=>Ja(!1);var Yi={engine(){let s=pt.start(de.brk);Ln(s||"\uC2DC\uB3D9\uC744 \uAC78\uC5C8\uC5B4\uC694"),Dn.tick(90,.25,.3)},gear(s){let t=pt.setGear(s,de.brk);K.gq=t?{g:s,t:3}:null,Ln(t&&(/멈춘/.test(t)?`\uCC28\uAC00 \uBA48\uCD94\uBA74 ${s}\uB85C \uBC14\uB00C\uC5B4\uC694`:`\uBE0C\uB808\uC774\uD06C\uB97C \uBC1F\uC73C\uBA74 ${s}${s==="N"?"\uC73C\uB85C":"\uB85C"} \uBC14\uB00C\uC5B4\uC694`)),t||Dn.tick(220,.12,.05)},left(){K.sig=K.sig===-1?0:-1,K.turned=0},right(){K.sig=K.sig===1?0:1,K.turned=0},light(){K.lights=!K.lights},haz(){K.haz=!K.haz},wiper(){K.wip=!K.wip},high(){K.hb=!K.hb,K.hb&&!K.lights&&Ln("\uC804\uC870\uB4F1\uC744 \uCF1C\uC57C \uC0C1\uD5A5\uB4F1\uC774 \uCF1C\uC838\uC694")},belt(){pe.on&&pe.x.setBelt()},topv(){pe.on&&(pe.top=!pe.top)},disp(){K.disp=((K.disp||0)+1)%3},pbrake(){K.pb=!K.pb,Dn.tick(K.pb?140:190,.3,.07)},cruise(){K.cruise?(K.cruise=0,K.ci=0,Ln("\uD06C\uB8E8\uC988\uB97C \uAED0\uC5B4\uC694")):pt.gear==="D"&&pt.v*3.6>=30?(K.cruise=Math.round(pt.v*3.6),K.ci=de.thr,Ln(`\uD06C\uB8E8\uC988 ${K.cruise} km/h`)):Ln("\uC2DC\uC18D 30 km\uBD80\uD130 \uD06C\uB8E8\uC988\uB97C \uC4F8 \uC218 \uC788\uC5B4\uC694")},cam(){let s=["cockpit","chase","hood"];$t.view=s[(s.indexOf($t.view)+1)%3],Fr(),Ka(),Wc("view")},menu:Xc,atlas:am,mirror(){K.mir=K.mir>=2?-1:K.mir+1,sn.mirrors.forEach((s,t)=>s.frame.visible=t===K.mir),Ln(K.mir<0?"\uAC70\uC6B8 \uC870\uC808 \uB05D":sn.mirrors[K.mir].n+" \uAC70\uC6B8: "+["mi","mj","mk","ml"].map(s=>Xe.name(s)).join(" ")+"\uB85C \uAC01\uB3C4 \uC870\uC808")}},Q1={...Object.fromEntries("PRND".split("").map(s=>["g"+s,()=>Yi.gear(s)])),gup:()=>Zp(1),gdn:()=>Zp(-1),road:()=>j1(),hand(){K.pb||Math.abs(pt.v)<.3?Yi.pbrake():K.hh=!0}};function Zp(s){let t="PRND"["PRND".indexOf(K.gq?K.gq.g:pt.gear)+s];t&&Yi.gear(t)}addEventListener("keydown",s=>{if(Xe.listen(s))return;if(be==="map"){if(s.metaKey||s.altKey||s.ctrlKey)return;s.code==="Escape"||Xe.act(s.code,!1)==="atlas"?(s.preventDefault(),af()):Za.key(s);return}if(s.metaKey||s.altKey||s.ctrlKey&&!Xe.ctrl)return;if(s.code==="Escape"){be==="drive"?Xc():be==="menu"&&!le("#resume").hidden&&Ja(!1);return}if(be!=="drive"||pe.frozen)return;let t=Xe.act(s.code,K.mir>=0);t&&(Xe.down.add(s.code),s.preventDefault(),!s.repeat&&(Q1[t]||Yi[t])?.())});addEventListener("keyup",s=>{Xe.down.delete(s.code)});addEventListener("beforeunload",s=>{Xe.ctrl&&be==="drive"&&s.preventDefault()});addEventListener("blur",()=>{Xe.down.clear()});document.addEventListener("visibilitychange",()=>{document.hidden&&be==="drive"&&Xc(),document.hidden?Dn.a?.suspend():Dn.a?.resume()});addEventListener("pointerdown",s=>{s.pointerType==="touch"&&!Vc&&(Vc=!0,$t.touch==="auto"&&be==="drive"&&sm(!0))},!0);document.addEventListener("contextmenu",s=>{s.target.closest("#touch,#view")&&s.preventDefault()});for(let s of Ur("#touch button,#tools button")){let t=s.dataset,e=()=>{t.g?Yi.gear(t.g):Yi[t.a](),Zi.focus()};if(t.a==="horn"){let n=new Set;s.onpointerdown=i=>{n.add(i.pointerId),K.horn=!0};for(let i of["pointerup","pointercancel","pointerleave"])s.addEventListener(i,r=>{n.delete(r.pointerId),n.size||(K.horn=!1)});continue}s.addEventListener(t.a==="menu"?"pointerup":"pointerdown",n=>{n.button>0||(n.preventDefault(),s.classList.add("hit"),setTimeout(()=>s.classList.remove("hit"),140),e())}),s.onclick=n=>{n.detail===0&&n.pointerType!=="touch"&&e()}}var Nn=null;Zi.addEventListener("pointerdown",s=>{Nn||(Nn=[s.clientX,s.clientY,K.look,K.pitch,s.pointerId],Zi.setPointerCapture(s.pointerId))});Zi.addEventListener("pointermove",s=>{Nn&&s.pointerId===Nn[4]&&(K.look=Math.max(-2.6,Math.min(2.6,Nn[2]-(s.clientX-Nn[0])*.005)),K.pitch=Math.max(-.6,Math.min(.5,Nn[3]+(s.clientY-Nn[1])*.003)))});var lm=s=>{Nn&&s.pointerId===Nn[4]&&(Nn=null)};Zi.addEventListener("pointerup",lm);Zi.addEventListener("pointercancel",lm);var un={id:null,a:0,ang:0};{let s=le("#wheel"),t=e=>{let n=s.getBoundingClientRect();return Math.atan2(e.clientY-n.top-n.height/2,e.clientX-n.left-n.width/2)};s.onpointerdown=e=>{un.id===null&&(un.id=e.pointerId,un.a=t(e),s.setPointerCapture(e.pointerId))},s.onpointermove=e=>{if(e.pointerId!==un.id)return;let n=t(e),i=n-un.a;i=Math.atan2(Math.sin(i),Math.cos(i)),un.a=n,un.ang=Math.max(-Bs,Math.min(Bs,un.ang+i*180/Math.PI))},s.onpointerup=s.onpointercancel=s.onlostpointercapture=e=>{e.pointerId===un.id&&(un.id=null)}}var xs={thr:0,brk:0};for(let s of Ur(".ped")){let t=s.dataset.p,e=i=>{let r=s.getBoundingClientRect();xs[t]=$t.pedal==="button"?1:Math.max(0,Math.min(1,(r.bottom-i.clientY)/r.height*1.15-.05))},n=null;s.onpointerdown=i=>{n===null&&(n=i.pointerId,s.setPointerCapture(n),e(i))},s.onpointermove=i=>{i.pointerId===n&&e(i)},s.onpointerup=s.onpointercancel=s.onlostpointercapture=i=>{i.pointerId===n&&(n=null,xs[t]=0)}}function ty(s){if(!K.cruise)return;if(de.brk>.05||de.hand||pt.gear!=="D"||!pt.engine||pt.v<5){K.cruise=0,K.ci=0,Ln("\uD06C\uB8E8\uC988\uB97C \uAED0\uC5B4\uC694");return}let t=K.cruise/3.6-pt.v;K.ci=Math.max(0,Math.min(.7,(K.ci||0)+t*s*.12)),t<-1.2&&(de.brk=Math.min(.25,(-t-1.2)*.08)),de.thr=Math.max(de.thr,Math.max(0,Math.min(.85,K.ci+t*.28)))}function ey(s){let t=o=>Xe.has(o,K.mir>=0),e=(o,l,c)=>o+Math.max(-c,Math.min(c,l-o)),n=Math.abs(pt.v),i=t("up")?1:0,r=t("dn")?1:0;if(de.kt=e(de.kt||0,i,s*(i?de.kt<.4?2.4:.42:5)),de.kb=e(de.kb||0,r,s*(r?de.kb<.3?3:.75:6)),de.thr=Math.max(de.kt,xs.thr),de.brk=Math.max(de.kb,xs.brk),t("hand")||(K.hh=!1),de.hand=K.pb||!!K.hh,de.eb=t("eb"),ty(s),K.gq){let o=K.gq;(o.t-=s)<0?K.gq=null:pt.setGear(o.g,de.brk)||(K.gq=null,Dn.tick(220,.12,.05))}K.pb&&de.thr>.25&&n<1&&pt.gear!=="P"&&Rn-(K.pbT??-9)>4&&(K.pbT=Rn,Ln("\uC8FC\uCC28 \uBE0C\uB808\uC774\uD06C\uAC00 \uAC78\uB824 \uC788\uC5B4\uC694"));let a=(t("rt")?1:0)-(t("lt")?1:0);if(un.id!==null)de.steer=un.ang/Bs;else{let o=1/(1+Math.pow(n/10,1.7)),l=Math.min(1,(Math.atan(2.7*5/Math.max(1,n*n))+Math.min(.02,n*.001))/.6),c=(Math.max(.045,o)+l)/2,u=a*c,h=a===0||a*de.steer<0,d=h?Math.max(1.1,Math.abs(de.steer)*3)*(n<.5&&!a?.25:1):.35+o*.95,f=h?a?.95:Math.min(.85,n*.11):.22+l*.55,p=(d+f)/2,x=u-de.steer,m=Math.max(-p,Math.min(p,x*10));de.sv=e(de.sv||0,m,s*(p*14+1.2)),de.steer=Math.max(-1,Math.min(1,de.steer+de.sv*s)),un.ang=de.steer*Bs}if(K.horn=t("horn")||K.horn&&Vc,K.lookT=t("ll")?1.05:t("lr")?-1.05:0,K.mir>=0){let o=sn.mirrors[K.mir];o.dy=Math.max(-.5,Math.min(.5,o.dy+((t("mj")?1:0)-(t("ml")?1:0))*s*.25)),o.dp=Math.max(-.3,Math.min(.3,o.dp+((t("mi")?1:0)-(t("mk")?1:0))*s*.2))}}function Gc(s,t){$t.rules&&(K.score=Math.max(0,K.score-s),Ln(`${t}  -${s}\uC810`,!0),Dn.tick(160,.3,.35))}var Ya=null;function ny(s){let t=Math.sin(pt.th),e=-Math.cos(pt.th),n=$e.nearest(pt.x,pt.z,pt.y,1.5,t,e);if(K.road=n,!n)return;let i=n.e,r=Math.abs(pt.v)*3.6;K.spdCd-=s,r>i.spd+10?(K.spdT+=s,K.spdT>2.5&&K.spdCd<=0&&(Gc(5,`\uACFC\uC18D: \uC81C\uD55C\uC18D\uB3C4 ${i.spd}`),K.spdCd=12)):K.spdT=0;let a=n.dx*t+n.dz*e,o=a>=0?1:-1,l=null;for(let c of i.sig)if(c.dir===o&&Math.abs(a)>.7){let u=(o>0?i.len-n.s:n.s)-c.off-2.2;l={a:c,rem:u}}if(Math.abs(pt.v)<.8&&(K.halt=Rn),K.next=l&&l.rem>-2&&l.rem<150?l:null,l&&Ya&&Ya.a===l.a&&Ya.rem>0&&l.rem<=0&&pt.v>.5){let c=Os(l.a,Rn,{});K.cross={a:l.a,s:c.s,l:c.l,r:c.r,th:pt.th,d:pt.odo,halt:Rn-(K.halt??-9)<6}}if(Ya=l,K.cross){let c=K.cross,u=pt.th-c.th;u=Math.atan2(Math.sin(u),Math.cos(u));let h=pt.odo-c.d,d="";u>.6?(c.a.rs?c.r||(d="\uC6B0\uD68C\uC804 \uC2E0\uD638 \uC704\uBC18"):!c.s&&c.l!==2&&!c.halt&&(d="\uBE68\uAC04\uBD88 \uC6B0\uD68C\uC804\uC740 \uBA48\uCDC4\uB2E4\uAC00 \uAC00\uC57C \uD574\uC694"),K.cross=null):u<-.6?(c.l||c.a.perm&&c.s||(d=c.s?"\uC88C\uD68C\uC804 \uC2E0\uD638\uAC00 \uC544\uB2C8\uC5D0\uC694":"\uC2E0\uD638 \uC704\uBC18"),K.cross=null):h>24&&(!c.s&&c.a.mv&2&&(d="\uC2E0\uD638 \uC704\uBC18"),K.cross=null),d&&Gc(10,d)}i.dir&&Math.abs(pt.v)>4&&a*Math.sign(pt.v)<-.7&&Math.abs(n.lat)<i.w/2?(K.wrong=(K.wrong||0)+s,K.wrong>2.5&&(K.wrong=-8,Gc(10,"\uC5ED\uC8FC\uD589\uC774\uC5D0\uC694"))):K.wrong>0&&(K.wrong=0)}function iy(){let s=!le("#touch").hidden,t=le("#guide"),e="";if(K.guide>=3){t.textContent="";return}pt.engine?pt.gear!=="D"&&pt.gear!=="R"?e=s?"\uBE0C\uB808\uC774\uD06C\uB97C \uB204\uB978 \uCC44 D\uB97C \uB204\uB974\uC138\uC694":`${Xe.name("dn")} \uBE0C\uB808\uC774\uD06C\uB97C \uB204\uB978 \uCC44 ${Xe.name("gD")} \uD0A4\uB97C \uB20C\uB7EC D\uB85C \uBC14\uAFB8\uC138\uC694`:pt.odo<6?e=s?"\uC561\uC140\uC744 \uBC00\uC5B4 \uC62C\uB9AC\uBA74 \uCD9C\uBC1C\uD574\uC694":`${Xe.name("up")} \uD0A4\uB85C \uCD9C\uBC1C\uD558\uC138\uC694`:K.guide=3:e=s?"\uC804\uC6D0 \uBAA8\uC591 \uC2DC\uB3D9 \uBC84\uD2BC\uC744 \uB204\uB974\uC138\uC694":`${Xe.name("engine")} \uD0A4\uB85C \uC2DC\uB3D9\uC744 \uAC70\uC138\uC694`,t.textContent!==e&&(t.textContent=e)}var ju=new H,sy=new H,Dr={x:0,y:0,z:0,th:0,on:!1};function $p(s){Nn||(K.lk=(K.lk??0)+(K.lookT-(K.lk??0))*Math.min(1,s*9),Math.abs(pt.v)>3&&(K.look*=1-Math.min(1,s*1.5),K.pitch*=1-Math.min(1,s*1.5)));let t=$t.turnlook&&$t.view==="cockpit"&&pt.u>.5?-Math.sign(pt.steer)*Math.min(.42,Math.max(0,Math.abs(pt.steer)-.12)*.75):0;K.auto=(K.auto||0)+(t-(K.auto||0))*Math.min(1,s*2.2);let e=Math.max(-5,Math.min(5,pt.lat)),n=Math.max(-7,Math.min(4,pt.ax)),i=Math.min(1,s*5);K.hx=(K.hx||0)+(-e*.007-(K.hx||0))*i,K.hz=(K.hz||0)+(n*.009-(K.hz||0))*i;let r=K.look+(K.lk||0)+K.auto;if($t.view==="chase"){let a=pt.th-Dr.th;a=Math.atan2(Math.sin(a),Math.cos(a)),Dr.th+=Dr.on?a*Math.min(1,s*3.2):a,Dr.on=!0;let o=Dr.th-r*1.2,l=6.4+Math.abs(pt.v)*.035,c=2.5-K.pitch*5;Ve.position.set(pt.x-Math.sin(o)*l,pt.y<-.6?Math.min(pt.y+Math.max(c,.6),pt.y+4):Math.max(pt.y+c,.5),pt.z+Math.cos(o)*l),Ve.lookAt(pt.x+Math.sin(o)*2,pt.y+1.15,pt.z-Math.cos(o)*2),Ve.updateMatrixWorld();return}Dr.on=!1,qa.position.set(pt.x,pt.y,pt.z),qa.rotation.set(pt.pitch,-pt.th,-pt.roll),qa.updateMatrixWorld(),$t.view==="hood"?ju.set(0,1.08,-1.2):ju.set(-.37-Math.sin(r)*.05+K.hx,1.235,.06+K.hz),sn.cam.position.copy(ju),sn.cam.rotation.set(K.pitch-.07,r,0,"YXZ"),sn.cam.updateMatrixWorld(),Ve.matrixWorld.multiplyMatrices(qa.matrixWorld,sn.cam.matrixWorld),Ve.matrixWorld.decompose(Ve.position,Ve.quaternion,sy)}function ry(){if(pe?.on&&be==="drive")return;let s=be==="drive"||$a==="drive"&&be==="map",t=Se.bridge,e=s?pt.x:t.c.x,n=s?pt.z:t.c.z;if(Se.stream(e,n),Se.work(K.wait?24:be==="menu"?8:fe.fps<40?2:3.5),K.wait&&s){let i=Se.ready(260);le("#wait b").textContent=Se.err>2?"\uC778\uD130\uB137\uC774 \uB04A\uACBC\uC5B4\uC694. \uB2E4\uC2DC \uBC1B\uB294 \uC911":"\uB458\uB808 \uAE38\uC744 \uBD88\uB7EC\uC624\uB294 \uC911",le("#wait i").style.width=i*100+"%",i>=1&&(K.wait=!1,le("#wait").hidden=!0,Math.abs(pt.v)<.1&&(pt.fresh=!0),qs=0)}else be==="drive"&&Se.ready(1)<1&&(K.wait=!0,le("#wait").hidden=!1)}var Kp=0;function ay(){let s=be==="drive"&&!pe.on?Math.max(0,Math.min(1,(-pt.y-2)/3)):0;if(s===Kp&&!s)return;Kp=s;let t=Au[$t.time],e=t.night;ue.uAmb.value=t.amb+(.5-t.amb)*s,ue.uDif.value=t.dif*(1-s),ue.uTint.value.copy(t.tint).lerp(oy,s*(1-e*.4)),ue.uFog.value.copy(t.fog).lerp(ly,s*.8)}var oy=new Jt("#ffe6bd"),ly=new Jt("#6b5f4c"),fe={n:0,t:0,fps:60,slow:0,good:0};var Qu=0,Jp=0;function cm(s){if(requestAnimationFrame(cm),be==="map"){qs=0;return}let t=qs?(s-qs)/1e3:.016;qs=s;let e=Math.min(t,.06);if(bn.info.reset(),ue.uTime.value+=e,Se&&ry(),be==="drive"&&!pe.on&&K.wait)$p(e);else if(be==="drive"&&pe.frozen)Rn+=e;else if(be==="drive"){Rn+=e,ey(e);let n=Math.max(1,Math.ceil(e/.0125)),i=0;for(let o=0;o<n;o++)pt.step(e/n,de,$t.damage),i=Math.max(i,pt.hit);pe.on||Ys.update(e,Rn,pt,gs);let r=pe.on?pe.course.collide(pt):Ys.collide(pt,Se.solid(pt.x,pt.z));if(r){pt.x+=r.nx*r.pen,pt.z+=r.nz*r.pen,$e.surface(pt.x,pt.z,pt.y).ok||(pt.x-=r.nx*r.pen,pt.z-=r.nz*r.pen);let l=pt.knock(r.nx,r.nz,r.ov,r.arm);l>.3&&(i=Math.max(i,l),pe.on?pe.x.hit(l):r.c.v=Math.max(0,r.c.v-l*.5),pe.on||(r.c.a=0),$t.damage&&l>2.5&&(pt.cond=Math.max(0,pt.cond-l*1.6),pt.cond||(pt.engine=!1)))}K.hitCd-=e,i>2.5&&K.hitCd<=0&&(K.hitCd=1.5,Dn.tick(60,.6,.25),pe.on?pe.x.hit(i):$t.rules&&Gc(5,"\uCDA9\uB3CC")),$t.damage&&pt.cond<=0&&!K.dead&&(K.dead=!0,Ln("\uCC28\uAC00 \uACE0\uC7A5 \uB0AC\uC5B4\uC694. \uBA54\uB274\uC5D0\uC11C \uC0C8\uB85C \uCD9C\uBC1C\uD558\uC138\uC694",!0)),pt.cond>0&&(K.dead=!1),K.high=K.lights&&!!K.hb||Xe.has("flash",K.mir>=0),(pt.v>.3||pt.v<-.3)&&(K.tt=(K.tt||0)+e),pe.wipe(e),pe.on?pe.update(e):ny(e);let a=Rn*1.45%1<.5;(K.sig||K.haz)&&a!==K.blinkOn&&Dn.blink(a),K.blinkOn=a,K.blinkL=(K.sig<0||!!K.haz)&&a,K.blinkR=(K.sig>0||!!K.haz)&&a,K.sig!==K.sg0&&(K.sg0=K.sig,K.sth=pt.th),K.sig&&((de.steer*K.sig>.29||(pt.th-K.sth)*K.sig>.96)&&(K.turned=1),K.turned&&Math.abs(de.steer)<.03&&(K.sig=0,K.turned=0)),$p(e),sn.wheel.rotation.z=-de.steer*Bs*Math.PI/180,Dn.up(pt,!$t.sound,K.horn),ue.uCar.value.set(pt.x,pt.z,Math.sin(pt.th),-Math.cos(pt.th)),ue.uCarY.value=pt.y,ue.uBeam.value=K.high?1.9:K.lights?1:0}else if(Se){Rn+=e,Jp+=e;let n=Se.bridge,i=Jp*.035-.35;Ve.position.set(n.c.x-n.rt.x*-1*620*Math.cos(i)+n.ax.x*620*Math.sin(i),46,n.c.z+n.rt.z*620*Math.cos(i)+n.ax.z*620*Math.sin(i)),Ve.lookAt(n.c.x,58,n.c.z),Ve.rotateY(.3),Ve.updateMatrixWorld(),ue.uBeam.value=0,Dn.up({rpm:0,thr:0,v:0},!0,!1)}if(Se&&be==="drive"&&pe.on)pe.render();else if(Se){Se.shadowOn=$t.quality!=="low",Se.cull(Ve.position.x,Ve.position.z,$t.quality==="auto"&&fe.far||1),Se.updateSignals(Rn),ay(),Se.updateProps(be==="drive"?pt.x:Ve.position.x,be==="drive"?pt.z:Ve.position.z,330);let n=be==="drive"?pt.x:Ve.position.x,i=be==="drive"?pt.z:Ve.position.z;Se.updateStreet(n,i),Se.updatePeople(e,n,i),Se.pool.visible=ue.uNight.value>.2,gs.group.visible=be==="drive",be==="drive"&&gs.update(pt,K);let r=be==="drive"&&$t.view==="cockpit",a=bn.getContext();r&&sn.renderMirrors(bn,qi,pt,$t.quality==="low"||$t.quality==="auto"&&fe.half?(fe.odd=!fe.odd)?1:0:$t.quality==="high"?2:1,gs),gs.group.visible=be==="drive"&&$t.view==="chase",bn.clear(),r&&(a.depthRange(0,.02),bn.render(sn.scene,sn.cam),a.depthRange(.02,1)),bn.render(qi,Ve),r&&a.depthRange(0,1)}Qu+=e,be==="drive"&&Qu>.05&&(Qu=0,nf()),(t>.3||Rn<3)&&(fe.n=fe.t=0),fe.n++,fe.t+=t,fe.t>1&&(fe.fps=fe.n/fe.t,fe.n=fe.t=0,$t.fps&&(le("#fps").textContent=`${Math.round(fe.fps)} fps \xB7 \uD574\uC0C1\uB3C4 ${Math.round(bn.getPixelRatio()*100)}% \xB7 \uADF8\uB9AC\uAE30 ${bn.info.render.calls}`),$t.quality==="auto"&&Se&&!document.hidden&&cy())}function cy(){let s=t=>{$t.res=ms=t,sf(),Fr()};if(fe.hold=Math.max(0,(fe.hold||0)-1),fe.fps<47){if(fe.good=0,++fe.slow<2)return;if(fe.slow=0,!fe.half){fe.half=!0;return}if(fe.was){let[t,e]=fe.was;if(fe.was=null,fe.fps<e*1.06){s(t),fe.far=.55,fe.hold=30;return}}!fe.hold&&ms>.6&&(fe.was=[ms,fe.fps],s(Math.max(.6,ms-.1)))}else fe.slow=0,fe.was=null,fe.fps>57&&++fe.good>10&&(fe.good=0,ms<1?s(Math.min(1,ms+.05)):fe.far?fe.far=0:fe.half=!1)}var jp="",tf=0;function nf(){if(Bp(nm,{rpm:pt.rpm,kmh:Math.abs(pt.v)*3.6,gear:pt.gear,g:pt.g,L:K.blinkL,R:K.blinkR,lights:K.lights,high:K.high,hand:de.hand||pt.gear==="P",odo:pt.odo,tt:K.tt||0,disp:K.disp||0,cruise:K.cruise,on:pt.engine,dmg:$t.damage,cond:pt.cond}),$t.view==="cockpit"&&(sn.gt.needsUpdate=!0,(nf.n=(nf.n||0)+1)%3===0&&(sn.mt.needsUpdate=!0)),pe.on){pe.ui(),Qp();return}im.draw(pt.x,pt.z,pt.th,pt.v);let s=K.road?.e;if(s){let t=s.name||(s.link?"\uC5F0\uACB0\uB85C":"\uC774\uB984 \uC5C6\uB294 \uAE38");t!==jp?++tf>4&&(jp=t,le("#rname").textContent=t,tf=0):tf=0;let e=le("#limit");e.textContent=s.spd,e.classList.toggle("over",Math.abs(pt.v)*3.6>s.spd+5)}$t.rules&&(le("#score").textContent=`\uC548\uC804 \uC810\uC218 ${K.score}`),iy(),Qp()}function Qp(){if(!le("#touch").hidden){le("#wheelg").setAttribute("transform",`rotate(${de.steer*Bs})`);for(let s of Ur(".ped"))s.firstChild.style.height=de[s.dataset.p]*100+"%";for(let s of Ur("#tb [data-g]"))s.classList.toggle("on",s.dataset.g===pt.gear);for(let[s,t]of[["belt",pe.on&&pe.x.belt],["haz",K.haz],["wiper",K.wip],["high",K.hb],["pbrake",K.pb]])le(`#tb3 [data-a=${s}]`).classList.toggle("on",!!t)}}(async()=>{try{Xs=await gc("map/city.bin?v=c0808f87",s=>le("#bar").style.width=s*60+"%"),Mp(Xs),$e=new mc(Xs),ue.uNz.value=Fp(),ue.uSg.value=Du(),ue.uNm.value=Uu(),Se=Cp(Xs,$e,qi,"map/"),Op($e,qi,Se,Se.clear),pt=new za($e),gs=new Mc(qi,$t.color),sn=new bc(nm,le("#map")),Ys=new Ec($e,qi),im=new Ac($e,le("#map"),wu(Xs,"land")),pe=new Bc({S:$t,st:K,inp:de,car:pt,cock:sn,model:gs,snd:Dn,r:bn,cam:Ve,scene:qi,roads:$e,act:Yi,toast:Ln,menu:Xc,start:Ja,save:Fr,syncMenu:Ka,clear:()=>{Xe.down.clear(),un.ang=0,un.id=null,de.steer=0},time:()=>Rn,key:s=>Xe.name(s)}),document.fonts&&await Promise.race([Promise.all([document.fonts.load("78px DSEG","8"),document.fonts.load("30px DoHyeonS","\uBD80"),document.fonts.load("500 20px PlexKR","\uBD80")]),new Promise(s=>setTimeout(s,2500))]).catch(()=>{}),Se.refont();for(let s=performance.now();performance.now()-s<2e4;){Se.stream(Se.bridge.c.x,Se.bridge.c.z),Se.work(30);let t=Se.ready(700);if(le("#bar").style.width=60+t*40+"%",t>=1)break;await new Promise(e=>setTimeout(e,4))}rf(),be="menu",Wc(),le("#bar").style.width=0,le("#start").disabled=le("#pickmap").disabled=!1,pe.sync(),window.__g={X:pe,K:Xe,get car(){return pt},S:$t,st:K,inp:de,roads:$e,traffic:Ys,r:bn,pf:fe,place:ef,get time(){return Rn},cam:Ve,cock:sn,W:Se,scene:qi,act:Yi,U:ue,sig:(s,t)=>Os(s,t,{})}}catch(s){console.error(s),le("#err").textContent="\uB9F5\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694. "+(s.message||"")}})();requestAnimationFrame(cm);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
